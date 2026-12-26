// The strip above the views: the sliders of the parameters and the instructions of the program, one after the other.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { slider } from './controls.mjs';

const whole = list => list.every(Number.isInteger);
const label = step => (step.kind === 'time' ? it`tempo` : (step.item.name ?? step.item.label));

/** The sliders of a program. «change» receives the name and the value of a parameter. */
export const sliders = (program, change) =>
  program.items
    .filter(item => item.kind === 'param')
    .map(({ name, value, least, most, meaning }) =>
      slider({
        label: meaning ? `${meaning} (${name})` : name,
        min: least,
        max: most,
        step: whole([value, least, most]) && most - least > 1 ? 1 : (most - least) / 200,
        value,
        show: v => number(v, 3),
        change: v => change(name, v),
      }),
    );

/** The instructions in order: { node, mark(at) }. «pick» receives the number of a step. */
export function chain(steps, pick) {
  // The passage of time is one place of the chain, however many steps it takes.
  const seen = steps.filter((step, i) => step.kind !== 'time' || steps[i - 1]?.kind !== 'time');
  const items = seen.map(step => ({
    step,
    control: button(label(step), () => pick(steps.indexOf(step) + 1)),
  }));
  const node = el(
    'ol',
    { class: 'chain', 'aria-label': it`Istruzioni` },
    items.map(({ control }) => el('li', {}, control)),
  );
  const mark = at => {
    const now = steps[at - 1];
    for (const { step, control } of items) {
      const current = now && (step === now || (step.kind === 'time' && now.kind === 'time'));
      control.classList.toggle('done', steps.indexOf(step) < at);
      if (current) control.setAttribute('aria-current', 'step');
      else control.removeAttribute('aria-current');
    }
  };
  return { node, mark };
}
