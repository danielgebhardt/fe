/** The story so far, in a few sentences (SPOILERS): what somebody needs to know who hasn't played for a while. Names only people the story can't lose. A new chapter needs a line here. */
import type { Game } from '../game/save.ts';

/** by the last battle of the story that was won */
export const RECAP: Record<string, string> = {
  p0: "Raiders came to Larkmoor while its garrison was away in the capital. Garrick put the banner of House Hale into Tamsin's hands, and she drove them out. Their axes were brand new and bore the regent's mark.",
  c1: "Dunmere is safe, but its garrison is gone, too. Every soldier in the Marches has been called to Calloway to swear a new oath to the regent, one that can't be broken. Tamsin wants to ask him why. The way there leads over the river at Ashwater.",
  c2: 'The bridge at Ashwater is free. The captain there had an order: nobody may go south who has seen the Sworn march. Linnet has seen them, soldiers who never speak and whose eyes shine like tin. Baron Pomfret may know more.',
  c3: "Baron Pomfret locked up everyone who didn't want to swear, and Tamsin as well. A letter in his desk says what the regent is after: the banner of House Hale, unharmed. Garrick knows that Tamsin's mother was afraid of it. The company is on its way to the Old Watch, with riders behind it.",
  c4: 'The company held the Old Watch for a night. Then the Sworn came, and Garrick stayed at the gate so that the others could get away. Lucan is leading them over Crow Pass to his home, Ferrers, where a scholar named Emeric may know how to stop the Sworn.',
  c5: "The Sworn wake up for an hour or two when their captain falls. Emeric told the rest: the regent has the First Banner, which nobody can disobey. A strip is missing from it, and that strip is in Tamsin's banner. Behind the pass lies Ferrers, which the Sworn have taken.",
  c6: "Ferrers is free, and Lucan's father died as himself. At midnight General Crane came for the banner. She had Garrick with her, and he is one of the Sworn now. He gave Tamsin an hour. The company is leaving by the Salt Road along the coast.",
  c7: 'Garrick hunted the company down the Salt Road, and stopped where his order ended. Rhosyn, a wyvern rider, has changed sides. Everybody of fifteen or older has to swear, so the last village had only children left in it. They are coming along, and the way goes over the sands at Low Water.',
  c8: "The children are across the sands. The regent's ships have sailed south to Saint Avis, the abbey where Linnet and Finch grew up. Finch is fifteen, and the bell of the abbey has stopped ringing.",
  c9: "Saint Avis is safe, and Mother Perpetua is coming along. Tamsin's mother was there twelve years ago and asked how a person gets rid of a banner. The answer may be written on a wall in the first king's tomb, under a lake four days away.",
  c10: "In the first king's tomb Tamsin read what is on the wall: when somebody dies to whom people have sworn, all of them die. And the regent is ill; his doctor has given him until about the first snow. On the way out Tamsin shouted at Edda to stop, and Edda had to. Only the two of them know.",
  c11: "The company went through the middle of a column of sleeping Sworn on the West Road. One of them was Tolly from Larkmoor, and he is free now: somebody who knows a person can call them back with a ribbon from the banner, but it takes the giver's own ribbon, and it works for one person only. Edda is still waiting for Tamsin to tell the others what happened in the tomb.",
  c12: 'At the river Tamsin was so afraid of what her words might do that she said nothing at all, and somebody was badly hurt. That night Edda told the others what had happened in the tomb. Half of the company untied their ribbons and left. Tamsin held the pole for them. Jory, a piper with a forbidden song, sat down with those who stayed.',
  c13: "Those who had left came back by themselves, in the middle of a battle, and said no to Tamsin's first order. She told everyone the whole story, and they cut the tails off her banner: she is a banneret now. Whoever wants to may say no to her. The regent has until the first snow, and nobody knows yet how to save the forty thousand who have sworn.",
};
const ORDER = Object.keys(RECAP);
export const recap = (g: Game): string | null => RECAP[[...ORDER].reverse().find((id) => g.done.includes(id)) ?? ''] ?? null;
