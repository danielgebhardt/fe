/** Who can be reached in the first enemy turn if nobody but them moves up: every hero on every starting tile (`npx tsx tools/first.ts`). Nobody who is easily hurt may be in danger before the player has moved. */
import { BATTLES } from '../src/story/battles.ts';
import { start } from '../src/rules/setup.ts';
import { threat } from '../src/rules/ai.ts';
import { armed, forecast, key } from '../src/rules/battle.ts';
import { arrive } from './arrive.ts';
import { choose, KIND } from './person.ts';
for (const id of Object.keys(BATTLES)) {
  const g = arrive(id, !/^[pc]/.test(id), 1),
    b = start(id, g.co, choose(g, KIND.plain!, id), 1),
    out: string[] = [];
  for (const u of b.units.filter((q) => q.side === 'player')) {
    const by = b.units.filter(
        (f) =>
          f.side === 'enemy' &&
          armed(f) &&
          (f.ai !== 'wait' || Math.abs(f.x - u.x) + Math.abs(f.y - u.y) <= (f.sight ?? 0)) &&
          threat(b, f).has(key(b, u.x, u.y)),
      ),
      sum = by.reduce((s, f) => {
        const q = forecast(b, f, armed(f)!, u, u.x, u.y + 1);
        return s + q.a.dmg * q.a.times;
      }, 0);
    if (by.length) out.push(`${sum >= u.hp ? '!! ' : ''}${u.id} ${sum}/${u.hp} by ${by.length}`);
  }
  console.log(id, out.length ? out.join(', ') : 'nobody');
}
