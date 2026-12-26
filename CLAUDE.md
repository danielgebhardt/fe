# Banneret: notes for Claude

- A successor to the two GBA Fire Emblem games for a phone (upright first, sideways works), original in story, names, art and music. Working title in `src/name.ts`. It began as a folder of rpg-strategy-game and shares nothing with that game.
- **The owner plays it without knowing the plot**: keep story out of replies, PR text, commit messages and pictures. The outline is `SPOILERS-story.md` (what happens and why, what has already been told), the framework `SPOILERS-plan.md` (every battle to come, side battles, tower, people, new rules, order of building). Read both before building a chapter.
- Finished: the prologue, chapters 1 to 9 and five side battles. Planned: 26 chapters, 15 side battles and an optional tower, about 15 hours for the story and 22 with everything; no split path (Daniel's picks, 2026-12-26).
- Dialogue: plain American English, full sentences, short enough for a phone, clear references, no British idioms. A hint about a boss before the battle at most, never during it.
- TypeScript, Three.js, Vite, Vitest, Playwright; npm with exact versions. No image or audio files: everything is modeled, drawn or played by code.
- Changes reach `main` through pull requests; a push to `main` tests, builds and deploys to https://danielgebhardt.github.io/fe/ (`.github/workflows/pages.yml`). The web origin is shared with the owner's other games: keys `banneret.*` and caches `banneret-*` only, also if the working title changes.

## Code map
- `src/rules/`: the battle, pure. `types.ts` (a `Battle` is plain JSON), `battle.ts` (reach, forecast, fight, levels, rescue, turns), `ai.ts` (`think`, `threat`), `data.ts` (terrain by map letter, items, classes), `setup.ts` (`start`, joining, waves), `ground.ts` (ground that changes at the start of a turn: `flow` of a battle, a gate or a tide; barricades that are hit until they break). Two dice averaged decide a hit; the dice are in the battle (`seed`).
- `src/story/`: SPOILERS. `battles.ts` (maps as letters: `rows` = ground, `marks` = who stands where), `route.ts` (places on the world map; `WHOLE` and `COMES`: the order of all battles and who comes along, for the tools: a new battle needs a line in both), `scenes.ts` (small script language, read by `game/talk.ts`), `cast.ts`, `looks.ts` (what a class wears), `people.ts` (faces of townspeople and bosses).
- `src/gfx/`: the look. Everything is 3D, painted small and enlarged by whole pixels: materials first (`mesh.ts`, WORLD shader), then light in six tones per color (`palette.ts`, LIGHT shader), water, bloom. `stage.ts` keeps the standing land and paints it again only when the camera or the wind moves. A map is one mesh; every face names a color ramp, a pattern and an id (outlines run between ids).
- `src/world/`: land and what stands on it: `field.ts` (a map), `arena.ts` + `rooms.ts` (the same places from the side, for fights and talks), `houses.ts`, `places.ts` (villages, castles, rooms), `plants.ts`, `standard.ts` (the banner).
- `src/figure/`: people and mounts built from shapes on a skeleton (`rig.ts`: a `Pose` says where hands and feet are; `motion.ts`: fighting moves). The same figure stands on the map with a bigger head.
- `src/art/portrait/`: faces painted by code (`pen.ts` works in ramps, `head.ts`, `hair.ts`, `dress.ts`); a face is a row in `art/faces.ts` or `story/people.ts`.
- `src/game/`: `app.ts` (clock, fingers), `fight.ts` (a battle as it is played), `mapview.ts`, `duel.ts` (a fight from the side), `fx.ts`, `talk.ts`, `atlas.ts` (world map), `campaign.ts` (title, order of things), `save.ts` (three slots; saved after every step; `repair`), `trial.ts` (a made-up game for looking at any part).
- `src/ui/`: panels in HTML. `supplies.ts`: who has what (Company), trading in a battle and the shop, all worked alike: tap an item, then whoever gets it, with an Undo; the rules behind it are in `rules/supplies.ts`. With more than seven people their small faces stand above the list (`rail`), and a wagon with many things opens up. `style.css` is one sheet for everything: look whether a class name is taken before using it. `phone.ts`: Back button, full screen, a lost graphics context.
- `src/audio/`: songs as notes, sounds.

## Goals and foes with rules of their own
- Goals (`Goal` in `types.ts`, judged by `verdict`): besides beating everyone or a boss there are `leave` (everybody walks off at the gold tiles; who has left is `carriedBy: '*road'`, so everything that skips the carried skips them too), `bring` (so many allies get out at `tiles`), `free` (so many pens, letter `Q`, opened by standing on them before the foes empty them: `pens`, `shut`) and `guard` (nobody may take a tile for some turns). `tests/sim.ts` plays all of them.
- A foe or ally can have `to` (where it walks), `iron` (nothing hurts it; the card says so), `mild` (never takes the last health of anybody but the lead). `ai`: `walk` goes to `to` and keeps away from foes, `seek` goes for a tile and breaks barricades. `Battle.mark` = whom the foes have been told to go for.
- `Def.prize` is given for winning, `extra` only when nothing was lost (`perfect`); `lose` says what loses the battle, `lostText` what went wrong; `tally` is the count under the goal. `Place.who`: the place stays shut when this person fell for good.
- A tide (`flow` with `kind: 'tide'`): `z` is wet sand; `ebb` = the map at low water, `floods` = what will be under water. Whoever has a place to go to (`stroll`) plans over the sands at low water and never sets out if the sea would be back first.
- Goal `catch`: somebody runs (`ai: 'flee'`, `to`, `iron`) and is won over by a talk before reaching `to`. Guards with `ai: 'watch'` stand still and see `sight` tiles, never through walls or houses (`views`); the tiles are always marked. Whoever ends the turn on one, or a wounded guard, raises `flags.alarm` and all of them come. Unseen to the end counts as `perfect`.
- `Def.names`: at the start of each of the company's turns the reader `by` names one person (`call` in `ground.ts`, kept as `Battle.mark`), and every foe goes for that one until the reader falls. A badge and a line under the goal say who.
- Barricades: in `marks`, `=` is where one stands and `-` where one could; before the battle they can be carried from one to the other (`bars`, `carryBar`). Letters of the ground: `A` chapel (5 x 3), `n` its steps, `j` town houses wall to wall.
- What the ground will do next turn is shown beforehand: blue corners on the tiles and a line under the goal.

## Rules to keep
- Never rename a shipped battle, hero, item, place or scene id. A new field in `Game` needs a default in `fresh()`.
- Whatever fixed places a battle gives, `start(…, lost)` leaves out who fell for good.
- A visited house or village carries the company's banner (`visited` in `houses.ts`, from the flags `seen:x,y`), has dark windows and no smoke.
- Tap once to look, again to do. Nothing is final before the big button. Hidden changes must be visible.
- Colors of the ground tiles: danger pink, walk blue, attack red, blue with pink stripes where one can walk but the foes reach (`light` in `mapview.ts`; bridges are marked too); the ground loses its own color first, or red on green turns to mud.

## Checks
- `npm test` (rules, maps, story, songs, battles played by a simple player; `tests/kept/` holds games written by older versions, which must open: add one from the live version before a new part changes how battles are kept), `npm run build`, then `npx tsx e2e/phone.ts` (installing, offline, Back, lost context). Everything below needs `npm run dev` (port 5210).
- `npx tsx tools/through.ts "/?done=p0,c1&next=c2" --to=c2 [--scenes]` plays battles in a browser by tapping. `npx tsx tools/campaign.ts 24 [0|1]` plays the whole route on paper (1 = with side battles); a battle should be won about 90 to 100% by that simple player. `tools/first.ts`: who can be hurt before the player has moved.
- `npx tsx tools/length.ts`: how long the game takes, live battles measured and the rest as planned.
- `npx tsx e2e/supplies.ts [--size=360x640] [--shots=<dir>]`: giving, swapping, buying and selling by taps.
- `npx tsx e2e/round.ts`: back to the start of the turn (`Game.round`, a copy of the battle made when the player's turn begins), also after closing the game and after a defeat. Nothing that happens in a battle may be written outside `Battle` before it is over, or going back would not undo it.
- Pictures: `tools/maps.ts <dir> c1 …`, `tools/scenes.ts <dir> c1a …`, `tools/faces.ts out.png "who=…&moods=1"` (all SPOILERS), `tools/bout.ts` (one fight as a strip), `tools/walk.ts <dir> "<url>" "adv 3; tap 5,10; shot a; film f 12 .05"` (any script), `tools/cost.ts` (triangles and time per frame).
- `npx tsx tools/sound.ts`: the load of the music may not climb while it plays, and sound comes back after the phone took it away. Every sound made of nodes needs `until(...)` in `engine.ts`, or it goes on costing time after it is over.
- Any part at once: `/?done=p0,c1` (world map), `/?map=c3&mid` (a battle), `/?map=p0&scene=p0a`. `window.__bn` is the hook.
