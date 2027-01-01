/**
 * The switch for hard mode, by touch: `npx tsx e2e/hard.ts [360x640] [folder for pictures] [ways|defeats|wins|few|tower|tale|screens]` (needs `npm run dev`).
 * It is off whenever the page before a battle is opened; what the page says is what the look at the field and the battle have; the battle says that it is a hard one; every way back to its beginning begins
 * a hard one again, also with the game closed in between, and the way over the map turns it off. Then the page on six screens.
 */
import { readFileSync } from 'node:fs';
import type { Page } from 'playwright';
import { HOME, launch } from './browser.ts';
import { trial } from '../src/game/trial.ts';
import type { Game } from '../src/game/save.ts';
import { KEY } from '../src/name.ts';
import { hardText, hardy } from '../src/rules/hard.ts';
import { WHOLE } from '../src/story/route.ts';
import { BATTLES } from '../src/story/battles.ts';
import { foe } from '../src/rules/setup.ts';
import { party } from '../tests/parties.ts';
import { LESSONS } from '../src/ui/teach.ts';

const [w, h] = (process.argv[2] ?? '360x640').split('x').map(Number) as [number, number],
  dir = process.argv[3],
  ID = 'c17',
  KEPT = `${KEY}.save1.v1`;
const b = await launch();
const must = (ok: unknown, t: string) => {
  if (!ok) throw new Error(`NOT: ${t}`);
  console.log(`ok  ${t}`);
};
const real = {
  ...(JSON.parse(readFileSync(new URL(`../tests/real/${ID}.json`, import.meta.url), 'utf8')) as Game),
  slot: 1,
  next: undefined,
  battle: undefined,
  saved: Date.now(),
};
async function phone(width: number, height: number, g: Game) {
  const p = await (await b.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true })).newPage();
  p.on('pageerror', (e) => {
    throw e;
  });
  // (every lesson has been read: they have a check of their own)
  await p.addInitScript(`window.__manual = true; localStorage.setItem('${KEY}.taught.v1', '${JSON.stringify(Object.keys(LESSONS))}')`);
  await p.goto(`${HOME}/src/name.ts`);
  await p.evaluate(([k, t]) => localStorage.setItem(k!, t!), [KEPT, JSON.stringify(g)]);
  await p.goto(`${HOME}/`);
  return p;
}
const go = async (p: Page, s: number) => {
  for (let i = 0; i < s * 4; i++) {
    await p.evaluate(
      `(async () => { const a = __bn.app; for (let i = 0; i < 5; i++) { a.frame(.05, false); for (let k = 0; k < 12; k++) await null; } a.frame(.001, ${i % 8 === 0}); })()`,
    );
    await p.waitForTimeout(4);
  }
};
const tap = async (p: Page, s: string) => {
  await p.locator(s).last().tap({ force: true });
  await go(p, 0.4);
  await p.waitForTimeout(240);
};
/** goes on, past whatever is told on the way, until this is so */
const until = async (p: Page, q: string, t: string) => {
  for (let i = 0; i < 120; i++) {
    if (await p.evaluate(q)) return;
    await p.evaluate(`document.querySelector('#skip, .veil.clear:not(.out), .lesson .main')?.click()`);
    await go(p, 0.5);
  }
  throw new Error(`NOT: ${t}`);
};
const open = async (p: Page) => {
    await p.waitForFunction('window.__bn?.ready');
    await go(p, 1);
    await tap(p, '#continue');
  },
  march = async (p: Page, key = '#march') => {
    await until(p, `!!document.querySelector('${key}')`, 'the map');
    await tap(p, key);
    await until(p, `!!document.querySelector('.crowd, .floors, .prep')`, 'the page before the battle');
  };
const kept = (p: Page) => p.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEPT) as Promise<Game>,
  text = (p: Page, s: string) => p.locator(s).last().innerText(),
  on = (p: Page) =>
    p.evaluate(`(() => { const e = document.querySelector('#hard'); return e.matches('.on') && e.getAttribute('aria-pressed') === 'true'; })()`),
  /** everybody who isn't the company's, with what they have */
  foes = (p: Page, from: string) =>
    p.evaluate(`Object.fromEntries(${from}.units.filter((u) => u.side === 'enemy').map((u) => [u.id, u.stats]))`) as Promise<
      Record<string, Record<string, number>>
    >,
  placing = (p: Page) => until(p, '!!__bn.game.fight?.early && !!document.querySelector("#begin")', 'people are given their places'),
  F = '__bn.game.fight';
