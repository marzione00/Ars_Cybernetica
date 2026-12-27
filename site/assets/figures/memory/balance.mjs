// The office in its steady state, by the theory: how many detectors are on trial and how many false alarms they give,
// when every card of the island passes in a copies a day, independently of the others.
const CARDS = 60;
const MATCH = 5 / 256; // the probability that two cards of 16 places have 8 equal places in a row
const MOST = 40; // cards of the island that a detector may recognise: more than these are never met

/** The probability of k events when their mean is known. */
export function poisson(k, mean) {
  let p = Math.exp(-mean);
  for (let i = 1; i <= k; i++) p *= mean / i;
  return p;
}
/** The probability of at least k events. */
export const atLeast = (k, mean) =>
  1 - Array.from({ length: k }, (_, i) => poisson(i, mean)).reduce((sum, p) => sum + p, 0);

/** { trial, mistakes, passed }: the share on trial, the false alarms in a day, the share of candidates that pass. */
export function steady({ n = 100, trial = 4, life = 14, threshold = 1, copies = 0.5 } = {}) {
  const known = CARDS * MATCH; // cards of the island that a candidate recognises, on average
  const alive = day => Math.exp(-known * (1 - Math.exp(-copies * day)));
  const passed = alive(trial);
  // The days on trial of the candidates that follow one another in a place, until one passes.
  const wait = Array.from({ length: trial }, (_, day) => alive(day)).reduce((sum, p) => sum + p, 0) / passed;
  // Of the cards that it recognises, a detector on duty has met none during the trial.
  const missed = known * Math.exp(-copies * trial);
  let [duty, wrong] = [0, 0];
  for (let k = 0; k <= MOST; k++) {
    const alarm = k ? atLeast(threshold, copies * k) : 0;
    const end = alarm + (1 - alarm) / life;
    duty += poisson(k, missed) / end;
    wrong += (poisson(k, missed) * alarm) / end;
  }
  const turn = n / (wait + duty); // detectors that enter into service in a day
  return { trial: wait / (wait + duty), mistakes: turn * wrong, passed };
}
