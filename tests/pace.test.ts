/** Foes who keep up with a company that is ahead of the story, and people who join late. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { think } from '../src/rules/ai.ts';
import { byId, dist, foes, reach, unkey } from '../src/rules/battle.ts';
import { ahead, behind, best, harden, HARD, might, MOST_AHEAD, PACE, rank, STEP } from '../src/rules/pace.ts';
import { CLASSES } from '../src/rules/data.ts';
import { arrivals, few, hero, joined, returning, start, type Company } from '../src/rules/setup.ts';
import type { Battle, Unit } from '../src/rules/types.ts';
import { arrive, fresh, homecoming, repair, reunited, welcome, type Game } from '../src/game/save.ts';
import { advice } from '../src/ui/advice.ts';
import { BATTLES } from '../src/story/battles.ts';
import { CAST } from '../src/story/cast.ts';
import { WHOLE } from '../src/story/route.ts';
import { FLOORS } from '../src/story/tower.ts';
import { CASES, party } from './parties.ts';

/** a company that is so many steps ahead of what the story expects at a battle */
function strong(id: string, steps: number, ids = Object.keys(CAST)): Company {
  const co: Company = { units: ids.map(returning), bonds: {}, ranks: {}, gold: 0, convoy: [], casual: false },
    want = (PACE[id]?.[0] ?? 100) + steps * STEP;
  for (const u of co.units) u.stats.skl += want - might(u); // (only the sum counts)
  return co;
}
const theirs = (us: Unit[]) => us.filter((u) => u.side === 'enemy');

describe('foes who keep up', () => {
  const late = [...WHOLE.slice(WHOLE.indexOf('c10')), ...FLOORS.slice(4).map((f) => f.id)];
  it('every battle from chapter 10 on says where the story expects a company, and later ones expect more', () => {
    for (const id of late) expect(!!PACE[id], id).toBe(!BATTLES[id]!.guests && BATTLES[id]!.rule !== 'mirror');
    for (const id of Object.keys(PACE)) expect(late, id).toContain(id);
    const chapters = late.filter((id) => id.startsWith('c')).map((id) => PACE[id]![0]);
    expect(chapters).toEqual([...chapters].sort((p, q) => p - q));
  });
  it('the companies from whole games that the browser check plays with are ahead, or it would never see a foe who has grown', () => {
    const ids = CASES.filter((c) => c.split(':')[1] === 'real').map((c) => c.split(':')[0]!);
    expect(ids.length).toBeGreaterThan(2);
    for (const id of ids) {
      const g = repair(JSON.parse(readFileSync(new URL(`real/${id}.json`, import.meta.url), 'utf8')), 1)!;
      expect(start(id, reunited(g, id), null, 1, undefined, g.lost).ahead, id).toBeGreaterThan(1);
    }
  });
  it('nothing changes for a company that is where the story expects it, one that is behind, one that has lost many, or a made-up one', () => {
    for (const id of Object.keys(PACE)) {
      expect(start(id, strong(id, 0), null, 1).ahead, id).toBeUndefined();
      expect(start(id, strong(id, -5), null, 1).ahead, id).toBeUndefined();
      expect(ahead(id, strong(id, 4).units), id).toBeGreaterThan(0);
      expect(start(id, { ...strong(id, 4), even: true }, null, 1).ahead, id).toBeUndefined();
      const few = ['tamsin', 'edda', 'hob', 'emeric', 'rhosyn'];
      expect(
        start(
          id,
          strong(id, 4, few),
          null,
          1,
          undefined,
          Object.keys(CAST).filter((h) => !few.includes(h)),
        ).ahead,
        id,
      ).toBeUndefined();
    }
  });
  it("all of them are better by the same steps, whenever and however they come, and so are people of nobody's side who may have to be protected, and guests, but nobody of the company", () => {
    let later = 0,
      friends = 0;
    for (const id of Object.keys(PACE)) {
      const co = strong(id, 4),
        a = start(id, co, null, 1),
        b = start(id, { ...co, even: true }, null, 1),
        n = a.ahead!,
        // (whoever can be won over from the other side is who they are; one who has to be protected gets it for this battle)
        people = new Set(
          Object.values(BATTLES[id]!.foes)
            .filter((f) => f.side !== 'ally')
            .map((f) => f.hero),
        );
      expect(n, id).toBe(Math.min(MOST_AHEAD, Math.round(4 * (PACE[id]![1] ?? 1))));
      const same = (p: Unit[], q: Unit[], when: string) => {
        expect(p.map((u) => u.id)).toEqual(q.map((u) => u.id));
        for (const [i, u] of p.entries()) {
          const v = structuredClone(q[i]!),
            own = (v.side === 'player' && !v.guest) || v.iron || people.has(v.id) || v.march;
          expect(u.stats, `${id} ${when} ${u.id}`).toEqual((own ? v : harden(v, n)).stats);
          if (!own) expect(u.hp).toBe(u.stats.hp);
          if (!own) expect(u.stats.hp - q[i]!.stats.hp, `${id} ${u.id}`).toBe(2 * n);
          if (!own && u.side === 'ally') friends++;
        }
      };
      same(a.units, b.units, 'at the start');
      for (const q of [a, b]) q.read = 1;
      for (let t = 1; t < 14; t++) {
        for (const q of [a, b]) q.turn = t;
        const come = (q: Battle) => arrivals(q, 'enemy').flatMap((w) => w.units);
        const [p, q] = [come(a), come(b)];
        later += theirs(p).length;
        same(p, q, `on turn ${t}`);
      }
    }
    expect(later).toBeGreaterThan(100);
    expect(friends).toBeGreaterThan(20);
  });
  it('a kept battle goes on with the foes it began with', () => {
    const g = party('c17', 'plain');
    g.co.even = undefined;
    for (const u of g.co.units) u.stats.skl += PACE.c17![0] + 3 * STEP - might(u);
    g.battle = start('c17', g.co, null, 1);
    g.next = undefined;
    expect(g.battle.ahead).toBe(3);
    const opened = (q: Game) => repair(JSON.parse(JSON.stringify(q)), 1)!.battle!;
    expect(opened(g).ahead).toBe(3);
    expect(opened(g).units.map((u) => u.stats)).toEqual(g.battle.units.map((u) => u.stats));
    // one that was kept by a version that didn't know about it stays as it was
    delete g.battle.ahead;
    expect(opened(g).ahead).toBeUndefined();
  });
});

