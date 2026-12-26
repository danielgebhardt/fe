import { describe, expect, it } from 'vitest';
import { homecoming, repair } from '../src/game/save.ts';
import { trial } from '../src/game/trial.ts';
import { byId, forecast, item } from '../src/rules/battle.ts';
import { hero, start } from '../src/rules/setup.ts';
import { brings, useful } from '../src/rules/tower.ts';
import { FLOORS } from '../src/story/tower.ts';
import { PLACES, byBattle } from '../src/story/route.ts';
import { play } from './sim.ts';
const WAY = ['p0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'],
  game = () => ({ ...trial([...WAY]), slot: 1 });
const ids = (l: { id: string }[]) => l.map((c) => c.id);

describe('the tower', () => {
  it('has a place on the map, and every floor belongs to it', () => {
    const p = PLACES.find((q) => q.floors)!;
    expect(p.floors).toEqual(FLOORS.map((d) => d.id));
    for (const d of FLOORS) {
      expect(byBattle(d.id)).toBe(p);
      expect(d.rule).toBeTruthy();
      expect(d.friendly).toBe(true);
    }
  });
  it('lets people bring only what the sign allows, and never what is for good', () => {
    const u = hero('emeric');
    u.items = ['crest', 'heal', 'ironsword', 'ember', 'vulnerary'].map((id) => ({ id, uses: 9 }));
    u.wexp.staff = 1;
    for (const r of ['far', 'bare', 'turned', 'one'] as const) expect(ids(brings(r, u))).not.toContain('crest');
    expect(ids(brings('bare', u))).not.toContain('vulnerary');
    expect(ids(brings('bare', u))).not.toContain('heal');
    expect(brings('one', u).length).toBe(1);
    const w = hero('wystan');
    w.items = [
      { id: 'ironsword', uses: 5 },
      { id: 'javelin', uses: 5 },
    ];
    expect(ids(brings('far', w))).toEqual(['javelin']);
    w.items.pop();
    expect(useful('far', w)).toBe(false);
  });
  it('sends those along who can do something there', () => {
    const g = game(),
      b = start('t1', g.co, null, 1),
      mine = b.units.filter((u) => u.side === 'player' && !u.lead);
    expect(mine.length).toBe(5);
    for (const u of mine) expect(useful('far', u), u.id).toBe(true);
  });
  it('turns the triangle around, for the forecast and for the blow', () => {
    const g = game(),
      b = start('t3', g.co, null, 1),
      t = byId(b, 'tamsin')!,
      l = b.units.find((u) => u.cls === 'soldier')!;
    t.items = [{ id: 'ironsword', uses: 9 }];
    l.x = t.x + 1;
    l.y = t.y;
    const f = forecast(b, t, t.items[0]!, l);
    expect([f.a.tri, f.d.tri]).toEqual([1, -1]);
    b.rule = undefined;
    const q = forecast(b, t, t.items[0]!, l);
    expect([q.a.tri, q.d.tri]).toEqual([-1, 1]);
    expect(f.a.dmg).toBe(q.a.dmg + 2);
  });
  for (const d of FLOORS)
    it(`gives everything back after ${d.id}, the prize once and experience every time`, () => {
      const g = game(),
        before = new Map(g.co.units.map((u) => [u.id, JSON.stringify(u.items)])),
        wagon = JSON.stringify(g.co.convoy),
        gold = g.co.gold;
      const r = play(d.id, structuredClone(g.co), 7);
      expect(repair({ ...g, battle: structuredClone(r.b) }, 1)!.battle?.id).toBe(d.id);
      for (const u of r.b.units) if (u.side === 'player' && !u.lead && u.id === 'edda') u.hp = 0;
      const { fell } = homecoming(g, r.b);
      expect(fell).toEqual([]);
      expect(g.co.units.length).toBe(before.size);
      for (const u of g.co.units) {
        expect(JSON.stringify(u.items), u.id).toBe(before.get(u.id));
        expect(u.hp).toBe(u.stats.hp);
      }
      expect(g.co.gold).toBe(gold + d.gold!);
      expect(ids(g.co.convoy)).toEqual([...ids(JSON.parse(wagon)), d.prize!.item]);
      expect(item({ id: d.prize!.item, uses: 1 })).toBeTruthy();
      g.done.push(d.id);
      const again = start(d.id, g.co, null, 9),
        h = repair({ ...structuredClone(g), battle: again }, 1)!;
      expect(h.battle?.id).toBe(d.id);
      homecoming(g, again);
      expect(g.co.gold).toBe(gold + d.gold!);
      expect(g.co.convoy.length).toBe(JSON.parse(wagon).length + 1);
    });
  it('is the only thing that can be fought again', () => {
    const g = game();
    expect(repair({ ...g, battle: start('c9', g.co, null) }, 1)!.battle).toBeUndefined();
  });
});
