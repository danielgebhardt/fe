/**
 * What hard mode (`rules/hard.ts`) does to a battle, with a company like the owner's: `npx tsx tools/hard.ts [ids|all] [fights] [--kind=planner] [--games=4] [--live=hard|usual] [--from=p0]`
 * A company from a whole game (`tests/real/c10.json`: everything on the side, nobody promoted before level 20) is played on to the end on paper. Every battle on the way is fought
 * a few times as usual and as often in hard mode, with the same people and the same dice. Columns, usual > hard: won, turns, people down, how many foes who have not been hurt yet fall to one of the company alone,
 * how many fights it takes to bring one down, the share of their health our people lose when a foe attacks them, and what the company learns.
 * `--from=p0` = the whole game instead, with a company that begins at the prologue: chapters 1 to 9 are measured only so.
 * `--live=hard` = the company plays its whole way in hard mode instead (`usual` = as usual, for comparing), and the last line compares how strong it is at the end: hard battles must not make it stronger than usual ones.
 */
import { fork } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { mayFight } from '../src/game/between.ts';
import { repair, reunited } from '../src/game/save.ts';
import { best, might } from '../src/rules/pace.ts';
import { after, battle, before, camp, choose, KIND, way, newLife, type Life, type Rec } from './person.ts';

type Line = {
  id: string;
  hard: boolean;
  won: number;
  turns: number;
  down: number;
  fresh: number;
  one: number;
  clashes: number;
  felled: number;
  struck: number;
  lost: number;
  xp: number;
};
type Done = { lines: Line[]; might: number; levels: number; stuck?: string };
const [want = 'all', fights = '2'] = process.argv.slice(2).filter((a) => !a.startsWith('--')),
  opt = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1],
  live = opt('live') as 'usual' | 'hard' | undefined;
const learned = (l: { level: number; exp: number }[]) => l.reduce((s, u) => s + u.level * 100 + u.exp, 0);
function line(id: string, hard: boolean, g: Life, r: Rec): Line {
  const fresh = r.clashes.filter((c) => c.first && c.from === c.full),
    struck = r.clashes.filter((c) => !c.first),
    here = r.b.units.filter((u) => u.side === 'player' && g.co.units.some((v) => v.id === u.id));
  return {
    id,
    hard,
    won: +r.won,
    turns: r.turns,
    down: r.fallen.length,
    fresh: fresh.length,
    one: fresh.filter((c) => c.to <= 0).length,
    clashes: r.clashes.length,
    felled: r.clashes.filter((c) => c.to <= 0).length,
    struck: struck.length,
    lost: struck.reduce((s, c) => s + c.lost / c.health, 0),
    xp: learned(here) - learned(g.co.units.filter((v) => here.some((u) => u.id === v.id))),
  };
}
if (process.send) {
  const seed = Number(process.env.SEED),
    out: Done = { lines: [], might: 0, levels: 0 },
    g: Life = opt('from')
      ? newLife(true)
      : ({
          ...repair(JSON.parse(readFileSync(new URL('../tests/real/c10.json', import.meta.url), 'utf8')), 1)!,
          log: [],
          bought: {},
          spent: 0,
          earned: 0,
          promoted: {},
        } as Life),
    w = { ...KIND.careful!, crest: 20 },
    who = { ...KIND[opt('kind') ?? 'careful']!, crest: 20 };
  g.co.even = undefined;
  const ids = want === 'all' ? undefined : want.split(',');
  for (const id of way({ sides: true, tower: true })) {
    if (g.done.includes(id) || !mayFight(g, id)) continue;
    if (id !== 'p0') camp(g, w, id);
    before(g, id);
    const go = (hard: boolean, n: number, by = w) =>
      battle(id, { ...reunited(structuredClone(g), id), hard }, by, seed * 7919 + n * 104729 + id.charCodeAt(1) * 1013 + id.length, {
        picked: choose(g, w, id),
        lost: g.lost,
      });
    if (!live && (!ids || ids.includes(id)))
      for (let n = 0; n < Number(fights); n++) for (const hard of [false, true]) out.lines.push(line(id, hard, g, go(hard, n, who)));
    let r: Rec | undefined;
    for (let n = 0; n < 20 && !r; n++) {
      const q = go(live === 'hard' && n < 12, n);
      if (q.won && (live || n >= 6 || !q.fallen.length)) r = q;
    }
    if (r) after(g, id, r);
    else if (id.startsWith('c')) {
      out.stuck = id;
      break;
    }
    if (ids && ids.every((q) => g.done.includes(q))) break;
  }
  out.might = best(g.co.units, might);
  out.levels = learned(g.co.units) / 100 / g.co.units.length;
  process.send(out, () => process.disconnect!());
} else {
  const all = await Promise.all(
    Array.from(
      { length: Number(opt('games') ?? 4) },
      (_, i) =>
        new Promise<Done>((done, fail) => {
          const c = fork(fileURLToPath(import.meta.url), process.argv.slice(2), { env: { ...process.env, SEED: String(i + 1) } });
          let got: Done | undefined;
          c.on('message', (m) => (got = m as Done));
          c.on('exit', () => (got ? done(got) : fail(new Error(`game ${i + 1} failed`))));
        }),
    ),
  );
  const lines = all.flatMap((d) => d.lines),
    show = (name: string, l: Line[]) => {
      const both = (f: (q: Line[]) => string) => [false, true].map((h) => f(l.filter((q) => q.hard === h))).join(' > '),
        sum = (q: Line[], k: Exclude<keyof Line, 'id' | 'hard'>) => q.reduce((s, x) => s + x[k], 0),
        per = (a: Exclude<keyof Line, 'id' | 'hard'>, c: Exclude<keyof Line, 'id' | 'hard'> | null, d: number, k = 1) =>
          both((q) => ((k * sum(q, a)) / Math.max(1, c ? sum(q, c) : q.length)).toFixed(d));
      console.log(
        name.padEnd(5),
        `won ${per('won', null, 0, 100)}%`.padEnd(16),
        `turns ${per('turns', null, 1)}`.padEnd(19),
        `down ${per('down', null, 1)}`.padEnd(16),
        `in one fight ${per('one', 'fresh', 0, 100)}%`.padEnd(22),
        `fights a foe ${per('clashes', 'felled', 1)}`.padEnd(23),
        `a foe's attack ${per('lost', 'struck', 0, 100)}%`.padEnd(24),
        `learned ${per('xp', null, 0)}`,
      );
    };
  for (const id of new Set(lines.map((q) => q.id)))
    show(
      id,
      lines.filter((q) => q.id === id),
    );
  if (lines.length) {
    show(
      'story',
      lines.filter((q) => q.id.startsWith('c')),
    );
    show('all', lines);
  }
  const mean = (l: number[]) => (l.reduce((s, n) => s + n, 0) / l.length).toFixed(1);
  console.log(`at the end: might of the best eight ${mean(all.map((d) => d.might))}, everybody's level ${mean(all.map((d) => d.levels))}`);
  for (const d of all) if (d.stuck) console.log('stuck in', d.stuck);
}