describe('how much the foes make of it', () => {
  it('stays between two fifths and one and a half: above that a battle gets harder with more levels', () => {
    for (const [id, [, share]] of Object.entries(PACE)) {
      expect(share ?? 1, id).toBeGreaterThanOrEqual(0.4);
      expect(share ?? 1, id).toBeLessThanOrEqual(1.5);
    }
  });
});

describe('a company that is short of people', () => {
  it('is let off late in the game only when more than one of ten places or more stays empty, and loses nothing by the fifth', () => {
    for (const id of ['c10', 's8', 'c15', 'c18', 'c23', 'c16', 'c20', 'c26']) {
      const d = BATTLES[id]!,
        all = [...new Set([...Object.values(d.start), ...Object.keys(CAST)])].slice(0, d.slots),
        short = (n: number) =>
          few(
            d,
            all.slice(0, all.length - n).map((h) => ({ id: h })),
            all.slice(all.length - n),
          );
      expect([0, 1, 2, 3, 4, 5, 6].map(short), id).toEqual(['c10', 's8', 'c15', 'c18', 'c23'].includes(id) ? [0, 1, 2, 3, 4, 5, 6] : [0, 0, 1, 2, 3, 5, 6]);
    }
  });
  it('still meets foes who keep up with the rest of it as long as nothing is made easier for it', () => {
    const d = BATTLES.c20!,
      ids = [...new Set([...Object.values(d.start), ...Object.keys(CAST)])].slice(0, d.slots! + 1),
      ahead = (n: number) =>
        start(
          'c20',
          strong('c20', 4, ids.slice(0, d.slots! - n)),
          null,
          1,
          undefined,
          Object.keys(CAST).filter((h) => !ids.slice(0, d.slots! - n).includes(h)),
        ).ahead;
    expect(ahead(1)).toBe(ahead(0));
    expect(ahead(0)).toBeGreaterThan(3);
    expect(ahead(2)).toBeUndefined();
  });
});

