/** What the game costs while nobody needs anything from it: pictures a second, music that is turned off, and the world map, which is worked out beforehand. `npx tsx e2e/battery.ts` (needs `npm run dev`) */
import { HOME, launch } from './browser.ts';
import { trial } from '../src/game/trial.ts';
import { KEY } from '../src/name.ts';
import { WHOLE } from '../src/story/route.ts'; // (as late as the first autumn, so that the country of this very game has to be the one worked out)
const b = await launch('--autoplay-policy=no-user-gesture-required');
const p = await b.newPage({ viewport: { width: 412, height: 892 } }),
  wrong: string[] = [];
p.on('pageerror', (e) => wrong.push(e.message));
const js = <T = unknown>(s: string) => p.evaluate(s) as Promise<T>,
  must = (ok: unknown, t: string) => {
    if (!ok) throw new Error(`NOT: ${t}`);
    console.log(`ok  ${t}`);
  };
await p.addInitScript(
  `const A = AudioContext; window.AC = []; window.AudioContext = class extends A { constructor(o) { super(o); window.AC.push(this); } }; localStorage.setItem('${KEY}.taught.v1', '["wear","friends"]')`,
);
await p.goto(`${HOME}/src/name.ts`);
await p.evaluate(
  ([k, t]) => localStorage.setItem(k!, t!),
  [`${KEY}.save1.v1`, JSON.stringify({ ...trial(WHOLE.slice(0, WHOLE.indexOf('c17'))), slot: 1, saved: Date.now(), news: undefined })],
);
await p.goto(`${HOME}/`);
await p.waitForFunction('window.__bn?.ready');
// this machine has no graphics card: only the pictures are counted, not drawn
await js('(window.N = 0, __bn.app.stage.render = () => { N++; })');
const rate = async (s = 2) => {
  await p.waitForTimeout(900);
  const a = await js<number>('N'),
    t = Date.now();
  await p.waitForTimeout(s * 1000);
  return ((await js<number>('N')) - a) / ((Date.now() - t) / 1000);
};
const set = async (row: string, name: string) => {
  await p.locator('.set', { hasText: row }).locator('button', { hasText: name }).click();
};
await p.waitForFunction('!__bn.app.spare', undefined, { timeout: 20000 });
must(
  await js(`Promise.all([import('/src/game/atlas.ts'), import('/src/game/save.ts')]).then(([A, S]) => {
    A.expectCountry(__bn.app, S.newest().done);
    return __bn.app.spare() === true;
  })`),
  "the country of the newest game, in that game's season, is worked out while the first page is open",
);
await p.locator('#continue').click();
await p.waitForFunction('__bn.game.atlas');
await p.waitForTimeout(2500);
await js(`document.querySelectorAll('#goon, #got').forEach((e) => e.click())`);
const opens = await js<number>(
  `(() => { const G = __bn.game, A = G.atlas; const t = performance.now(); const q = new A.constructor(__bn.app, G.g); const ms = performance.now() - t; q.close(); return ms; })()`,
);
must(opens < 150, `so the map opens at once (${opens.toFixed(0)} ms)`);
await p.waitForFunction('!__bn.app.spare', undefined, { timeout: 20000 });
const faces = await js<boolean[]>(`import('/src/art/faces.ts').then((m) => __bn.game.g.co.units.map((u) => m.painted(u.face ?? u.id)))`);
must(faces.length > 4 && faces.every(Boolean), `and all ${faces.length} faces of the company are painted before anybody opens their page`);
await p.reload();
await p.waitForFunction('window.__bn?.ready');
await js('(window.N = 0, __bn.app.stage.render = () => { N++; })');
await p.locator('#continue').click();
await p.waitForFunction('__bn.game.atlas');
await p.waitForTimeout(3000);
let r = await rate();
must(r > 15 && r < 24, `the map breathes at ${r.toFixed(0)} pictures a second`);
await p.locator('#menu').click();
r = await rate();
must(r < 8, `behind a page ${r.toFixed(0)}`);
must((await js('AC[0].state')) === 'running', 'there is music');
await set('Music', 'Off');
await set('Sounds', 'Off');
await p.waitForTimeout(700);
must((await js('AC[0].state')) === 'suspended', 'with music and sounds off the sound rests altogether');
await p.waitForTimeout(2300);
must((await js('AC[0].state')) === 'suspended', 'and nothing wakes it');
await set('Music', 'Normal');
await p.waitForTimeout(900);
must((await js('AC[0].state')) === 'running', 'turned up, it is back');
await set('Battery saver', 'On');
await p.locator('.page .x').click();
r = await rate();
must(r < 12, `with the battery saver ${r.toFixed(0)}`);
await js('(__bn.app.scene.walking = true)');
r = await rate();
must(r > 24 && r < 33, `and ${r.toFixed(0)} while something moves`);
await p
  .locator('#menu')
  .click()
  .catch(() => {});
await js('(__bn.app.scene.walking = false)');
await p.waitForTimeout(300);
if (!(await p.locator('.settings').count())) await p.locator('#menu').click();
await set('Battery saver', 'Off');
await p.locator('.page .x').click();
await js('(__bn.app.scene.walking = true)');
r = await rate();
must(r > 50 && r < 63, `without it ${r.toFixed(0)}`);
await js('(__bn.app.scene.walking = false, __bn.app.touched = -1e9)');
r = await rate();
must(r < 12, `and ${r.toFixed(0)} once the phone has been left alone`);
must(!wrong.length, `no errors ${wrong.join(' ')}`);
await b.close();
