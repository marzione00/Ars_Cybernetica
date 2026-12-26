// The page of a chapter. The text, the figures and the programs are already there: here the figures begin to move, the
// benches work, and the reader chooses how much of the calculations to open.
import { $ } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { offline } from '../common/offline.mjs';
import { themeButton } from '../common/theme-button.mjs';
import { drawn } from '../figures/index.mjs';
import { Player } from '../figures/engine/player.mjs';
import { Machine } from '../machine/machine.mjs';

const all = (selector, node = document) => [...node.querySelectorAll(selector)];
const NOTES = {
  1: it`Restano aperti il racconto, le figure e i banchi.`,
  2: it`Si aprono anche i calcoli.`,
  3: it`Si aprono i calcoli e le dimostrazioni.`,
};
const narrow = matchMedia('(max-width: 900px)');
const remembered = {
  get: () => {
    try {
      return localStorage.getItem('cybernetica-livello');
    } catch {
      return null;
    }
  },
  set: value => {
    try {
      localStorage.setItem('cybernetica-livello', value);
    } catch {
      /* the choice lasts until the page is closed */
    }
  },
};

/** Something that is prepared when it comes near the part of the page that is seen. */
const near = new IntersectionObserver(
  entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      near.unobserve(target);
      if (target.dataset.figure) move(target);
      else work(target);
    }
  },
  { rootMargin: '600px' },
);
async function move(place) {
  const figure = await drawn(place.dataset.figure);
  if (!figure.steps) return;
  const { node } = new Player(figure, place.querySelector('figcaption'));
  node.id = place.id;
  place.replaceWith(node);
}
function work(place) {
  const machine = new Machine();
  machine.load(place.querySelector('.explained').dataset.program, place.dataset.view);
  place.querySelector('.still').replaceWith(machine.node);
}

const sections = all('article > section');
const links = all('.index a');
const other = $('tongue');
const STAY = 1200; // milliseconds
let place = null;
let staying = 0;
function follow() {
  const root = document.documentElement;
  const end = scrollY + innerHeight >= root.scrollHeight - 3;
  const passed = sections.filter(one => one.getBoundingClientRect().top <= 120);
  const current = (end ? sections : passed).at(-1) ?? sections[0];
  for (const link of links) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  // The other language opens at the section where the reader has stayed, even after going back up to the link.
  if (current !== place) {
    place = current;
    clearTimeout(staying);
    staying = setTimeout(
      () => (other.hash = place === sections[0] && scrollY < 200 ? other.hash : place.id),
      STAY,
    );
  }
  $('progress').style.transform =
    `scaleX(${Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight))})`;
}
/** Opens the calculations up to a level, without moving the line that is being read. */
function depth(level) {
  const here = sections.filter(one => one.getBoundingClientRect().top <= 120).at(-1);
  const top = here?.getBoundingClientRect().top;
  for (const box of all('details[data-depth]')) box.open = Number(box.dataset.depth) <= level;
  $('depth-note').textContent = NOTES[level];
  if (here) scrollBy(0, here.getBoundingClientRect().top - top);
  follow();
}
function exercises() {
  for (const hint of all('.hint')) {
    const list = hint.closest('.exercise').querySelectorAll('.hints li');
    hint.hidden = false;
    for (const one of list) one.hidden = true;
    hint.addEventListener('click', () => {
      const next = [...list].find(one => one.hidden);
      if (next) next.hidden = false;
      hint.disabled = ![...list].some(one => one.hidden);
    });
  }
}
let closed = [];
let dark = false;
function connect() {
  themeButton($('theme'));
  const choice = $('depth');
  choice.value = remembered.get() ?? '2';
  if (!choice.value) choice.value = '2';
  choice.addEventListener('change', () => {
    remembered.set(choice.value);
    depth(Number(choice.value));
  });
  depth(Number(choice.value));
  const index = $('index');
  const fold = () => (index.open = !narrow.matches);
  fold();
  narrow.addEventListener('change', fold);
  for (const link of links) link.addEventListener('click', () => narrow.matches && (index.open = false));
  $('print').addEventListener('click', () => print());
  addEventListener('beforeprint', () => {
    closed = all('article details:not([open])');
    for (const one of closed) one.open = true;
    // Paper is white.
    dark = document.documentElement.dataset.theme !== 'chiaro';
    if (dark) document.documentElement.dataset.theme = 'chiaro';
  });
  addEventListener('afterprint', () => {
    for (const one of closed) one.open = false;
    closed = [];
    if (dark) delete document.documentElement.dataset.theme;
  });
  addEventListener('scroll', follow, { passive: true });
  addEventListener('resize', follow);
  exercises();
  for (const place of all('[data-figure], .bench')) near.observe(place);
  follow();
}
connect();
document.documentElement.dataset.ready = 'true';
// Who follows a link to a section finds it in its place, after the calculations have been opened.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
await offline();
