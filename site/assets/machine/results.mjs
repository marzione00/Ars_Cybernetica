// The values that a program shows, one row for each. A share is also drawn as a bar.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number, whole } from '../common/numbers.mjs';

export const figure = value => (Number.isInteger(value) ? whole(value) : number(value, 4));

/** The bar of a share, with its spread when the program has been repeated. */
const bar = (value, least, most) =>
  svg(
    'svg',
    { class: 'bar', viewBox: '0 0 100 6', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
    svg('rect', { class: 'track', width: 100, height: 6 }),
    svg('rect', { class: 'exact', width: 100 * value, height: 6 }),
    most > least &&
      svg('rect', { class: 'spread', x: 100 * least, width: 100 * (most - least), y: 2, height: 2 }),
  );

/** rows: { label, share, mean, least, most }; a row that has not been reached yet is only a name. */
export const table = (rows, caption) =>
  el(
    'table',
    { class: 'results' },
    el('caption', {}, caption),
    el(
      'tbody',
      {},
      rows.map(({ label, share, mean, least, most, waiting }) =>
        el(
          'tr',
          { class: waiting ? 'waiting' : null },
          el('th', { scope: 'row' }, label),
          el(
            'td',
            { class: 'value' },
            waiting ? '…' : figure(mean),
            !waiting && most > least
              ? el('small', {}, ' ' + it`da ${figure(least)} a ${figure(most)}`)
              : null,
          ),
          el('td', { class: 'share' }, share && !waiting ? bar(mean, least, most) : null),
        ),
      ),
    ),
  );
