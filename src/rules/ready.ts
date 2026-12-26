/** Is somebody ready for a battle? What is wrong with their weapons, and what in the wagon would put it right. Asks the same rules that the battle and the tower go by. */
import { canUse, cls, isWeapon, item, weapons } from './battle.ts';
import { full, takeUp } from './supplies.ts';
import { brings, type Rule } from './tower.ts';
import type { Carried, Unit } from './types.ts';

const tool = (c: Carried) => isWeapon(item(c)) || item(c).kind === 'staff';
const FEW = { weapon: 6, staff: 3 };
const uses = (l: Carried[]) => l.reduce((n, c) => n + (item(c).lasting ? 999 : c.uses), 0);
const left = (u: Unit, l: Carried[]) => {
  const n = uses(l),
    what = l.length > 1 ? (item(l[0]!).kind === 'staff' ? 'staves have' : 'weapons have') : `${item(l[0]!).name} has`;
  return `${u.name}'s ${what} ${n} ${n === 1 ? 'use' : 'uses'} left.`;
};
/** what is wrong, in a sentence; nothing if they are ready */
export const worry = (u: Unit, rule?: Rule): string | null => worries(u, rule)[0] ?? null;
/** everything that is wrong, a sentence each */
function worries(u: Unit, rule?: Rule): string[] {
  const own = u.items.filter((c) => tool(c) && canUse(u, item(c))),
    l = rule ? brings(rule, u).filter(tool) : own;
  if (!l.length)
    return [
      own.length
        ? `${u.name} has nothing that is allowed up there.`
        : cls(u).kinds.staff && Object.keys(cls(u).kinds).length === 1
          ? `${u.name} has no staff.`
          : `${u.name} has nothing to fight with.`,
    ];
  const w = l.filter((c) => isWeapon(item(c))),
    s = l.filter((c) => item(c).kind === 'staff');
  if (rule) return []; // nothing is used up in the tower
  const out: string[] = [];
  if (w.length && uses(w) <= FEW.weapon) out.push(left(u, w));
  if (s.length && uses(s) <= FEW.staff) out.push(left(u, s));
  return out;
}
/** the same person with this in hand */
function holding(u: Unit, c: Carried, out: Carried | null): Unit {
  return { ...u, items: [c, ...u.items.filter((q) => q !== out)] };
}
/** what goes into the wagon to make room: the tool that is most worn, or else the last thing that isn't theirs alone */
export function makesRoom(u: Unit): Carried | null {
  if (!full(u)) return null;
  const can = u.items.filter((c) => !item(c).only);
  return [...can].filter((c) => tool(c)).sort((p, q) => p.uses - q.uses)[0] ?? can.at(-1) ?? null;
}
/** what in the wagon would help with at least one thing that is wrong, the strongest first, one of each kind */
export function remedies(u: Unit, wagon: Carried[], rule?: Rule): Carried[] {
  const out = makesRoom(u);
  if (full(u) && !out) return [];
  const now = worries(u, rule).length,
    was = new Set(weapons(u).map((c) => item(c).kind)),
    seen = new Set<string>();
  return wagon
    .filter((c) => tool(c) && canUse(u, item(c)) && worries(holding(u, c, out), rule).length < now)
    .sort((p, q) => Number(was.has(item(q).kind)) - Number(was.has(item(p).kind)) || (item(q).mt ?? 0) - (item(p).mt ?? 0) || q.uses - p.uses)
    .filter((c) => !seen.has(c.id) && !!seen.add(c.id));
}
/** out of the wagon and into the hand */
export function equip(u: Unit, wagon: Carried[], c: Carried): Carried | null {
  const out = makesRoom(u);
  if (full(u) && !out) return null;
  if (out) {
    u.items.splice(u.items.indexOf(out), 1);
    wagon.push(out);
  }
  wagon.splice(wagon.indexOf(c), 1);
  u.items.push(c);
  takeUp(u, c);
  return out;
}
