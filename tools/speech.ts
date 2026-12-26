/** Every text of the story in the speech box, on small screens: `npx tsx tools/speech.ts` lists those that don't fit (needs `npm run dev`; SPOILERS). */
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { SCENES } from '../src/story/scenes.ts';
import { BATTLES } from '../src/story/battles.ts';
import { CAST } from '../src/story/cast.ts';
const texts: [where: string, text: string, note: boolean][] = [];
for (const [id, t] of Object.entries(SCENES)) for (const l of t.split('\n')) { const m = /^(?:(>) |[\w|]+(?:\(\w+\))?: )(.*)$/.exec(l); if (m) texts.push([id, m[2]!, !!m[1]]); }
for (const d of Object.values(BATTLES)) { for (const [k, g] of [...Object.entries(d.houses ?? {}), ...Object.entries(d.villages ?? {})]) for (const t of g.text) texts.push([`${d.id} ${k}`, t, false]); for (const [k, q] of Object.entries(d.quotes ?? {})) for (const t of [q.fight, q.dies]) if (t) texts.push([`${d.id} ${k}`, t, false]); }
for (const h of Object.values(CAST)) for (const t of [h.hurts, h.dies]) if (t) texts.push([h.id, t, false]);
const b = await chromium.launch({ executablePath: existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let bad = 0;
await Promise.all((['360x640', '390x844', '412x892', '740x360'] as const).map(async (size) => {
  const [width, height] = size.split('x').map(Number) as [number, number], p = await b.newPage({ viewport: { width, height } }); await p.goto('http://localhost:5210/'); await p.waitForFunction('window.__bn?.ready'); await p.evaluate('document.fonts.ready');
  const over = await p.evaluate(`(async (texts) => { const { spoken } = await import('/src/ui/dom.ts'), app = document.querySelector('#ui') ?? window.__bn.app.ui, box = document.createElement('div'); box.className = 'stage'; app.append(box); const out = [];
    const sp = document.createElement('div'), q = document.createElement('p'); sp.append(q); box.append(sp); sp.className = 'speech in'; q.textContent = 'x'; await document.fonts.load('italic 500 20px Alegreya');
    texts.forEach(([, t, note], i) => { sp.className = note ? 'speech note in' : 'speech in'; const s = spoken(t); s.upto(999); q.replaceChildren(...s.nodes); const c = getComputedStyle(sp), room = sp.clientHeight - parseFloat(c.paddingTop) - (note ? parseFloat(c.paddingBottom) : 4), h = q.getBoundingClientRect().height; if (h > room + 0.5) out.push([i, Math.round(h - room)]); }); return out; })(${JSON.stringify(texts)})`) as [number, number][];
  bad += over.length; console.log(`${size}: ${over.length} of ${texts.length} don't fit`); for (const [i, px] of over) console.log(`  +${px}px ${texts[i]![0]} (${texts[i]![1].length}) ${texts[i]![1]}`);
}));
await b.close(); process.exit(bad ? 1 : 0);