describe('people who join late', () => {
  const game = (n: number, lv: number): Game => {
    const g = fresh(1, true);
    g.co.units = Object.keys(CAST)
      .slice(0, n)
      .map((id) => ({ ...hero(id), level: lv }));
    return g;
  };
  it('are at most two levels behind the best eight, and never worse than they are by themselves', () => {
    for (const id of ['ambrose', 'percival', 'wren', 'garrick']) {
      const base = returning(id),
        g = game(9, 18);
      g.co.units = g.co.units.filter((u) => u.id !== id);
      const u = arrive(g, returning(id));
      expect(rank(u), id).toBe(Math.max(rank(base), Math.min(Math.floor(best(g.co.units)) - 2, rank(base) - base.level + 20)));
      expect(rank(u)).toBeGreaterThan(id === 'garrick' ? 0 : 14);
      for (const [k, n] of Object.entries(base.stats)) expect(u.stats[k as 'hp'], `${id} ${k}`).toBeGreaterThanOrEqual(n);
      expect(u.hp).toBe(u.stats.hp);
      expect(arrive(g, returning(id)).stats, 'the same whenever it is asked').toEqual(u.stats);
      expect(arrive(game(9, 1), returning(id)).stats).toEqual(base.stats);
    }
  });
  it('have practiced however they come: at the side of the company, after a battle, or in the middle of one', () => {
    const lone = (id: string) => {
      const g = game(12, 18);
      g.co.units = g.co.units.filter((u) => u.id !== id);
      return g;
    };
    for (const as of [hero, returning]) {
      const g = lone('ambrose'),
        want = Math.floor(best(g.co.units)) - 2;
      expect(rank(as('ambrose'))).toBeLessThan(want);
      expect(welcome(g, ['ambrose', 'edda'], as)).toEqual(['ambrose']);
      expect(rank(g.co.units.find((u) => u.id === 'ambrose')!)).toBe(want);
      expect(welcome({ ...lone('ambrose'), lost: ['ambrose'] }, ['ambrose'])).toEqual([]);
    }
    const g = lone('nadira'),
      b = start('c3', g.co, null, 1),
      n = b.units.find((u) => u.id === 'nadira')!,
      want = Math.floor(best(g.co.units)) - 2;
    expect(rank(n)).toBeLessThan(want);
    joined(n);
    homecoming(g, b);
    expect(rank(g.co.units.find((u) => u.id === 'nadira')!)).toBeGreaterThanOrEqual(want);
  });
  it('whoever gets to level 20 by practice has nothing left over toward the next one, and is well', () => {
    const g = game(9, 20);
    for (const u of g.co.units) Object.assign(u, { cls: CLASSES[u.cls]!.to?.[0] ?? u.cls, level: 18 });
    g.co.units = g.co.units.filter((u) => u.id !== 'wren');
    const w = Object.assign(returning('wren'), { exp: 60, hp: 1 });
    arrive(g, w);
    expect([w.level, w.exp, w.hp]).toEqual([20, 0, w.stats.hp]);
    // somebody who isn't there yet keeps what they had
    const k = game(9, 17);
    k.co.units = k.co.units.filter((u) => u.id !== 'wren');
    expect(arrive(k, Object.assign(returning('wren'), { exp: 60 })).exp).toBe(60);
  });
  it('nobody is lifted by a handful of veterans', () => {
    const g = game(5, 20);
    expect(arrive(g, returning('ambrose')).stats).toEqual(returning('ambrose').stats);
    expect(best(g.co.units)).toBeGreaterThanOrEqual(20);
  });
});

