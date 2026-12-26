/** Who has what, all on one page: everybody's things and the wagon's. Tap a thing, then whoever should have it. The shop works the same way. */
import type { App } from '../game/app.ts';
import { add, button, el, type Kid } from './dom.ts';
import { faceOf, weaponFacts } from './cards.ts';
import { itemIcon, sign } from '../art/icons.ts';
import { sfx } from '../audio/sfx.ts';
import { armed, canDrink, canUse, cls, drink, isWeapon, item, promote, stat } from '../rules/battle.ts';
import { buy, change, full, move, piles, ROOM, sell, snapshot, takeUp, worth, type Purse } from '../rules/supplies.ts';
import type { Battle, Carried, Unit } from '../rules/types.ts';
import { ask } from './ask.ts';
import { BOOST, choosePath, sheet, why } from './pages.ts';

type Bag = Unit | 'wagon';
const gold = (n: number) => n.toLocaleString('en-US');
const an = (s: string) => `${/^[AEIOU]/.test(s) ? 'an' : 'a'} ${s}`;
type Look = { class?: string; n?: Kid; on: () => void };
function slot(c: Carried, o: Look) {
  const i = item(c), low = i.uses > 1 && c.uses <= Math.max(1, i.uses * 0.15), long = i.name.length;
  return el('button', { type: 'button', class: `slot ${o.class ?? ''}`, 'data-item': c.id, 'aria-label': i.name, on: (e) => { e.stopPropagation(); o.on(); } }, itemIcon(c.id), el('b', { class: o.n === undefined && low ? 'low' : typeof o.n === 'string' && o.n.length > 4 ? 'tight' : '' }, o.n ?? c.uses), el('span', { class: long > 11 ? 'longer' : long > 8 ? 'long' : '' }, i.name));
}
const empty = (open: boolean) => el('div', `slot none${open ? ' open' : ''}`);
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '±0');
const tone = (n: number) => (n > 0 ? 'upp' : n < 0 ? 'down' : 'dim');
/** what a thing would mean for somebody, in a few letters */
function gain(u: Unit, id: string): HTMLElement[] {
  const g = change(u, id); if (!g) return canUse(u, item(id)) ? [] : [el('em', 'dim', 'can\'t use')];
  if (g.bare) return [el('em', 'upp', `Atk ${stat(u, 'pow') + g.atk}`)];
  return [el('em', tone(g.atk), `Atk ${signed(g.atk)}`), ...(g.spd ? [el('em', tone(g.spd), `Spd ${signed(g.spd)}`)] : [])];
}
/** keeps a list where it was while it is drawn again */
const refill = (e: HTMLElement, ...kids: Node[]) => { const y = e.scrollTop; e.replaceChildren(...kids); e.scrollTop = y; };
/** a list that goes on fades out at that end */
const edge = (e: HTMLElement) => { const left = e.scrollHeight - e.clientHeight - e.scrollTop; e.classList.toggle('above', e.scrollTop > 4); e.classList.toggle('below', left > 4); };
const fades = <T extends HTMLElement>(e: T): T => { e.classList.add('fades'); e.addEventListener('scroll', () => edge(e), { passive: true }); return e; };
/** more people than fit on the screen: their faces stand above the list, to get to anybody at once */
const CROWD = 7;
/** what was just tapped stays in sight when the foot of the page grows */
const inSight = (e: HTMLElement) => e.querySelector('.pick')?.scrollIntoView({ block: 'nearest' });

