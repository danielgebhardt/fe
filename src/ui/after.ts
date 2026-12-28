/** What became of everybody: one page for each, turned by a tap, forward and back. */
import type { App } from '../game/app.ts';
import type { Game } from '../game/save.ts';
import { sfx } from '../audio/sfx.ts';
import { face, picture } from '../art/faces.ts';
import { after } from '../story/after.ts';
import { button, el, hide, quotes, show } from './dom.ts';

export function afterPages(app: App, g: Game, back: () => void = () => {}) {
  const pages = after(g),
    veil = show(app.ui, el('div', 'veil')),
    card = show(veil, el('div', 'page after')),
    time = `${Math.floor(g.seconds / 3600)} hours and ${Math.floor(g.seconds / 60) % 60} minutes`;
  let n = 0;
  const end = () => {
      hide(veil);
      back();
    },
    /** more of this page than the screen shows: that comes first */
    more = () => card.scrollTop + card.clientHeight < card.scrollHeight - 8,
    turn = (d: number) => {
      if (d > 0 && more()) {
        card.scrollBy({ top: card.clientHeight * 0.6, behavior: 'smooth' });
        return;
      }
      n = Math.max(0, n + d);
      if (n > pages.length) end();
      else paint();
    },
    paint = () => {
      const p = pages[n],
        head = el(
          'header',
          {},
          el('span', 'dim', p ? `${n + 1} of ${pages.length}` : ''),
          button('Close', end, { class: 'small', sound: 'back', id: 'close' }),
        );
      if (p) {
        const big = el('canvas', 'px big'),
          from = picture(p.faces[0]!, 'plain');
        big.width = from.width;
        big.height = from.height;
        big.getContext('2d')!.drawImage(from, 0, 0);
        card.replaceChildren(
          head,
          el('div', `who ${p.gone ? 'gone' : ''}`, big),
          el('h2', {}, quotes(p.name)),
          ...p.text.map((t, i) => (i ? el('div', 'tie', face(p.faces[i] ?? p.faces[0]!), el('p', {}, quotes(t))) : el('p', {}, quotes(t)))),
        );
      } else
        card.replaceChildren(
          head,
          el('h2', {}, 'The End'),
          el('p', {}, `${g.done.length} battles won in ${g.turns} turns. ${time} on the road.`),
          el('p', {}, 'Thank you for playing.'),
          el(
            'p',
            'dim',
            'The road stays open: whatever is left on the map can still be done, and the tower is always there. These pages are in the menu of the map.',
          ),
        );
      card.append(
        el(
          'div',
          'keys',
          button('Back', () => turn(-1), { off: !n, sound: 'back', id: 'earlier' }),
          button(p ? 'Next' : 'Go on', () => turn(1), { class: 'main', id: 'later' }),
        ),
      );
      card.scrollTop = 0;
    };
  // a tap beside the buttons turns the page as well, but never closes the last one by accident
  card.addEventListener('click', () => {
    if (n >= pages.length) return;
    sfx('tap');
    turn(1);
  });
  paint();
}
