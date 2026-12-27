/** Scenes of chapters 14 to 17, the side battles that open there and the upper floors of the tower (SPOILERS), in the language of script.ts. */
/** Emeric calls back his student: in the middle of the battle, or on the deck afterwards */
const BOOKMARK = `
left ambrosetin
right emeric
emeric: Ambrose. It's me. I'm sorry about this. ...I'm sorry about the pass as well.
> The young man doesn't look up. He holds a pen, and there is no ink in it, and he goes on writing.
ambrosetin: Forty-one. A woman, thirty, from Low Barton. One bundle. Forty-two...
emeric: I know that this isn't much. It's only a bookmark.
> He ties it around the wrist that is writing. It is a bad knot, and he has to do it twice.
emeric: Ambrose Pell.
> The pen stops in the middle of a word.
left ambrose
song home
ambrose: ...That's the one from volume four.
emeric: From what?
ambrose: I made that. I cut it out of my own sleeve, because you always turned down the corners of the pages. It hurt to watch.
emeric(sad): I thought it came with the book.
ambrose(glad): But you *kept* it!
emeric: Ambrose, I'm so sorry. I'm so terribly...
ambrose: There are people under this deck, sir, and I have all their names.
ambrose: I couldn't stop writing, so I wrote very clearly. I thought that somebody might ask for them.
`;
export const PART_C_SCENES: Record<string, string> = {
  c14a: `
bg : green dusk
song road
> September. The wheat is in on one side of the road and forgotten on the other. Tamsin's white horse has bitten everybody once, and Lucan twice.
left edda
right tamsin
edda: There's nobody behind us. I've been looking for two weeks.
tamsin(glad): Maybe they've lost us.
edda: Or they know exactly where we are, and don't have to hurry.
sfx bell
> Far away in the south a bell rings. A nearer one answers it, and then one in the north, so faint that it could be a cow.
left finch
finch: That's wrong. It isn't anything o'clock.
left emeric
emeric: I've been writing them down. Every second hour, day and night, and always from the south to the north.
emeric: Do you remember the pass? Their captain fell, and the Sworn woke up. An hour or two later they were asleep again, because another captain had them.
tamsin: From a day's ride away. You told us. He doesn't even have to see them.
emeric: What I never understood is how he *knows* that he has to. No rider is that fast.
right linnet
linnet(shock): They ring for it!
emeric: They ring for it. "All is well here. Is all well where you are?" One tower asks the next, from Calloway to the sea.
left perpetua
right emeric
perpetua: I have rung a bell for thirty years, young man. What happens if one of them doesn't answer?
emeric: Then the captains to the left and right of it reach a bit farther. But if three of them fell silent in one night, side by side...
emeric(shock): ...the gap would be too wide. Nobody would be holding the north at all.
black
bg l green dusk
song keep
> The next town is Fenwick, and it has three towers. On a milestone in front of it sits an old woman with candle wax in her ears.
left ringer
right tamsin
ringer(angry): If you've come to tell me how late it is, I know! I can *hear* how late it is!
> She takes out the wax and looks at it.
ringer: Ruth Applegate. I rang those three for forty-one years.
ringer: Bread in the morning, when the loaves were done. Ferry in the evening, when the boat was in. And Fire twice in my whole life.
ringer(sad): Now somebody rings all three of them, day and night, and it doesn't mean a thing.
tamsin: Who does?
ringer: Captains. There's one in each tower, and they've forgotten their own names. They call each other the First, the Second and the Third.
ringer: One's got a spear, one's got spells and one's got a bow. If they stood side by side, you'd never get near them.
ringer: What one of them can't stand, the other two would see to.
ringer: But they don't stand side by side. They can't leave their bells.
left lucan
lucan: It'll be dark in an hour. We could be around the town and far away by midnight.
left edda
edda: Yes. We always go around.
> Tamsin gets down from her horse, and pulls her sleeve out of its teeth.
tamsin: No.
tamsin: We've been running since June. Every time somebody came up the road behind us, we packed our things. I'm tired of being what gets chased.
tamsin: Tonight *we're* what comes in the dark. Three bells in one night. Does anybody want to say no?
> Nobody does. Finch says that somebody would have to be very stupid to say no, and looks around to see whether anybody is.
left ringer
ringer: Leave the ropes whole, would you, dear? I'm going to need those again.
`,
  c14b: `
sfx bell
tamsin: That's all three. They've seen that we're here.
tamsin: They're calling for more, and they'll go on calling until we stop them. We'd better not take them one after the other.
`,
  c14c: `
bg l green night
> The last bell swings a few more times without its clapper. Then it hangs still.
left finch
right linnet
finch: I can hear my own ears.
sfx door
> At first nothing happens. Then a helmet falls on the stones somewhere, and a man comes around the corner without it.
left cooper
song home
cooper: Excuse me. What town is this?
linnet: Fenwick.
cooper: Oh. That's a long way. ...I make barrels. Is it still July?
linnet(sad): It's September.
cooper(shock): Then the baby's here! Which way is north?
> She shows him. He walks a few steps, and says thank you, and then he runs.
> It is the same in every street, and not only in Fenwick.
> On the hills in the north a window lights up, and then another one behind it. They go on until nobody can tell them from the stars.
left perpetua
right emeric
perpetua: How long will it last?
emeric: Until somebody rings again. There are captains enough up there, but not one of them knows tonight that he'd have to do anything.
emeric(glad): Nobody between here and the mountains is being held. Nobody! I'd like to sit down for a moment.
black
bg : green morning
song road
> In the morning there are people on the road, and more of them every hour. One has a cheese with her, and one has brought a ladder.
left farmwife
right tamsin
farmwife: Are you the ones with the flag? We thought you'd be taller.
tamsin: I'm sorry. ...What can we do for you?
farmwife: No, no. What can we do for *you*? My son walked in at the kitchen door last night. Tell us what you need.
> Tamsin looks behind her to see who is meant.
left edda
edda(glad): People used to shut the door when we came.
sfx bell
> A bell rings. Half of the company reaches for a weapon.
left ringer
ringer(glad): That's *Bread*, you geese! The loaves are done!
left lucan
lucan: It isn't going to last. In a week there'll be a new captain in that tower, and we'll be fifty miles away.
lucan: Somebody would have to stand beside every bell from here to the sea. I've counted them with Emeric. There are twenty-two.
tamsin: All these people...
lucan: ...have a ladder and a cheese. Only the lords of the Marches have enough men, and they haven't agreed on anything since my grandmother's wedding.
lucan(sad): There's an old law. Any one of them can call a moot, and then all the others have to come. My father could have done it.
tamsin: Who's the lord of Ferrers now, Lucan?
lucan: I've been trying very hard not to think about that.
> He writes letters all afternoon. He signs the first one six times before he believes it.
left farmwife
farmwife: If you want people from the river at your moot, you'd better hurry. There aren't many left.
tamsin: Did they march them off?
farmwife: They don't make them march any more. They come with barges now. My sister's whole village went last week. They even took the dog.
> Tamsin looks for the river on the map, and then for the place that Lucan has marked with a cross.
right lucan
lucan: The moot is in two weeks.
left tamsin
tamsin: Good. Then we have two weeks.
`,
  c15a: `
bg bridge green morning
song road
> The Ash is wide and brown here. On both sides runs a path for the horses that pull the barges up the river. Down the river they don't need any horses.
> In the reeds stands a man up to his belt in water. He has been there for a while, and he is angry.
left bargeman
right tamsin
bargeman(angry): That's my boat they're bringing down there! With my flowerpot on the roof!
tamsin: Whose boat was it before that?
bargeman: Mine! Eben Tull. I've carried turnips on her for thirty years. Then the purser came and wrote on a piece of paper that she's his, and I had to steer.
bargeman(sad): Until I heard what they've got under the deck now. They're singing down there, so that the children sleep. I jumped off at the mill.
left edda
right bargeman
edda: How many people?
bargeman: Ninety to a boat. There are three boats today, and the purser is on the last one. Grool, he's called.
bargeman: He writes down everything. Who they are, whose land they're from and what they're for.
bargeman: He takes their shoes, and their medicine. He says that they won't need them. He sells them at the next landing.
left finch
finch(shock): Their *shoes*?
if wren
left wren
wren: What does he keep the money in?
bargeman: A purse as big as a cat. When he throws his men a coin out of it, they work for two. You should see it.
wren(glad): I'd like to.
else
bargeman: He keeps the money in a purse as big as a cat. When he throws his men a coin out of it, they work for two. You should see it.
fi
left lucan
lucan: Where is the next landing?
bargeman: There isn't one. After the bend it's straight down to Calloway.
bargeman: But you don't have to sink her. There's a tiller at the back. Put it over as far as it goes, and she runs into the mud and stays there.
bargeman: And talk to the clerk, if you can. He's on the last boat with Grool. A lad with tin eyes. He never says a word, and he's got the neatest writing I ever saw.
left emeric
emeric(shock): ...What do the tails look like? On the letters. Do they go down in a curl, like this?
bargeman: That's it. Like a pig's.
black
bg : green morning
song keep
> The banner leans against a willow. Emeric stands in front of it and doesn't touch it.
left emeric
right linnet
linnet: It's him, isn't it? Your Ambrose.
emeric: It takes a ribbon. One's own. And do you know what I tied on there in June? A *bookmark*. It's torn. I had nothing else in my pocket.
linnet: What did it mark?
emeric: The page that I was reading when they threw me out.
emeric(sad): It isn't worth anything, Linnet. It isn't even mine. It was in the book when I got it.
linnet: Take it along anyway.
> He unties it. Where it was, there is a very small gap.
`,
  c15b: `
bargeman: There she is! That's my flowerpot!
tamsin: And two more are coming behind it. Go along both banks, and get on board from the landings. Whoever gets a hand on the tiller stops her.
`,
  c15g: `
> The third barge comes around the bend. At the tiller stands a stout man in violet, who is counting something. Beside him sits somebody with a book on his knees.
emeric(shock): ...He's got so thin.
> The purser puts his hand into his purse, and one hears it from both banks. All his men look up at once.
`,
  c15t: `
${BOOKMARK}
ambrose: Which way is your friend with the flag? I'd like to be on that side now, please.
`,
  c15c: `
bg barge green day
song home
> Three barges lie in the mud, one behind the other. Eben Tull has gone to see about his flowerpot. It is still there.
if saw:heard:c15t
> Ambrose walks along the deck with his book and opens one hatch after the other.
else
> On the deck of the last one somebody still sits and writes. Nobody has dared to take the book away from him. Then Emeric climbs aboard.
${BOOKMARK}
> He walks along the deck with his book and opens one hatch after the other.
fi
song road
> People come up into the light, and hold their hands over their eyes. He says a name to each of them. He gets every one of them right.
left edda
right tamsin
edda: You should see the last cabin. Shoes. Two hundred pairs, sorted by size, and there's a price on each of them.
tamsin(angry): Then we'll sort them again.
> It takes the whole afternoon. An old man finds his own, and puts them on, and walks up and down on the grass. He can't stop doing it.
black
bg : green gold
song keep
> Lucan has been reading the purser's lists since lunch. He has read some of the pages twice.
left lucan
right ambrose
lucan: What does the last column mean?
ambrose: What they're for, my lord. "O" is for the oath. "L" is too old for the oath, but can still lift things.
lucan(angry): And this one? "Brandt. Sixty-one persons." "Maule. A hundred and four."
ambrose: Whose land they were taken from. He was very exact about that. He was afraid somebody might send him a bill.
lucan: They don't know. The lords. They think that their people are late with the harvest, or that they've run away.
left tamsin
right lucan
tamsin: Then somebody should read it to them.
lucan: In front of everybody. At the moot. Name by name.
left bargeman
bargeman: Then you'll need people who were there. I know a few. And I know somebody with a boat.
black
bg : green dusk
song home
left emeric
right ambrose
emeric: You wrote that letter, Ambrose. The one that threw me out.
ambrose: Yes, sir. The provost told me what to put.
emeric: I'm not reproaching you! I'm only...
ambrose: I made a mistake in it on purpose. I never make mistakes. I thought that you'd see it, and that you'd know I didn't mean a word.
emeric(shock): The second "whereas".
ambrose(glad): You *saw* it!
emeric(sad): I thought that you were tired.
> They both look at the river for a while.
emeric: I came at you... no. *You* came at me with a spear.
ambrose: I did, sir. I'm glad I missed. Are you hungry?
emeric: How can you simply... Don't you want to be angry with me first? I showed them where the tomb was!
ambrose: I've had three months to think about it, sir. There wasn't anything else to do in there. I'm finished.
> He takes the scissors and cuts a strip from his other sleeve, along the line of an ink stain. He gives it to Emeric.
ambrose: Here. You haven't got one on the banner any more. This one isn't torn yet.
`,
};
