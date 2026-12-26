/** The menu during a battle: how it stands, who is here, settings, leaving. */
import type { Fight } from '../game/fight.ts';
import { button, el } from './dom.ts';
import { sheet } from './pages.ts';
import { ask } from './ask.ts';
import { settingsList } from './settings.ts';
import { unitCard, unitPage } from './cards.ts';
import { sfx } from '../audio/sfx.ts';
export function battleMenu(f: Fight) {
  const b = f.b, d = f.def, alive = (s: string) => b.units.filter((u) => u.side === s && u.hp > 0 && !(s === 'enemy' && u.carriedBy)), body = el('div', 'bmenu'), dawn = f.dawn(), eve = f.eve(), fresh = !!dawn && JSON.stringify(dawn) === JSON.stringify(b);
  const team = el('div', 'list cards', ...alive('player').map((u) => { const c = unitCard(u); c.classList.toggle('spent', u.done); c.addEventListener('click', () => { sfx('open'); f.page(unitPage(b, u)); }); return c; }));
  body.append(el('div', 'goalbox', el('b', {}, d.goalText), el('span', {}, d.how ?? ''), el('span', {}, d.lose ?? 'Lost if Tamsin falls.')),
    el('div', 'tally', el('span', {}, el('b', {}, b.turn), 'turn'), el('span', 'p', el('b', {}, alive('player').length), 'yours'), alive('ally').length ? el('span', 'a', el('b', {}, alive('ally').length), 'allies') : '', el('span', 'e', el('b', {}, alive('enemy').length), 'foes'), el('span', {}, el('b', {}, b.gold.toLocaleString('en-US')), 'gold')),
    el('div', 'keys', button('Save and leave', () => { page.close(); f.leave('title'); }, { id: 'leave' })),
    el('h3', {}, 'Made a mistake?'), el('div', 'keys col', ...(dawn ? [button(`Back to the start of turn ${b.turn}`, () => { if (fresh) return; void ask(f.app, `Go back to how everything stood when turn ${b.turn} began? Whatever you did since then is undone.`, 'Go back', 'Stay here').then((ok) => { if (ok) { page.close(); f.leave('round'); } }); }, { id: 'round', off: fresh })] : []),
      eve ? button(`Back to the start of turn ${eve.turn}`, () => void ask(f.app, `Go back to how everything stood when turn ${eve.turn} began? Whatever has happened since then is undone, on both sides.`, 'Go back', 'Stay here').then((ok) => { if (ok) { page.close(); f.leave('before'); } }), { id: 'before' }) : null,
      button('Start the battle over', () => void ask(f.app, 'Begin this battle again from the first turn?', 'Start over', 'Stay here').then((ok) => { if (ok) { page.close(); f.leave('again'); } }), { id: 'again' })),
    dawn && fresh ? el('p', 'dim', 'You haven\'t done anything yet this turn.') : '',
    el('h3', {}, 'Your people'), team, el('h3', {}, 'Settings'), settingsList());
  const page = sheet(f.app, d.name, body, () => {});
}
