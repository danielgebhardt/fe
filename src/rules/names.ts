/** People who are called by their names: a crowd that has come to fetch its own out of the wrong line, and a company that stands still until its friends wake it. */
import { BATTLES } from '../story/battles.ts';
import { byId, depart, dist, letter, OUT, pair } from './battle.ts';
import type { Battle, Unit } from './types.ts';

// ------------------------------------------------------------------ those who seek somebody
export type Pair = { who?: Unit; of: Unit; state: 'open' | 'met' | 'lost' };
const met = (u: Unit) => `found:${u.id}`;
/** everybody who is to be found, by whom, and how it went. Somebody the company has to talk to itself has nobody on the field who seeks them. */
export function pairs(b: Battle): Pair[] {
  return b.units.flatMap((of): Pair[] => {
    const who = b.units.find((u) => u.seeks === of.id);
    if (!who && !of.heeds) return [];
    return [{ who, of, state: b.flags[met(of)] ? 'met' : of.hp <= 0 || (who && who.hp <= 0) || of.carriedBy === OUT ? 'lost' : 'open' }];
  });
}
/** the one somebody has come for, as long as there is still hope */
export const sought = (b: Battle, u: Unit): Unit | undefined => {
  const v = u.seeks ? byId(b, u.seeks) : undefined;
  return v && v.hp > 0 && !v.carriedBy ? v : undefined;
};
/** somebody has come for this one: nobody of the company strikes back at them */
export const missed = (b: Battle, v: Unit) => !!v.heeds || b.units.some((u) => u.seeks === v.id && u.hp > 0);
/** somebody of the company can say this person's name: the one who knows them, or anybody if that one isn't on the field */
export function canName(b: Battle, u: Unit, v: Unit): boolean {
  if (!v.heeds || v.side !== 'enemy' || v.hp <= 0 || v.carriedBy || u.side !== 'player') return false;
  const own = byId(b, v.heeds);
  return u.id === v.heeds || !own || own.hp <= 0 || own.carriedBy === OUT;
}
/** they have found each other, and both leave the field */
export function found(b: Battle, v: Unit, u?: Unit) {
  b.flags[met(v)] = true;
  depart(b, v);
  if (u?.seeks) depart(b, u);
}
/** whoever stands beside the one they have come for */
export const beside = (b: Battle, u: Unit): Unit | undefined => {
  const v = sought(b, u);
  return v && u.hp > 0 && !u.carriedBy && dist(u, v) === 1 ? v : undefined;
};
/** one of the two has fallen: there is nothing left to look for */
export function bereft(b: Battle, dead: Unit) {
  for (const u of b.units) if (u.seeks === dead.id && u.hp > 0 && !u.carriedBy) depart(b, u);
}
/** how many have found each other, and how many still can */
export function reunions(b: Battle): { met: number; open: number; lost: number } {
  const all = pairs(b),
    n = (s: Pair['state']) => all.filter((p) => p.state === s).length;
  return { met: n('met'), open: n('open'), lost: n('lost') };
}

// ------------------------------------------------------------------ those who stand still
/** so many words it takes to wake somebody; a friend's voice is enough by itself */
export const CALLS = 2;
export const still = (b: Battle) => b.units.filter((u) => u.held && u.hp > 0);
/** close enough that one call is enough: they have talked to each other at least once between battles */
export const close = (b: Battle, u: Unit, v: Unit) => (b.ranks[pair(u.id, v.id)] ?? 0) > 0;
export const canCall = (b: Battle, u: Unit, v: Unit) =>
  !!v.held && v.hp > 0 && !v.carriedBy && !u.held && u.side === 'player' && (v.id !== BATTLES[b.id]?.held?.last || still(b).length === 1);
/** one more call of this one would be enough */
export const rouses = (b: Battle, u: Unit, v: Unit) => v.held! <= (close(b, u, v) ? CALLS : 1);
/** says somebody's name; tells whether that woke them. They need a moment, and act from the next turn on. */
export function rouse(b: Battle, u: Unit, v: Unit): boolean {
  v.held = Math.max(0, v.held! - (close(b, u, v) ? CALLS : 1)) || undefined;
  if (v.held) return false;
  v.frost = undefined;
  v.done = true;
  return true;
}

// ------------------------------------------------------------------ the cold
/** a fire keeps everybody warm as far as this */
export const WARM = 2;
const warm = (b: Battle, u: Unit) => b.rows.some((r, y) => [...r].some((c, x) => c === 'U' && dist(u, { x, y }) <= WARM));
/** how much the snow would take from somebody if they were still there when the next turn begins */
export function chill(b: Battle, u: Unit): number {
  const c = BATTLES[b.id]?.cold;
  if (!c || u.side === 'enemy' || u.iron || u.hp <= 0 || u.carriedBy || warm(b, u)) return 0;
  const f = u.frost,
    n = f && f.x === u.x && f.y === u.y ? f.n + 1 : 1;
  return n > c.from ? Math.min(c.hurt * (n - c.from), u.hp - 1) : 0;
}
/** a turn in the snow is over: whoever has stood too long on one tile loses health. It never takes the last of it. */
export function freeze(b: Battle): { id: string; hurt: number }[] {
  if (!BATTLES[b.id]?.cold || b.turn < 2) return [];
  const out: { id: string; hurt: number }[] = [];
  for (const u of b.units) {
    if (u.side === 'enemy' || u.iron || u.hp <= 0 || u.carriedBy) continue;
    const hurt = chill(b, u),
      f = u.frost;
    u.frost = warm(b, u) ? undefined : { n: f && f.x === u.x && f.y === u.y ? f.n + 1 : 1, x: u.x, y: u.y };
    if (hurt > 0) {
      u.hp -= hurt;
      out.push({ id: u.id, hurt });
    }
  }
  return out;
}

// ------------------------------------------------------------------ somebody who puts out lamps
/** the lamp that goes out next: the burning one nearest to anybody of the company */
export function snuffed(b: Battle): [number, number] | undefined {
  const by = BATTLES[b.id]?.snuffs;
  if (!by || (byId(b, by)?.hp ?? 0) <= 0) return;
  const ours = b.units.filter((u) => u.side === 'player' && u.hp > 0 && !u.carriedBy);
  let best: [number, number] | undefined,
    n = Infinity;
  b.rows.forEach((r, y) =>
    [...r].forEach((_, x) => {
      if (letter(b, x, y) !== 'U') return;
      const d = Math.min(...ours.map((u) => dist(u, { x, y })));
      if (d < n) {
        n = d;
        best = [x, y];
      }
    }),
  );
  return best;
}
