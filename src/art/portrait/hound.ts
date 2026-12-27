/** The face of a hunting dog, for the cards. */
import type { Ramp } from '../../gfx/palette.ts';
import { brush, oval, Pen, shape } from './pen.ts';

export function houndFace(coat: Ramp, pale: Ramp, collar: Ramp): HTMLCanvasElement {
  const p = new Pen(),
    ear = (s: 1 | -1) => {
      const x = (v: number) => 80 + s * v;
      p.form(shape(`${x(15)},47 ${x(30)},46 ${x(39)},62 ${x(40)},84 ${x(33)},96 ${x(26)},88 ${x(24)},70`), coat, { t: 2, sh: [2, 3] });
      p.line(
        brush([[x(29), 56] as [number, number], [x(33), 70], [x(32), 86]], (t) => 0.9 * Math.sin(t * 3)),
        coat,
        1,
        0.5,
      );
    };
  // shoulders, neck, collar
  p.form(shape('28,160! 34,132 52,116 80,110 108,116 126,132 132,160!'), coat, { t: 3, sh: [6, 4], li: [3, 4] });
  p.form(shape('66,112 80,108 94,112 98,140 90,160! 70,160! 62,140'), pale, { t: 3, sh: [4, 2] });
  p.form(shape('55,104! 80,114 105,104! 107,116! 80,127 53,116!'), collar, { t: 3, sh: [2, 3], li: [1, 2] });
  p.form(oval(80, 125, 4.6, 5), 'gold', { t: 3, sh: [1.5, 1.5], li: [1, 1] });
  // skull
  p.form(shape('80,38 97,41 108,54 107,72 100,88 90,102 80,105 70,102 60,88 53,72 52,54 63,41'), coat, { t: 3, sh: [4, 4], li: [3, 3] });
  p.fill(shape('80,42 84,54 85,68 80,72 75,68 76,54'), pale, 3);
  // muzzle
  p.form(shape('80,66 90,70 96,82 95,95 87,103 80,105 73,103 65,95 64,82 70,70'), pale, { t: 4, sh: [3, 3], shade: 3 });
  p.form(shape('72,74 80,71 88,74 87,81 80,86 73,81'), 'black', { t: 2, sh: [2, 2], li: [2, 2], light: 4 });
  p.line(
    brush([[80, 86] as [number, number], [80, 92]], () => 0.6),
    'black',
    1,
    0.9,
  );
  p.line(
    brush([[68, 94] as [number, number], [74, 97], [80, 92], [86, 97], [92, 94]], () => 0.5),
    'black',
    1,
    0.9,
  );
  for (const s of [-1, 1]) {
    for (const [x, y] of [
      [9, 88],
      [12, 91],
      [8, 92],
    ] as const)
      p.fill(oval(80 + s * x, y, 0.7, 0.7), 'black', 2);
    // eyes under heavy brows
    p.fill(oval(80 + s * 14.5, 65, 5, 4.4), 'black', 0);
    p.fill(oval(80 + s * 14.2, 65, 3.6, 3.6), 'gold', 2);
    p.fill(oval(80 + s * 14, 65, 2.1, 2.4), 'black', 0);
    p.fill(oval(80 + s * 14 - 1.2, 63.6, 1, 1), 'white', 5);
    p.line(
      brush([[80 + s * 8, 61] as [number, number], [80 + s * 14, 58.5], [80 + s * 21, 62]], (t) => 1.2 * Math.sin(t * 3)),
      coat,
      1,
      0.9,
    );
  }
  ear(-1);
  ear(1);
  return p.done();
}
