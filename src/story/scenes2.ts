/** Scenes from chapter 10 on and the side battles that open there (SPOILERS), in the language of script.ts. */
export const LATER_SCENES: Record<string, string> = {
  c10a: `
bg : green morning
song road
> Four days on small roads. Nobody else uses them now. Edda's left boot has a hole in it, and Tamsin is sitting on the grass with one of her own in her lap.
left edda
right tamsin
edda: What are you doing with your mouth?
tamsin: Whistling.
edda: That isn't whistling. That's a kettle somebody forgot.
tamsin(glad): That's how my father did it! He couldn't whistle at all. He only ever tried when he was lacing his boots.
tamsin: Every morning, on the bottom stair. It was always the same tune, and it never once turned into one.
edda: What was it supposed to be?
tamsin(sad): I never asked. I thought there'd be time.
edda: ...
edda(glad): Do it again. Your laces are crooked, too.
black
bg ~ green dusk
song night
> Stillwater. The lake is black and flat. On the shore stand the tents of the Royal College, and a stair leads down into the ground.
left emeric
right lucan
emeric: They built a dam around the old door, and pumps. In April I asked them for a lantern and two days.
lucan: There's a lamp in the big tent, and nobody is in it.
emeric: That's Provost Kerr's tent. She wouldn't leave a lamp burning. She charges students for the oil.
left tamsin
> On the desk lies an account book, very tidy. Every line has a date.
tamsin: "Thirtieth of May. The doctor has told his lordship: until about the first snow. Nobody is to know."
right emeric
emeric(shock): The regent is ill?
tamsin: "Sixth of June. By order of his lordship, everybody of fifteen and over is to be called up and sworn." That's the next line.
emeric: One week later.
tamsin: Why would somebody who's dying need more soldiers?
> Between the pages lies a letter. Emeric picks it up, and then he doesn't read it. He only looks at it.
tamsin: What is it?
emeric(sad): It's the letter that threw me out. They always have a student write them. It's very neat. Look at the tails on the letters.
tamsin: You know who wrote it.
emeric(sad): ...Ambrose. He copied out all my lectures. I used to tell him that he could be a little less careful.
black
`,
  c10b: `
tamsin: It's so dark. I can't even see the end of the stair.
edda: Hold up the torch. ...Tamsin. There are people sitting over there.
tamsin: Hello?
edda: They've got moss on them.
tamsin(sad): The king's army. Emeric said they never left. I thought that was just how people say it.
edda: Somebody has lit a fire in there, and I don't think it was one of these. If she can see us and we can't see her, I want to be standing in the light.
`,
  c10w: `
> Behind the chair the whole wall is covered with writing. It isn't neat. The letters get smaller towards the bottom, where somebody ran out of wall.
tamsin: "I am Hale. I was his daughter, and I never swore."
tamsin: "He was afraid, that was all. When he was dying, he held on to the cloth, and he said: Stay with me."
tamsin(shock): "And they sat down. All of them, where they stood. I went from one to the next for nine days, and I called them, and nobody got up."
tamsin: "It will be the same for everybody who swears to somebody, on the day that one dies."
tamsin(shock): ...On the day that one *dies*.
tamsin: "I got back only Wat the groom, because I called him by his name and gave him what was..." The stone is broken there.
tamsin: "I have cut out the middle. That is the place where it can be undone. I have nobody left to..." And then there's no more wall.
sfx door
> Far below something gives way. The dead in the first row have water around their feet.
`,
  c10c: `
bg i tomb tomb
song tomb
> The last of the company climbs into the grey light. Behind them the water comes up the gallery, without any hurry.
left emeric
right edda
emeric(shock): Her book! It's still on the ledge down there, with both the dates in it! Nobody will believe us without it!
edda: I see it. It's twenty steps.
left tamsin
tamsin: Edda, no.
edda(glad): I'm fast.
> She runs. Then there is a sound like a big door, and at the end of the gallery the whole wall leans in.
tamsin(shock): *Stop!*
black
bg i tomb tomb
> Edda stops.
> She stops in the middle of a step, with one foot in the air. Where she would have been, a block as big as a cart falls into the water.
left eddatin
> She doesn't look at it. She doesn't look at anything. For one breath her eyes shine like tin.
right tamsin
tamsin(shock): ...Edda?
left edda
edda(shock): ...
edda(shock): I didn't stop.
tamsin: You're all right. You're all right.
edda(shock): Tamsin. *I* didn't stop.
black
bg ~ green night
song grief
> On the shore everybody is wringing out their socks. Emeric has a pencil ready.
left emeric
right tamsin
emeric: What did it say? All of it, please, from the beginning.
tamsin: When the first king died, his army sat down. Everybody who had sworn to him. They never got up again.
tamsin: And it says that it'll always be like that.
emeric(shock): But the regent is... the first snow...
left lucan
lucan(shock): There are forty thousand of them.
tamsin(sad): When he dies, all of them die.
lucan: And that's why he needs your strip. He thinks he can save them with it.
tamsin: There was more. The strip is the place where it can be undone. She didn't say how. And something about a groom, but it was broken off.
left emeric
emeric: Was that everything?
> Tamsin looks across the fire. Edda is looking back.
tamsin: ...Yes. That was everything.
black
bg ~ green night
> Later, down by the water.
left edda
right tamsin
tamsin(sad): I'm so sorry. I only wanted you to...
edda: Don't tell me you're sorry. Tell me you won't.
tamsin(sad): I don't know how I did it. I was afraid, and it just...
edda: I heard you. I wanted to keep running, and my legs belonged to somebody else. I could feel my own hair ribbon. It was *warm*.
edda: You saved my life. I know that. I'd be under that rock. It's still the worst thing that ever happened to me.
tamsin(sad): ...
edda: They all have a ribbon on that thing. Tell the others. Or I will.
tamsin: Tomorrow.
edda: Tomorrow.
black
`,
  // ================================================================ on the side
  s6a: `
bg mere marsh mist
song mist
> The Meres. The road ends here, and so does everything else.
> On a post hangs a paper: "Wanted, one witch. Ten gold. Signed, the mill, the bakery and the school."
left emeric
right tamsin
emeric: Ysmay Thrupp. I wrote to her once, from the college. She knows more about old oaths than anybody I ever read.
tamsin: What did she write back?
emeric: "Mind your own business." It was the best letter I got that year.
right tranter
left tamsin
tranter: You're here for the witch, too? There's a line. It's ten gold for all of us, so I'd rather you went home.
tamsin: What has she done?
tranter: Sells curses. Four coins each. My cousin had one put on her neighbor.
tamsin: And what happened to the neighbor?
tranter: Nothing! That's fraud, that is.
left emeric
emeric: You want to hang a woman because her curses *don't* work?
tranter: It's the principle.
> He walks off into the mist, and you can hear thirty boots go after him.
black
`,
  s6b: `
emeric: I can't see my own feet.
tamsin: Then neither can they. Stay close to the lights.
emeric: Everybody here says she doesn't live here. They all point in the same direction while they say it.
`,
  s6t: `
emeric: Mistress Thrupp? Emeric Quill. I wrote to you.
ysmay: The one with the long sentences.
emeric: There are people with ropes behind me. I really think you should come with us.
ysmay: They come every other year, boy. They shout, they fall into the bog, I fish them out, and they buy a cream for their feet.
emeric(sad): This year they're being paid.
ysmay: ...By whom?
emeric: By the school.
ysmay(sad): I taught half of them to read.
ysmay: Hold this. And this. Don't open that one. No, not *that* one, either.
`,
  s6u: `
tamsin: Are you the witch?
ysmay: Do I look like a witch?
tamsin: ...A little.
ysmay: Good. It took me years. What do you want? Love is six coins, and revenge is four.
tamsin: I want you to come with us. There are people with ropes in the mist.
ysmay: That's a banner you've got there.
ysmay: It isn't an ordinary one, either. My cat just left the room.
tamsin(sad): I know. I don't like it much myself.
ysmay: Hm. That's the first sensible thing I ever heard anybody say about one. Let me get my coat.
`,
  s6c: `
bg mere marsh mist
song home
> The mist lifts a little. Eleven witch hunters are sitting in a bog up to their belts, and somebody is pulling them out one by one.
left ysmay
right tranter
ysmay: Other hand, Hodge. That one is the wrong hand. You were always bad at that.
tranter(sad): ...Thank you, Miss Thrupp.
ysmay: That'll be two coins for the foot cream.
left tamsin
right ysmay
tamsin: They wanted to *hang* you.
ysmay: They wanted ten gold. The rope was somebody else's idea. It nearly always is.
left emeric
emeric: Do any of your curses work?
ysmay: People come to me because they want to hurt somebody. I take four coins, I mumble a bit, and they go home and feel better.
ysmay: Nobody gets hurt. That's a very good curse, if you ask me.
emeric: But could you?
ysmay(sad): I've got one that does what it says. I've used it once in my life.
ysmay: He got better. We don't write to each other.
right tamsin
left ysmay
tamsin: Why would you come with us?
ysmay: There's somebody out there putting a real one on the whole country. I've been selling the fake kind for twenty years. I take it personally.
tamsin(glad): There's soup, too.
black
`,
  // ================================================================ Friends
  'emeric+ysmay:1': `
bg L green dusk
song home
left ysmay
right emeric
ysmay: You're standing in my light, boy.
emeric: I'm sorry! I only wanted to see how you do it. You've been stirring that for an hour, and it's... what is it?
ysmay: Soup.
emeric: You said a word over it.
ysmay: I said "onions." I'm out of onions.
emeric(sad): ...I wrote it down.
ysmay: Of course you did. Go and get me some onions, and you may write that down, too.
`,
  'emeric+ysmay:2': `
bg L green night
song home
left emeric
right ysmay
emeric: At the college they told us that a curse is a kind of oath. Somebody else swears it for you.
ysmay: That's not bad. Who said it?
emeric: I did. Nobody else thought it was good.
ysmay: And how does one get out of an oath that somebody else swore for you?
emeric(sad): I don't know. That's what I've been looking for the whole time.
ysmay: I had a woman once who thought she was cursed. For eleven years. I'd never laid a word on her. She'd heard it from a neighbor.
ysmay: I told her that I had taken it off. She cried so hard that the cat came to look.
emeric: So you lied to her.
ysmay: I gave her four coins back. It's the only time I ever did. What do you think got her out of it?
emeric: ...That somebody bothered to come and get her?
ysmay: You can write that one down.
`,
  'emeric+ysmay:3': `
bg L green dusk
song home
left ysmay
right emeric
ysmay: You've got that look again. As if somebody had set your books on fire, and you'd brought the match.
emeric(sad): I did bring the match. I showed the regent where to dig. I was proud of it.
ysmay: I know. You tell everybody in the first ten minutes. It's like a bell on a cat.
emeric: I think people should know who they're talking to.
ysmay: Hm. The one time I did a real one, I was twenty-six, and he had it coming. He couldn't say his own name for a week.
ysmay: And I sat outside his window the whole time, because I was afraid he'd choke on his soup.
emeric: What did you do afterwards?
ysmay: I made up my mind to be bad at it. I've worked very hard at that.
emeric(glad): You're the best bad witch I've ever read about.
ysmay(glad): And you're a clever boy who did one stupid thing. It isn't a whole person, that. It's one page.
`,
  'nadira+ysmay:1': `
bg L green dusk
song home
left nadira
right ysmay
nadira: You sell a thing that does not work.
ysmay: Four coins. Five if there's chanting.
nadira: Where I come from, one loses a hand for that.
ysmay: Did I ever tell anybody that it works? Read the sign.
nadira: "Curses. No refunds." ...It doesn't say that they work.
ysmay: It doesn't.
nadira(glad): I would like to see your other signs.
`,
  'nadira+ysmay:2': `
bg L green night
song home
left ysmay
right nadira
ysmay: Out with it. You've walked past my tent three times.
nadira: I am not here to buy. I am here for a price.
ysmay: On whom?
nadira: Nobody. I would like to know what it costs to be taken off a list.
nadira: My brother writes down every coin I have ever sent home. He thinks I do it because I must.
ysmay: And do you?
nadira(sad): ...I did in the first year.
ysmay: Then tell him so. That'll be two coins.
nadira: That was not magic. That was advice.
ysmay: Advice is dearer. I gave you a discount.
`,
  'nadira+ysmay:3': `
bg L green dusk
song home
left nadira
right ysmay
nadira: I have drawn up a paper for you. You work without one. It hurts me to look at it.
ysmay: "The witch owes nobody a curse. She may say no, and she need not say why." I like that. What's this at the bottom?
nadira: "If she is chased by people with ropes, the undersigned will stand in the door."
ysmay: And what do you get for it?
nadira: Soup, on Thursdays. It's in the second paragraph.
ysmay(sad): Nobody ever stood in my door before. They mostly stood in front of it.
nadira: It has a way out. Four weeks' notice, on either side.
ysmay(glad): Then I'd better see to it that the soup stays good.
`,
  // ================================================================ chapter 11
  c11a: `
bg : green dusk
song road
> Two days west of the lake. The hay is in, and the fields are empty. Tamsin has walked beside Edda since breakfast, and neither of them has said much.
left edda
right tamsin
edda: It's tomorrow.
tamsin: I know.
edda: It was tomorrow yesterday, too.
tamsin(sad): I had the words all ready at lunch. Then Finch told the one about the bishop and the eel, and everybody was laughing.
edda: He tells it every day. You'll have to do it on top of the eel.
sfx march
> Then they hear it. It isn't loud. It is a great many boots, and all of them come down at the same time.
left rhosyn
rhosyn(shut): Down. Into the ditch, everybody. No fire.
right lucan
lucan: That's the West Road. It goes to Calloway.
rhosyn: I flew over it at noon. It's full from one end to the other. They march all night, they don't stop, and they don't talk.
left emeric
emeric: They're asleep! Look at the feet. Somebody has told them to walk, and then the captain went on ahead, and nobody has told them anything since.
lucan: Can we go around?
rhosyn: In two days, maybe. If nobody sees us in between.
left tamsin
tamsin: And if we walk through the middle?
rhosyn: ...The ones on horses and the ones with lanterns are awake. The others won't even look at you.
black
`,
  c11b: `
edda: Their eyes are open.
if finch
finch: That one's got no shoes on.
fi
tamsin: Don't touch them. Don't fight next to them. If one of them wakes up in the middle of this, they'll do what they were told to do last.
edda: And if we have to?
tamsin: Then we have to look at who it was. I mean that. Every single time.
edda: The road is moving, so watch it for a while first. There are gaps. It's like getting onto the ferry at Thorley, only nobody shouts at you.
`,
  c11c: `
bg : green night
song grief
> The company lies in the ditch on the far side. Behind them the last of the column goes by.
if saw:struck:0
> Nobody was left behind on that road.
else
> Not all of them go by. Somebody lies on the road back there, and the others step over them without looking down.
fi
if hob
left hob
right tamsin
hob: Two hundred and eleven. Two hundred and twelve. Two hundred and...
hob(shock): That's Tolly.
tamsin: Who?
hob: Tolly Birch! From the bakery! He bought a candle every Friday, and he always carried it home under his hat!
right edda
edda(shock): ...That's his ears. Hob, that's really him.
> Hob climbs out of the ditch. He walks along beside the boy, because the boy doesn't stop.
left tollytin
right hob
hob: Tolly. It's Hob. From the shop.
> The boy blinks. He walks on.
hob: I've got a candle for you. It must be Friday somewhere.
> Hob puts it into the boy's hand. The fingers don't close. The candle falls on the road, and the next pair of boots walks over it.
left emeric
emeric: Wat the groom! "I called him by his name and gave him what was..." What was *his*, that's what I thought it said!
hob(sad): But it was his. He always takes the short ones.
emeric: Then it isn't that. It was something else. What was...
> Hob looks at the banner. A piece of candle wick hangs there, near the top. He tied it himself on the day after Dunmere.
hob: What was mine?
> It took him three tries to tie it. It takes him three tries to get it open.
> Then he ties it around the boy's wrist, and walks beside him, and says it once more.
left tollytin
hob: Tolly Birch.
> All the boots on the road come down at the same time, except for two.
left tolly
tolly(shock): ...Hob?
tolly: Why is it dark? It was just... I was just...
hob(glad): There you are.
tolly(sad): I could hear everything. The whole time. There was a fly on my nose in June, and I couldn't do anything about it.
hob: Do you want to scratch it now?
> He does. It takes him quite a while, and nobody says anything.
else
left edda
right tamsin
edda: Two hundred and eleven. Two hundred and twelve. Somebody has to, now that...
edda(shock): Tamsin. That's Tolly.
tamsin: Who?
edda: Tolly Birch! From the bakery at home! Look at the ears! He bought a candle from Hob every Friday, and he carried it home under his hat!
> Edda climbs out of the ditch. She walks along beside the boy, because the boy doesn't stop.
left tollytin
right edda
edda: Tolly. It's Edda. You threw a bun at me once.
> The boy blinks. He walks on.
edda: Come on. I've got one of Hob's candles here. I was going to keep it.
> She puts it into the boy's hand. The fingers don't close. The candle falls on the road, and the next pair of boots walks over it.
left emeric
emeric: Wat the groom! "I called him by his name and gave him what was..." What was *his*, that's what I thought it said!
edda(sad): Nothing here is his. They took it all away from him.
emeric: Then it was something else. What was...
> Edda looks at the banner. A hair ribbon hangs there, right at the top. It was the first one.
edda: What was mine?
> She unties it. She does it quickly, as if somebody could still say no.
> Then she ties it around the boy's wrist, and walks beside him, and says it once more.
left tollytin
edda: Tolly Birch.
> All the boots on the road come down at the same time, except for two.
left tolly
tolly(shock): ...Edda Marsh?
tolly: Why is it dark? It was just... I was just...
edda(glad): There you are.
tolly(sad): I could hear everything. The whole time. There was a fly on my nose in June, and I couldn't do anything about it.
edda: Then scratch it, you idiot.
> He does. It takes him quite a while, and nobody says anything.
fi
black
bg : green night
> The others have climbed out of the ditch as well. Each of them runs along beside somebody.
left linnet
right finch
linnet: What's your name? Please. Just tell me what you're called!
finch: He won't. None of them will! Tamsin, *you* say something!
left emeric
right tamsin
emeric: It doesn't work for a stranger. One has to know them. And it has to be one's own ribbon, one that hung on the banner.
emeric: I think one gives away one's own place.
tamsin(shock): One ribbon. For one person.
emeric: Yes.
tamsin(sad): There are nine hundred people on this road.
> Nobody answers. The boots get quieter, and then there is only the road.
black
bg L green night
> By the fire, much later. Rhosyn has been out with her wyvern, and Tamsin has waited up for her.
left rhosyn
right tamsin
tamsin: I promised I'd tell you before anybody else. I couldn't. You weren't there, and it just happened. But I'm telling you before I go to bed.
rhosyn(shut): Then tell me.
> Tamsin tells her. It doesn't take long. It is a short thing, when somebody says it aloud.
rhosyn: One ribbon.
tamsin: Yes.
rhosyn: I had eleven riders.
tamsin(sad): I know.
> Rhosyn asks for a pencil. She writes eleven names on the back of a map. She doesn't have to think about any of them.
rhosyn(sad): Mabyn sings when she flies. She's terrible at it. ...I need you to know that, in case I'm not there when you find her.
black
bg L green morning
left tolly
right edda
> In the morning the new boy eats six eggs. Then he sees the pole, and a gap in the row of ribbons.
if hob
tolly: That's where it hung. The thing on my wrist.
edda: That's where it hung.
tolly(sad): He has to have it back, then. Or he isn't one of you anymore.
edda: Ask him.
left hob
hob: I'm thinking about which one to take next. It shouldn't be the same one again. That one's yours.
hob: Did anybody count the eggs?
else
tolly: That's where yours hung. The one on my wrist.
edda: That's right.
tolly(sad): You have to have it back, then. Or you aren't one of them anymore.
edda(glad): I've got a drawer full of them at home, and one in my pocket. This one's been waiting for its turn since I was nine.
> She ties it to the pole, at the very top, where the other one was. It is a little brighter than the rest.
fi
black
`,
  s7a: `
bg : green morning
song home
> The road through Bee Hollow. A wagon stands in the middle of it, with forty boxes on top. An old man in an apron walks around it and talks.
left barnaby
barnaby: ...and I said to her, a tall candle goes on *top*, any child knows that, you don't put a tall candle on the *bottom*...
if hob
right hob
hob(glad): Dad?
barnaby: Oh, there he is. You've gotten thin. Has he gotten thin? He's gotten thin.
hob: I weigh the same, Dad. I'm wearing armor. I weigh more.
barnaby: I wrote to you that I'd come by with the winter candles. Did he tell you? He didn't tell you. He never does, until it's standing in front of one.
right tamsin
tamsin: He only said that there'd be something slow.
else
right tamsin
tamsin(shock): Mr. Tallow.
barnaby: Miss Hale. You've gotten thin.
tamsin(sad): Mr. Tallow, I'm so sorry about Hob. I should have come myself. I...
barnaby: You wrote. It was a good letter. It had some spots on it.
barnaby: ...I counted these boxes this morning. Then I counted them again. Somebody has to do that now, and I'm not as good at it as he was.
fi
left barnaby
barnaby: Half the houses in Larkmoor have nobody left who can cut a wick. All of the young ones are gone.
barnaby: The nights get long, miss. I'm not having them sit in the dark.
right edda
edda: There are robbers in the hollow. Everybody says so.
barnaby: For *candles*?
edda: You've put a lock on every box, Mr. Tallow.
barnaby: Well, of course I have. They're good candles.
left tamsin
tamsin: We'll walk with you, up to the end of the trees. How fast does the wagon go?
> The old man looks at the pony. The pony looks at the grass.
if hob
right hob
hob: It doesn't.
else
right edda
edda: ...Slowly. Got it.
fi
black
`,
  s7b: `
if edda
edda: It's quiet. I don't like it. There should be birds.
fi
if hob
hob: There should be bees.
fi
barnaby: Come along, Buttercup! Hup! She was a racehorse, you know. Nobody believes me.
`,
  s7c: `
bg : green morning
song home
> At the end of the trees the road is wide and white. The old man counts his boxes. Then he counts them again.
left barnaby
if hob
right hob
barnaby: Forty.
hob: Forty.
barnaby: Good.
> They stand next to each other for a while. They have the same ears.
barnaby: The Birch boy told me what you did with that wick.
hob: It was only a wick, Dad.
barnaby: I've made wicks for forty-one years. Nobody ever came home on one before.
> He pulls something out from under the boxes. It is a door. It has a brass bell on it, and a little sign: "Closed."
barnaby: I took it off its hinges when I left. It did no good there, with nobody in the shop. I thought somebody could stand behind it.
hob(sad): ...You always said to close it properly.
barnaby: Well. Do that, then. When you're home.
else
right tamsin
barnaby: Forty.
tamsin: I got forty, too.
> He nods. He pulls something out from under the boxes. It is a door. It has a brass bell on it, and a little sign: "Closed."
barnaby: I took it off its hinges when I left. It did no good there, with nobody in the shop. I thought somebody could stand behind it.
tamsin(sad): He'd have liked that.
barnaby: He'd have said it's too heavy. And then he'd have carried it.
fi
> The wagon rolls away to the south, no faster than before. For a long time one can still hear him talking to the pony.
black
`,
  // ---------------------------------------------------------------- friends
  'hob+tolly:1': `
bg L green dusk
song home
left tolly
right hob
tolly: Can I ask you something? How do you get into all that?
hob: The armor? You start with the left leg. If you start with the right leg you fall over.
tolly: Is that true?
hob: It's true for me.
tolly: I fell over with both of them. They gave us one morning to practice.
hob: Then come by tomorrow. I'll hold you up. You only have to do the leg.
`,
  'hob+tolly:2': `
bg L green night
song home
left hob
right tolly
hob: Why under the hat, Tolly?
tolly: What?
hob: The candle. Every Friday, for three years. I always wanted to know. My father thinks you were eating them.
tolly: It was for Granny. She likes to read at night, and Mum said that it's a waste, with her eyes.
tolly: So I carried it past Mum under the hat.
hob: Your mother is very tall.
tolly(sad): She knew, didn't she?
hob(glad): She paid for them. She came in on Thursdays.
`,
  'hob+tolly:3': `
bg L green night
song home
left tolly
right hob
> The boy turns the piece of wick around his wrist. He does that when he thinks nobody is looking.
tolly: I keep thinking that I should give it back.
hob: No, you don't. You keep thinking that you'll lose it.
tolly(sad): What if I go to sleep one night, and I'm back there?
hob: Then I'll come and say it again.
tolly: What if you're asleep?
hob: I'm a very light sleeper. Well, I'm not. But I count everybody at midnight, and I start with you.
tolly: ...Every night?
hob: You come before me in the alphabet. It's only fair.
`,
  'edda+tolly:1': `
bg L green morning
song home
left edda
right tolly
edda: You threw a bun at me once.
tolly(shock): I was nine!
edda: It was a hot one. It was a *raisin* one.
tolly: You'd called me Ears!
edda: ...Everybody called you Ears.
tolly: But you were the one I wanted to stop.
edda(glad): Well. It worked. I had a mark for a week, and I never said it again. Do you want to learn how to throw something with a point on it?
`,
  'edda+tolly:2': `
bg L green dusk
song home
left tolly
right edda
tolly: What was it like when we'd all gone? In Larkmoor?
edda: Quiet. You marched off on the Monday. On Tuesday there was nobody to argue with at the well.
edda: Your mother baked for all of you, all week. Forty loaves every day. I don't think that she could stop.
tolly(sad): What did she do with them?
edda: She gave them to anybody who came by. She put raisins in them. She never puts raisins in the plain ones.
tolly: ...She does that when she's upset.
edda: I know. We ate all of them, Tolly. I thought you should know that. Nothing was left over.
`,
  'edda+tolly:3': `
bg L green night
song home
left edda
right tolly
edda: I was somebody else's legs once. For one breath.
tolly: What?
edda: I ran, and somebody wanted me to stop, and I stopped. I haven't told many people what it felt like.
tolly: Like wearing somebody else's coat. And they're still in it.
edda(shock): ...Yes. Exactly like that.
tolly: I had it for three months.
edda(sad): How do you stand it?
tolly: I do silly things on purpose. I hop. I put my left shoe on the right foot. Nobody would ever order that, so then I know that it's me.
> A while later two people hop around the camp in the dark. Nobody asks them why.
`,
  'finch+tolly:1': `
bg L green morning
song home
left finch
right tolly
finch: Is it true that you were asleep for three months?
tolly: I wasn't asleep. I just wasn't in charge.
finch: Did you have to wash?
tolly: ...They told us to walk through a river once.
finch(glad): That's the best thing I ever heard. Don't tell Linnet I said that.
`,
  'finch+tolly:2': `
bg L green dusk
song home
left tolly
right finch
tolly: You were on the list, weren't you? For the summer.
finch: For being fifteen. It's not much to be on a list for.
tolly: I was glad when they called me up. I thought I'd get a horse.
finch: Did you get one?
tolly: I got a spoon with a number on it.
finch: ...Do you still have it?
> He does. Finch looks at it for a long time. Then he reaches into his sleeve and gives back the other things that he has taken from the boy's bag this week.
`,
  'finch+tolly:3': `
bg L green night
song home
left finch
right tolly
finch: I've got a plan. We dig a hole here, and we put your spoon in, and I say some words. I know a lot of words. I grew up in an abbey.
tolly: Why?
finch: Because you eat with your hands, and you keep looking at it.
tolly(sad): ...What sort of words?
finch: "Here lies number four hundred and six. He was never very good at it. He is survived by Tolly."
tolly(glad): That's terrible.
finch: I can do it in Latin.
tolly: No. Say that one again. And then let's go and steal a proper spoon.
`,
};
