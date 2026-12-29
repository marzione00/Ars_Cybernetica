// Writes the pages of the site from the manuscripts and the templates of tools/book: node tools/pages.mjs
// Each language is written by a process of its own, because the texts of the code are read once. With --check it only
// says which pages are out of date. After it: tools/verify_release.py --refresh.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { prepare } from './dom.mjs';

const SITE = new URL('../site/', import.meta.url);
const LANGUAGES = ['it', 'en'];
const [asked, language] = process.argv.slice(2);
const checking = asked === '--check';

/** Every file of a language: [path, text]. */
async function pages(lang) {
  prepare(lang);
  const { CHAPTERS } = await import('../site/assets/chapters/chapters.mjs');
  const { homePage } = await import('./pages/home.mjs');
  const { chapterPage } = await import('./pages/chapter.mjs');
  const { forgePage } = await import('./pages/forge.mjs');
  const { creditsPage } = await import('./pages/credits.mjs');
  const { laboratoryPages } = await import('./pages/labs.mjs');
  const { ludusPages } = await import('./pages/ludus.mjs');
  const { cohabitantsPage } = await import('./pages/cohabitants.mjs');
  const { insulaPage } = await import('./pages/insula.mjs');
  const { lexiconPage } = await import('./pages/lexicon.mjs');
  const out = [
    await homePage(),
    forgePage(),
    ...ludusPages(),
    ...laboratoryPages(),
    cohabitantsPage(),
    insulaPage(),
    lexiconPage(),
    creditsPage(),
  ];
  for (const chapter of CHAPTERS) out.push(await chapterPage(chapter));
  if (lang === 'en') out.push(['en/manifest.webmanifest', manifest()]);
  return out;
}
function manifest() {
  const { icons, ...rest } = JSON.parse(readFileSync(new URL('manifest.webmanifest', SITE), 'utf8'));
  const moved = icons.map(icon => ({ ...icon, src: '../' + icon.src }));
  return JSON.stringify({ ...rest, lang: 'en', icons: moved }, null, 2) + '\n';
}
/** A page as it is before tools/verify_release.py writes the fingerprints. */
const bare = text =>
  text
    .replace(/ integrity="[^"]*"/g, '')
    .replace(/": "sha384-[^"]*"/g, '": ""')
    .replace(/'sha256-[^']*'/, "'sha256-'");

if (language) {
  for (const [name, text] of await pages(language)) {
    if (/\b(?:NaN|undefined|Infinity)\b/.test(text)) throw Error(name + ': valore mancante');
    const address = new URL(name, SITE);
    if (checking) {
      let old = '';
      try {
        old = readFileSync(address, 'utf8');
      } catch {
        /* a page that is missing is out of date */
      }
      if (bare(old) === text) continue;
      console.error('Pagina da riscrivere: ' + name);
      process.exitCode = 1;
    } else {
      mkdirSync(dirname(fileURLToPath(address)), { recursive: true });
      writeFileSync(address, text);
    }
  }
} else {
  const mode = checking ? '--check' : '--write';
  for (const lang of LANGUAGES) {
    const { status } = spawnSync(process.execPath, [fileURLToPath(import.meta.url), mode, lang], {
      stdio: 'inherit',
    });
    if (status) process.exitCode = 1;
  }
}
