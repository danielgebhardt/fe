/** Ground that changes from turn to turn: a tide that comes and goes, a gate that opens and shuts. What comes next is always known a turn ahead. */
import { BATTLES, type Def } from '../story/battles.ts';
import { byId, cls, dist, inside, roll, setLetter, terrain, unitAt } from './battle.ts';
import type { Battle, Unit } from './types.ts';

/** `rows` is the map in its other state, which begins on turn `first`, lasts `stay[1]` turns, and then the first state comes back for `stay[0]` */
export type Flow = {
  kind: 'tide' | 'gate';
  first: number;
  stay: [number, number];
  rows: string[];
  /** what each state is called at the top of the screen */ names: [string, string];
  /** once this one has fallen it stays in its other state */ until?: string;
};
export const HURT = 5;

/** which state the ground is in on a turn */
export function stateOn(f: Flow, turn: number): 0 | 1 {
  return turn < f.first ? 0 : (turn - f.first) % (f.stay[0] + f.stay[1]) < f.stay[1] ? 1 : 0;
}
const wanted = (b: Battle, f: Flow, turn: number): 0 | 1 => (f.until && (byId(b, f.until)?.hp ?? 0) <= 0 ? 1 : stateOn(f, turn));
/** the tiles that would look different on that turn */
function changes(b: Battle, d: Def, turn: number): [number, number, string][] {
  const f = d.flow;
  if (!f) return [];
  const s = wanted(b, f, turn),
    out: [number, number, string][] = [];
  d.rows.forEach((r, y) =>
    [...r].forEach((c, x) => {
      const o = f.rows[y]![x]!,
        now = b.rows[y]![x]!,
        to = s ? o : c;
      if (c !== o && (now === c || now === o) && now !== to) out.push([x, y, to]);
    }),
  );
  return out;
}
/** what will be different when the next turn begins */
export const coming = (b: Battle): [number, number][] => (BATTLES[b.id]?.flow ? changes(b, BATTLES[b.id]!, b.turn + 1).map(([x, y]) => [x, y]) : []);
/** the tiles one can't stay on for long: dry now, and under water as soon as the tide turns */
export function floods(b: Battle): Set<string> {
  const d = BATTLES[b.id],
    f = d?.flow,
    out = new Set<string>();
  if (f?.kind !== 'tide') return out;
  d!.rows.forEach((r, y) =>
    [...r].forEach((c, x) => {
      if (c !== f.rows[y]![x] && b.rows[y]![x] === c) out.add(`${x},${y}`);
    }),
  );
  return out;
}
/** the map as it is when the water is out */
export const ebb = (b: Battle): string[] => {
  const d = BATTLES[b.id],
    f = d?.flow;
  return f?.kind !== 'tide' ? b.rows : b.rows.map((r, y) => [...r].map((c, x) => (c === f.rows[y]![x] ? d!.rows[y]![x]! : c)).join(''));
};
/** how many turns it stays as it is, this one included; 0 = for good */
export function lasts(b: Battle): number {
  const f = BATTLES[b.id]?.flow;
  if (!f || (f.until && (byId(b, f.until)?.hp ?? 0) <= 0)) return 0;
  const s = stateOn(f, b.turn);
  let n = 1;
  while (n < 40 && stateOn(f, b.turn + n) === s) n++;
  return n;
}
export const flowName = (b: Battle): string => {
  const f = BATTLES[b.id]?.flow;
  return f ? f.names[wanted(b, f, b.turn)] : '';
};

/** the ground as it has to be on this turn. Water carries whoever it catches to the nearest dry tile and bruises them; a gate waits for whoever stands in it. */
export function shift(b: Battle): { tiles: [number, number][]; washed: { id: string; hurt: number }[] } {
  const d = BATTLES[b.id],
    tiles: [number, number][] = [],
    washed: { id: string; hurt: number }[] = [];
  if (!d?.flow) return { tiles, washed };
  for (const [x, y, c] of changes(b, d, b.turn)) {
    if (d.flow.kind === 'gate' && unitAt(b, x, y)) continue;
    setLetter(b, x, y, c);
    tiles.push([x, y]);
  }
  if (tiles.length)
    for (const u of [...b.units]) {
      if (u.hp <= 0 || u.carriedBy || terrain(b, u.x, u.y).cost[cls(u).type] < 90) continue;
      const at = dry(b, u);
      if (!at) continue;
      const n = Math.min(HURT, u.hp - 1);
      u.hp -= n;
      [u.x, u.y] = at;
      if (u.carries) {
        const v = byId(b, u.carries)!;
        [v.x, v.y] = at;
      }
      washed.push({ id: u.id, hurt: n });
    }
  return { tiles, washed };
}
function dry(b: Battle, u: Unit): [number, number] | null {
  let best: [number, number] | null = null,
    n = Infinity;
  for (let y = 0; y < b.rows.length; y++)
    for (let x = 0; x < b.rows[0]!.length; x++) {
      const q = dist(u, { x, y });
      if (q < n && inside(b, x, y) && !unitAt(b, x, y) && terrain(b, x, y).cost[cls(u).type] < 90) {
        n = q;
        best = [x, y];
      }
    }
  return best;
}
/** Somebody who doesn't fight reads out a name at the start of each of the company's turns, and every foe goes for that person. Never the same one twice in a row; nobody any more once the reader has fallen. */
export function call(b: Battle): Unit | undefined {
  const d = BATTLES[b.id]?.names;
  if (!d) return;
  const by = byId(b, d.by);
  if (!by || by.hp <= 0) {
    b.mark = undefined;
    return;
  }
  const all = b.units.filter((u) => u.side === 'player' && u.hp > 0 && !u.carriedBy),
    can = all.length > 1 ? all.filter((u) => u.id !== b.mark) : all;
  if (!can.length) return;
  const u = (b.turn === 1 && can.find((q) => q.id === d.first)) || can[roll(b, can.length)]!;
  b.mark = u.id;
  return u;
}
/** whom the foes are after, as long as the reader stands and the person can be got at */
export function marked(b: Battle): string | undefined {
  if (!b.mark) return;
  const by = BATTLES[b.id]?.names?.by,
    u = byId(b, b.mark);
  return (by && (byId(b, by)?.hp ?? 0) <= 0) || !u || u.hp <= 0 || u.carriedBy ? undefined : b.mark;
}
/** where barricades can stand (`-` in `marks`) and where they stand if nobody moves them (`=`) */
export function bars(d: Def): { all: [number, number][]; first: [number, number][] } {
  const all: [number, number][] = [],
    first: [number, number][] = [];
  d.marks.forEach((r, y) =>
    [...r].forEach((c, x) => {
      if (c === '=' || c === '-') all.push([x, y]);
      if (c === '=') first.push([x, y]);
    }),
  );
  return { all, first };
}
/** carries a barricade to another place, before the battle */
export function carryBar(b: Battle, from: [number, number], to: [number, number]) {
  setLetter(b, ...from, BATTLES[b.id]!.rows[from[1]]![from[0]]!);
  setLetter(b, ...to, 'B');
}
/** a barricade takes two blows: it cracks, then it is gone and the ground under it is as it was */
export function smash(b: Battle, x: number, y: number): 'cracked' | 'broken' {
  if (b.rows[y]![x] === 'B') {
    setLetter(b, x, y, 'b');
    return 'cracked';
  }
  const c = BATTLES[b.id]!.rows[y]![x]!;
  setLetter(b, x, y, 'Bb'.includes(c) ? '.' : c);
  return 'broken';
}
