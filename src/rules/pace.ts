/** Foes who keep up with a company that is ahead of the story. Whoever plays every side battle and the tower is four or five levels ahead late in the game; without this nothing there could hurt them any more. */
import { cls } from './battle.ts';
import type { Unit } from './types.ts';
import { COUNT } from './words.ts';

/**
 * How far somebody has come. A promotion begins at level 1 again and counts as ten levels, the fewest there can be before it, but nobody falls back by being promoted: whoever
 * waited for level 20 stands at 20 until the new class has caught up. (Adding all twenty instead would put them far ahead of everybody else, and pull those who stay at home along with them.)
 */
export const rank = (u: Unit) => (cls(u).tier === 2 ? Math.max(u.trained ?? 10, 10 + u.level) : u.level);
/** the middle of the best eight of a company, or of as many as there are */
export const best = (units: Unit[], by: (u: Unit) => number = rank, n = 8): number => {
  const all = units
    .map(by)
    .sort((p, q) => q - p)
    .slice(0, n);
  return all.length ? all.reduce((s, r) => s + r, 0) / all.length : 0;
};
/** what somebody is worth in a fight. Not by level: somebody at level 20 who has never been promoted is far stronger than one at level 1 of the second class, or far weaker, depending on when that one was promoted. */
export const might = ({ stats: s }: Pick<Unit, 'stats'>) => s.pow + s.skl + s.spd + s.def + s.res + s.hp / 4;
/**
 * The might of the best eight of a company that plays nothing but the story when it gets to this battle (`tools/levels.ts` measures it); a side battle or a floor of the tower counts as the chapter that comes next. A battle that isn't here is the same for everybody:
 * everything before chapter 10, tales with people of their own, and the floor where the company meets itself.
 * The second number is how much the foes make of it: less in the first chapters that have it, more where a strong company had it too easy (`tools/measure.ts`).
 */
export const PACE: Record<string, [at: number, share?: number]> = {
  c10: [68, 0.4],
  s6: [72, 0.4],
  c11: [72, 0.4],
  s7: [74.5, 0.4],
  c12: [74.5, 0.4],
  c13: [74.5, 0.4],
  s8: [87.5],
  c14: [87.5],
  s9: [93.5],
  c15: [93.5],
  s10: [97.5],
  t5: [97.5],
  t6: [97.5],
  t8: [97.5],
  c16: [97.5, 1.2],
  s11: [100],
  c17: [100],
  c18: [104],
  s13: [105.5],
  c19: [105.5],
  c20: [107.5, 1.5],
  s14: [109, 1.5],
  c21: [109],
  s15: [111, 0.4],
  t9: [111],
  t10: [111],
  t11: [111],
  t12: [111],
  c22: [111, 0.6],
  c23: [112.5],
  c24: [113.5, 1.3],
  c25: [115.5],
  c26: [116],
};
/** so much more of it makes the foes one step better, and more than so many steps would make other people of them */
export const STEP = 3,
  MOST_AHEAD = 9;
/**
 * How many steps better the foes of a battle are for this company; nothing for whoever is where the story expects them, and one step less for each place that nobody is left to fill (`gap`).
 * One by one and never all at once, or losing somebody would be a reward: a company with one more survivor must not meet another army (`tests/pace.test.ts`).
 * An empty place itself is never more than one step. Whoever loses one of the best eight is also a weaker company, and that can be a step or two on top of it.
 */
export const ahead = (id: string, units: Unit[], /** people the battle has places for */ slots = 8, gap = 0): number => {
  const pace = PACE[id];
  if (!pace) return 0;
  const [at, share = 1] = pace,
    // whoever has lost many people has a few very good ones left, and enough to worry about: where one of the best eight is gone, somebody counts who is just what the story expects
    n = Math.min(units.length, 8),
    of = Math.max(n, Math.min(8, slots)),
    over = n ? ((best(units, might) - at) * n) / of : 0;
  return Math.min(MOST_AHEAD, Math.max(0, Math.round((over / STEP) * share) - gap));
};
/** The stretch that is hardest for whoever goes straight through the story: below this, a side battle first is good advice (halfway between a company that has played everything and one that hasn't). */
export const HARD: Record<string, number> = { c5: 48, c6: 52, c7: 58, c8: 64, c9: 68 };
export const behind = (id: string, units: Unit[]): boolean => best(units, might) < (HARD[id] ?? 0);
/**
 * From chapter 16 on a company has more people than any battle has places for, and one empty place is no hardship yet: of so many places nobody can fill, this is how many count (`few` in `setup.ts`): all but one, and from five on all of them.
 * On paper that leaves nine battles of ten won. Letting off two of three or four leaves some that hardly anybody wins, and chapter 15 is hard enough as it is: there everybody counts. So they do where there are fewer than ten places, since one of eight is more than one of thirteen.
 */
export const missed = (id: string, gap: number, places: number): number =>
  (PACE[id]?.[0] ?? 0) >= PACE.c16![0] && places >= 10 && gap < 5 ? Math.max(0, gap - 1) : gap;
/** what so many steps are worth: to a foe, and in the words on the page before a battle (`harder`) */
export const gains = (n: number) => ({ hp: 2 * n, skl: n, rest: Math.sign(n) * Math.ceil(Math.abs(n) / 2) });
export const harder = (
  n: number,
  /** and so many more of them in all, or fewer */ more = 0,
  /** a company that is short of people meets weaker ones among them */ short = 0,
): string => {
  const g = gains(n),
    count = COUNT[Math.abs(more)] ?? Math.abs(more);
  return `Your company is stronger than most who get this far, and word has gone around. The foes here have ${short ? 'up to ' : ''}${g.hp} more health than usual, ${g.skl} more skill, and ${g.rest} more strength, speed, defense and resistance.${
    more > 0
      ? ` There ${more > 1 ? `are ${count}` : 'is one'} more of them, too.`
      : more < 0
        ? ` But since there are few of you, ${count} fewer of them ${more < -1 ? 'come' : 'comes'} in all.`
        : ''
  }`;
};
/** what a foe gets for each step: about what somebody of the company learns with a level. People of nobody's side and guests get the same, or a strong company could protect them worse than a weak one. */
export function harden(u: Unit, n = 0): Unit {
  if (!n || (u.side === 'player' && !u.guest) || u.iron) return u;
  return step(u, n);
}
function step(u: Unit, n: number): Unit {
  const g = gains(n);
  u.stats.hp += g.hp;
  u.stats.skl += g.skl;
  for (const s of ['pow', 'spd', 'def', 'res'] as const) u.stats[s] += g.rest;
  u.hp = u.stats.hp;
  return u;
}
/** somebody with a name whom the company may have to protect, and who may come along one day: they get the same, but only for this battle (`unlend`) */
export function lend(u: Unit, n = 0): Unit {
  if (!n || u.iron) return u;
  u.grown = n;
  return step(u, n);
}
/** they are one of the company now, and who they are */
export function unlend(u: Unit) {
  if (!u.grown) return;
  const hp = u.hp;
  step(u, -u.grown);
  u.hp = Math.min(hp, u.stats.hp);
  delete u.grown;
}