/** the battle on the screen is a hard one or not, in what is kept, in what it says and in its menu */
const isHard = async (p: Page, yes: boolean, when: string) => {
  const k = await kept(p),
    there = [k.battle, k.round, k.next].filter((q) => q?.id === ID);
  must(
    (await p.evaluate(`!!${F}.b.hard`)) === yes && there.every((q) => !!q!.hard === yes) && (await p.locator('.bar .tough').count()) === +yes,
    `${yes ? 'a hard battle, and it says so' : 'a battle as usual'}: ${when}`,
  );
};

const shot = async (p: Page, t: string) => {
  if (!dir) return;
  await p.evaluate('__bn.app.frame(.001, true)');
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${dir}/hard-${t}.png` });
};
/** the switch itself, and the ways back to the beginning of a battle */
const ways = async () => {
  const p = await phone(w, h, real);
  await open(p);
  await march(p);
  must(!(await on(p)) && !(await p.locator('#hardtext').count()), 'the switch is off');
  await shot(p, 'off');
  const usual = Number(/(\d+) more health/.exec(await text(p, '.sum'))?.[1] ?? 0);
  await tap(p, '#field');
  await until(p, `!!document.querySelector('.lookout .goal')`, 'a look at the field');
  const plain = await foes(p, '__bn.app.scene.b');
  must(!(await p.locator('.lookout .tough').count()), 'the field as usual');
  await tap(p, '#lookend');
  await until(p, `!document.querySelector('.lookout')`, 'back from the field');
  await tap(p, '#hard');
  await p.waitForTimeout(500);
  must((await on(p)) && (await text(p, '#hardtext')) === hardText(ID), 'a tap turns it on, and the page says what it adds');
  must(
    await p.evaluate(
      `(() => { const r = document.querySelector('#hardtext').getBoundingClientRect(), f = document.querySelector('.page > .keys').getBoundingClientRect(); return r.top >= 0 && r.bottom <= f.top + 12; })()`,
    ),
    'what it adds is in sight',
  );
  must(Number(/(\d+) more health/.exec(await text(p, '.sum'))![1]) === usual + hardy(ID).hp, 'the line above the button counts both');
  await shot(p, 'on');
  await tap(p, '#field');
  await until(p, `!!document.querySelector('.lookout .tough')`, 'the look at the field says that it is hard');
  const shown = await foes(p, '__bn.app.scene.b'),
    more = hardy(ID);
  must(
    Object.keys(shown).length === Object.keys(plain).length &&
      Object.entries(shown).some(([id, s]) => s.hp! > plain[id]!.hp!) &&
      Object.entries(shown).every(([id, s]) => s.hp === plain[id]!.hp || Object.entries(more).every(([k, n]) => s[k] === plain[id]![k]! + n)),
    'and the foes there have as much more as the page says',
  );
  await shot(p, 'field');
  await tap(p, '#lookend');
  await until(p, `!document.querySelector('.lookout')`, 'back from the field');
  must(await on(p), 'it is still on after that');
  await tap(p, '#close');
  await march(p);
  must(!(await on(p)), 'whoever goes back to the map finds it off');
  await tap(p, '#hard');
  await tap(p, '#battle');
  must((await kept(p)).next?.hard === true, 'it is kept with setting out');
  await p.reload();
  await open(p);
  await placing(p);
  await isHard(p, true, 'set out, closed and opened');
  must(JSON.stringify(await foes(p, `${F}.b`)) === JSON.stringify(shown), 'the foes are those of the look at the field');
  await shot(p, 'battle');
  await tap(p, '#menu');
  must((await text(p, '.goalbox .tougher')) === hardText(ID), 'the menu says what it adds');
  await shot(p, 'menu');
  await tap(p, '#leave');
  await p.reload();
  await open(p);
  await placing(p);
  await isHard(p, true, 'left while people were given their places');
  await tap(p, '#menu');
  await tap(p, '#others');
  await p.reload();
  await open(p);
  await march(p);
  must((await on(p)) && (await text(p, '#hardtext')) === hardText(ID), 'back on the map to bring others, closed and opened: the switch is still on');
  await tap(p, '#hard');
  await tap(p, '#close');
  await p.reload();
  await open(p);
  await march(p);
  must(!(await on(p)) && !(await kept(p)).hard, 'and turned off there it stays off');
  await tap(p, '#hard');
  await tap(p, '#battle');
  await placing(p);
  await isHard(p, true, 'turned on again');
  must(
    await p.evaluate(
      `(() => { const g = document.querySelector('#goal'), t = g.querySelector('.tough'), h = g.offsetHeight, r = t.getBoundingClientRect(), x = document.createRange(); x.selectNodeContents(g.querySelector('span')); const over = x.getBoundingClientRect().bottom > r.top + 4; t.style.display = 'none'; const same = g.offsetHeight === h; t.style.display = ''; return same && !over; })()`,
    ),
    'the sign takes no room from the goal and lies over none of its words',
  );
  await tap(p, '#begin');
  await until(p, `${F}.state === 'idle' && !${F}.early`, 'the first turn');
  await isHard(p, true, 'the first turn');
  await tap(p, '#menu');
  await tap(p, '#again');
  await tap(p, '#yes');
  await placing(p);
  await isHard(p, true, 'begun anew from the menu');
  await p.context().close();
};
/** and after a defeat */
const defeats = async () => {
  const p = await phone(w, h, real);
  await open(p);
  await march(p);
  await tap(p, '#hard');
  await tap(p, '#battle');
  await placing(p);
  /** the lead falls, and the turn is over */
  const lose = async () => {
    await tap(p, '#begin');
    await until(p, `${F}.state === 'idle' && !${F}.early`, 'the first turn');
    await p.evaluate(`${F}.b.units.find((u) => u.lead).hp = 0`);
    await p.evaluate(`document.querySelector('#end').click()`);
    for (let i = 0; i < 60 && !(await p.locator('#retry').count()); i++) {
      await p.evaluate(`document.querySelector('#yes, .veil.clear:not(.out), .dim:not(.out)')?.click()`);
      await go(p, 0.5);
    }
    await p.reload();
    await open(p);
    await until(p, `!!document.querySelector('#retry')`, 'the defeat is asked about');
  };
  await lose();
  must(/Hard mode stays on/.test(await text(p, '.ask')), 'after a defeat it says that hard mode stays on');
  await shot(p, 'defeat');
  await tap(p, '#retry');
  await placing(p);
  await isHard(p, true, 'begun anew after a defeat');
  await lose();
  await tap(p, '#tomap');
  await march(p);
  must(!(await on(p)), 'over the map it is off again');
  await tap(p, '#battle');
  await placing(p);
  await isHard(p, false, 'set out without it');
  await tap(p, '#menu');
  must(!(await p.locator('.goalbox .tougher').count()), 'and the menu says nothing');
  await p.context().close();
};
/** and after a victory */
const wins = async () => {
  const p = await phone(w, h, real);
  await open(p);
  await march(p);
  await tap(p, '#hard');
  await tap(p, '#battle');
  await placing(p);
  await tap(p, '#begin');
  await until(p, `${F}.state === 'idle' && !${F}.early`, 'the first turn');
  await p.evaluate(`${F}.b.units.find((u) => u.boss).hp = 0`);
  await p.evaluate(`document.querySelector('#end').click()`);
  for (let i = 0; i < 200 && !(await kept(p)).done.includes(ID); i++) {
    await p.evaluate(`document.querySelector('#yes, #skip, .veil.clear:not(.out), .dim:not(.out), .veil:not(.out) .main')?.click()`);
    await go(p, 0.5);
  }
  await p.reload();
  await open(p);
  await until(p, `!!document.querySelector('#march')`, 'the map after the victory');
  const g = await kept(p);
  must(g.done.includes(ID) && !/"(hard|braced)":/.test(JSON.stringify(g)), 'a hard battle is won, and nothing of it is left in the game');
  await march(p);
  must((await p.locator('#hard').count()) === 1 && !(await on(p)), 'and the switch is off for the next one');
  await p.context().close();
};

// the tower has a page of its own in between, and a tale is played by people who are always the same
const tower = async () => {
  const t = await phone(w, h, real);
  await open(t);
  await until(t, `!!document.querySelector('#march')`, 'the map');
  await t.evaluate(`(() => { const a = __bn.game.atlas; a.at = a.sel = a.flags().find((q) => q.floors); a.paint(); })()`);
  await march(t, '#tower');
  await tap(t, '.floors .floor:not(.none)');
  await until(t, `!!document.querySelector('.crowd')`, 'the page before a floor');
  await tap(t, '#hard');
  await tap(t, '#battle');
  const up = (await kept(t)).next;
  must(up?.hard === true && up.id.startsWith('t'), `a floor of the tower in hard mode (${up?.id})`);
  await t.context().close();
};
const tale = async () => {
  const s = await phone(w, h, { ...trial(WHOLE.slice(0, WHOLE.indexOf('s12'))), slot: 1, next: undefined, saved: Date.now() });
  await open(s);
  await until(s, `!!document.querySelector('#march')`, 'the map');
  await s.evaluate(`(() => { const a = __bn.game.atlas; a.at = a.sel = a.flags().find((q) => q.battle === 's12'); a.paint(); })()`);
  await march(s);
  must((await s.locator('#battle').count()) && !(await s.locator('#hard').count()), 'a tale has no switch');
  await s.context().close();
};
/** a company that has lost everybody it can: the foes have less for that, and the line above the button counts it */
const few = async () => {
  const p = await phone(w, h, { ...party('c12', 'alone'), next: undefined, battle: undefined, saved: Date.now() });
  await open(p);
  await march(p);
  await tap(p, '#field');
  await until(p, `!!document.querySelector('.lookout .goal')`, 'a look at the field');
  const them = await foes(p, '__bn.app.scene.b');
  await tap(p, '#lookend');
  await until(p, `!document.querySelector('.lookout')`, 'back from the field');
  await tap(p, '#hard');
  const all = Object.values(BATTLES.c12!.foes).filter((f) => !f.hero && !f.iron && (f.side ?? 'enemy') === 'enemy'),
    mean = (l: number[]) => l.reduce((n, q) => n + q, 0) / l.length,
    less = mean(all.map((f) => foe(f, 0, 0, 'q').stats.hp)) - mean(Object.values(them).map((q) => q.hp!)),
    says = Number(/(\d+) more health/.exec(await text(p, '.sum'))?.[1] ?? 0);
  must(
    less > 2 && Math.abs(says - Math.max(0, hardy('c12').hp - less)) <= 3 && says < hardy('c12').hp,
    `for a company of few people the line says what it comes to (${says}, and not ${hardy('c12').hp})`,
  );
  await p.context().close();
};

// the page on small, low and large screens
const screens = () =>
  Promise.all(
    (
      [
        [320, 568],
        [375, 553],
        [412, 892],
        [568, 320],
        [740, 360],
        [1280, 720],
      ] as const
    ).map(async ([x, y]) => {
      const q = await phone(x, y, real);
      await open(q);
      await march(q);
      for (const now of ['off', 'on']) {
        const wrong = (await q.evaluate(`(() => {
        const r = (e) => e.getBoundingClientRect(), page = r(document.querySelector('.page:has(.prep)')), body = r(document.querySelector('.prep')), all = [...document.querySelectorAll('.page > .keys > *')], out = [];
        for (const e of all) {
          const a = r(e), id = e.id || e.className;
          if (a.left < body.left - 1 || a.right > body.right + 1 || a.bottom > page.bottom || a.bottom > innerHeight) out.push(id + ' sticks out');
          if (e.scrollWidth > e.clientWidth + 1) out.push(id + ' is cut off');
          const x = document.createRange(); x.selectNodeContents(e); const q = x.getBoundingClientRect();
          if (e.matches('.btn') && (q.left < a.left + 3 || q.right > a.right - 3)) out.push(id + ' has words at its edge');
          if (e.matches('.btn') && (a.height < 44 || a.width < 44)) out.push(id + ' is too small');
          for (const f of all) { const c = r(f); if (e !== f && a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) out.push(id + ' lies over ' + (f.id || f.className)); }
        }
        const room = r(document.querySelector('.page > .keys')).top - r(document.querySelector('.page:has(.prep) > header')).bottom;
        if (room < 100) out.push('only ' + room + ' pixels for the company');
        return out;
      })()`)) as string[];
        must(!wrong.length, `${x}x${y}, ${now}: every button is whole${wrong.map((e) => `; ${e}`).join('')}`);
        if (now === 'off') await tap(q, '#hard');
      }
      await q.context().close();
    }),
  );
const PARTS: Record<string, () => Promise<unknown>> = { ways, defeats, wins, few, tower, tale, screens };
await Promise.all((process.argv[4] ? [process.argv[4]] : Object.keys(PARTS)).map((k) => PARTS[k]!()));
await b.close();
console.log('all well');
