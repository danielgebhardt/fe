/**
 * Hard mode: the same battle with the same foes, each of them far hardier. It is asked for battle by battle on the page before it (`Company.hard`, kept as `Battle.hard`) and never by itself.
 * (Daniel, 2026-12-31: "more numbers is wrong ... they die in one hit and don't do much damage".)
 * Never more foes, since those only teach the company more, and no more speed, which would mean more misses and fewer second blows instead of tougher foes.
 */
import type { Def } from '../story/battles.ts';
import { WHOLE } from '../story/route.ts';
import type { Unit } from './types.ts';

/** what a foe has more of from chapter 16 on */
export const HARDY = { hp: 9, pow: 5, skl: 3, def: 7, res: 7 } as const;
/** and before that so much of it in each chapter, from the prologue on: little as long as hardly anybody is promoted, more and more after chapter 9 */
const SHARE = [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.35, 0.35, 0.55, 0.65, 0.75, 0.85, 0.9, 0.95];
/** where a clock runs, somebody has to be protected, or everybody meets their own double, all of it would lose most of the battles rather than make them hard (`tools/hard.ts`) */
export const LESS: Record<string, number> = {
  s3: 0.15,
  c5: 0.15,
  c6: 0.15,
  s9: 0.5,
  c11: 0.5,
  t7: 0.35,
  s14: 0.3,
  c21: 0.85,
  t12: 0.75,
  s15: 0.7,
  c24: 0.4,
  c25: 0.8,
};
/** the chapter a battle belongs to: a side battle and a floor of the tower count as the one that can be played next */
export const chapterOf = (id: string): number => {
  if (id === 'p0') return 0;
  if (id.startsWith('t')) return [10, 16, 22][Math.floor((Number(id.slice(1)) - 1) / 4)] ?? 26;
  return Number((WHOLE.slice(WHOLE.indexOf(id)).find((q) => q.startsWith('c')) ?? 'c26').slice(1));
};
export type Hardy = Record<keyof typeof HARDY, number>;
export const hardy = (id: string): Hardy => {
  const share = LESS[id] ?? SHARE[chapterOf(id)] ?? 1;
  return Object.fromEntries(Object.entries(HARDY).map(([k, n]) => [k, Math.round(n * share)])) as Hardy;
};
/** a tale is played by people who are always the same, so nobody can be too strong for it */
export const canBeHard = (d: Pick<Def, 'guests'>): boolean => !d.guests;

/** One of the foes, or somebody on nobody's side or a guest: whoever the company has to protect has to stand as many blows from these foes as from the usual ones. */
export function toughen(u: Unit, id: string | undefined): Unit {
  if (!id || u.iron) return u;
  add(u, hardy(id), 1);
  return u;
}
/** the same for somebody with a name who may come along one day: only for this battle (`soften`) */
export function brace(u: Unit, id: string | undefined): Unit {
  if (!id || u.iron) return u;
  u.braced = id;
  return toughen(u, id);
}
export function soften(u: Unit) {
  if (!u.braced) return;
  const hp = u.hp;
  add(u, hardy(u.braced), -1);
  u.hp = Math.min(hp, u.stats.hp);
  delete u.braced;
}
function add(u: Unit, g: Hardy, by: 1 | -1) {
  for (const [k, n] of Object.entries(g) as [keyof Hardy, number][]) u.stats[k] += by * n;
  u.hp = u.stats.hp;
}
/** Tougher foes take more fights each, and a fight teaches something every time: half as much where the foe still stands, or hard battles would make the company stronger still. */
export const lesson = (hard: boolean | undefined, n: number, felled: boolean): number => (hard && !felled ? Math.ceil(n / 2) : n);
/** the same in words, for the page before a battle and the menu in it: what hard mode adds, whatever else makes the foes of a strong company better */
export const hardText = (id: string): string => {
  const g = hardy(id);
  return `Hard mode adds ${g.hp} health, ${g.def} defense and resistance${g.skl ? `, ${g.pow} strength and ${g.skl} skill` : ` and ${g.pow} strength`} to each foe. There are no more foes than usual, and a fight that a foe survives teaches half as much.`;
};
