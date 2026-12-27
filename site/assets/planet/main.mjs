// «Costruisci un pianeta»: the choices of the reader, the story that follows from them, the planets already built.
import { $, button, el, still } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { header } from '../common/header.mjs';
import { number } from '../common/numbers.mjs';
import { offline } from '../common/offline.mjs';
import { plot } from '../figures/contagion/plot.mjs';
import { Sheet } from '../figures/engine/sheet.mjs';
import { slider } from '../machine/controls.mjs';
import { Globe } from './globe.mjs';
import { AGE, COLD, HOT, NOW, story } from './model.mjs';
import { verdict } from './verdict.mjs';

const LASTS = 9000; // milliseconds of the whole story
const [LOW, HIGH] = [-60, 90];
const KEPT = 6; // planets in the table
const FIRST = { volcanoes: 1, rocks: 1, ice: true, daisies: false, microbes: false, accidents: 0, seed: 1 };
const MODELS = [
  [it`Senza vulcani`, { volcanoes: 0 }],
  [it`Senza rocce`, { rocks: 0 }],
  [it`Vulcani e rocce`, {}],
  [it`Con i microbi`, { microbes: true }],
  [it`Microbi e più vulcani`, { microbes: true, volcanoes: 2 }],
  [it`Tutto, con gli accidenti`, { microbes: true, daisies: true, volcanoes: 2, accidents: 2 }],
];
const thousands = millions => number(millions / 1000, 2);

/** The temperature of the whole story, drawn while it passes. */
function chart() {
  const scene = new Sheet(
    it`La temperatura del pianeta dalla nascita della stella; una fascia indica i valori ai quali è abitabile`,
  );
  const at = plot(
    scene,
    {
      x: [0, AGE / 1000, it`miliardi di anni dalla nascita della stella`],
      y: [LOW, HIGH, it`temperatura media, in gradi`],
      height: 220,
    },
    {
      x: [0, 1, 2, 3, 4, 5, 6].map(v => [v, number(v)]),
      y: [-60, -30, 0, 30, 60, 90].map(v => [v, number(v)]),
    },
  );
  const [end, now] = [AGE / 1000, NOW / 1000];
  scene.tile([at([0, COLD]), at([end, COLD]), at([end, HOT]), at([0, HOT])], 'habitable');
  scene.wire([at([now, LOW]), at([now, HIGH])], 'track dashed');
  scene.text([at([now, 0])[0] - 6, 14], it`oggi`, 'end quiet');
  const line = scene.wire([at([0, 0]), at([0.001, 0])], 'curve blue');
  const place = ({ time, warmth }) => at([time / 1000, Math.max(LOW, Math.min(HIGH, warmth))]);
  return { node: scene.frame(), draw: moments => line.draw(moments.map(place)) };
}

const choice = { ...FIRST };
const globe = new Globe();
const course = chart();
const said = el('p', { class: 'verdict', role: 'status' });
const clock = el('p', { class: 'clock' });
const rows = el('tbody');
let frame = 0;

const amount = value => number(value, 2);
const sliders = {
  volcanoes: [it`Vulcani, rispetto alla Terra`, 0, 4, 0.25, amount],
  rocks: [it`Rocce esposte alla pioggia`, 0, 2, 0.25, amount],
  accidents: [it`Accidenti`, 0, 3, 0.5, amount],
};
const boxes = {
  ice: it`Il ghiaccio rimanda la luce`,
  microbes: it`Microbi che consumano le rocce`,
  daisies: it`Margherite chiare e scure`,
};
const controls = {};
for (const [name, [label, min, max, step, show]] of Object.entries(sliders))
  controls[name] = slider({
    label,
    min,
    max,
    step,
    show,
    value: choice[name],
    change: value => {
      choice[name] = value;
    },
  });
for (const [name, label] of Object.entries(boxes)) {
  const field = el('input', { type: 'checkbox', checked: choice[name] });
  field.addEventListener('change', () => {
    choice[name] = field.checked;
  });
  controls[name] = el('label', { class: 'check' }, field, el('span', {}, label));
  controls[name].write = value => {
    field.checked = value;
  };
}
function take(values) {
  Object.assign(choice, FIRST, values);
  for (const [name, control] of Object.entries(controls)) control.write(choice[name]);
  run();
}

/** The living of a planet, for the table. */
const living = ({ microbes, daisies }) =>
  [microbes && it`microbi`, daisies && it`margherite`].filter(Boolean).join(', ') || it`nessuno`;
function record({ habitable }) {
  const cells = [amount(choice.volcanoes), amount(choice.rocks), living(choice), amount(choice.accidents)];
  rows.prepend(
    el(
      'tr',
      {},
      cells.map(text => el('td', {}, text)),
      el('th', { scope: 'row' }, thousands(habitable)),
    ),
  );
  while (rows.children.length > KEPT) rows.lastChild.remove();
}
function show(told, count) {
  const { moments } = told;
  const moment = moments[count];
  globe.show(moment, choice.volcanoes);
  course.draw(moments.slice(0, count + 1).concat(count ? [] : [moments[1]]));
  clock.textContent = it`${thousands(moment.time)} miliardi di anni · ${number(moment.warmth, 0)} gradi`;
}
/** Tells the story from the beginning. */
function run() {
  cancelAnimationFrame(frame);
  const told = story(choice);
  const last = told.moments.length - 1;
  const finish = () => {
    show(told, last);
    said.textContent = verdict(choice, told);
    record(told);
  };
  said.textContent = '';
  globe.node.scrollIntoView({ block: 'nearest' }); // on a phone the planet stands below its choices
  if (still()) {
    finish();
    return;
  }
  const from = performance.now();
  const draw = now => {
    const share = Math.max(0, (now - from) / LASTS);
    if (share >= 1) {
      finish();
      return;
    }
    show(told, Math.floor(share * last));
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
}

header();
offline();
$('planet').replaceChildren(
  el(
    'div',
    { class: 'choices-of-planet' },
    el(
      'div',
      { class: 'models', role: 'group', 'aria-label': it`Pianeti già pronti` },
      MODELS.map(([label, values]) => button(label, () => take(values), { class: 'quiet' })),
    ),
    Object.values(controls),
    el(
      'div',
      { class: 'tools' },
      button(it`Comincia la storia`, run, { class: 'primary' }),
      button(it`Altri accidenti`, () => {
        choice.seed += 1;
        run();
      }),
    ),
  ),
  el(
    'div',
    { class: 'sky' },
    globe.node,
    clock,
    el('div', { class: 'stage', tabindex: '0' }, course.node),
    said,
  ),
  el(
    'div',
    { class: 'wide', tabindex: '0' },
    el(
      'table',
      {},
      el('caption', {}, it`Gli ultimi pianeti costruiti`),
      el(
        'thead',
        {},
        el(
          'tr',
          {},
          [it`vulcani`, it`rocce`, it`viventi`, it`accidenti`, it`miliardi di anni abitabili, su sei`].map(
            text => el('th', { scope: 'col' }, text),
          ),
        ),
      ),
      rows,
    ),
  ),
);
show(story(choice), 0);
document.documentElement.dataset.ready = 'true';
