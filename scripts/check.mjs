// Validates every brand and fails if generated files are stale.
// Runs as the pre-commit hook and in CI. Exit code 1 on any error.
import { join } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { ROOT, KINDS, REQUIRED_SPACE, read, exists, fences, flattenTokens, loadSystem, loadBrand, resolveBrand, brandIds, isUrl, fontHref, LAYERS, GUIDE_STATUS, DECISION_STATUS, loadGuidelines, loadDecisions, loadSources, repoLinks, list, isDir } from './lib/brands.mjs';
import { buildOutputs, surfaceContrast } from './generate.mjs';
import { surfaces, utilityRules } from './lib/brand-css.mjs';
import { newReport, cssModel, checkHtml as checkPageHtml, withFontClasses } from './lib/page-rules.mjs';
import { parseCss, walk, selectorClasses } from './lib/css.mjs';

// Every brand defines these, so shared examples and pages can rely on them.
const REQUIRED_THRESHOLD = ['s', 'm', 'l'];
const REQUIRED_SURFACE_ROLES = ['background', 'text'];

const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warnings = [];
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const RAW_COLOUR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(|\b(?:white|black|red|green|blue|gray|grey|orange|yellow|purple|pink)\b/i;

// CSS rules for anything an agent copies into a site: colours and font families must come from tokens,
// and every var() must be a brand token or a custom property defined in the same CSS.
function checkCss(where, css, defined) {
  const local = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  css.replace(/\/\*[\s\S]*?\*\//g, '').split(';').forEach((decl) => {
    const [prop, ...rest] = decl.split(':');
    const value = rest.join(':');
    if (!value) return;
    const p = prop.replace(/^[\s\S]*\{/, '').trim();
    if (p.startsWith('--')) return;
    // Token names can contain colour words (--color-white, --gradient-orange); only literal values count.
    if (RAW_COLOUR.test(value.replace(/var\(\s*--[\w-]+/g, ''))) err(where, `raw colour in "${p}:${value.trim()}". Use a --color-* variable.`);
    if (/^font(-family)?$/.test(p) && /['"]/.test(value)) err(where, `literal font in "${p}:${value.trim()}". Use --font-*.`);
  });
  // var(--x, fallback) is a setting (e.g. a composition primitive's --gutter): any name is fine,
  // and the fallback's own var()s are checked like any other. A var() without a fallback must be a token.
  for (const [, name, comma] of css.matchAll(/var\(\s*(--[\w-]+)\s*(,?)/g)) {
    if (!comma && !defined.has(name) && !local.has(name)) err(where, `uses ${name}, which is not a token of this brand.`);
  }
}

function checkHtml(where, html) {
  for (const [, style] of html.matchAll(/style\s*=\s*"([^"]*)"/g)) {
    if (RAW_COLOUR.test(style.replace(/var\(\s*--[\w-]+/g, ''))) err(where, `raw colour in inline style "${style}".`);
  }
}

const system = loadSystem();
for (const kind of KINDS) {
  for (const d of system[kind]) {
    if (!d.data.title) err(d.path, 'frontmatter needs a title.');
    const f = fences(d.body);
    if (!f.some((x) => x.lang === 'html')) err(d.path, 'needs at least one ```html block.');
    if (f.filter((x) => x.lang === 'css').length > 1) err(d.path, 'put all CSS in one ```css block.');
  }
}
if (!exists(system.base)) err(system.base, 'missing.');

// The guide's knowledge layer: shared guidelines, decisions and sources (see decisions/2026-12-09-guide-as-maintained-wiki.md).
const oneOf = (where, key, value, allowed) => {
  if (!allowed.includes(value)) err(where, `"${key}" must be one of ${allowed.join(', ')}${value === undefined ? '' : ` (it is "${value}")`}.`);
};
const layerList = (where, list) => {
  if (!Array.isArray(list) || !list.length) return err(where, `"layers" must list one or more of ${LAYERS.join(', ')}.`);
  for (const l of list) if (!LAYERS.includes(l)) err(where, `unknown layer "${l}". Layers are ${LAYERS.join(', ')}.`);
};

const guidelines = loadGuidelines();
const seenLayers = new Set();
for (const g of guidelines) {
  for (const key of ['title', 'summary', 'lead']) if (!g.data[key]) err(g.path, `frontmatter needs "${key}".`);
  oneOf(g.path, 'layer', g.data.layer, LAYERS);
  oneOf(g.path, 'status', g.data.status, GUIDE_STATUS);
  if (g.chapterOf) continue;
  if (seenLayers.has(g.data.layer)) err(g.path, `a second file for the "${g.data.layer}" layer. One file per layer; longer guidance goes in chapters in system/guidelines/${g.data.layer}/.`);
  seenLayers.add(g.data.layer);
}
// Chapters: system/guidelines/<layer>/<nn-slug>.md, under a layer that has its own file and the same lead.
for (const g of guidelines.filter((x) => x.chapterOf)) {
  const layer = guidelines.find((x) => !x.chapterOf && x.data.layer === g.chapterOf);
  if (g.data.layer !== g.chapterOf) err(g.path, `is a chapter of the "${g.chapterOf}" layer, so its "layer" must be "${g.chapterOf}".`);
  if (!layer) err(g.path, `is a chapter, but there is no system/guidelines/${g.chapterOf}.md for its layer.`);
  else if (g.data.lead !== layer.data.lead) err(g.path, `"lead" is "${g.data.lead}", but the ${g.chapterOf} layer's lead is "${layer.data.lead}".`);
  if (!/^\d{2}-[a-z0-9-]+$/.test(g.name.split('/')[1])) err(g.path, 'name a chapter file NN-short-slug.md, keeping the chapter number.');
}
for (const f of list('system/guidelines')) if (isDir(`system/guidelines/${f}`) && !LAYERS.includes(f)) err(`system/guidelines/${f}/`, `chapter folders are named after a layer (${LAYERS.join(', ')}).`);

const decisions = loadDecisions();
const sources = loadSources();
const decisionNames = new Set(decisions.map((d) => d.name));
const sourceNames = new Set(sources.map((x) => x.name));
for (const d of decisions) {
  if (!/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/.test(d.name)) err(d.path, 'name the file YYYY-MM-DD-short-slug.md.');
  if (!d.data.title) err(d.path, 'frontmatter needs a "title".');
  oneOf(d.path, 'status', d.data.status, DECISION_STATUS);
  layerList(d.path, d.data.layers);
  if (d.data.status === 'proposed' && !d.data.decider) err(d.path, 'a proposed decision needs a "decider": who accepts or rejects it.');
  for (const h of ['Context', 'Decision', 'Consequences']) if (!new RegExp(`^## ${h}\\s*$`, 'm').test(d.body)) err(d.path, `needs a "## ${h}" section.`);
  for (const x of d.data.sources ?? []) if (!sourceNames.has(x)) err(d.path, `source "${x}" is not a note in sources/ (give the file name without .md).`);
  for (const a of d.data.affects ?? []) if (!exists(a.replace(/\/$/, ''))) err(d.path, `affects ${a}, which does not exist. Update the path, or supersede the decision.`);
  for (const x of d.data.supersedes ?? []) {
    const old = decisions.find((o) => o.name === x);
    if (!old) err(d.path, `supersedes "${x}", which is not a decision in decisions/.`);
    else if (old.data.status !== 'superseded') err(old.path, `is superseded by ${d.name}; set its status to superseded.`);
  }
  if (d.data.status === 'superseded' && !decisions.some((o) => (o.data.supersedes ?? []).includes(d.name))) err(d.path, 'is superseded, but no decision lists it in "supersedes".');
}
for (const x of sources) {
  if (!x.data.title) err(x.path, 'frontmatter needs a "title".');
  if (!x.data.where) err(x.path, 'frontmatter needs "where": how to find the source.');
  oneOf(x.path, 'kind', x.data.kind, ['doc', 'meeting', 'design-file', 'site', 'tracker', 'reference']);
  oneOf(x.path, 'ingested', x.data.ingested, ['no', 'partly', 'yes']);
  layerList(x.path, x.data.layers);
}

// Sign-off records (decisions/2026-12-09-approvals-recorded-in-the-repo.md). Approved guidance and decided
// decisions must say who signed them off, when, and where that is recorded, so a status can't be changed silently.
const today = new Date().toISOString().slice(0, 10);
const RECORD_HINT = 'a GoApps link (https://apps.gospelambition.org/…), a commit link in this repo, or the name of a note in sources/';
const isRecord = (r) => typeof r === 'string' && (r.startsWith('https://apps.gospelambition.org/') || /^https:\/\/github\.com\/GospelAmbition\/design-guide\/commit\/[0-9a-f]{7,40}$/.test(r) || sourceNames.has(r));
function signOff(where, data, [by, on, record], { signed, allowed, notBefore }) {
  if (!signed) {
    const stale = [by, on, record].filter((k) => data[k] !== undefined);
    if (stale.length) warn(where, `has ${stale.map((k) => `"${k}"`).join(', ')} but its status is "${data.status}". Remove them if the sign-off no longer stands.`);
    return;
  }
  const missing = [by, on, record].filter((k) => !data[k]);
  if (missing.length) return err(where, `status "${data.status}" is missing ${missing.map((k) => `"${k}"`).join(', ')}. A sign-off records who (by role), the date, and the record: ${RECORD_HINT}. Only set this status when the sign-off really happened.`);
  if (allowed && !allowed.includes(data[by])) err(where, `"${by}" is "${data[by]}", but this can only be signed off by ${allowed.join(' or ')}.`);
  const date = String(data[on]);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) err(where, `"${on}" must be a date, YYYY-MM-DD.`);
  else if (date > today) err(where, `"${on}" (${date}) is in the future.`);
  else if (notBefore && date < notBefore) err(where, `"${on}" (${date}) is before the decision was made (${notBefore}).`);
  if (!isRecord(data[record])) err(where, `"${record}" must be ${RECORD_HINT} (it is "${data[record]}").`);
}
const GUIDE_FIELDS = ['approved_by', 'approved_on', 'approval'];
for (const g of guidelines) signOff(g.path, g.data, GUIDE_FIELDS, { signed: g.data.status === 'approved', allowed: [g.data.lead] });
for (const d of decisions) {
  signOff(d.path, d.data, ['decided_by', 'decided_on', 'record'], {
    signed: ['accepted', 'rejected', 'superseded'].includes(d.data.status),
    // Accepting needs every decider named; any one of them can reject ("Code lead and Visual lead").
    allowed: !d.data.decider ? undefined : d.data.status === 'rejected' ? [d.data.decider, ...String(d.data.decider).split(/,\s*|\s+and\s+|\s*,?\s*with\s+/).filter(Boolean)] : [d.data.decider],
    notBefore: d.name.slice(0, 10),
  });
}

// Links between guide pages must resolve (brand guidelines link to site pages, so they are not checked here).
const linked = new Set();
for (const doc of [...guidelines, ...decisions, ...sources, ...['decisions/README.md', 'sources/README.md'].filter(exists).map((p) => ({ path: p, body: read(p) }))]) {
  for (const target of repoLinks(doc.path, doc.body)) {
    linked.add(target);
    if (!exists(target)) err(doc.path, `links to ${target}, which does not exist.`);
  }
}
for (const b of brandIds()) if (exists(`brands/${b}/guidelines.md`)) for (const t of repoLinks(`brands/${b}/guidelines.md`, read(`brands/${b}/guidelines.md`))) linked.add(t);
for (const x of sources) {
  const cited = linked.has(x.path) || decisions.some((d) => (d.data.sources ?? []).includes(x.name));
  if (!cited) warn(x.path, 'nothing in the guide cites this source yet. Ingest it, or link it from the guidance or decision it informs.');
}

const brands = [];
for (const id of brandIds()) {
  const dir = `brands/${id}`;
  let brand;
  try {
    brand = loadBrand(id);
  } catch (e) {
    err(dir, `could not be read: ${e.message}`);
    continue;
  }
  if (!/^[a-z0-9-]+$/.test(id)) err(dir, 'folder name must be lowercase letters, digits and dashes.');
  if (!brand.guidelines) { err(dir, 'missing guidelines.md.'); continue; }
  if (!brand.tokens) { err(dir, 'missing tokens.json.'); continue; }
  for (const key of ['name', 'summary']) if (!brand.meta[key]) err(`${dir}/guidelines.md`, `frontmatter needs "${key}".`);
  oneOf(`${dir}/guidelines.md`, 'status', brand.meta.status, GUIDE_STATUS);
  signOff(`${dir}/guidelines.md`, brand.meta, GUIDE_FIELDS, { signed: brand.meta.status === 'approved', allowed: ['Visual lead', 'Visual lead and Voice lead'] });
  if (brand.meta.fonts && !Array.isArray(brand.meta.fonts)) err(`${dir}/guidelines.md`, '"fonts" must be a list of stylesheet URLs or paths inside the brand folder.');
  for (const u of Array.isArray(brand.meta.fonts) ? brand.meta.fonts : []) {
    if (!isUrl(u) && !exists(fontHref(brand, u))) err(`${dir}/guidelines.md`, `font stylesheet ${u} does not exist in ${dir}/.`);
  }
  const icons = brand.meta.icons;
  if (!icons) err(`${dir}/guidelines.md`, 'frontmatter needs "icons": which icon set(s) the brand uses and how.');
  else if (Array.isArray(icons)) {
    for (const s of icons) {
      if (!s?.name || !s?.use) err(`${dir}/guidelines.md`, 'each entry in "icons" needs a "name" and a "use" (when to pick this set).');
      if (s?.files && !exists(`${dir}/${s.files.replace(/\/$/, '')}`)) err(`${dir}/guidelines.md`, `icon files ${s.files} do not exist in ${dir}/.`);
    }
  }

  // Tokens
  const base = flattenTokens(brand.tokens);
  for (const t of base) if (!t.type) err(`${dir}/tokens.json`, `token ${t.name} has no $type.`);
  const baseNames = new Set(base.map((t) => t.name));
  for (const step of REQUIRED_SPACE) if (!baseNames.has(`space-${step}`)) err(`${dir}/tokens.json`, `missing space.${step}. Every brand defines space ${REQUIRED_SPACE.join(', ')} (and may add more).`);
  for (const step of REQUIRED_THRESHOLD) if (!baseNames.has(`threshold-${step}`)) err(`${dir}/tokens.json`, `missing threshold.${step}. Every brand defines threshold ${REQUIRED_THRESHOLD.join(', ')}: the container widths layouts switch at, used for --threshold, --sidebar-width, --grid-min and @container queries.`);
  const surfaceList = surfaces(brand);
  if (!surfaceList.some((x) => x.name === 'default')) err(`${dir}/tokens.json`, 'missing surface.default. Every brand defines surfaces: surface.<name>.background and .text (plus .link and other colours that go on it), and at least "default".');
  for (const { name, roles } of surfaceList) {
    for (const r of REQUIRED_SURFACE_ROLES) if (!roles.includes(r)) err(`${dir}/tokens.json`, `surface.${name} needs a "${r}".`);
    for (const r of roles.filter((x) => x !== 'background')) {
      const ratio = surfaceContrast(brand, name, r);
      const min = r.endsWith('-large') ? 3 : 4.5;
      if (ratio === null) err(`${dir}/tokens.json`, `surface.${name}.${r}: can't work out its contrast. Use plain colours (hex or rgb) or gradients of them, through references.`);
      else if (ratio < min) err(`${dir}/tokens.json`, `surface.${name}.${r} has contrast ${ratio.toFixed(2)}:1 on its background; it needs ${min}:1${r.endsWith('-large') ? '' : ' (name the role "<role>-large" if it is only for large text, which needs 3:1)'}.`);
    }
  }
  for (const u of brand.utilitiesConfig) {
    if (!u.name) err(`${dir}/utilities.json`, 'every entry needs a "name".');
    else if (!u.remove && !u.tokens && !u.values && !u.class) err(`${dir}/utilities.json`, `"${u.name}" needs "tokens", "values" or "class" (or "remove": true).`);
  }
  for (const m of brand.modes) {
    const names = new Set(flattenTokens(m.tokens).map((t) => t.name));
    for (const n of names) if (!baseNames.has(n)) err(m.path, `token ${n} is not in tokens.json.`);
    for (const t of base) if (t.type === 'color' && !names.has(t.name)) err(m.path, `missing colour token ${t.name}. Every mode must define every colour.`);
  }

  // Resolution
  const exclude = brand.meta.exclude ?? [];
  if (!Array.isArray(exclude)) err(`${dir}/guidelines.md`, '"exclude" must be a list.');
  for (const name of exclude) {
    if (!KINDS.some((k) => system[k].some((d) => d.name === name))) err(`${dir}/guidelines.md`, `excludes "${name}", which is not a shared component or pattern.`);
    if (KINDS.some((k) => brand[k].some((d) => d.name === name))) err(`${dir}/guidelines.md`, `excludes "${name}" but also has its own ${name}.md. Pick one.`);
  }
  for (const kind of KINDS) {
    for (const d of brand[kind]) {
      if (!d.data.title) err(d.path, 'frontmatter needs a title.');
      const f = fences(d.body);
      if (!f.some((x) => x.lang === 'html')) err(d.path, 'needs at least one ```html block.');
      if (f.filter((x) => x.lang === 'css').length > 1) err(d.path, 'put all CSS in one ```css block.');
    }
  }

  // Assets
  if (!brand.assetsDoc) err(`${dir}/assets/assets.md`, 'missing. Describe every asset (or write "No assets yet.").');
  else {
    const doc = brand.assetsDoc.body;
    for (const f of brand.assets) if (!doc.includes(f)) err(`${dir}/assets/${f}`, 'not described in assets.md.');
    for (const [, link] of doc.matchAll(/\]\((?!https?:)\.?\/?([^)\s]+)\)/g)) {
      if (!exists(`${dir}/assets/${link}`)) err(`${dir}/assets/assets.md`, `links to ${link}, which does not exist.`);
    }
  }
  brands.push(resolveBrand(brand, system));
}

// Generated files: build in memory, then compare.
let outputs = {};
try {
  outputs = await buildOutputs({ system, brands, guidelines, decisions, sources });
} catch (e) {
  err('scripts/generate.mjs', e.message);
}

// Component CSS against the variables each brand really defines (taken from the generated CSS,
// so token names that collide after kebab-casing are caught too).
for (const b of brands) {
  const css = outputs[`${b.dir}/tokens.css`];
  if (!css) continue;
  const rootBlock = css.slice(css.indexOf('{'), css.indexOf('}'));
  const names = [...rootBlock.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]);
  for (const n of names.filter((n, i) => names.indexOf(n) !== i)) err(`${b.dir}/tokens.json`, `two tokens both become ${n}. Rename one.`);
  const defined = new Set(names);
  const thresholds = [...rootBlock.matchAll(/(--threshold-[\w-]+)\s*:\s*([^;]+);/g)].map((m) => m[2].trim());
  checkCss(b.base, read(b.base), defined);
  const known = new Set(KINDS.flatMap((k) => b[k].map((d) => d.name)));
  // The page rules, applied to every example: agents copy this HTML, so it must pass the page check.
  const fontCss = (b.meta.fonts ?? []).filter((u) => !isUrl(u)).map((u) => fontHref(b, u)).filter(exists).map(read);
  const model = withFontClasses(cssModel(outputs[`${b.dir}/brand.css`] ?? '', 'brand'), fontCss);
  const generated = new Set(utilityRules(b).map((r) => r.cls));
  for (const kind of KINDS) {
    for (const d of b[kind]) {
      const where = d.origin === 'shared' ? `${d.path} (for ${b.id})` : d.path;
      for (const f of fences(d.body)) {
        if (f.lang === 'css') {
          checkCss(where, f.code, defined);
          walk(parseCss(f.code), (node) => {
            if (node.type === 'at' && node.name === 'container') {
              for (const m of node.prelude.matchAll(/\d*\.?\d+[a-z%]+/gi)) {
                if (!thresholds.includes(m[0])) err(where, `@container ${node.prelude}: ${m[0]} is not one of ${b.id}'s thresholds (${thresholds.join(', ')}).`);
              }
            }
            if (node.type !== 'rule') return;
            const first = selectorClasses(node.selector)[0];
            if (generated.has(first)) err(where, `defines .${first}, which is now a generated utility (system/utilities.json or ${b.dir}/utilities.json). Remove it here.`);
          });
        }
        if (f.lang === 'html') {
          checkHtml(where, f.code);
          const r = newReport();
          checkPageHtml(f.code, model, null, r, { file: where, fragment: true, allowDemo: true });
          for (const e of r.errors) errors.push(`${e} (in an html example)`);
        }
      }
      for (const u of d.data.uses ?? []) if (!known.has(u)) err(where, `uses "${u}", which ${b.id} does not have.`);
    }
  }
}

for (const [p, content] of Object.entries(outputs)) {
  const file = join(ROOT, p);
  if (!existsSync(file) || readFileSync(file, 'utf8') !== content) err(p, 'is stale. Run `npm run generate` (never edit this file by hand).');
}

if (warnings.length) console.warn(`Warnings (${warnings.length}):\n` + warnings.map((w) => `  - ${w}`).join('\n'));
if (errors.length) {
  console.error(`Design system check failed (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`Design system check passed: ${brands.length} brands, ${guidelines.length} shared guidelines, ${decisions.length} decisions, ${sources.length} sources, ${Object.keys(outputs).length} generated files up to date.`);
