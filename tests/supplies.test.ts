import { expect, test } from 'vitest';
import { hero } from '../src/rules/setup.ts';
import { buy, change, move, piles, sell, snapshot, takeUp, worth } from '../src/rules/supplies.ts';
import { armed, item } from '../src/rules/battle.ts';

const c = (id: string, uses = item(id).uses) => ({ id, uses });
test('things go from bag to bag, and nothing gets lost', () => {
  const a = [c('ironsword'), c('vulnerary')], b = [c('ironlance')], [s, t] = a, l = b[0]!;
  move(a, t!, b); expect(a).toEqual([s]); expect(b).toEqual([l, t]);
  move(a, s!, b, l); expect(a).toEqual([l]); expect(b).toEqual([s, t]);
  move(a, s!, b); expect(a.length + b.length).toBe(3); // it isn't there any more
  move(b, s!, b); expect(b).toEqual([s, t]);
});
test('taking something in hand puts it first', () => { const u = hero('garrick'), j = u.items.find((i) => i.id === 'javelin')!; takeUp(u, j); expect(armed(u)).toBe(j); expect(u.items.length).toBe(hero('garrick').items.length); });
test('buying, selling and taking it back', () => {
  const p = { gold: 500, convoy: [] as { id: string; uses: number }[] }, bag = [c('ironsword', 23)], back = snapshot([bag, p.convoy], p);
  expect(buy(p, 'ironsword', p.convoy)).toBeTruthy(); expect(p.gold).toBe(40); expect(buy(p, 'ironsword', p.convoy)).toBeNull(); expect(p.convoy.length).toBe(1);
  expect(worth(bag[0]!)).toBe(115); sell(p, bag[0]!, bag); expect(p.gold).toBe(155); expect(bag).toEqual([]);
  back(); expect(p.gold).toBe(500); expect(p.convoy).toEqual([]); expect(bag).toEqual([c('ironsword', 23)]);
});
test('what a weapon would change', () => {
  const u = hero('hob'), w = item(armed(u)!); expect(change(u, armed(u)!.id)).toEqual({ atk: 0, spd: 0, bare: false });
  expect(change(u, 'javelin')!.atk).toBe(item('javelin').mt! - w.mt!); expect(change(u, 'ironbow')).toBeNull(); expect(change(u, 'vulnerary')).toBeNull();
  u.items = []; expect(change(u, 'ironlance')!.bare).toBe(true);
});
test('the wagon lies in piles', () => { const p = piles([c('vulnerary'), c('ironsword'), c('vulnerary'), c('ironsword', 3)]); expect(p.map((q) => [q[0]!.id, q[0]!.uses, q.length])).toEqual([['ironsword', 46, 1], ['ironsword', 3, 1], ['vulnerary', 3, 2]]); });
