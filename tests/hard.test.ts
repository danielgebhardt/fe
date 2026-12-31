/** Hard mode: the same foes, far hardier. Nothing in the game asks for it yet, and whatever doesn't ask for it must be as it always was. */
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { byId, fight, type Fight } from '../src/rules/battle.ts';
import { canBeHard, chapterOf, hardText, hardy, LESS } from '../src/rules/hard.ts';
import { ITEMS } from '../src/rules/data.ts';
import { arrivals, joined, reads, start } from '../src/rules/setup.ts';
import type { Battle, Unit } from '../src/rules/types.ts';
import { enter, homecoming, repair, reunited, type Game } from '../src/game/save.ts';
import { BATTLES } from '../src/story/battles.ts';
import { WHOLE } from '../src/story/route.ts';
import { FLOORS } from '../src/story/tower.ts';
import { OF_THEIR_OWN, PARTIES, party } from './parties.ts';

vi.setConfig({ testTimeout: 60_000 }); // every battle with every company, on a machine that may be busy
const ALL = [...WHOLE, ...FLOORS.map((f) => f.id)],
  plain = <T>(x: T) => JSON.parse(JSON.stringify(x)) as T,
  game = (id: string, kind = 'plain') => repair(plain(party(id, kind)), 1)!,
  begin = (g: Game, id: string, hard?: boolean) => start(id, { ...reunited(g, id), hard }, null, 3, undefined, g.lost),
  real = (id: string) => repair(JSON.parse(readFileSync(new URL(`real/${id}.json`, import.meta.url), 'utf8')) as Game, 1)!;
/** what somebody has more than usual */
const more = (u: Unit, was: Unit) =>
  Object.fromEntries((Object.keys(u.stats) as (keyof Unit['stats'])[]).filter((k) => u.stats[k] !== was.stats[k]).map((k) => [k, u.stats[k] - was.stats[k]]));