export type Supplies = {
  title: string; /** what a first step here means */ note?: string; units: Unit[]; /** none during a battle */ wagon?: Carried[]; /** during a battle only this one can give and take */ only?: Unit;
  /** using things and throwing them away, with what the rules need for it */ battle?: Battle; /** the page about one person */ about?: (u: Unit, back: () => void) => void; /** after every step, to keep it */ changed?: () => void; back: (did: boolean) => void;
};
export function suppliesPage(app: App, o: Supplies) {
  let held: { c: Carried; at: Bag } | null = null, /** somebody whose hands are full, who has to give something back */ swap: Unit | null = null, said = '', undo: (() => void) | null = null, did = 0, fresh: Carried | null = null;
  let wide = false; const rail = el('div', 'rail'), team = fades(el('div', 'team')), info = el('div', 'held'), cart = el('div', 'cart'), body = el('div', `supplies${o.wagon ? '' : ' few'}`, rail, team, el('div', 'foot', info, o.wagon ? cart : null));
  const bag = (b: Bag) => (b === 'wagon' ? o.wagon! : b.items), name = (b: Bag) => (b === 'wagon' ? 'the wagon' : b.name);
  const allowed = (to: Bag) => !!held && held.at !== to && (!o.only || held.at === o.only || to === o.only);
  const step = (f: () => string) => { const back = snapshot([...o.units.map((u) => u.items), ...(o.wagon ? [o.wagon] : [])]), n = held?.c ?? null; said = f(); did++; undo = () => { back(); did--; said = ''; undo = null; fresh = null; sfx('back'); o.changed?.(); paint(); }; held = null; swap = null; fresh = n; sfx('pick'); o.changed?.(); paint(); fresh = null; };
  const give = (to: Bag) => {
    if (!held || !allowed(to)) { sfx('warn'); return; }
    if (to !== 'wagon' && full(to)) { sfx('tap'); swap = swap === to ? null : to; paint(); return; }
    const { c, at } = held; step(() => { move(bag(at), c, bag(to)); return to === 'wagon' ? `The ${item(c).name} is in the wagon.` : `${to.name} has the ${item(c).name} now.`; });
  };
  const pick = (c: Carried, at: Bag) => {
    if (held && swap && at === swap) { const { c: mine, at: from } = held, u = swap; step(() => { move(bag(from), mine, u.items, c); return `${u.name} has the ${item(mine).name}, and the ${item(c).name} went to ${name(from)}.`; }); return; }
    sfx('tap'); said = ''; undo = null; swap = null; held = held?.c === c ? null : { c, at }; paint();
  };
  const row = (u: Unit) => {
    const can = allowed(u), mine = held?.at === u, hand = armed(u), tag = el('span', 'offer');
    if (can) add(tag, ...gain(u, held!.c.id), el('b', { class: 'give' }, full(u) ? 'Swap' : 'Give'));
    const e = el('div', { class: `man${mine ? ' from' : ''}${can ? ' can' : ''}${swap === u ? ' swap' : ''}`, 'data-who': u.id, on: () => { if (can) give(u); } },
      el('button', { type: 'button', class: 'mug', 'aria-label': u.name, on: (q) => { q.stopPropagation(); if (can) give(u); else if (o.about) { sfx('open'); o.about(u, paint); } } }, faceOf(u)),
      el('div', 'top', el('b', {}, u.name), el('small', {}, `${cls(u).name} · Lv ${u.level}`), tag),
      el('div', 'slots', ...u.items.map((c) => slot(c, { class: `${c === held?.c ? 'pick ' : ''}${c === hand ? 'hand ' : ''}${c === fresh ? 'fresh ' : ''}${canUse(u, item(c)) ? '' : 'cant'}`, on: () => pick(c, u) })), ...Array.from({ length: Math.max(0, ROOM - u.items.length) }, (_, i) => empty(can && !i))));
    return e;
  };
  /** one small face: gives what is held, or goes to that person in the list */
  const small = (u: Unit) => {
    const can = allowed(u), g = can ? change(u, held!.c.id) : null, use = !held || canUse(u, item(held.c.id)), up = g ? (g.bare ? 1 : g.atk) : 0;
    return el('button', { type: 'button', class: `face1${can ? ' can' : ''}${use ? '' : ' no'}${held?.at === u ? ' from' : ''}${swap === u ? ' swap' : ''}`, 'data-face': u.id, 'aria-label': u.name, on: () => { if (can) { give(u); go(u); } else { sfx('tap'); go(u, true); } } }, el('div', 'mug', faceOf(u)), up ? el('i', `tri ${up > 0 ? 'good' : 'bad'}`, up > 0 ? '▲' : '▼') : can && full(u) ? el('i', 'tri', '⇄') : null);
  };
  const go = (u: Unit, flash = false) => { const e = team.querySelector<HTMLElement>(`[data-who="${u.id}"]`); if (!e) return; team.scrollTop = e.offsetTop - team.offsetTop - (team.clientHeight - e.offsetHeight) / 2; if (flash) e.classList.add('found'); edge(team); };
  const paint = () => {
    refill(team, ...o.units.map(row)); const crowd = o.units.length > CROWD || wide; rail.style.display = crowd ? '' : 'none'; rail.replaceChildren(...(crowd ? o.units.map(small) : []));
    if (o.wagon) {
      const p = piles(o.wagon), can = allowed('wagon'); let list = cart.querySelector<HTMLElement>('.slots'); if (!list) { list = fades(el('div', 'slots')); cart.append(el('div', 'top'), list); cart.addEventListener('click', () => { if (allowed('wagon')) give('wagon'); }); }
      if (p.length <= 10) wide = false; body.classList.toggle('open', wide);
      const all = p.length > 10 ? el('button', { type: 'button', class: 'all', id: 'all', on: (e) => { e.stopPropagation(); sfx('tap'); wide = !wide; paint(); } }, wide ? 'Show less' : `Show all ${o.wagon.length}`) : '';
      cart.classList.toggle('can', can); cart.firstElementChild!.replaceChildren(el('b', {}, 'Wagon'), el('small', {}, p.length ? '' : 'Nothing in it'), all, can ? el('span', 'offer', el('b', 'give', 'Put here')) : '');
      refill(list, ...p.map((q) => slot(q[0]!, { class: `${held?.at === 'wagon' && q.includes(held.c) ? 'pick ' : ''}${fresh && q.includes(fresh) ? 'fresh' : ''}`, n: q.length > 1 ? `×${q.length}` : undefined, on: () => pick(q[0]!, 'wagon') })), ...Array.from({ length: Math.max(can ? 1 : 0, ROOM - p.length) }, (_, i) => empty(can && !i)));
    }
    if (!held) { info.className = 'held idle'; info.replaceChildren(said ? el('p', {}, said) : el('p', 'dim', o.note && !did ? el('b', {}, `${o.note} `) : null, `Tap an item to see what it does, then tap whoever should have it.${o.units.length > CROWD ? ' The small faces at the top work too, and they find somebody in the list.' : o.about ? ' Tap a face to see how somebody is doing.' : ''}`), undo ? el('div', 'keys', button([sign('back'), 'Undo'], () => undo?.(), { id: 'undo' })) : ''); edges(); return; }
    const { c, at } = held, i = item(c), u = at === 'wagon' ? null : at, keys: HTMLElement[] = []; info.className = 'held';
    if (u && (isWeapon(i) || i.kind === 'staff') && canUse(u, i) && u.items.indexOf(c) > 0 && armed(u) !== c && (!o.only || u === o.only)) keys.push(button('Take in hand', () => step(() => { takeUp(u, c); return `${u.name} has the ${i.name} in hand.`; }), { class: 'main', id: 'hand' }));
    if (u && o.battle && i.kind === 'use' && ['heal', 'cure', 'promote', 'boost'].includes(i.use!)) keys.push(button('Use', () => void use(u, c), { off: !canDrink(u, i), class: 'main', id: 'use' }));
    if (o.wagon && u) keys.push(button('To the wagon', () => give('wagon'), { id: 'store' }));
    if (o.battle) keys.push(button('Throw away', () => void ask(app, `Throw the ${i.name} away for good?`, 'Throw away', 'Keep it').then((ok) => { if (ok) step(() => { bag(at).splice(bag(at).indexOf(c), 1); return `The ${i.name} is gone.`; }); }), { id: 'toss' }));
    info.replaceChildren(el('div', 'line', itemIcon(c.id), el('b', {}, i.name), el('small', {}, `${i.uses > 1 ? `${c.uses} of ${i.uses} uses · ` : ''}${u ? u.name : 'Wagon'}`)), el('p', {}, swap ? el('b', 'upp', `${swap.name}'s hands are full. Tap what ${swap.name} should give back.`) : isWeapon(i) ? [el('b', {}, weaponFacts(u, c)), el('br'), i.text] : i.text), keys.length ? el('div', 'keys', ...keys) : ''); inSight(at === 'wagon' ? cart : team); edges();
  };
  const edges = () => { edge(team); const l = cart.querySelector<HTMLElement>('.slots'); if (l) edge(l); };
  const use = async (u: Unit, c: Carried) => {
    const i = item(c), b = o.battle!; if (!canDrink(u, i)) { said = ''; info.querySelector('.why')?.remove(); info.querySelector('p')!.after(el('p', 'why', why(u, c))); return; }
    const done = (t: string) => { held = null; undo = null; said = t; did++; sfx('join'); o.changed?.(); paint(); };
    if (i.use === 'promote') { choosePath(app, u, (to) => { drink(b, u, c); promote(u, to); done(`${u.name} is a ${cls(u).name} now.`); }); return; }
    if (i.use === 'boost' && !(await ask(app, `Use the ${i.name} on ${u.name}? It's gone afterwards.`, 'Use it', 'Not yet'))) return;
    const r = drink(b, u, c); done(r.stat ? `${u.name}'s ${BOOST[r.stat]} went up by ${r.n}.` : `${u.name} feels better.`);
  };
  sheet(app, o.title, body, () => o.back(did > 0), { class: 'tall' }); paint();
}

