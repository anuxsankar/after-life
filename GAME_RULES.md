# After Life: game rules

This is the single source of truth for every rule and number in the game. Every number is a placeholder to tune in playtesting. When code and this file disagree, fix one of them and note it in DECISIONS.md.

Where each rule lives in code is shown in brackets, e.g. [js/06-chances.js].

## 1. The run

- The world has already ended. You are a nameless something at the end of time. You go back to the first life (3.8 billion years ago) and steer history forward.
- The game opens on the title screen: a seeded Earth (different every visit) is destroyed one of four ways (a rock from space, the sun grows, the lights go out, it comes apart), the remains clear to a starry void, the story types in, and you choose how to play on the same screen [js/22-intro.js].
- A run ends when any of your 5 tracked stats hits 0, when you lose a fight that could end humanity, when a choice goes wrong at a moment that could end humanity, when you reach your future's final moment, or when you run out of energy. Running out of energy is game over like a stat at 0: your score is the step you reached, and history then plays out only so you can see what happens.
- **End this run** (Menu, asks to confirm): history plays on without you, fast and skippable, to wherever it ends. The run is saved with the steps reached but does not count towards your best and unlocks nothing [js/17-endings.js].
- Score = the furthest step on the survival ladder (0 to 10). Steps 8 to 10 are the same for every future: Powering the whole planet (Type I), Harnessing the whole sun (Type II), Across the galaxy (Type III), named after the Kardashev scale.
- A refresh resumes the run exactly where it was (a roll in progress finishes with the same number). The title screen offers Continue run / Start over [js/23-boot.js].
- Every finished run is saved for the past-runs report: way, step, end year, cause, final stats, up to 5 turning points, jumps, energy left, what made the world different.

## 2. Stats [data/world.js, js/04-rules.js]

- 11 stats exist: Life, Peace, Tech, Fairness, Reach, Wealth, People, Trust, Health, Unity, Wisdom. Each runs 0 to 10.
- Every stat starts at **5**. Your strategy's strong stat starts at **7**.
- You only track 5 stats, chosen by your strategy. Only tracked stats can end the run.
- An effect on an untracked stat is moved to a related tracked stat (the REL map), so a choice never does nothing.
- Before 2 million years ago, stats cannot drop below 1.
- **Overflow:** points that would push a tracked stat past 10 become **2 energy each** instead.

## 3. Strategies [data/world.js]

| Strategy | Tracks | Strong start | Rule |
|---|---|---|---|
| Builder | Tech, Wealth, Reach, People, Peace | Tech 7 | Inventions and discoveries +10%; each that works adds +1 Tech. Wars −5%. |
| Peacekeeper | Peace, Unity, Trust, Fairness, Life | Peace 7 | When a choice goes wrong, each stat loses at most 1. |
| Gardener | Life, Health, People, Peace, Wisdom | Life 7 | Every disaster hits 1 softer. Starts with 10 less energy. |
| Greedy | Wealth, Tech, Fairness, Peace, Reach | Wealth 7 | Each win: +1 Wealth, and one time in four −1 Fairness. Can pay 1 Wealth for +15% on one choice. |
| Kind | Fairness, Trust, Unity, Health, Tech | Fairness 7 | Once per run, a stat about to hit 0 is saved at 1. |
| Gambler (unlocks at Industry) | Life, Peace, Tech, Wealth, Reach | none | +1 to the biggest effect of each win. Goes wrong twice as often. |
| Watcher (unlocks at the present) | Life, Peace, Tech, Wisdom, Reach | all start at 4, Wisdom 6 | Sees one extra jump option. +20 energy. |

Each strategy's "up" subjects get +10%, "down" subjects −5%. In the game these are called **ways to play**; the cards show each way's five things and starting bars.

## 4. Choices and the dice [js/06-chances.js, js/09-screens.js]

