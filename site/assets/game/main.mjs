// «Coabitanti»: the page of the game. The reader governs a species, the other three choose by themselves.
import { $, button, el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { header } from '../common/header.mjs';
import { number, percent, whole } from '../common/numbers.mjs';
import { offline } from '../common/offline.mjs';
import { Air } from './air.mjs';
import { Board, being } from './board.mjs';
import { choose } from './rivals.mjs';
import { SPECIES, TURNS, begin, close, fitness, move, owned, targets, warmth } from './rules.mjs';
import { KINDS, trials } from './trials.mjs';
import { ACTIONS, ENDINGS, ERUPTIONS, PEOPLE } from './words.mjs';

const MATCHES = 100;
const state = { match: null, mine: 0, cares: KINDS.selfish, action: null, places: [], seed: 0, trying: 0 };

const board = new Board(pick);
const air = new Air();
const turn = el('p', { class: 'turn' });
const about = el('p', { class: 'about', role: 'status' });
const log = el('ul', { class: 'log' });
const people = el('ul', { class: 'people' });
const actions = Object.fromEntries(
  Object.entries(ACTIONS).map(([name, { label }]) => [
    name,
    button(label, () => select(name), { 'aria-pressed': 'false' }),
  ]),
);
const confirm = button(it`Concludi il turno`, finish, { class: 'primary' });

// ---- The choice of the reader
function select(action) {
  state.action = action;
  state.places = [];
  refresh();
}
function pick(place) {
  const { places } = state;
  const most = ACTIONS[state.action].choose;
  if (places.includes(place)) state.places = places.filter(one => one !== place);
  else state.places = [...places, place].slice(-most);
  refresh();
}
const enough = () => state.action && (!ACTIONS[state.action].choose || state.places.length > 0);
/** What the reader does, the others in turn, and the end of the turn. */
function finish() {
  if (!enough()) return;
  const { mine, action, places } = state;
  let { match } = state;
  const said = [ACTIONS[action].done(PEOPLE[mine].name)];
  match = move(match, mine, { action, places, toward: warmth(match) - match.best[mine] });
  for (let i = 1; i < SPECIES.length; i++) {
    const species = (mine + i) % SPECIES.length;
    const chosen = choose(match, species, state.cares[species]);
    match = move(match, species, chosen);
    said.push(ACTIONS[chosen.action].done(PEOPLE[species].name));
  }
  const eruption = match.eruptions[match.turn];
  if (eruption) said.push(ERUPTIONS[eruption]);
  const before = PEOPLE.map((_, species) => owned(match, species).length);
  match = close(match);
  PEOPLE.forEach(({ name }, species) => {
    const lost = before[species] - owned(match, species).length;
    if (lost > 0) said.push(it`${name} vive male, e abbandona ${whole(lost)} posti.`);
  });
  if (match.over) said.push(ENDINGS[match.over], ...result(match));
  log.replaceChildren(...said.map(text => el('li', {}, text)));
  Object.assign(state, { match, action: null, places: [] });
  refresh();
}
function result(match) {
  if (match.over !== 'lasted') return [];
  const order = match.scores.map((score, species) => [score, species]).sort(([a], [b]) => b - a);
  const place = order.findIndex(([, species]) => species === state.mine) + 1;
  return [
    it`Prima ${PEOPLE[order[0][1]].name}, con ${number(order[0][0], 0)} punti. ${PEOPLE[state.mine].name} è al posto numero ${whole(place)}.`,
  ];
}

// ---- The page
function person({ name, trade, effect }, species) {
  const { match, mine } = state;
  return el(
    'li',
    { class: species === mine ? 'mine' : null },
    svg('svg', { viewBox: '-14 -14 28 28', width: 34, height: 34, 'aria-hidden': 'true' }, being(species)),
    el(
      'div',
      {},
      el('p', {}, el('strong', {}, name), species === mine ? ` · ${it`governata dal lettore`}` : null),
      el('p', { class: 'trade' }, `${trade} (${effect})`),
      el(
        'p',
        { class: 'state' },
        it`${number(match.scores[species], 0)} punti · ${whole(owned(match, species).length)} posti · preferisce ${number(match.best[species], 0)}° · vive al ${percent(fitness(match, species), 0)}`,
      ),
    ),
  );
}
function refresh() {
  const { match, mine, action, places } = state;
  const offered = action && !match.over ? targets(match, mine, action) : [];
  board.show(match, { offered, chosen: places });
  air.show(match, match.best[mine]);
  people.replaceChildren(...PEOPLE.map(person));
  turn.textContent = match.over
    ? it`Partita conclusa`
    : it`Turno ${whole(match.turn + 1)} di ${whole(TURNS)}`;
  for (const [name, one] of Object.entries(actions)) {
    one.disabled = Boolean(match.over) || (ACTIONS[name].choose > 0 && !targets(match, mine, name).length);
    one.setAttribute('aria-pressed', String(name === action));
  }
  confirm.disabled = Boolean(match.over) || !enough();
  about.textContent = match.over
    ? ENDINGS[match.over]
    : action
      ? ACTIONS[action].about
      : it`Si scelga che cosa fa ${PEOPLE[mine].name} in questo turno.`;
}
function start() {
  state.seed += 1;
  Object.assign(state, { match: begin({ seed: state.seed }), action: null, places: [] });
  log.replaceChildren();
  refresh();
}
/** A menu: options as [value, text]. */
function menu(label, options, change) {
  const field = el(
    'select',
    {},
    options.map(([value, text]) => el('option', { value }, text)),
  );
  field.addEventListener('change', () => change(field.value));
  return el('label', { class: 'menu' }, el('span', {}, label), field);
}

// ---- A hundred matches without a reader
const NAMED = [
  ['selfish', it`Tutte egoiste`],
  ['algae', it`Una sola prudente, Viridia`],
  ['breathers', it`Una sola prudente, Anhela`],
  ['prudent', it`Tutte prudenti`],
];
function experiment(rows) {
  const ask = ++state.trying;
  const cells = NAMED.map(([, label]) => {
    const row = el('tr', {}, el('th', { scope: 'row' }, label), el('td'), ...SPECIES.map(() => el('td')));
    return [row, [...row.querySelectorAll('td')]];
  });
  rows.replaceChildren(...cells.map(([row]) => row));
  const work = NAMED.map(([kind]) => trials(KINDS[kind], MATCHES));
  // A few matches at a time, so that the page goes on answering.
  const step = i => {
    if (ask !== state.trying || i === NAMED.length) return;
    const [, [share, ...scores]] = cells[i];
    let now = null;
    for (let k = 0; k < 5 && (now === null || !now.done); k++) now = work[i].next();
    if (now.done) {
      step(i + 1);
      return;
    }
    share.textContent = percent(now.value.lasted / now.value.done, 0);
    scores.forEach((cell, k) => {
      cell.textContent = number((now.value.scores[k] * MATCHES) / now.value.done, 0);
    });
    setTimeout(() => step(i), 0);
  };
  step(0);
}

header();
offline();
const rows = el('tbody');
$('game').replaceChildren(
  el(
    'div',
    { class: 'tools' },
    menu(
      it`Specie da governare`,
      PEOPLE.map(({ name }, i) => [i, name]),
      value => {
        state.mine = Number(value);
        start();
      },
    ),
    menu(
      it`Le altre`,
      [
        ['selfish', it`egoiste`],
        ['prudent', it`prudenti`],
      ],
      value => {
        state.cares = KINDS[value];
        start();
      },
    ),
    button(it`Nuova isola`, start),
  ),
  el(
    'div',
    { class: 'table-of-game' },
    el('div', { class: 'board-frame' }, board.node),
    el(
      'div',
      { class: 'side' },
      turn,
      air.node,
      el('div', { class: 'tools actions', role: 'group', 'aria-label': it`Azioni` }, Object.values(actions)),
      about,
      confirm,
      el('div', { role: 'log', 'aria-label': it`Che cosa è accaduto` }, log),
    ),
    people,
  ),
  el(
    'section',
    { class: 'trials' },
    el('h2', {}, it`Quando nessuno guarda`),
    el(
      'p',
      {},
      it`Cento isole diverse, governate soltanto dal calcolo. Una specie egoista sceglie ciò che le dà più nel turno seguente. Una prudente considera anche quanto la temperatura si allontana dai venti gradi.`,
    ),
    button(it`Gioca cento partite per ogni caso`, () => experiment(rows)),
    el(
      'div',
      { class: 'wide', tabindex: '0' },
      el(
        'table',
        {},
        el(
          'thead',
          {},
          el(
            'tr',
            {},
            [
              it`Giocatori`,
              it`isole ancora abitabili`,
              ...PEOPLE.map(({ name }) => it`punti di ${name}`),
            ].map(text => el('th', { scope: 'col' }, text)),
          ),
        ),
        rows,
      ),
    ),
  ),
);
start();
document.documentElement.dataset.ready = 'true';