/** two or more people who stand side by side in a battle: the one whose turn it is gives and takes */
export const tradePage = (app: App, u: Unit, mates: Unit[], back: (did: boolean) => void) => suppliesPage(app, { title: 'Trade', units: [u, ...mates], only: u, back, note: u.past !== 'busy' ? `After a trade ${u.name} can still act, but not walk any more this turn.` : undefined });
/** a counter: tap what to buy, then who gets it. During a battle `people` is whoever stands there, and the wagon's things aren't for sale */
export function shopPage(app: App, purse: Purse, who: Unit | Unit[], goods: string[], back: (did: boolean) => void, changed?: () => void) {
  const people = Array.isArray(who) ? who : [who], town = Array.isArray(who);
  let tab: 'buy' | 'sell' = 'buy', at: string | null = null, sold: { c: Carried; from: Carried[]; n: number } | null = null, said = '', undo: (() => void) | null = null, did = 0, last: Bag | null = null, seen: string | null = null;
  const tabs = el('div', 'tabs'), list = fades(el('div', 'team')), foot = el('div', 'foot'), purseText = el('span', 'gold'), body = el('div', 'supplies counter', tabs, list, foot);
  const step = (f: () => string) => { const b = snapshot([...people.map((u) => u.items), purse.convoy], purse); said = f(); did++; undo = () => { b(); did--; said = ''; undo = null; last = null; sold = null; sfx('back'); changed?.(); paint(); }; sfx('gold'); changed?.(); paint(); last = null; };
  const news = () => (said ? el('div', 'news', el('span', {}, said), undo ? button([sign('back'), 'Undo'], () => undo?.(), { id: 'undo' }) : null) : null);
  const buyFor = (to: Bag) => {
    if (!at) return; const id = at, i = item(id);
    if (i.price > purse.gold) { sfx('warn'); undo = null; said = 'There isn\'t enough gold for that.'; paint(); return; }
    if (to !== 'wagon' && full(to)) { sfx('warn'); undo = null; said = `${to.name}'s hands are full. The wagon has room.`; paint(); return; }
    last = to; step(() => { buy(purse, id, to === 'wagon' ? purse.convoy : to.items); return to === 'wagon' ? `The ${i.name} is in the wagon.` : `${to.name} has ${an(i.name)}.`; });
  };
  const buying = () => {
    refill(list, el('div', 'wares', ...goods.map((id) => {
      const i = item(id), dear = i.price > purse.gold, own = [...people.flatMap((u) => u.items), ...purse.convoy].filter((c) => c.id === id).length;
      return el('button', { type: 'button', class: `ware${id === at ? ' pick' : ''}${dear ? ' dear' : ''}`, 'data-item': id, on: () => { sfx('tap'); at = at === id ? null : id; said = ''; undo = null; paint(); } }, itemIcon(id), el('span', {}, i.name), el('small', {}, el('b', {}, `${gold(i.price)} g`), own && town ? `have ${own}` : ''));
    })));
    if (!at) { foot.replaceChildren(el('div', 'held idle', news() ?? el('p', 'dim', town ? 'Tap something to see what it does and who can use it.' : did || people[0]!.past ? 'Tap something to see what it does.' : `Tap something to see what it does. After buying or selling ${people[0]!.name} can still act, but not walk any more this turn.`))); return; }
    const id = at, i = item(id), dear = i.price > purse.gold;
    const tile = (u: Unit) => { const g = gain(u, id), has = u.items.filter((c) => c.id === id).length; return el('button', { type: 'button', class: `buyer${canUse(u, i) ? '' : ' no'}${full(u) || dear ? ' off' : ''}${last === u ? ' fresh' : ''}`, 'data-who': u.id, on: () => buyFor(u) }, el('div', 'mug', faceOf(u)), el('b', {}, u.name), ...(g.length ? g : [el('em', 'dim', has ? `has ${has}` : 'has none')]), el('small', {}, full(u) ? 'Full' : `${u.items.length} of ${ROOM}`)); };
    const inWagon = purse.convoy.filter((c) => c.id === id).length;
    // with many people, those who can use it come first
    const order = people.length > 12 ? [...people].sort((a, b) => Number(canUse(b, i)) - Number(canUse(a, i))) : people, y = foot.querySelector('.buyers')?.scrollTop ?? 0, buyers = fades(el('div', `buyers${people.length > 6 ? ' many' : ''}`, ...order.map(tile)));
    foot.replaceChildren(el('div', 'held', el('div', 'line', itemIcon(id), el('b', {}, i.name), el('small', {}, i.uses > 1 ? `${i.uses} uses` : '')), el('p', {}, isWeapon(i) ? [el('b', {}, weaponFacts(null, { id, uses: i.uses })), el('br'), i.text] : i.text)),
      news() ?? el('h3', dear ? 'low' : '', dear ? `You need ${gold(i.price - purse.gold)} more gold` : `Buy for ${gold(i.price)} gold: tap who gets it`),
      buyers, el('button', { type: 'button', class: `tocart${dear ? ' off' : ''}${last === 'wagon' ? ' fresh' : ''}`, 'data-who': 'wagon', on: () => buyFor('wagon') }, sign('convoy'), el('b', {}, 'Wagon'), el('small', {}, inWagon ? `has ${inWagon}` : 'has none'), el('span', 'offer', 'Put it here'))); if (seen === id) buyers.scrollTop = y; seen = id; edge(buyers);
  };
  const selling = () => {
    const price = (c: Carried, from: Carried[], n = 1, k = '') => slot(c, { class: `${k} ${sold?.c === c ? 'pick ' : ''}${worth(c) ? '' : 'cant'}`, n: n > 1 ? `×${n}` : worth(c) ? gold(worth(c)) : '–', on: () => { sfx('tap'); said = ''; undo = null; sold = sold?.c === c ? null : { c, from, n }; paint(); } });
    refill(list, ...people.map((u) => el('div', { class: 'man', 'data-who': u.id }, el('div', 'mug', faceOf(u)), el('div', 'top', el('b', {}, u.name), el('small', {}, `${cls(u).name} · Lv ${u.level}`)), el('div', 'slots', ...u.items.map((c) => price(c, u.items, 1, c === armed(u) ? 'hand' : '')), ...Array.from({ length: Math.max(0, ROOM - u.items.length) }, () => empty(false))))),
      ...(town ? [el('div', 'cart', el('div', 'top', el('b', {}, 'Wagon'), el('small', {}, purse.convoy.length ? '' : 'Nothing in it')), el('div', 'slots', ...piles(purse.convoy).map((q) => price(q[0]!, purse.convoy, q.length))))] : []));
    if (!sold) { foot.replaceChildren(el('div', 'held idle', news() ?? el('p', 'dim', 'Tap what you want to sell. The numbers are what the shop pays.'))); return; }
    const { c, from, n } = sold, w = worth(c), i = item(c);
    foot.replaceChildren(el('div', 'held', el('div', 'line', itemIcon(c.id), el('b', {}, i.name), el('small', {}, i.uses > 1 ? `${c.uses} of ${i.uses} uses` : '')), el('p', {}, w ? i.text : 'The shop doesn\'t buy this.'), w ? el('div', 'keys', button(`Sell for ${gold(w)} gold`, () => { step(() => { sell(purse, c, from); const more = n > 1 ? from.find((q) => q.id === c.id && q.uses === c.uses) : undefined; sold = more ? { c: more, from, n: n - 1 } : null; return `Sold the ${i.name} for ${gold(w)} gold.`; }); }, { class: 'main', id: 'sell' })) : ''), ...(said ? [news()!] : []));
  };
  const paint = () => {
    purseText.textContent = `${gold(purse.gold)} gold`;
    tabs.replaceChildren(...(['buy', 'sell'] as const).map((t) => el('button', { class: t === tab ? 'on' : '', type: 'button', id: `tab${t}`, on: () => { if (t === tab) return; sfx('tap'); tab = t; at = null; sold = null; said = ''; undo = null; list.scrollTop = 0; paint(); } }, t === 'buy' ? 'Buy' : 'Sell')), purseText);
    if (tab === 'buy') buying(); else selling(); inSight(list); edge(list);
  };
  sheet(app, goods.some((g) => isWeapon(item(g))) ? 'Armory' : 'Shop', body, () => back(did > 0), { class: 'tall' }); paint();
}
