// The long calculations behind the figures of chapter 13: a search that goes on from copies, and detectors that meet a card.

const product = (a, b) =>
  a.map(row => b[0].map((_, j) => row.reduce((sum, value, k) => sum + value * b[k][j], 0)));
/** How fast the largest deviation of an apparatus grows; below zero the apparatus is stable. */
function growth(matrix) {
  const step = 0.005;
  let after = matrix.map((row, i) => row.map((value, j) => (i === j ? 1 : 0) + step * value));
  let [size, time] = [0, step];
  for (let k = 0; k < 17; k++) {
    after = product(after, after);
    const most = Math.max(...after.flat().map(Math.abs));
    after = after.map(row => row.map(value => value / most));
    size = 2 * size + Math.log(most);
    time *= 2;
  }
  return size / time;
}
const COPIES = 10; // copies of an apparatus, each with one connection changed

/** Mean attempts before a stable apparatus with n units, when every search goes on from the best of ten copies. */
export function climb(n, runs, random) {
  const link = () => 2 * (2 * random.share() - 1);
  const below = limit => Math.floor(limit * random.share());
  let attempts = 0;
  for (let run = 0; run < runs; run++) {
    let kept = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (__, j) => (i === j ? -1 : link())),
    );
    attempts++;
    let rate = growth(kept);
    while (rate >= 0) {
      let best = null;
      rate = Infinity;
      for (let k = 0; k < COPIES && rate >= 0; k++) {
        const copy = kept.map(row => [...row]);
        const [i, other] = [below(n), below(n - 1)];
        copy[i][other < i ? other : other + 1] = link();
        const its = growth(copy);
        attempts++;
        if (its < rate) [best, rate] = [copy, its];
      }
      kept = best;
    }
  }
  return attempts / runs;
}

const [BITS, MANY, ROUNDS, EVERY] = [16, 400, 400, 20];
function ones(value) {
  let count = 0;
  for (let rest = value; rest; rest &= rest - 1) count++;
  return count;
}
/** The mean match of the detectors with a card, every twenty rounds; halfway through another card arrives. */
export function detectors({ variety = true, meeting = true, copies = true }, random) {
  const any = () => Math.floor(random.share() * 2 ** BITS);
  let all = Array.from({ length: MANY }, any);
  let card = any();
  const course = [];
  for (let round = 0; round <= ROUNDS; round++) {
    if (round === ROUNDS / 2) card = any();
    const match = detector => BITS - ones(detector ^ card);
    if (round % EVERY === 0) course.push(all.reduce((sum, one) => sum + match(one), 0) / MANY);
    const risk = one => (meeting ? 0.1 * 2 ** ((BITS / 2 - match(one)) / 2) : 0.1);
    const alive = all.filter(one => random.share() >= risk(one));
    const next = [...alive];
    while (next.length < MANY) {
      if (!copies) next.push(any());
      else {
        const parent = alive[Math.floor(random.share() * alive.length)];
        const wrong = variety && random.share() < 0.01 * BITS;
        next.push(wrong ? parent ^ (1 << Math.floor(random.share() * BITS)) : parent);
      }
    }
    all = next;
  }
  return course;
}
