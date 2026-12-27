/** What a battle remembers: plain data, so that it can be written down and picked up again. */
import type { Kind, Stats } from './data.ts';
import type { Rule } from './tower.ts';
export type Side = 'player' | 'enemy' | 'ally';
export type Carried = { id: string; uses: number; drop?: boolean };
export type Status = { kind: 'poison' | 'sleep' | 'silence' | 'ward' | 'torch'; turns: number };
export type Ai =
  | 'charge'
  | 'wait'
  | 'hold'
  | 'loot'
  | 'raze'
  | 'heal'
  | 'none'
  | 'escape'
  | /** goes to a place of its own (`to`) and never fights */ 'walk'
  | /** makes for a tile (`to`) and only fights what is in the way */ 'seek'
  | /** stands guard and sees `sight` tiles far; once anybody was seen, all of these come */ 'watch'
  | /** runs for its place (`to`), around everybody, and never fights */ 'flee';
export type Unit = {
  id: string;
  name: string;
  cls: string;
  level: number;
  exp: number;
  stats: Stats;
  hp: number;
  grow?: Stats;
  items: Carried[];
  wexp: Partial<Record<Kind, number>>;
  side: Side;
  x: number;
  y: number;
  done: boolean;
  /** steps already used this turn, for riders who go on after acting */ spent: number;
  /** `busy`: has traded or shopped, may still act but not walk; `ride`: has acted, may only ride on */ past?: 'busy' | 'ride';
  carries?: string;
  carriedBy?: string;
  status?: Status[];
  ai?: Ai;
  /** wakes up when somebody comes this near */ sight?: number;
  boss?: boolean;
  lead?: boolean;
  look?: string;
  face?: string;
  sworn?: boolean;
  wins?: number;
  fights?: number;
  mov?: number;
  bonus?: { stat: string; n: number }[];
  group?: number;
  /** where somebody who walks by themselves is going */ to?: [number, number];
  /** no weapon does anything to this one */ iron?: boolean;
  /** came back in the middle of this battle */ back?: boolean;
  /** came along in a column that walks in its sleep */ march?: boolean;
  /** how many turns one of two sworn friends has been without the other: they grow stronger by it */ rage?: number;
  /** never takes the last point of health from anybody but the lead */ mild?: boolean;
};
export type Goal =
  | { kind: 'rout' }
  | { kind: 'seize'; x: number; y: number }
  | { kind: 'boss' }
  | { kind: 'hold'; turns: number }
  | { kind: 'escape'; x: number; y: number }
  /** everybody who still stands leaves by one of these tiles, one after the other; with a wall, the lead has to leave and the others only have to be south of it */
  | { kind: 'leave'; tiles: [number, number][]; wall?: number }
  /** this many of those who walk by themselves get where they are going, or no foe is left who could stop them */
  | { kind: 'bring'; need: number; tiles: [number, number][] }
  /** this many pens are opened before anybody hauls away what is in them */
  | { kind: 'free'; need: number }
  /** no foe may stand on this tile until these turns are over */
  | { kind: 'guard'; x: number; y: number; turns: number }
  /** the lead gets to this tile, reads what is there, and leaves by one of the others */
  | { kind: 'fetch'; x: number; y: number; tiles: [number, number][] }
  /** somebody has to be talked to before they are gone */
  | { kind: 'catch'; id: string }
  /** a paper of so many pages passes from foe to foe: whoever has it has to fall, once for every page, and nobody else. `first` holds it at the start */
  | { kind: 'paper'; first: string; pages: number };
export type Battle = {
  id: string;
  rows: string[];
  levels?: string[];
  turn: number;
  phase: Side;
  units: Unit[];
  gone: string[];
  gold: number;
  seed: number;
  goal: Goal;
  /** what has happened: villages seen, chests opened, talks had */ flags: Record<string, boolean>;
  over?: 'won' | 'lost';
  bonds: Record<string, number>;
  ranks: Record<string, number>;
  convoy: Carried[];
  casual: boolean;
  turnsTotal?: number;
  found: string[];
  /** whom every foe is after this turn */ mark?: string;
  /** who holds the paper (goal `paper`), and from whom a page was taken already */ paper?: { by: string; got: string[] };
  /** the sign on this floor of the tower, and everything people brought there */ rule?: Rule;
  aside?: Record<string, Carried[]>;
  /** the turn on which the lead reached what the company came for: the water rises from then on */ read?: number;
  /** the others are finished, and the player's next turn has yet to begin (their report may still be on the screen) */ dawn?: boolean;
  /** what the others' turn brought, told in one go before the company's next one */ report?: News[];
};
/** a line of that report: somebody grew, or something broke or was won */
export type News = { who: string; text?: string; item?: string; level?: number; gains?: Partial<Record<keyof Stats, number>> };