- Each moment offers 2 to 4 choices. Each choice has a base chance, the stats it uses, what happens if it works and if it goes wrong.
- Chance = base + **5% per point above 3** in each stat the choice uses + strategy bonus + other bonuses below. Shown as a breakdown.
- A d20 decides. Works = 1 to W, where W = chance ÷ 5 (1 to 19). Goes wrong = the top quarter of the remaining faces (half for Gambler), at least 1. The rest = nothing changes.
- Bonuses and penalties:
  - Bad luck lately: +10% after 2 misses in a row (1 miss with the Old friend gift).
  - Cult you joined: +15% on its subjects.
  - Lucky charm: +10% on the next choice, then it is used up.
  - Greedy paid 1 Wealth: +15%.
  - Spare circuit gift: +5%.
  - You acted early on climate: +15% on the heat and storms moments.
  - Difficulty Hard or above: −5%.
  - Pushback: −5% per level.
- Morally grey choices (8 moments, e.g. child labour, the bomb on a city) have high chances and big gains and show "Who pays".
- When a disaster can only be softened and your choice does not soften it, its losses hit anyway.
- **Choices with a price** [js/02-events.js PRICE]: on each moment the easiest good choice (gains 2 or more, no costs; not cults, finals, disasters or moments that could end humanity) costs 1 point of a related stat. 80 of 193 choices now cost something.
- **Earlier choices come back**: when a choice here uses a stat that an earlier choice raised (to 6+), a "Because of you" line names that earlier choice. A same-kind moment you handled before gives ±5%.
- Every choice shows: a one-line preview, If it works (gains), It costs, If it goes wrong, a red warning if it could take a stat to 0, and its chance as works / nothing / wrong.
- **Coin reroll**: when a roll misses and you have a coin (from the Oracle, see 9), you can reroll once for 1 coin.

## 5. Moving through time [js/14-travel.js, js/16-jump.js]

- **Energy** starts at 100 (+15 with the Star map gift, −15 on Very hard).
- Jump cost = 3 + 1 per small moment skipped + 2 per big moment or disaster skipped.
- "Where next?" shows 3 options (4 for Watcher): the next moment, one a little further, one far. New moments your choices unlocked and nearby cults always appear.
- **Bosses are gates**: you can jump to the next boss but never past it. Where next always includes it. Danger ahead (sidebar) shows the next boss: when, where, toll, weak and shrug stats, health, how many stops away, and what comes after.
- You cannot jump past 2026 before your future is decided (it is decided at 2026, see 11).
- Skipped moments still happen: disasters hit in full; a skipped moment that could end humanity (not a boss) is survived with the skip chance shown on the option.
- Each jump option spells out what skipping costs, worked out exactly as the jump charges it and added up in order ("Skipping The great flu costs People −2 (2 → 0)"). If those costs would take a stat to 0, the option is marked red ("This takes People to 0 and ends humanity.") and needs a second press ("Press again to jump anyway"). The small random change on arrival (below) can't be foreseen. [skipPreview() in js/16-jump.js]
- When you arrive, there is a 1 in 6 chance (+8% per pushback level) of a small random ±1 change.
- Out of energy: the run is over at the step you reached. History then runs on without you just to show what happens; it does not change your score.

## 6. (removed) Focus

- Removed Dec 10 (Anu). Stats change only through choices, moments you skip and boss fights. Section numbers kept so links stay valid.

## 7. Finds and lucky charms [data/finds.js, js/15-raid.js]

- After every normal moment two cards from that era are dealt face down: a person, invention, ruin, relic, prophecy or custom. Each belongs to one tracked stat. Both backs look the same. Tap one to take it: it turns over, then the other turns over greyed out as "You passed on". Leaving without picking takes the first.
- Face down, each card's back is tiled with its stat's icon (no word, Anu: learning the icons is part of it); lucky charms show stars. Rarity stays hidden.
- After a fight you also get two cards. If you beat the boss, they are a reward: both are Rare or better (no lucky charms), and one is Epic or better.
- Each card rolls a rarity. You only see it after the card turns over (legendaries spin longer and flash gold).

  | Rarity | Chance | Attack bonus | Defence bonus | Colour |
  |---|---|---|---|---|
  | Common | 62% | +0 | +0 | grey |
  | Rare | 26% | +1 | +1 | blue |
  | Epic | 9% | +2 | +3 | violet |
  | Legendary | 3% | +3 | +5 | gold, longer spin |