describe('hard mode', () => {
  it('is never on by itself: not in a new battle, not in one that is kept, and not in what a company takes along from a hard one', () => {
    for (const id of ALL) {
      const g = game(id),
        b = enter(g, id, null, 3);
      expect('hard' in b, id).toBe(false);
      expect('hard' in repair(plain({ ...g, battle: b }), 1)!.co, id).toBe(false);
      expect(repair(plain({ ...g, battle: b }), 1)!.battle?.hard, id).toBeFalsy();
      enter(g, id, null, 3, true);
      expect('hard' in g.co, id).toBe(false);
      expect(plain(enter(g, id, null, 3)), id).toEqual(plain(b));
    }
  });
  it('brings the same people to the same places with the same things, and every foe has more of what the page would say, whenever and however they come', () => {
    let foes = 0,
      later = 0,
      friends = 0,
      met = 0,
      kinds = new Set<string>();
    for (const id of ALL)
      for (const kind of ['plain', 'high', 'half', 'alone']) {
        const g = game(id, kind),
          a = begin(g, id),
          b = begin(g, id, true);
        if (!canBeHard(BATTLES[id]!)) {
          expect(plain(b), id).toEqual(plain(a));
          continue;
        }
        expect(b.hard, id).toBe(true);
        for (let t = 0; t < 14; t++) {
          // (somebody who is met on the way comes along as well)
          if (t === 1 && BATTLES[id]!.finds) for (const q of [a, b]) met += +!!reads(q);
          const now = b.units.filter((u) => u.side !== 'player');
          expect(
            now.map((u) => u.id),
            `${id} ${t}`,
          ).toEqual(a.units.filter((u) => u.side !== 'player').map((u) => u.id));
          for (const u of b.units) {
            const was = byId(a, u.id)!,
              where = `${id} ${kind} turn ${t}: ${u.id}`;
            expect([u.level, u.items, u.notches, u.hp], where).toEqual([was.level, was.items, was.notches, u.stats.hp]);
            if (
              (u.side === 'player' && !(u.guest && BATTLES[id]!.along?.[u.id])) ||
              u.iron ||
              (u.side === 'enemy' && u.level && g.co.units.concat(g.away).some((v) => v.id === u.id))
            ) {
              expect(more(u, was), where).toEqual({});
              continue;
            }
            const asleep = !!u.march,
              own = u.side === 'enemy' && !!Object.values(BATTLES[id]!.foes).find((f) => f.hero === u.id);
            expect(more(u, was), where).toEqual(asleep || own ? {} : Object.fromEntries(Object.entries(hardy(id)).filter(([, n]) => n)));
            if (/o\d+$/.test(u.id)) kinds.add('corner');
            if (u.guest && BATTLES[id]!.aid?.who.some((q) => q[0] === u.id)) kinds.add('aid');
            if (u.side === 'enemy') foes++;
            else friends++;
            if (t) later++;
          }
          a.turn++;
          b.turn++;
          for (const q of [a, b]) q.units = q.units.filter((u) => u.side === 'player');
          for (const side of ['enemy', 'player'] as const) for (const q of [a, b]) arrivals(q, side, reunited(g, id));
        }
      }
    expect(foes).toBeGreaterThan(2000);
    expect(later).toBeGreaterThan(500);
    expect(friends).toBeGreaterThan(20);
    expect(met).toBeGreaterThan(1);
    // (these come only to a company that is short of people)
    expect([...kinds].sort()).toEqual(['aid', 'corner']);
  });
  it('asks more from chapter to chapter, and what is said about it is what they have', () => {
    const story = ALL.filter((id) => id.startsWith('c') && !LESS[id]);
    for (const k of ['hp', 'pow', 'def', 'res'] as const) {
      const l = story.map((id) => hardy(id)[k]);
      expect(l, k).toEqual([...l].sort((p, q) => p - q));
      expect(l[0], k).toBeGreaterThan(0);
    }
    for (const id of ALL) {
      expect(chapterOf(id), id).toBeLessThanOrEqual(26);
      const { hp, pow, skl, def, res } = hardy(id);
      expect(def).toBe(res);
      expect(hardText(id).match(/\d+/g)!.map(Number), id).toEqual([hp, def, pow, skl].filter((n) => n));
    }
    expect([chapterOf('p0'), chapterOf('c9'), chapterOf('s14'), chapterOf('t1'), chapterOf('t5'), chapterOf('t12')]).toEqual([0, 9, 21, 10, 16, 22]);
  });
  it('stays with a battle that is closed and opened again, and with whoever arrives after that', () => {
    for (const id of ALL.filter((q) => canBeHard(BATTLES[q]!))) {
      const g = game(id);
      g.battle = begin(g, id, true);
      const h = repair(plain(g), 1)!;
      expect(h.battle!.hard, id).toBe(true);
      expect(
        h.battle!.units.map((u) => u.stats),
        id,
      ).toEqual(g.battle.units.map((u) => u.stats));
      for (const no of [1, 'yes', null]) {
        const k = plain(g);
        (k.battle as { hard: unknown }).hard = no;
        expect(repair(k, 1)!.battle!.hard, id).toBeFalsy();
      }
    }
  });
  it('stays when the battle is begun anew: with the way back to its beginning, and with a defeat', () => {
    const g = { ...game('c17'), battle: undefined };
    for (const hard of [true, undefined, 'yes', 1])
      for (const k of ['next', 'defeat'] as const) {
        const q = { ...plain(g), next: undefined, defeat: undefined, [k]: { id: 'c17', part: 'before', picked: null, hard } };
        expect(repair(plain(q), 1)![k]!.hard, `${k} ${hard}`).toBe(hard === true ? true : undefined);
      }
    // a battle that was kept lost is a defeat, and a hard one is still a hard one
    for (const hard of [true, undefined]) {
      const b = begin(game('c17'), 'c17', hard);
      b.units.find((u) => u.lead)!.hp = 0;
      expect(repair(plain({ ...g, battle: b }), 1)!.defeat, String(hard)).toMatchObject({ id: 'c17', ...(hard && { hard }) });
    }
  });
  it('costs nobody a game or a number when the mark of it is damaged', () => {
    for (const braced of [7, true, {}, [], null, 'c17', 'nonsense']) {
      const g = game('c17');
      const was = plain(g.co.units.map((u) => u.stats));
      (g.co.units[1] as { braced: unknown }).braced = braced;
      g.battle = begin(game('c17'), 'c17');
      const stats = plain(g.battle.units.map((u) => u.stats));
      for (const u of g.battle.units) (u as { braced: unknown }).braced = braced;
      const h = repair(plain(g), 1)!;
      expect(h.co.units.map((u) => u.stats)).toEqual(was);
      expect(h.battle!.units.map((u) => u.stats)).toEqual(stats);
      expect([...h.co.units, ...h.battle!.units].some((u) => 'braced' in u)).toBe(false);
    }
  });
  it('is gone from everybody who comes along or comes home', () => {
    let n = 0;
    for (const id of ALL.filter((q) => canBeHard(BATTLES[q]!)))
      for (const kind of Object.keys(PARTIES)) {
        const g = game(id, kind),
          a = begin(g, id),
          b = begin(g, id, true);
        for (const u of b.units.filter((q) => q.braced)) {
          n++;
          joined(u);
          joined(byId(a, u.id)!);
          expect(plain(u), `${id} ${u.id}`).toEqual(plain(byId(a, u.id)));
        }
        homecoming(g, b);
        for (const u of [...g.co.units, ...g.away])
          expect(
            Object.entries(u).filter(([k, v]) => v !== undefined && !OF_THEIR_OWN.has(k)),
            `${id} ${kind} ${u.id}`,
          ).toEqual([]);
      }
    expect(n).toBeGreaterThan(5);
  });
  it('teaches half as much for a fight that the foe is still standing after, and as much as ever for bringing one down', () => {
    const bout = (hard: boolean, hp: number): Fight => {
        const b: Battle = { ...begin(real('c17'), 'c17'), ...(hard && { hard }) },
          u = b.units.find((q) => q.side === 'player' && q.level < 19 && ITEMS[q.items[0]?.id ?? '']?.range?.[0] === 1)!,
          v = b.units.find((q) => q.side === 'enemy' && !q.boss && !q.sworn)!;
        Object.assign(v, { hp, x: u.x + 1, y: u.y });
        v.stats.hp = 600;
        v.stats.spd = v.stats.def = v.stats.lck = 0;
        u.stats.skl = 90;
        return fight(b, u, u.items[0]!, v);
      },
      learned = (hp: number) => [false, true].map((hard) => bout(hard, hp)).map((f) => ({ n: f.exp[0]!.n, dead: f.dead.length }));
    const [some, half] = learned(600),
      [all, too] = learned(1);
    expect([some!.dead, half!.dead, all!.dead, too!.dead]).toEqual([0, 0, 1, 1]);
    expect(some!.n).toBeGreaterThan(3);
    expect(half!.n).toBe(Math.ceil(some!.n / 2));
    expect(too!.n).toBe(all!.n);
    expect(all!.n).toBeGreaterThan(some!.n);
  });
});
