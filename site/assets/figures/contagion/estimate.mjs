// Where the six thousand machines of November 1988 come from: a share that was guessed for one university, applied to the
// whole network (Eichin and Rochlis, 1989).
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const [HERE, EVERYWHERE, GUESS] = [2000, 60000, 0.1];

export function figure() {
  const scene = new Sheet(
    it`Il numero di seimila macchine colpite si ottiene moltiplicando i sessantamila nodi della rete per una quota del dieci per cento indovinata al MIT`,
  );
  const [w, h, left] = [150, 46, 170];
  // Each number passes through the guess: the lines are drawn first, behind the boxes.
  const wires = [40, 170].map(y =>
    scene.wire(
      [
        [left + w, y + h / 2],
        [left + 195, 105 + h / 2],
      ],
      'curve',
    ),
  );
  const ends = [40, 170].map(y =>
    scene.wire(
      [
        [left + 291, 105 + h / 2],
        [left + 340, y + h / 2],
      ],
      'curve',
    ),
  );
  const row = (y, name, number) => [
    scene.text([left - 16, y + 28], name, 'end quiet'),
    scene.cell([left, y], [w, h], whole(number), 'blue'),
  ];
  row(40, it`calcolatori del MIT`, HERE);
  const [far, net] = row(170, it`nodi della rete`, EVERYWHERE);
  const guess = scene.cell([left + 195, 105], [96, h], '10%', 'red');
  const label = scene.text([left + 243, 94], it`quota indovinata`, 'red');
  const small = scene.cell([left + 340, 40], [w, h], whole(HERE * GUESS), '');
  const large = scene.cell([left + 340, 170], [w, h], whole(EVERYWHERE * GUESS), 'amber');
  const press = scene.text([left + 415, 240], it`la cifra dei giornali`, 'amber');
  const steps = [
    it`Nel novembre 1988 il MIT possedeva circa duemila calcolatori collegati alla rete. Quanti fossero stati colpiti, nelle prime ore, nessuno lo aveva contato.`,
    it`Alla domanda dei cronisti fu risposto con una percentuale plausibile, il dieci per cento. Gli autori dell’analisi la definiscono una pura congettura.`,
    it`La rete intera contava circa sessantamila nodi. Applicando ad essi la stessa quota si ottengono seimila macchine, la cifra che fu poi ripetuta come un dato.`,
  ];
  const show = (k, t) => {
    const late = k === 2 ? t : 0;
    for (const part of [guess, label, small, wires[0], ends[0]]) part.fade(k === 0 ? 0 : k === 1 ? t : 1);
    for (const part of [far, net, large, press, wires[1], ends[1]]) part.fade(late);
  };
  return { scene, steps, show };
}
