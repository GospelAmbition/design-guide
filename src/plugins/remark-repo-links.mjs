// In the guide's own pages (system/guidelines/, decisions/, sources/), turns links written as repo paths
// (../../decisions/x.md) into the site's pages, so the same file reads well on GitHub, in an editor and here.
// Also drops a README's own H1, since the page already shows its title.
import { visit } from 'unist-util-visit';
import { relative } from 'node:path';
import { ROOT, repoLinks, exists } from '../../scripts/lib/brands.mjs';

const REPO = 'https://github.com/GospelAmbition/design-guide';
const GUIDE = /^(system\/guidelines|system\/content|decisions|sources)\//;

export function sitePath(target) {
  let m;
  if ((m = target.match(/^system\/guidelines\/([\w-]+)\.md$/))) return `/handbook/${m[1]}/`;
  if (target === 'system/content/README.md') return '/handbook/content/';
  if ((m = target.match(/^system\/content\/([\w-]+)\.md$/))) return `/handbook/content/${m[1]}/`;
  if ((m = target.match(/^(decisions|sources)\/README\.md$/))) return `/handbook/${m[1]}/`;
  if ((m = target.match(/^(decisions|sources)\/([\w-]+)\.md$/))) return `/handbook/${m[1]}/${m[2]}/`;
  if ((m = target.match(/^brands\/([\w-]+)\/guidelines\.md$/))) return `/guide/${m[1]}/`;
  if ((m = target.match(/^brands\/([\w-]+)\/brief\.md$/))) return `/guide/${m[1]}/brief/`;
  if ((m = target.match(/^brands\/([\w-]+)\/(composition|components|patterns)\/([\w-]+)\.md$/))) return `/guide/${m[1]}/${m[2]}/${m[3]}/`;
  if (target === 'build-a-page.md') return '/build-a-page/';
  if (/^(brands|system)\/.+\.\w+$/.test(target) || target === 'llms.txt') return `/${target}`;
  return `${REPO}/${exists(target) && !/\.\w+$/.test(target) ? 'tree' : 'blob'}/master/${target}`;
}

export default function remarkRepoLinks({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');
  return (tree, file) => {
    const path = relative(ROOT, file.path ?? file.history?.[0] ?? '').replaceAll('\\', '/');
    if (!GUIDE.test(path)) return;
    if (path.endsWith('README.md')) tree.children = tree.children.filter((n, i) => !(n.type === 'heading' && n.depth === 1 && i === tree.children.findIndex((x) => x.type !== 'yaml' && x.type !== 'html')));
    visit(tree, 'link', (node) => {
      if (/^(https?:|mailto:|#)/.test(node.url)) return;
      const [, hash = ''] = node.url.match(/(#.*)$/) ?? [];
      const [target] = repoLinks(path, `](${node.url.replace(/#.*$/, '')})`);
      const to = sitePath(target);
      node.url = (to.startsWith('/') ? prefix + to : to) + hash;
    });
  };
}
