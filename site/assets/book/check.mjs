// Checks the answer to an exercise by comparing what the two programs do, never how they are written.
//   valori     the values that are shown: with random numbers, their means over many seeds
//   andamento  the course of the states with the same names
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { compile } from '../system/compile.mjs';
import { run, samples } from '../system/run.mjs';

const TIMES = 24; // seeds
const APART = 4; // standard errors within which two means are the same
const ok = { passed: true, message: it`Corretto.` };
const no = message => ({ passed: false, message });

/** For each value that is shown: its label, its mean and the square of the error of the mean. */
function values(program) {
  const times = program.chance ? TIMES : 1;
  const all = samples(program, { times });
  return all[0].map(({ label }, k) => {
    const list = all.map(shown => shown[k].value);
    const mean = list.reduce((sum, value) => sum + value, 0) / times;
    const spread = list.reduce((sum, value) => sum + (value - mean) ** 2, 0) / times;
    return { label, mean, error: spread / times };
  });
}
/** The message of the first rule of the exercise that the text does not respect. */
function broken(text, rules) {
  const code = text.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '');
  const wrong = ({ refuse, demand }) =>
    (refuse && new RegExp(refuse).test(code)) || (demand && !new RegExp(demand).test(code));
  return rules.find(wrong)?.message;
}
export function check(text, { solution, compare: how, rules }) {
  const right = compile(solution);
  try {
    const mine = compile(text); // first of all: it refuses a text without measure
    const message = broken(text, rules);
    if (message) return no(message);
    return how === 'andamento' ? course(mine, right) : compare(values(mine), values(right));
  } catch (error) {
    if (error.name !== 'ProgramError') throw error;
    return no(it`Riga ${error.line}. ` + error.message);
  }
}
function compare(mine, right) {
  if (mine.length !== right.length)
    return no(it`Il programma mostra ${mine.length} valori, mentre ne sono richiesti ${right.length}.`);
  for (const [i, { label, mean, error }] of right.entries()) {
    const apart = Math.abs(mine[i].mean - mean);
    if (apart > APART * Math.sqrt(error + mine[i].error) + 1e-6 * Math.max(1, Math.abs(mean)))
      return no(
        it`«${label}» vale ${number(mine[i].mean, 3)}, mentre il valore richiesto è ${number(mean, 3)}.`,
      );
  }
  return ok;
}
function course(mine, right) {
  const [a, b] = [run(mine), run(right)];
  for (const name of b.names) {
    if (!a.names.includes(name)) return no(it`Nel programma manca lo stato «${name}».`);
    if (a.frames.at(-1).t !== b.frames.at(-1).t)
      return no(it`La durata deve rimanere quella del testo di partenza.`);
    const size = Math.max(...b.frames.map(({ values: at }) => Math.abs(at.get(name))), 1e-9);
    const wrong = b.frames.find(
      ({ values: at }, i) => Math.abs(at.get(name) - a.frames[i].values.get(name)) > 1e-3 * size,
    );
    if (wrong)
      return no(
        it`L’andamento di «${name}» si discosta da quello richiesto a partire da t = ${number(wrong.t, 2)}.`,
      );
  }
  return ok;
}
