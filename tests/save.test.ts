import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { fresh, homecoming, repair, type Game } from '../src/game/save.ts';
import { trial } from '../src/game/trial.ts';
import { enemyTurn } from './sim.ts';
import { begin } from '../src/rules/battle.ts';
import { start } from '../src/rules/setup.ts';
import { PLACES, nextOf, open, type Place } from '../src/story/route.ts';

/** what is on the phone after closing the game, and what comes back */
const again = (g: Game) => repair(JSON.parse(JSON.stringify(g)), 1)!;
const plain = (x: unknown) => JSON.parse(JSON.stringify(x)) as unknown;
/** every point of the road a company can stand at on the map, with the side battles won as soon as they open */
const roads = [false, true].flatMap((sides) => {
  const done: string[] = [],
    out: string[][] = [];
  for (let p: Place | undefined = PLACES[0]; p?.battle; p = PLACES.find((q) => q.battle && !done.includes(q.battle) && (sides || !q.side) && open(q, done))) {
    done.push(p.battle);
    out.push([...done]);
  }
  return out;
});
const at = (done: string[]) => {
  const g = { ...trial([...done]), slot: 1 };
  g.co.gold = 1234;
  g.seen = ['x'];
  g.turns = 31;
  g.seconds = 1620;
  return g;
};

describe('a kept game', () => {
  it('knows the whole road', () => {
    expect(roads.some((d) => d.length === PLACES.filter((p) => p.battle).length)).toBe(true);
  });
  for (const done of roads) {
    it(`on the map after ${done.join(', ')} comes back as it was`, () => {
      const g = at(done),
        h = again(g);
      expect(h.next).toBeUndefined();
      expect(h.battle).toBeUndefined();
      expect(plain(h)).toEqual(plain(g));
      expect(plain(again(h))).toEqual(plain(g));
    });
    it(`after ${done.join(', ')} that was sent back into the prologue finds its way to the map`, () => {
      const g = at(done),
        kept = plain(g.co);
      for (const part of ['before', 'after'] as const) {
        const h = again({ ...g, next: { id: 'p0', part, picked: null } });
        expect(h.next).toBeUndefined();
        expect(plain(h.co)).toEqual(kept);
        expect(h.done).toEqual(done);
      }
      const h = again({ ...g, battle: start('p0', g.co, null), picked: null });
      expect(h.battle).toBeUndefined();
      expect(plain(h.co)).toEqual(kept);
      expect(nextOf(h.done)?.id).toBe(nextOf(done)?.id);
    });
    const p = nextOf(done);
    if (!p) continue;
    it(`goes on in the middle of ${p.battle} and before and after it`, () => {
      const g = at(done),
        b = start(p.battle!, g.co, null);
      expect(plain(again({ ...g, battle: b }).battle)).toEqual(plain(b));
      for (const part of ['before', 'after'] as const)
        expect(again({ ...g, next: { id: p.battle!, part, picked: null } }).next).toEqual({ id: p.battle!, part, picked: null });
    });
  }
  it('keeps how the turn began beside the battle, and forgets it when it belongs to another turn or battle', () => {
    const g = at(['p0', 'c1']),
      b = start('c2', g.co, null),
      round = structuredClone(b);
    b.units[0]!.done = true;
    const h = again({ ...g, battle: b, round });
    expect(plain(h.round)).toEqual(plain(round));
    expect(h.battle!.units[0]!.done).toBe(true);
    expect(h.round!.units[0]!.done).toBe(false);
    expect(again({ ...g, battle: { ...b, turn: 2 }, round }).round).toBeUndefined();
    expect(again({ ...g, round }).round).toBeUndefined();
    expect(again({ ...g, battle: b, round: { ...round, units: [] } }).round).toBeUndefined();
    expect(again({ ...g, battle: b }).round).toBeUndefined();
  });
  it('starts a new game with the prologue', () => {
    expect(again(fresh(1, true)).next?.id).toBe('p0');
  });
  it('comes home with the same people even if the prologue was won a second time', () => {
    const g = at(['p0', 'c1']);
    for (const u of g.co.units) u.level = 5;
    const who = g.co.units.map((u) => [u.id, u.level, u.items.map((i) => i.id).join()]);
    homecoming(g, start('p0', g.co, null));
    g.next = { id: 'p0', part: 'after', picked: null };
    const h = again(g);
    expect(h.next).toBeUndefined();
    expect(h.co.units.map((u) => [u.id, u.level, u.items.map((i) => i.id).join()])).toEqual(who);
  });
  it('brings home what a battle promises, and more if everyone got through', () => {
    const won = (lost: number) => {
      const g = at(['p0', 'c1']),
        b = start('c8', g.co, null),
        gold = g.co.gold;
      b.units
        .filter((u) => u.cls === 'cart')
        .forEach((u, i) => {
          if (i < lost) u.hp = 0;
          else u.carriedBy = '*road';
        });
      homecoming(g, b);
      return [g.co.gold - gold, g.seen.includes('all:c8')];
    };
    const [all, one] = [won(0), won(1)];
    expect(all[1]).toBe(true);
    expect(one[1]).toBe(false);
    expect((all[0] as number) - (one[0] as number)).toBe(2000);
    const g = at(['p0', 'c1']),
      b = start('s4', g.co, null);
    b.rows = b.rows.map((r) => r.replace('Q', 'q'));
    homecoming(g, b);
    expect(g.co.convoy.some((c) => c.id === 'clifflance')).toBe(true);
    expect(g.co.convoy.some((c) => c.id === 'bluegem')).toBe(false);
  });
  it('closes a place that is about somebody who is gone', () => {
    const p = PLACES.find((q) => q.who)!;
    expect([open(p, p.needs), open(p, p.needs, [p.who!]), open(p, [...p.needs, p.battle!], [p.who!])]).toEqual([true, false, true]);
  });
  // written by the versions that were live before a new part came: `tests/kept/`, never changed afterwards
  for (const f of readdirSync(new URL('kept/', import.meta.url)))
    it(`opens a game kept by an older version (${f})`, () => {
      const old = JSON.parse(readFileSync(new URL(`kept/${f}`, import.meta.url), 'utf8')) as Game,
        h = repair(structuredClone(old), 1)!;
      expect(h.done).toEqual(old.done);
      expect(h.battle!.units.map((u) => [u.id, u.x, u.y, u.hp, u.done])).toEqual(old.battle!.units.map((u) => [u.id, u.x, u.y, u.hp, u.done]));
      expect(h.battle!.rows).toEqual(old.battle!.rows);
      expect(h.round!.turn).toBe(2);
      begin(h.battle!, 'enemy');
      enemyTurn(h.battle!);
      expect(homecoming(h, h.battle!)).toBeTruthy();
      expect(nextOf([...h.done, h.battle?.id ?? old.battle!.id])).toBeTruthy();
    });
});