- A legendary roll draws from 22 famous era-bound finds (data/finds.js LEGENDS, e.g. Library of Alexandria, Ada Lovelace, Apollo 11, Vasili Arkhipov). Each legend appears at most once per run. If none fit the era, the card stays an ordinary find with the legendary bonus.
- Hit = card base + half its stat's value (rounded). Health = card base + its stat's value. So cards grow and shrink with your stats. (Called Attack and Defence before Dec 15.)
- 12% of finds (from the First humans era on) are a **lucky charm** instead: +10% on your next choice, then gone. Charms never fight.

## 8. Boss fights [data/bosses.js, js/15-raid.js]

**Rebuilt Dec 15 (v0.23): "pick a card" fights.** Old rules (jobs, places, Attack / Protect / Heal, bracing, healing, swapping, changing weak spot) are gone. Study: https://claude.ai/artifact/8cGcKMgncKbxPDg2Q5WwAD

- Bosses are the moments that could end humanity (Toba, Arkhipov, the last day, the heat years, the first smarter mind, everyone uploaded, leaving Earth, the last war, the signal) plus the Black Death, and five small fights (mini-bosses).
- Each disaster shows its health, what it is weak to (cards of that stat hit twice as hard) and its move for every round. A move either hits the card you play or hits every card you brought.
- **Rounds**: big disasters 5 (its 3 moves, the first again, then its biggest single hit); small fights 3 (its 3 moves).
- **Each round**: fate rolls a dice, −2 to +3 on your hit this round (a six-sided dice, so it leans slightly good), shown before you choose. You tap one of your cards that is still standing. It hits first: its Hit (×2 on the weak spot) + fate, at least 1. If that brings the disaster to 0, you win. Otherwise the disaster's move lands: on the card you played, or on every standing card for "hits every card".
- Each card shows what it would do this round ("Hits 9 ×2 · takes 4 · falls"), so one tap plays it. No forecast to read.
- **Coins**: spend one to reroll this round's fate (once a round). Coins are the Oracle's (max 3).
- **Card abilities** (only Rare or better, printed on the card): ruins and places **Blocks half** (take only half of any hit); customs and prophecies **Heals 3** (after hitting, give 3 health to your most hurt other card); Epic or better people, inventions and relics **Hits twice** (a second hit for half).
- **Your cards for a fight**: 3 fighting + 2 reserves (small fights: 2 + 1). You pick both; Face it goes straight into the fight, and empty places are filled with your best other cards. "Change cards" (or the Cards dock, key P) changes them until you play the first card. **When a fighting card falls, your first reserve steps in** (Anu, Dec 15). Reserves are your own cards: villagers only fill empty fighting places when you have no cards left (Hit 3, Health 5), never appear from nowhere, and only villagers that actually fought want paying (see 13).
- **Choosing cards**: the game fills the places for you (your earlier picks first, then your strongest cards for this disaster, double-damage cards first). "Choose cards" on the fight brief, or above your cards until you play the first one, changes them. Empty reserve places stay empty: villagers only fill fighting places when you have no cards left.
- **Screen**: Fate's ASCII hand throws an ASCII die (Reroll beside it) next to the "next attack" box; your cards in a row with a "×2 Double damage" tab on weak-spot cards; reserves as full-size cards below ("Steps in next" marks the first); each card has a fixed-size panel under it (Deals / Takes, or Wins / Falls) that never grows; weak-spot cards wear a ×2 badge.
- **Cards that fall are used up. Cards still standing come home** (Anu, Dec 15: "that makes the strategy"), in every fight. Cards marked never used up never are.
- A refresh mid-fight carries on from the same round, with the same fate rolls (each fight's rolls are seeded when it starts).
- Win = disaster at 0. You get the effect of the event choice that best matches your cards' stats.
- Just lost = still standing after its last round with a tenth of its health or less: you survive, badly hurt (weak stat −2 and one other −2). Anything more left on a world-ending disaster ends humanity (Anu, Dec 14). Black Death and small fights: their losses (softened on a near-win, twice over on a loss).
- If all your cards fall before the last round, the fight is over.
- Small fights (Bronze Age collapse, Rome falls, The great flu, Petrov's night, The crash): never end humanity, not gates (jump past one and it hits softly), win = a normal pick of 2 cards.
- Big boss win = the trophy: pick 1 of 2 cards, both Rare or better, one Epic or better.
- **Numbers (Dec 15 retune for one card a round)**: health = data hp × 1.8 (HPMUL, was 1.6 before reserves; small fights × 1.35 more), plus 1 per "build fast" choice since the last boss; every hit = data damage × 1.3 (DMGMUL). Toba base 22 -> 18, Arkhipov 30 -> 34. Sim (400 runs, Dec 16, tools/sim-400-pick-a-card.txt): careful player 6.41, Toba won 83%, bosses 68-99%, 0.75 cards fall per fight, won fights last 3.0 rounds. Skipped big bosses are fought automatically by your best cards with a careful pick each round.
- **Prize fights: removed after the Dec 12 playtest.** Code stays in js/15-raid.js but prizeOffer() returns null.

## 9. Side games

- **Coin flips** on 11 moments: free. 1 in 3 gives a small ±1, 1 in 6 a big ±2.
- **Challenge Fate** (rock, paper, scissors, best of 3): offered on "Where next?" every 3 moments, from the 3rd moment on. Bet 10 energy (win +10 / lose −10) or a stat point (weakest +1 / strongest −1). Fate throws what beats your last hand 70% of the time.
- **The Oracle** [js/13-oracle.js, data/oracle.js]: at the first moment of each era (if no vision is running) the Oracle offers 2 free **visions**: outcomes only your timeline can reach (five-eyed animals, dinosaurs beside people, three kinds of human, Roman steam, Latin everywhere, Chinese towns in California, no world war, clean air, early climate action). Steps stay hidden as clues; choices that lead there are marked with the Oracle eye. A vision that comes true pays its **prize**, shown up front: a unique **legendary card that is never used up**, a visible **2026 change** (with our world's fact beside it), and a **coin** (max 3, not kept between runs) for a reroll. The offer waits in the Oracle box ("See the visions", glowing) and the dock; it never opens by itself. Opening it plays the eye opening inside spreading ripples, the eye rises, and the two visions appear: each shows its 2026 change first, then the card you win at full size, then how many steps. "Decide later" leaves it in the box. The Oracle box with its eye is always in the sidebar (Watching / offer / your vision). If no vision fits, a simple goal ("raise X before Y") is offered instead. Visions seen are listed in the Menu across runs.

## 10. Cults, pushback and hidden things

- Cults: Fire Keepers, Sun Kings, Order of the Last Day, Church of the Machine. Joining gives +15% on their subjects but costs Peace or Fairness. The Order unlocks "The last day" (1999) and the Church unlocks "Everyone uploaded" (2070), both could end humanity.
- **Pushback**: each choice that works adds 1 (2 if it changes history in a lasting way). Level = pushback ÷ 4, up to 5, shown as "Pushback: 2 of 5". −5% per level, and stranger arrivals.
- Hidden histories: saving the library of Alexandria opens Roman steam power; keeping Zheng He's fleet sailing opens a Ming world.
- Conspiracies come true playfully in the 2026 panel in some timelines. They are never presented as real.
- The book of secret truths fills across runs (saved in the browser).

## 11. Futures and endings [data/futures.js, js/17-endings.js]

- Every choice that works pushes you toward futures: Reach and Tech toward the stars; Tech, Wisdom and Wealth toward thinking machines; Life, Health and People toward healing the Earth; Peace, Unity, Fairness and Trust toward uniting the world. The 2026 box shows "Heading towards" with the four pulls.
- **Choices decide the future**: there is no menu. At 2026 (played or skipped) the strongest pull becomes your future.
- Each future has its own moments on the way to steps 8 (Type I) and 9 (Type II): stars = mining the sky, taking Mercury apart, the swarm breaks, light sails; garden = a shade in space, keeping the sun young, the oceans boil; machines = one mind runs the grid, a brain around the sun, the dimming; united = one power grid, the sun shared, the mirror weapon. Shared boss "We can be seen" guards step 10. The sun art fills as swarm choices work.
- The final moment has two choices: one aims for the best ending (step 10), the other for a quieter ending. Each new best ending gives that future's gift for later runs.

## 12. Difficulty and daily timeline

- Levels unlock after a great run: Hard (−5% on every choice), Very hard (also −15 energy, skipped disasters hit 1 harder), Brutal (also every stat starts at 3).
- Today's timeline: everyone playing the same strategy on the same day gets the same luck. At the end you can add your name to a top 10 saved in this browser (score = 100 per ladder step + energy left).

## 13. Simulation

`node tools/sim.js 1000 all best` plays 1,000 runs with a simple careful player (avoids choices that would take a low stat to 0) and reports average ladder step per way, how runs end, top causes, boss win rates, energy left and moments never reached. `random` as the last argument plays random choices.

**Difficulty targets (Dec 13)**, for a careful player: about 85% reach Industry, 55% reach 2026, 12% reach the galaxy; a won fight takes 3 to 5 rounds and usually costs a card; Toba is won about 85% of the time, middle bosses about 75%, late bosses 65 to 70%, none under 55%. A random player should average about 4 steps.

**After the Dec 15 fight rebuild** (400 runs, tools/sim-400-pick-a-card.txt): careful player 6.3 average. Bosses won 59 to 98% (Toba 80%, Black Death 80%, Arkhipov 87%, the first smarter mind 66%, leaving Earth 62%, the swarm 59%, small fights 90 to 100%). 0.67 cards fall per fight; a won fight lasts 2.8 rounds; players hold about 13 cards at a fight, because standing cards come home. Energy runs out in 8% of runs.

**After the Dec 13 pass** (2,800 runs): careful player 6.5 average (builder 6.4, peace 6.7, gardener 7.7, greedy 5.8, kind 6.2, gambler 7.2, watcher 5.6). Reached Industry 80%, 1984 62%, 2026 50%, Type I 35%, Type II 29%, galaxy 13%. Boss wins 66 to 87%; a won fight lasts 3.0 to 3.7 rounds on average (Toba 3.4, 10% of Toba wins in 2 rounds); 0.5 to 1.2 cards fall per fight. Random player 4.4. Energy runs out in 8% of runs (39 left on average).

The sim was fixed on Dec 13 to match the game: it now takes a card after every fight (reward cards after a win), uses lucky charms up, counts pushback, remembers earlier choices, applies the small random change on arrival, pays villagers who fell, and freezes the score when energy runs out. Coin flips, Challenge Fate and Oracle visions are still not simulated (they help a little).

Old v0.20 baseline (700 runs each, before the sim fix): careful player 7.5 average (builder 7.8, peace 8.4, gardener 7.9, greedy 7.0, kind 7.4, gambler 7.9, watcher 6.4; ~18% reach step 10); random player 5.4 (never step 10). Before v0.20 random and careful were about equal (6.0 vs 6.1), so choices now matter.


### Villagers and energy warnings
- An empty place in a fight is filled by villagers (Hit 3, Health 5). They want paying: 1 People (or Health, or the nearest stat you track) per band, 1 more per band that falls, at most 3 a fight.
- Energy warnings: low when you have less than stopping at most moments needs (about 60% of the moments ahead × 3); almost out at 9 or less. Running out ends the run, like a stat at 0.

## 14. The early game by way to play [data/early.js, js/19-ways.js]

- **Your way's own moments**: each way has 3 moments of its own, from first life to the first farms (21 in all, real events: e.g. Builder's first stone tools, Greedy's obsidian swap, Kind's toothless elder at Dmanisi, Gardener's first flowers, Peacekeeper's first known war, Watcher's Lebombo bone, Gambler's crossing to Australia). Other ways never see them. The jump list always offers your next one, jumping to it costs 1 + skipped moments (instead of 3 +), and skipping one costs nothing.
- **A shuffled start**: each run deals 4 of 6 early-life moments (Oxygen, Snowball Earth, Great Dying, Fish with legs, The seas lose their breath, First mammals) and 2 of 4 first-humans moments (Walking upright, Leaving Africa, Wooden spears, Painting the cave walls). First life, Animals everywhere, The asteroid, First fire and Toba always happen.
- **Special choice** (one per way): the third choice of each own moment, and an extra choice at about one in three shared moments (not disasters, fights, moments that could end humanity, cults or finals). Shown with a dashed border and the way's star.
  - Builder, **Invest**: pay now (usually Wealth −1); it pays more (e.g. Wealth +2, Tech +1, People +1) when you reach the next age.
  - Greedy, **Take now, pay later**: a gain now (e.g. Wealth +2, Tech +1); the bill (Wealth −2) when you reach the next age.
  - Kind, **Protect**: shields your weakest stat (at the moment it works) from its next loss.
  - Gardener, **Prepare**: the next disaster that hits you (met, skipped, or a lost fight's toll) does no harm.
  - Peacekeeper, **Settle it**: two small gains; it can’t go wrong.
  - Watcher, **Look ahead**: +5 energy, and +15% on every choice at your next stop.
  - Gambler, **Double or nothing**: the best choice here with its gains doubled (max +2 each), 10% less likely; no middle result.
  - Payouts and bills show under "While you were away". A bill can take a stat to 0.
- **Firsts**: five tracks (Getting around, Healing, Learning, Weapons, Food), each a list of real firsts with the year they happened (walking upright to the Moon; caring for the sick to vaccines in a year...). Your timeline follows our history, but a choice marked "Also: X moves ahead" pushes that track one step ahead when it works (at most 2), and sets it one step behind when it goes wrong (at most 1). Being ahead gives +5% per step on related moments (behind: −5%). A toast shows each new first as it arrives; the scene shows how people get around (walkers, rafts, canoes, carts, horses, ships, trains, cars, planes, rockets).
- **The world right now** (dock: World, key W; also in the year's details): people alive, average lifespan, biggest town, other numbers for the age, what people eat, what they do all day, the five firsts, and odd but true habits. People alive shifts 8% per point of People away from 5, lifespan 1.5 years per point of Health (or the nearest stat you track); differences show "ours: ...". Choices that changed history add their own habits (e.g. dinosaurs survived).
- Greedy's Fairness drain: one win in four (was one in three).
- Sim (2,800 runs, careful player): average 6.70 (6.52 before). Builder 6.00, Peacekeeper 6.96, Gardener 8.08, Greedy 6.12 (5.93), Kind 6.31, Gambler 7.23, Watcher 6.18 (5.42).
- Each of the 28 new early moments has its own animated scene (js/19b-scenes.js), e.g. cells clustering into a body, a hammerstone knapping flakes, obsidian passed hand to hand, bees flying between flowers, a wolf creeping to the fire, notches appearing on the Lebombo bone under changing Moon phases, rafts heading for smoke on the horizon.

## 15. Sound [js/26-sound.js, js/27-sound-hooks.js]

- Everything is made live with Web Audio; there are no audio files. Sound is on by default and starts quiet.
- No background music. Music only marks moments: a short chime (about 8 seconds) when you reach a new era, with a bass line of its own and no drums; a calm, alien boss theme from facing a boss until the fight ends; a short sting at the end of time; light looping music on the ending screens (major for good endings, minor when humanity ends).
- Sound effects: dice ticks, coin, results (worked, nothing, went wrong), stat and energy changes, jumps, cards, the Oracle, fight hits and heals, Rock paper scissors, text decoding, button clicks. Music dips under every effect.
- Menu > Sound: on/off, music and effects volume. The S key turns sound on or off.
