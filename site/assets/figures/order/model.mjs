// What can be worked out about networks of lamps without following them.

/**
 * The difference between two states after a stroke, when before it was d: a lamp that sees at least one difference
 * answers in another way with probability 2p(1 − p) (Derrida and Pomeau, 1986).
 */
export const after = (d, K, lit = 0.5) => 2 * lit * (1 - lit) * (1 - (1 - d) ** K);
/** The difference at which the strokes no longer change it. */
export function remains(K, lit = 0.5) {
  let d = 0.5;
  for (let i = 0; i < 20000; i++) d = after(d, K, lit);
  return d < 1e-3 ? 0 : d;
}
/** The probability of a lighted answer beyond which a network with K lamps watched is ordered, above one half. */
export const border = K => (K <= 2 ? 0.5 : (1 + Math.sqrt(1 - 2 / K)) / 2);

const choose = (n, k) => (k ? (choose(n - 1, k - 1) * n) / k : 1);
/** The share of lamps that can no longer change after another pass, when before it was f and the rules are unbiased. */
export function frozen(f, K) {
  let sum = 0;
  for (let k = 0; k <= K; k++) sum += choose(K, k) * f ** k * (1 - f) ** (K - k) * 2 ** (1 - 2 ** (K - k));
  return sum;
}
/** Which lamps of a network can no longer change, pass after pass: the number of the pass, or Infinity. */
export function freezing({ watched, rules }) {
  const n = rules.length;
  const [when, value] = [new Array(n).fill(Infinity), new Array(n).fill(null)];
  for (let pass = 0; ; pass++) {
    const now = [];
    for (let i = 0; i < n; i++) {
      if (when[i] < Infinity) continue;
      const answers = rules[i].filter((_, state) =>
        watched[i].every((j, k) => {
          const seen = (state >> (watched[i].length - 1 - k)) & 1;
          return when[j] === Infinity || value[j] === seen;
        }),
      );
      if (new Set(answers).size === 1) now.push([i, answers[0]]);
    }
    if (!now.length) return when;
    for (const [i, answer] of now) [when[i], value[i]] = [pass, answer];
  }
}
