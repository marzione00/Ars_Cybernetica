// A detector beside a string: the places where they agree, the longest run, and the two rules of the chapter.
import { it } from '../../common/i18n.mjs';
import { equal, runs, written } from '../../system/strings.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { during } from '../engine/space.mjs';

const [L, R, W] = [16, 8, 34];
const STRING = 0b0110100111010110;
const DETECTOR = 0b1100100111011001;

export function figure() {
  const scene = new Sheet(
    it`Una stringa e un rilevatore di sedici bit, sovrapposti; le posizioni uguali sono segnate e otto di esse sono contigue`,
  );
  const [above, below] = [STRING, DETECTOR].map(value => [...written(value, L)]);
  const same = above.map((bit, i) => bit === below[i]);
  // The place where the first run of R equal bits begins, from the left.
  const begin = L - R - Math.floor(Math.log2(runs(STRING, DETECTOR, L, R)));
  const inside = i => i >= begin && i < begin + R;
  scene.text([0, 22], it`stringa`, 'start quiet');
  scene.text([0, 104], it`rilevatore`, 'start quiet');
  const x = 112;
  const first = scene.row([x, 0], above, { w: W - 3 });
  const second = scene.row([x, 82], below, { w: W - 3 });
  const links = same.map((yes, i) =>
    scene.wire(
      [
        [x + i * W + 15, 38],
        [x + i * W + 15, 78],
      ],
      yes ? 'track blue' : 'track',
    ),
  );
  const frame = scene.wire(
    [
      [x + begin * W - 6, -8],
      [x + (begin + R) * W + 3, -8],
      [x + (begin + R) * W + 3, 126],
      [x + begin * W - 6, 126],
      [x + begin * W - 6, -8],
    ],
    'curve amber',
  );
  const verdict = scene.text([x + (L * W) / 2, 160], '', 'large');
  scene.room([0, 176]);
  const total = equal(STRING, DETECTOR, L);
  const steps = [
    it`Due stringhe di sedici bit: in alto quella da esaminare, in basso il rilevatore.`,
    it`Le posizioni che coincidono sono ${total} su ${L}. Una regola che ne chiedesse almeno ${total} riconoscerebbe la stringa.`,
    it`Fra di esse ve ne sono ${R} contigue. Con una soglia di ${R} bit contigui il rilevatore riconosce la stringa.`,
    it`Con una soglia di ${R + 1} la stessa coppia passerebbe inosservata, benché le posizioni uguali siano sempre ${total}.`,
  ];
  const show = (k, t) => {
    same.forEach((yes, i) => {
      const hot = yes && k >= 1 && (k > 1 || t >= i / L);
      const colour = !hot ? '' : k >= 2 && inside(i) ? 'amber' : 'blue';
      first[i].colour(colour);
      second[i].colour(colour);
      links[i].fade(hot ? 1 : 0);
    });
    frame.reveal(k < 2 ? 0 : k === 2 ? t : 1).fade(k >= 2 ? 1 : 0);
    verdict
      .colour(k === 3 ? '' : 'amber')
      .write(k < 2 ? '' : k === 2 ? it`riconosciuta con r = ${R}` : it`ignorata con r = ${R + 1}`);
    verdict.fade(k < 2 ? 0 : during(t, 0.5, 1));
  };
  return { scene, steps, show };
}
