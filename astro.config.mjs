import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import { writeFileSync, utimesSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, loadAll } from './scripts/lib/brands.mjs';
import { buildOutputs } from './scripts/generate.mjs';
import remarkLivePreview from './src/plugins/remark-live-preview.mjs';
import remarkRepoLinks from './src/plugins/remark-repo-links.mjs';

// GitHub Pages serves the site at https://gospelambition.github.io/design-guide/.
const site = 'https://gospelambition.github.io';
const base = '/design-guide';

const { brands, guidelines } = loadAll();

// Brands that aren't approved yet carry their status, so nobody mistakes a draft for the real thing.
const statusBadge = (status) => status && status !== 'approved' ? { badge: { text: status, variant: status === 'draft' ? 'caution' : 'note' } } : {};
const badge = (d) => ({ override: 'override', brand: 'brand only' })[d.origin];
const docItems = (b, kind) =>
  b[kind].map((d) => ({ label: d.data.title ?? d.name, link: `/guide/${b.id}/${kind}/${d.name}/`, ...(badge(d) && { badge: badge(d) }) }));

const sidebar = [
  { label: 'Start here', items: [{ label: 'Overview', slug: 'index' }, { label: 'Using this with AI', slug: 'using-with-ai' }, { label: 'Building a page with AI', slug: 'build-a-page' }, { label: 'Signing off a decision', slug: 'sign-off' }] },
  {
    label: 'The guide',
    items: [
      // A layer with chapters (system/guidelines/<layer>/) becomes a group: its own page, then each chapter.
      ...guidelines.filter((g) => !g.chapterOf).map((g) => {
        const page = { label: g.data.title, link: `/handbook/${g.name}/`, ...statusBadge(g.data.status) };
        const chapters = guidelines.filter((c) => c.chapterOf === g.data.layer);
        if (!chapters.length) return page;
        return { label: g.data.title, collapsed: true, items: [{ ...page, label: 'Overview' }, ...chapters.map((c) => ({ label: c.data.title, link: `/handbook/${c.name}/`, ...statusBadge(c.data.status) }))] };
      }),
      { label: 'Decision log', link: '/handbook/decisions/' },
      { label: 'Sources', link: '/handbook/sources/' },
    ],
  },
  ...brands.map((b) => ({
    label: b.meta.name ?? b.id,
    collapsed: true,
    ...statusBadge(b.meta.status),
    items: [
      { label: 'Overview', link: `/guide/${b.id}/` },
      { label: 'Tokens', link: `/guide/${b.id}/tokens/` },
      { label: 'Utilities & surfaces', link: `/guide/${b.id}/utilities/` },
      ...(b.composition.length ? [{ label: 'Composition', collapsed: true, items: docItems(b, 'composition') }] : []),
      { label: 'Components', collapsed: true, items: docItems(b, 'components') },
      ...(b.patterns.length ? [{ label: 'Patterns', collapsed: true, items: docItems(b, 'patterns') }] : []),
      { label: 'Assets', link: `/guide/${b.id}/assets/` },
      { label: 'Brief for AI', link: `/guide/${b.id}/brief/` },
    ],
  })),
];

// In dev: regenerate tokens.css / brief.md / llms.txt whenever a source changes, and restart
// when files are added or removed so the sidebar and routes pick them up.
const GENERATED = /(^|\/)(brief\.md|tokens\.css|brand\.css|kit\.json|llms\.txt)$|^(decisions|sources)\/README\.md$/;
const liveSources = {
  name: 'design-system-live-sources',
  hooks: {
    'astro:server:setup': ({ server, logger }) => {
      server.watcher.add([join(ROOT, 'brands'), join(ROOT, 'system'), join(ROOT, 'decisions'), join(ROOT, 'sources')]);
      const isSource = (file) => {
        const rel = relative(ROOT, file).replaceAll('\\', '/');
        return /^(brands|system|decisions|sources)\//.test(rel) && !GENERATED.test(rel);
      };
      const regenerate = async () => {
        try {
          for (const [p, content] of Object.entries(await buildOutputs())) writeFileSync(join(ROOT, p), content);
          // Pages read these files at render time, so Vite doesn't know to reload them.
          server.ws.send({ type: 'full-reload' });
        } catch (e) {
          logger.error(`Could not regenerate: ${e.message}`);
        }
      };
      const restart = () => { const now = new Date(); utimesSync(fileURLToPath(import.meta.url), now, now); };
      server.watcher.on('change', (file) => isSource(file) && regenerate());
      for (const event of ['add', 'unlink', 'addDir', 'unlinkDir']) {
        server.watcher.on(event, async (file) => {
          if (!isSource(file)) return;
          await regenerate();
          // Touching this config makes Astro fully restart, which rebuilds the sidebar.
          restart();
        });
      }
    },
  },
};

export default defineConfig({
  site,
  base,
  markdown: { processor: unified({ remarkPlugins: [[remarkLivePreview, { base }], [remarkRepoLinks, { base }]] }) },
  integrations: [
    starlight({
      title: 'Design System',
      description: 'Brand guides for building on-brand sites, by people and by AI.',
      customCss: ['./src/styles/docs.css'],
      components: { SiteTitle: './src/components/SiteTitle.astro', PageTitle: './src/components/PageTitle.astro' },
      // Apply a minimised sidebar before first paint so it doesn't flash open.
      head: [
        { tag: 'script', content: "try{localStorage.getItem('ds-sidebar-collapsed')&&document.documentElement.setAttribute('data-sidebar-collapsed','')}catch{}" },
        // A single decision or source isn't in the sidebar, so mark the section it belongs to ("Decision log" or "Sources") as where you are.
        { tag: 'script', content: "addEventListener('DOMContentLoaded',()=>{const s=document.getElementById('starlight__sidebar');if(!s||s.querySelector('a[aria-current=\"page\"]'))return;const p=location.pathname;let best=null;for(const a of s.querySelectorAll('a[href]')){const h=a.getAttribute('href');if(h.length>1&&p.startsWith(h)&&(!best||h.length>best.getAttribute('href').length))best=a}if(best)best.setAttribute('aria-current','location')})" },
      ],
      sidebar,
    }),
    liveSources,
  ],
});
