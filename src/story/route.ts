/** The country, its places and the order they open in (SPOILERS: names of what is to come). */
export const LAND = [
  '^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ff~~~~',
  '^^^^^^^^^^^^^^^^^^^^^^^^^f..ccc..s~~~~',
  '^^^^^^^^^^^^^^^^^^^^^^^^f...cCc..s~~~~',
  '^^^^^^f^^^^^^^^^^^^^^^^^.....:::::s~~~',
  '^^^^^ff^^^^^^^^^^^^^^^^^^....:..f:s~~~',
  '^^^^f.f^^^^^^^^^^^^^^^^^^^.:::.ff::s~~',
  '^^^^f..f^^^^^^^^^^^^^^^^^^^C^^^^f::s~~',
  '^^^^ff..f^^^^^^^^^^^^^^^^^^:^^^^^::.s~',
  '^^^f.....f^^^^^^^^^^^^^^^.f:f^^^::::s~',
  '^^f......fff^^^ff.^^^^^ff..:..f^^ff:s~',
  '^f...mm.....ff....^^^^ff...::..fff.:s~',
  '^f..mmmm.m....H...^^^ff....T::::::::Hs',
  'f..mm~mmmm.......f^^^f......:....f.:s~',
  'f...mm~mm...f.....^^ff..f...:...ff.:~~',
  '......~mm...ff..f.^^f.......:..ccc.:~~',
  '.f..~~~~~.....f...^ff..f....:..cCc.:s~',
  '..~~~~~~~~....:::::::::::::::::::..:s~',
  '~~scccs~~~....:.f.ff..ff....:......:s~',
  '~~scCcs~~::::::...f....f....:...f..:fs',
  '~~~s|s~~~~~~~~|~~~~~~~~~~~~~|~~~~~~z~~',
  '~~~~|~~~~~~~~~|~~~~~~~~~~~~~|~~~~~~z~~',
  '.~~~|~~~~..f..:..ff..ff.....:..H::::H~',
  '..s.:...f.hhh.:.....f.....H.::::...f.s',
  '....:::::::::::.f...........:..:..LL..',
  '.f..:...f..hh......k.M......:..:::....',
  '.ff.:..ff......kk..kk::::::::..f.:...f',
  'f...:.......H..kk.f....vvv..:.ff.:..ff',
  'f..f:...ff.......f....fvVv..:..f.:Tf..',
  'ff..::::::::::::::::::::::::::.....ff.',
  'fff.......f...ff.f^ff........:..f...H.',
  '^fff...ff......fff^^f..f.....:....H...',
  '^^^ff.fff..f..ff^^^^^ff...f..::::::...',
  '^^^^ffff.ffff^^^^^^^^^ff.....f.....ff.',
  '^^^^^^ffffff^^^^^^^^^^^fff..ff..ffffff',
];
export type Place = { id: string; name: string; at: [number, number]; battle?: string; /** opens once these are won */ needs: string[]; side?: boolean; /** sold here once the place is safe */ goods?: string[]; /** and the one thing nobody else has, sold once */ special?: string; text: string; /** what is said about it once it is won */ after?: string; /** come along from here on */ joins?: string[]; /** come along afterwards, if they aren't there already */ then?: string[]; /** no longer along afterwards */ leaves?: string[]; /** whose story it is: nobody else can go there without them */ who?: string; /** one of these has to be there */ any?: string[]; /** a tower: small battles one above the other, which can be fought again */ floors?: string[] };
export const PLACES: Place[] = [
  { id: 'larkmoor', name: 'Larkmoor', at: [33, 31], battle: 'p0', needs: [], text: 'Tamsin\'s home, at the southern end of the Marches.', after: 'Tamsin\'s home. It is quiet here again.' },
  { id: 'dunmere', name: 'Dunmere', at: [24, 28], battle: 'c1', needs: ['p0'], joins: ['hob'], special: 'oldfaithful', goods: ['ironsword', 'ironlance', 'ironaxe', 'ironbow', 'slimsword', 'javelin', 'handaxe', 'heal', 'vulnerary', 'antitoxin'], text: 'A garrison town on the river road.', after: 'A garrison town on the river road. The townspeople stand guard now.' },
  { id: 'thorley', name: 'Thorley Mill', at: [22, 25], battle: 's1', needs: ['c1'], side: true, text: 'Somebody has moved into the mill, and the miller wants it back.', after: 'The wheel turns again, and the miller sends flour to everybody who helped.' },
  { id: 'ashwater', name: 'Ashwater', at: [28, 22], battle: 'c2', needs: ['c1'], then: ['magnus'], special: 'riverblade', goods: ['steelsword', 'steellance', 'steelaxe', 'steelbow', 'javelin', 'handaxe', 'horsesword', 'armorsword', 'heal', 'ember', 'vulnerary', 'antitoxin', 'doorkey', 'chestkey'], text: 'The last bridge over the Ash before the sea.', after: 'The last bridge over the Ash before the sea. The people here still know who freed it.' },
  { id: 'pomfret', name: 'Pomfret\'s Keep', at: [32, 16], battle: 'c3', needs: ['c2'], text: 'The baron who lives here is known for his wine and for his cellars.', after: 'The cellars are empty, and somebody has left all the doors open.' },
  { id: 'ashby', name: 'Fairlawn', at: [33, 24], battle: 's2', needs: ['c3'], side: true, text: 'A tourney with blunted weapons, a real purse and a lot of pie.', after: 'The tents are packed up. People still talk about the last round, and there is some pie left.' },
  { id: 'watch', name: 'The Old Watch', at: [28, 11], battle: 'c4', needs: ['c3'], leaves: ['garrick'], text: 'An empty fort on the north road, older than the road.', after: 'A fort on the north road, older than the road. It is empty again.' },
  { id: 'pass', name: 'Crow Pass', at: [27, 7], battle: 'c5', needs: ['c4'], text: 'The way over the mountains. Snow lies here in June.', after: 'The way over the mountains. The snow has already covered every track.' },
  { id: 'cove', name: 'Saltcellar Cove', at: [35, 11], battle: 's3', needs: ['c4'], side: true, special: 'anchor', goods: ['keensword', 'keenlance', 'keenaxe', 'shortbow', 'longbow', 'lancesword', 'gleam', 'bolt', 'mend', 'restore', 'elixir'], text: 'No ship has called here for years, and yet the inn never runs out of anything.', after: 'The inn has a back room, and the shop in it is open to you now.' },
  { id: 'ferrers', name: 'Ferrers', at: [29, 3], battle: 'c6', needs: ['c5'], special: 'gatebow', goods: ['steelsword', 'steellance', 'steelaxe', 'steelbow', 'blaze', 'dawnray', 'mend', 'elixir', 'crest'], text: 'Lucan\'s home, behind the highest walls in the north.', after: 'Lucan\'s home. The market is open, but people keep their voices down.' },
  { id: 'salt', name: 'The Salt Road', at: [34, 5], battle: 'c7', needs: ['c6'], then: ['rhosyn'], text: 'The old road along the cliffs. Salt went north on it once. Now nobody uses it after dark.', after: 'The old road along the cliffs. The gate stands open now, and nobody has come to close it.' },
  { id: 'cliff', name: 'Butter\'s Cliff', at: [32, 8], battle: 's4', needs: ['c7'], side: true, who: 'signe', text: 'Wild gryphons raise their young here every summer. This summer somebody has built pens.', after: 'The pens are gone. From down here the young gryphons look like leaves in the wind.' },
  { id: 'sands', name: 'Low Water', at: [35, 14], battle: 'c8', needs: ['c7'], special: 'undertow', goods: ['steelsword', 'steellance', 'steelaxe', 'steelbow', 'horsesword', 'horselance', 'hammer', 'shortbow', 'blaze', 'gleam', 'mend', 'restore', 'vulnerary', 'elixir', 'chestkey'], text: 'The coast road goes into the sea here and comes out on the other side. Twice a day one can walk.', after: 'The coast road crosses the sands twice a day. Somebody has put up posts to show the way.' },
  { id: 'avis', name: 'Saint Avis', at: [31, 21], battle: 'c9', needs: ['c8'], then: ['perpetua'], special: 'bell', goods: ['heal', 'mend', 'physic', 'restore', 'gleam', 'dawnray', 'vulnerary', 'elixir', 'antitoxin', 'crest'], text: 'An abbey above the river mouth, with forty beds and a bell. Finch and Linnet grew up here.', after: 'An abbey above the river mouth, with forty beds and a bell. Most of the beds are taken now.' },
  { id: 'quay', name: 'Lantern Quay', at: [36, 21], battle: 's5', needs: ['c9'], side: true, any: ['finch', 'linnet'], special: 'harpoon', goods: ['keensword', 'keenlance', 'keenaxe', 'longbow', 'horsesword', 'armorsword', 'lancesword', 'lockpick', 'doorkey', 'chestkey', 'elixir'], text: 'A small harbor with a big tax house. Somebody robs it every month.', after: 'A small harbor with a big tax house. Nobody has robbed it lately.' },
  { id: 'tower', name: 'Percival\'s Tower', at: [33, 27], needs: ['c9'], floors: ['t1', 't2', 't3', 't4'], text: 'A ruined tower behind Fairlawn, full of people who would rather not go to Calloway. They fight each other for pie.' },
];
export const place = (id: string) => PLACES.find((p) => p.id === id)!;
export const byBattle = (id: string) => PLACES.find((p) => p.battle === id || p.floors?.includes(id))!;
export const open = (p: Place, done: string[], lost: string[] = []) => p.needs.every((n) => done.includes(n)) && !((p.who ? lost.includes(p.who) : p.any?.every((id) => lost.includes(id))) && !done.includes(p.battle!));
/** the story's next battle, if there is one */
export const nextOf = (done: string[]) => PLACES.find((p) => p.battle && !p.side && !done.includes(p.battle) && open(p, done));
/** everything there is to play, in the order somebody plays it who leaves nothing out */
export const WHOLE = ['p0', 'c1', 's1', 'c2', 'c3', 's2', 'c4', 's3', 'c5', 'c6', 'c7', 's4', 'c8', 'c9', 's5'];
/** who comes to the company in which battle */
export const COMES: Record<string, string[]> = { p0: ['tamsin', 'garrick', 'edda'], c1: ['hob', 'corbin', 'wystan'], c2: ['linnet', 'finch', 'magnus'], c3: ['nadira'], c4: ['lucan', 'signe'], c5: ['emeric'], c7: ['rhosyn'], c9: ['perpetua'], s5: ['wren'] };
