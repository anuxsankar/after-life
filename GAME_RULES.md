# After Life: game rules

This is the single source of truth for every rule and number in the game. Every number is a placeholder to tune in playtesting. When code and this file disagree, fix one of them and note it in DECISIONS.md.

Where each rule lives in code is shown in brackets, e.g. [js/06-chances.js].

## 1. The run

- The world has already ended. You are a nameless something at the end of time. You go back to the first life (3.8 billion years ago) and steer history forward.
- A run ends when any of your 5 tracked stats hits 0, when you lose badly to a boss that could end humanity, when you reach your future's final moment, or when you run out of energy and history plays out without you.
- Score = the furthest step on the survival ladder (0 to 10). There is no "winning" ending except the best one in each future.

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
| Greedy | Wealth, Tech, Fairness, Peace, Reach | Wealth 7 | Each win: +1 Wealth, and half the time −1 Fairness. Can pay 1 Wealth for +15% on one choice. |
| Kind | Fairness, Trust, Unity, Health, Tech | Fairness 7 | Once per run, a stat about to hit 0 is saved at 1. |
| Gambler (unlocks at Industry) | Life, Peace, Tech, Wealth, Reach | none | +1 to the biggest effect of each win. Goes wrong twice as often. |
| Watcher (unlocks at the present) | Life, Peace, Tech, Wisdom, Reach | all start at 4 | Sees one extra jump option. +20 energy. |

Each strategy's "up" subjects get +10%, "down" subjects −5%.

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

## 5. Moving through time [js/14-travel.js, js/16-jump.js]

- **Energy** starts at 100 (+15 with the Star map gift, −15 on Very hard).
- Jump cost = 3 + 1 per small moment skipped + 2 per big moment or disaster skipped.
- "Where next?" shows 3 options (4 for Watcher): the next moment, one a little further, one far. New moments your choices unlocked and nearby cults always appear.
- Until you have picked a future at 2026, you cannot jump past 2026 (the present is always the furthest option).
- Skipped moments still happen: disasters hit in full, and bosses fight your best 3 finds without you (see 8).
- When you arrive, there is a 1 in 6 chance (+8% per pushback level) of a small random ±1 change.
- Out of energy: history runs to the end without you.

## 6. (removed) Focus

- Removed Dec 10 (Anu). Stats change only through choices, moments you skip and boss fights. Section numbers kept so links stay valid.

## 7. Finds and lucky charms [data/finds.js, js/15-raid.js]

- After every normal moment two cards from that era are dealt face down: a person, invention, ruin, relic, prophecy or custom. Each belongs to one tracked stat. Both backs look the same. Tap one to take it: it turns over, then the other turns over greyed out as "You passed on". Leaving without picking takes the first.
- Each card rolls a rarity. You only see it after the card turns over (legendaries spin longer and flash gold).

  | Rarity | Chance | Attack bonus | Defence bonus | Colour |
  |---|---|---|---|---|
  | Common | 62% | +0 | +0 | grey |
  | Rare | 26% | +1 | +1 | blue |
  | Epic | 9% | +2 | +3 | violet |
  | Legendary | 3% | +3 | +5 | gold, longer spin |

- A legendary roll draws from 22 famous era-bound finds (data/finds.js LEGENDS, e.g. Library of Alexandria, Ada Lovelace, Apollo 11, Vasili Arkhipov). Each legend appears at most once per run. If none fit the era, the card stays an ordinary find with the legendary bonus.
- Attack = card base + half its stat's value (rounded). Defence = card base + its stat's value. So cards grow and shrink with your stats.
- 12% of finds (from the First humans era on) are a **lucky charm** instead: +10% on your next choice, then gone. Charms never fight.

## 8. Boss fights [data/bosses.js, js/15-raid.js]

- Bosses are the moments that could end humanity (Toba, Arkhipov, Petrov, the last day, the heat years, the first smarter mind, everyone uploaded, leaving Earth, the last war, the signal) plus the Black Death.
- Each boss shows its health, its 3 moves in order and what it is weak to (double damage) or shrugs off (half damage). Weak and shrug stats map to your tracked stats.
- Moves: front card, every card, back card, or strongest card, for a set damage.
- You pick up to 3 finds and their order with arrows. Empty places are filled by Ordinary people (attack 3, defence 5). The screen shows a forecast of the result.
- Turn order each round: your front card strikes first, then the others in order, then the boss uses its next move. 3 rounds.
- Win = boss at 0. You get the effect of the event choice that best matches your party's stats.
- Just lost = boss under 25% health: you survive. Weak stat −2 and one other −1. (Black Death: its losses, softened.)
- Lost = humanity ends. (Black Death: its losses twice over.)
- Cards used in a fight are used up, win or lose.
- Skipped bosses fight your best 3 finds automatically, and those are used up too. The jump option says whether they would win.
- Boss health now: Toba 24, Black Death 34, Arkhipov 38, Petrov 26, The last day 30, Heat years 38, First smarter mind 40, Everyone uploaded 36, Leaving Earth 40, The last war 42, The signal 42.

## 9. Side games

- **Coin flips** on 11 moments: free. 1 in 3 gives a small ±1, 1 in 6 a big ±2.
- **Challenge Fate** (rock, paper, scissors, best of 3): offered on "Where next?" every 3 moments, from the 3rd moment on. Bet 10 energy (win +10 / lose −10) or a stat point (weakest +1 / strongest −1). Fate throws what beats your last hand 70% of the time.
- **The Oracle**: offered after a result every 3 moments. Bet 5 energy that a prophecy comes true or not; win 12.

## 10. Cults, pushback and hidden things

- Cults: Fire Keepers, Sun Kings, Order of the Last Day, Church of the Machine. Joining gives +15% on their subjects but costs Peace or Fairness. The Order unlocks "The last day" (1999) and the Church unlocks "Everyone uploaded" (2070), both could end humanity.
- **Pushback**: each choice that works adds 1 (2 if it changes history in a lasting way). Level = pushback ÷ 4, up to 5, shown as "Pushback: 2 of 5". −5% per level, and stranger arrivals.
- Hidden histories: saving the library of Alexandria opens Roman steam power; keeping Zheng He's fleet sailing opens a Ming world.
- Conspiracies come true playfully in the 2026 panel in some timelines. They are never presented as real.
- The book of secret truths fills across runs (saved in the browser).

## 11. Futures and endings [data/futures.js, js/17-endings.js]

- Every choice that works pushes you toward futures: Reach and Tech toward the stars; Tech, Wisdom and Wealth toward thinking machines; Life, Health and People toward healing the Earth; Peace, Unity, Fairness and Trust toward uniting the world.
- A future opens when its score reaches 4. The sidebar shows "Futures taking shape". At 2026 you can only pick futures you opened (at least the top 2).
- Each future has its own moments, ladder steps 8 to 10 and a final moment. If the final choice works you get the best ending; otherwise a quiet ending. Either way you get the future's gift for later runs.

## 12. Difficulty and daily timeline

- Levels unlock after a great run: Hard (−5% on every choice), Very hard (also −15 energy, skipped disasters hit 1 harder), Brutal (also every stat starts at 3).
- Today's timeline: everyone playing the same strategy on the same day gets the same luck. At the end you can add your name to a top 10 saved in this browser (score = 100 per ladder step + energy left).

## 13. Simulation

`node tools/sim.js 1000` plays 1,000 runs with a simple player and reports average ladder step per strategy, how runs end, boss win rates, energy problems and moments never reached. See HANDOFF.md.
