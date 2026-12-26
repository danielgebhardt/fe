/** The company as it really arrives at a battle: everything before it is played on paper once per seed. */
import { hero, type Company } from '../src/rules/setup.ts';
import { COMES as JOIN, WHOLE as LONG } from '../src/story/route.ts';
import { carryOver, play } from '../tests/sim.ts';
const kept = new Map<string, Company>();
export function company(id: string, side: boolean, seed: number): Company {
  const k = `${id}${side}${seed}`, had = kept.get(k); if (had) return structuredClone(had);
  let co: Company = { units: [], bonds: {}, ranks: {}, gold: 0, convoy: [], casual: false };
  for (const b of side || id.startsWith('s') ? LONG : LONG.filter((q) => !q.startsWith('s'))) { for (const h of JOIN[b] ?? []) co.units.push(hero(h)); if (b === 'c5') co.units = co.units.filter((u) => u.id !== 'garrick'); if (b === id) break; co = carryOver(co, play(b, co, seed * 7919)); }
  kept.set(k, co); return structuredClone(co);
}
