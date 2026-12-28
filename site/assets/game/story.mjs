// What has happened: the temperature at the end of each turn, the colonies of each species, and the moves in words.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number, whole } from '../common/numbers.mjs';
import { COLDEST, HOTTEST, SPECIES, warmth } from './rules.mjs';
import { TRAIT_WORDS } from './tale.mjs';
import { ACTION_WORDS, ENDINGS, ERUPTIONS, PEOPLE, epidemic, lostAction } from './words.mjs';

const [WIDE, HIGH, LEFT, FOOT] = [290, 84, 26, 16];
const x = (turn, turns) => LEFT + ((WIDE - LEFT - 9) * turn) / turns;
const path = (values, y, turns) =>
  values.length > 1
    ? `M${values.map((v, i) => `${x(i, turns).toFixed(1)} ${y(v).toFixed(1)}`).join('L')}`
    : '';

/** A small chart: the turns along the foot, two values on the side. */
export function chart(label, [low, high], unit) {
  const y = value => HIGH - ((HIGH - 6) * (Math.min(high, Math.max(low, value)) - low)) / (high - low);
  const [lines, marks] = [svg('g'), svg('g')];
  const node = svg(
    'svg',
    { class: 'chart', viewBox: `0 0 ${WIDE} ${HIGH + FOOT}`, role: 'img', 'aria-label': label },
    [low, high].map(value => [
      svg('path', { class: 'level', d: `M${LEFT} ${y(value)}H${WIDE}` }),
      svg('text', { class: 'end', x: LEFT - 4, y: y(value) + 4 }, `${value}${unit}`),
    ]),
    marks,
    lines,
  );
  return {
    node,
    /** list: [values, class]; turns: how many a whole match has. */
    draw(list, turns) {
      const ticks = [0, 1, 2, 3].map(i => Math.round((turns * i) / 3));
      marks.replaceChildren(
        ...ticks.map(turn => svg('text', { x: x(turn, turns), y: HIGH + 13 }, String(turn))),
      );
      lines.replaceChildren(
        ...list.map(([values, name]) => svg('path', { class: `trace ${name}`, d: path(values, y, turns) })),
      );
    },
  };
}
export class Story {
  constructor() {
    this.warmth = chart(it`La temperatura alla fine di ogni turno`, [COLDEST, HOTTEST], '°');
    this.crowds = chart(it`Le colonie di ogni specie alla fine di ogni turno`, [0, 50], '');
    this.list = el('ol', { class: 'log' });
    const title = text => el('h2', {}, text);
    this.node = el(
      'div',
      {},
      title(it`Temperatura`),
      this.warmth.node,
      title(it`Colonie`),
      this.crowds.node,
      title(it`Che cosa è accaduto`),
      this.list,
    );
  }
  show({ records, events, match }) {
    const { turns, present } = match.law;
    this.warmth.draw([[records.map(one => one.warmth), 'heat']], turns);
    this.crowds.draw(
      present.map(species => [records.map(one => one.living[species]), SPECIES[species].name]),
      turns,
    );
    const lines = events.flatMap(told);
    if (match.over) lines.push([ENDINGS[match.over], 'end']);
    this.list.replaceChildren(...lines.reverse().map(([text, kind]) => el('li', { class: kind }, text)));
  }
}
/** What an event of a match is in words: a list of [text, kind]. */
function told(event) {
  const { kind, species, action, to, match, eruption } = event;
  if (kind === 'evolve')
    return [
      [it`${PEOPLE[species].name} acquisisce «${TRAIT_WORDS[to].label}»: ${TRAIT_WORDS[to].about}.`, null],
    ];
  if (kind === 'act')
    return [
      [to === null ? lostAction(species, action) : ACTION_WORDS[action].done(species, to, match), null],
    ];
  const { turn, sick } = match;
  return [
    ...(ERUPTIONS[eruption] ? [[ERUPTIONS[eruption], null]] : []),
    ...(sick ? [[epidemic(sick), 'sick']] : []),
    [it`Fine del turno ${whole(turn)}: ${number(warmth(match), 1)}°.`, 'turn'],
  ];
}
/** The last thing that has happened, in words. */
export const last = ({ events }) => {
  const event = events.at(-1);
  return event
    ? told(event)
        .map(([text]) => text)
        .join(' ')
    : '';
};
/** The species in the order of their points. */
export const ranking = ({ scores, law }) =>
  law.present
    .map(species => [scores[species], species])
    .sort(([a], [b]) => b - a)
    .map(([score, species]) => `${PEOPLE[species].name} ${whole(score)}`)
    .join(', ');
