// The search in the lexicon: some words, or an area. The entries are already in the page, and only what does not answer
// is hidden.
import { $, button, el } from '../common/dom.mjs';
import { header } from '../common/header.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { offline } from '../common/offline.mjs';

header();
offline();
/** A text without its accents and capitals, so that «varieta» finds «Varietà». */
const plain = text =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
const entries = [...document.querySelectorAll('.lexicon article')].map(node => ({
  node,
  text: plain(node.textContent),
}));
const place = $('search');
const state = { area: null };
const field = el('input', { type: 'search', id: 'words', autocomplete: 'off', spellcheck: 'false' });
const count = el('p', { class: 'about', role: 'status' });
const areas = JSON.parse(place.dataset.areas).map(([id, name]) =>
  button(name, () => choose(id), { 'aria-pressed': 'false', data: { area: id } }),
);

function show() {
  const words = plain(field.value).split(/\s+/).filter(Boolean);
  let many = 0;
  for (const { node, text } of entries) {
    const found =
      words.every(word => text.includes(word)) && (!state.area || node.dataset.area === state.area);
    node.hidden = !found;
    many += found;
  }
  for (const letter of document.querySelectorAll('.lexicon .letter')) {
    letter.hidden = !letter.querySelector('article:not([hidden])');
    document.querySelector(`.letters a[href="#${letter.querySelector('h2').id}"]`).hidden = letter.hidden;
  }
  count.textContent = many ? it`Voci: ${whole(many)}` : it`Nessuna voce contiene queste parole.`;
  for (const one of areas) one.setAttribute('aria-pressed', String(one.dataset.area === state.area));
}
function choose(area) {
  state.area = state.area === area ? null : area;
  show();
}
/** The entry that the address asks for must be in sight, whatever has been searched before. */
function follow() {
  const asked = document.getElementById(location.hash.slice(1));
  if (!asked?.closest('.lexicon') || !asked.closest('[hidden]')) return;
  field.value = '';
  state.area = null;
  show();
  asked.scrollIntoView();
}
field.addEventListener('input', show);
addEventListener('hashchange', follow);
place.append(
  el('label', { for: 'words' }, it`Parole da cercare`),
  field,
  el('div', { class: 'tools', role: 'group', 'aria-label': it`Campi` }, areas),
  count,
);
show();
document.documentElement.dataset.ready = 'true';
