// The service of an office repeated with many seeds: the measures that the figures of chapter 6 draw.
import { MEMORY, TRIAL, inState, service } from '../../site/assets/system/office.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { randomStrings } from '../../site/assets/system/strings.mjs';

const mean = list => list.reduce((sum, value) => sum + value, 0) / (list.length || 1);

/**
 * rules and traffic complete the office of the chapter; visits is a list of { count, rate, copies }, strangers chosen at
 * random. It gives { trial, kept, mistakes, found, never }: found has the share of discovered arrivals for each group of
 * strangers, never the share of strangers of the first group that are still unknown after 1, 2, 3… arrivals. The first
 * «skip» days are left out.
 */
export function measure(rules = {}, traffic = {}, { days = 400, runs = 60, skip = days / 2 } = {}) {
  const out = { trial: [], kept: [], mistakes: [], found: [], never: [] };
  for (let seed = 1; seed <= runs; seed++) {
    const random = generator(seed);
    const own = randomStrings(60, 16, random);
    const visits = (traffic.visits ?? []).map(({ count, ...more }) => ({
      ...more,
      cards: randomStrings(count, 16, random).filter(card => !own.includes(card)),
    }));
    const watch = service(
      { n: 100, r: 8, trial: 4, life: 14, threshold: 1, places: 0, ...rules },
      { own, length: 16, copies: 0.5, renewal: 0, ...traffic, visits },
      days,
      random,
    );
    const states = watch.states.slice(skip);
    out.trial.push(mean(states.map(one => inState(one, TRIAL) / one.length)));
    out.kept.push(mean(states.map(one => inState(one, MEMORY) / one.length)));
    out.mistakes.push(
      watch.alarms.filter(({ day, own: wrong }) => wrong && day >= skip).length / states.length,
    );
    visits.forEach((_, i) => {
      const list = watch.visits.filter(({ source, day }) => source === i && day >= skip);
      (out.found[i] ??= []).push(...list.map(({ found }) => Number(found)));
      if (!i) follow(list, out.never);
    });
  }
  return {
    trial: mean(out.trial),
    kept: mean(out.kept),
    mistakes: mean(out.mistakes),
    found: out.found.map(mean),
    never: out.never.map(mean),
  };
}
/** For each stranger, after each of its arrivals, whether it is still unknown. */
function follow(list, never) {
  const seen = new Map();
  for (const { card, found } of list) {
    const one = seen.get(card) ?? { times: 0, known: false };
    one.known ||= found;
    (never[one.times] ??= []).push(Number(!one.known));
    one.times++;
    seen.set(card, one);
  }
}