describe('good advice before a hard battle', () => {
  it('names what is open, and only where it helps', () => {
    let seen = 0;
    for (const id of Object.keys(HARD)) {
      const g = party(id, 'plain');
      g.done = g.done.filter((d) => !d.startsWith('s'));
      expect(advice(g, BATTLES[id]!), 'a made-up company').toEqual([]);
      g.co.even = undefined;
      for (const u of g.co.units) u.stats.skl += HARD[id]! + 1 - might(u);
      expect(behind(id, g.co.units)).toBe(false);
      expect(advice(g, BATTLES[id]!)).toEqual([]);
      for (const u of g.co.units) u.stats.skl -= 3;
      const t = advice(g, BATTLES[id]!);
      expect(t.length, id).toBe(1);
      expect(t[0]).toContain('still open');
      g.co.units[1]!.level = 12;
      g.co.convoy.push({ id: 'crest', uses: 1 });
      expect(advice(g, BATTLES[id]!)[1]).toContain('also have a Knight');
      // (and that is said as well where nothing is left to be done on the side)
      g.done = WHOLE.filter((q) => q.startsWith('s') || WHOLE.indexOf(q) < WHOLE.indexOf(id));
      expect(advice(g, BATTLES[id]!)).toEqual([expect.stringContaining('You have a Knight')]);
      seen++;
    }
    expect(seen).toBe(5);
  });
});

describe('nobody makes it too easy, or stands still for ever', () => {
  it('whoever ends a chapter by falling stays among their own and doesn’t ride out alone at whoever comes near', () => {
    let n = 0;
    for (const id of WHOLE.filter((q) => !q.startsWith('s'))) {
      const d = BATTLES[id]!;
      if (d.goal.kind !== 'boss' && d.goal.kind !== 'save') continue;
      const g = party(id, 'plain'),
        b = start(id, g.co, null, 1, undefined, g.lost),
        t = byId(b, 'tamsin')!;
      for (const u of b.units.filter((q) => q.side === 'enemy' && (d.goal.kind === 'save' ? q.id === d.goal.id : q.boss))) {
        b.units = [u, t];
        for (const k of reach(b, u, { steps: 6 }).stop.keys()) {
          [t.x, t.y] = unkey(b, k);
          if (t.x === u.x && t.y === u.y) continue;
          n++;
          expect(think(b, u).path?.length ?? 0, `${id} ${u.name} at ${t.x},${t.y}`).toBeLessThan(2);
        }
      }
    }
    expect(n).toBeGreaterThan(60);
  });
  it('nobody can strike at the one behind the gate before it is open', () => {
    const b = start('c17', party('c17', 'plain').co, null, 1),
      boss = byId(b, 'garrick')!,
      u = byId(b, 'tamsin')!;
    b.units = b.units.filter((v) => !foes(u, v) || v === boss);
    for (const k of reach(b, u, { steps: 98 }).all.keys()) {
      const [x, y] = unkey(b, k);
      expect(dist(boss, { x, y }), `${x},${y}`).toBeGreaterThan(3);
    }
  });
  it.each(['halt', 'hold'] as const)('somebody who walks by themselves goes around a foe who stands on the bridge (%s)', (ai) => {
    const b = start('c19', party('c19', 'plain').co, null, 1),
      crane = b.units.find((u) => u.ai === 'halt')!,
      man = Object.assign(
        b.units.find((u) => u.side === 'ally' && u.to && CAST[u.id] === undefined)!,
        { ai: 'walk' },
      );
    for (const [x, y] of [
      [7, 16],
      [7, 15],
    ] as const) {
      Object.assign(crane, { x, y, ai });
      Object.assign(man, { x: 7, y: y === 16 ? 14 : 13, to: [7, 25] });
      b.units = [byId(b, 'tamsin')!, crane, man];
      Object.assign(b.units[0]!, { x: 8, y: 14 });
      const way: string[] = [];
      for (let t = 0; t < 14 && man.y < 18; t++) {
        const o = think(b, man);
        [man.x, man.y] = o.path?.at(-1) ?? [man.x, man.y];
        way.push(`${man.x},${man.y}`);
      }
      expect(man.y, way.join(' ')).toBeGreaterThan(16);
    }
  });
});
