// The moves of those who write the viruses of computers and of those who look for them, one after the other, as told by
// Nachenberg in 1997.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [WIDE, TALL, GAP, STEP] = [262, 56, 76, 84];

export function figure() {
  const scene = new Sheet(
    it`Due colonne di mosse alternate: da un lato copie identiche, copie cifrate, copie che cambiano aspetto ogni volta; dall’altro la ricerca di una sequenza, la ricerca della parte che non cambia, l’osservazione di ciò che il programma fa`,
  );
  const moves = [
    [it`copie identiche`, it`tutte uguali fra loro`],
    [it`una sequenza nota`, it`cercata in ogni programma`],
    [it`un corpo cifrato`, it`diverso in ogni copia`],
    [it`la parte in chiaro`, it`breve e sempre uguale`],
    [it`anche quella diversa`, it`riscritta a ogni copia`],
    [it`si esegue e si osserva`, it`in un calcolatore simulato`],
  ];
  scene.text([WIDE / 2, -16], it`chi scrive`, 'quiet');
  scene.text([WIDE + GAP + WIDE / 2, -16], it`chi cerca`, 'quiet');
  const parts = moves.map(([title, more], i) => {
    const side = i % 2;
    const [x, y] = [side * (WIDE + GAP), i * STEP * 0.62];
    const box = scene.cell([x, y], [WIDE, TALL], '', side ? 'blue' : 'red');
    const words = [scene.text([x + WIDE / 2, y + 23], title), scene.text([x + WIDE / 2, y + 43], more)];
    if (i === moves.length - 1) return [box, ...words];
    const from = side ? [x - 4, y + TALL * 0.7] : [x + WIDE + 4, y + TALL * 0.7];
    const to = side ? [WIDE + 4, y + STEP * 0.62 + 22] : [WIDE + GAP - 4, y + STEP * 0.62 + 22];
    return [box, ...words, scene.arrow(from, to)];
  });
  const steps = [
    it`I primi virus si copiavano senza variazioni. Bastava conoscerne una sequenza e cercarla in ogni programma.`,
    it`Gli autori cifrarono il corpo del virus con una chiave diversa per ogni copia. Rimaneva in chiaro la breve parte che lo decifrava, e gli antivirus cercarono quella.`,
    it`Anche la parte in chiaro cominciò a cambiare. Le sue forme erano tanto numerose che nessun elenco poteva contenerle.`,
    it`La risposta fu di eseguire il programma sospetto in un calcolatore simulato, attendere che si decifrasse da solo e cercare la sequenza a quel punto. Il corpo del virus, che doveva funzionare, era rimasto uguale.`,
  ];
  const SHOWN = [2, 4, 5, 6];
  const show = (k, t) =>
    parts.forEach((list, i) => {
      const before = k ? SHOWN[k - 1] : 0;
      list.forEach((part, j) => {
        // An arrow comes with the move to which it leads.
        const due = j === 3 ? i + 1 : i;
        part.fade(due < before ? 1 : due < SHOWN[k] ? t : 0);
      });
    });
  return { scene, steps, show };
}
