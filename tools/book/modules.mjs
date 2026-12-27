// The modules that a page loads, found by following the imports. The page names all of them in an import map, where
// tools/verify_release.py writes their fingerprints: the browser refuses a module that has been changed, also when it is
// another module that asks for it.
import { readFileSync } from 'node:fs';

const ASSETS = new URL('../../site/assets/', import.meta.url);
const STATIC = /^(?:import|export)\b[^'";]*?from '(\.[^']+)';/gm;
const FIGURE = /(\w+): \(\) => import\('([^']+)'\)/g;
const text = url => readFileSync(url, 'utf8');

const index = new URL('figures/index.mjs', ASSETS);
const FIGURES = new Map(
  [...text(index).matchAll(FIGURE)].map(([, name, from]) => [name, new URL(from, index)]),
);

/** The paths under assets/ of some scripts and of what they need, with the figures that the page shows. */
function modulesOf(scripts, figures = []) {
  const found = new Set();
  const follow = url => {
    if (found.has(url.href)) return;
    found.add(url.href);
    for (const [, from] of text(url).matchAll(STATIC)) follow(new URL(from, url));
  };
  for (const script of scripts) follow(new URL(script + '.mjs', ASSETS));
  for (const name of figures) follow(FIGURES.get(name));
  return [...found].map(href => href.slice(ASSETS.href.length)).sort();
}
/** The import map of a page, still without fingerprints. root: the way from the page to the root of the site. */
export function importMap(root, scripts, figures) {
  const names = modulesOf(scripts, figures).map(name => [`${root || './'}assets/${name}`, '']);
  return `<script type="importmap">${JSON.stringify({ integrity: Object.fromEntries(names) }, null, 1)}</script>`;
}
