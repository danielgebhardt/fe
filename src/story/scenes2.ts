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
};
