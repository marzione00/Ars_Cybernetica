// The argument of Cohen: a program that asks the detector about itself, and does the opposite of the answer.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

export function figure() {
  const scene = new Sheet(
    it`Il programma P interroga il verificatore su sé stesso: se la risposta è «virus» non fa nulla, se è «innocuo» si propaga`,
  );
  const size = [150, 46];
  const program = scene.cell([0, 92], size, it`programma P`, 'blue');
  const judge = scene.cell([225, 92], size, it`verificatore D`, 'teal');
  const [yes, no] = [scene.cell([450, 20], size, it`«virus»`), scene.cell([450, 164], size, it`«innocuo»`)];
  const [rest, spread] = [
    scene.text([525, 90], it`P non fa nulla`, 'small quiet'),
    scene.text([525, 234], it`P si propaga`, 'small quiet'),
  ];
  const ask = scene.arrow([154, 115], [221, 115], 'arrow');
  scene.text([188, 104], it`P?`, 'small quiet');
  const toYes = scene.arrow([379, 104], [446, 50], 'arrow');
  const toNo = scene.arrow([379, 126], [446, 180], 'arrow');
  scene.room([0, 250]);
  const steps = [
    it`Si supponga che esista un verificatore D, capace di dire di qualunque programma se sia un virus.`,
    it`Si scrive allora un programma P che, prima di ogni altra cosa, sottopone a D il proprio testo.`,
    it`Se D risponde «virus», P termina senza propagarsi. Un programma che non si propaga non è un virus, e la risposta è sbagliata.`,
    it`Se D risponde «innocuo», P si propaga. La risposta è sbagliata anche in questo caso. Un verificatore che risponda sempre, e sempre esattamente, non può esistere.`,
  ];
  const show = (k, t) => {
    program.colour(k >= 1 ? 'blue lit' : '');
    judge.colour('teal');
    ask.fade(k === 0 ? 0 : k === 1 ? t : 1).colour('blue');
    for (const [part, on] of [
      [yes, k === 2],
      [no, k === 3],
    ])
      part.colour(on && t > 0.4 ? 'red' : '');
    toYes.fade(k === 2 ? t : 0.25).colour(k === 2 ? 'red' : '');
    toNo.fade(k === 3 ? t : 0.25).colour(k === 3 ? 'red' : '');
    rest.colour(k === 2 ? 'red' : '');
    spread.colour(k === 3 ? 'red' : '');
  };
  return { scene, steps, show };
}
