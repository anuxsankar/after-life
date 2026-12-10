# After Life: handoff

Read this first if you are a new Claude chat (or a new person) picking up the game.

## What it is
A text-based browser roguelike about consequences. The world has already ended. You are a nameless something at the end of time. You go back to the first life on Earth and steer history forward, one moment at a time, with dice, energy for time jumps, collected finds and boss fights. Your score is how far humanity gets on a 10-step survival ladder, from "Life survives the early Earth" to "Influence across the galaxy".

- Play: https://anuxsankar.github.io/after-life/
- Repo: github.com/anuxsankar/after-life
- Owner: Anu. Audience: Anu's friends, gamers, history and world-events nerds.

## Read next
- **GAME_RULES.md**: every rule and number. The source of truth.
- **DECISIONS.md**: dated log of Anu's calls. Check it before changing direction.
- **docs/PROJECT_NOTES.md**: design history, Anu's preferences and links to the research docs (exported from the Claude project, Dec 10). The three files above win where they differ.

## Files
```
index.html        page shell: header, stage, sidebar, title screen, finale overlay
css/style.css     all styles (Night Signal look; era accent colour in --a)
data/             plain content, no logic. Edit these to add or change content.
  world.js        stats, strategies, survival ladder, eras, era colours, difficulty levels
  events.js       every moment: text, choices, chances, effects, outcome text, coin flips, moral choices
  futures.js      the 4 futures, endings and gifts
  finds.js        collectible cards by era, lucky charms, card art, battle-log lines
  bosses.js       boss health, moves, weaknesses, boss art
  lore.js         cults, conspiracies, secret truths, 2026 facts, personalities
js/               game logic, loaded in number order (classic scripts sharing globals)
  01-core 02-events 03-state 04-rules 06-chances 07-art 08-ui 09-screens
  10-fate 11-lore 12-luck 13-oracle 14-travel 15-raid 16-jump 17-endings 18-hud
  19-traveller 20-present 21-finale 22-title 23-boot
tools/sim.js      headless simulation of many runs (balance check)
```
No build step. It runs as static files (GitHub Pages, or open index.html locally). Scripts are plain `<script src>` tags; top-level `const`/`function` names are shared between files, so load order matters for code that runs at load time.

## How to work on it
- One feature per round, tested before the next (Anu's rule since Dec 9).
- After a change: open index.html and play a run; run `node tools/sim.js 300` to check balance; update GAME_RULES.md if a rule or number changed; log Anu's decisions in DECISIONS.md.
- Simulation needs `npm i playwright` (or set PW to a playwright-core path and CHROME to a Chrome binary). It reports average ladder step per strategy, how runs end, boss win rates (flags nearly impossible / too easy), energy problems and moments never reached.
- Publishing: the game is also a claude.ai artifact (multi-file). GitHub Pages serves the repo root from main.
- Saves in the browser (localStorage): `timegame.atlas.v2` (past runs), `timegame.book.v1` (secret truths), `afterlife.daily.v1` (today's top 10). The old key names are kept so friends keep their progress.

## Anu's preferences
- Plain, direct words. No jargon, no poetic names ("Nuclear war", not "The Long Winter").
- Laptop screen (~1366×768) is the baseline; must also work on phones.
- Night Signal look: black, readable grey text, one prominent era colour per screen, red only for loss. Departure Mono for art/numbers, Atkinson Hyperlegible Next for story. Line-drawn ASCII art, animated.
- Wonder and destruction both. Destruction should feel helpless.
- Real conspiracy topics only lightly and playfully, never endorsed.
- Short replies; lead with the result.

## Current state (Dec 9, 2026; playtest fixes Dec 10 above)
- Version 0.18 (restructured). Last tuning: stats start at 5, strong stat 7, boss health lowered (see GAME_RULES.md 8).
- Simulation (1,000 runs, before the last boss tuning): average ladder step about 6 for most strategies, Greedy and Watcher about 4.6 to 4.7. Toba too easy (first boss, fine as a tutorial); Petrov was too hard (now lowered). Most deaths come from skipped disasters and stats hitting 0.

## Playtest, Dec 10, 2026 (Claude)
One full Builder run on the live site (first life to 2160), plus Fate, the Oracle, a boss fight, the ending screen and a phone-width check. Pushed as 7f68dc9, then merged with v0.19 (which removed Focus, so the three focus fixes below no longer apply):
- **Big:** you could jump past 2026 without picking a future. The run then dead-ended on "You are out of energy" with energy left. Jumps now stop at 2026 until a future is picked, and the message says "nowhere left to jump to" when that is the reason. [js/14-travel.js, js/16-jump.js]
- Doomsday clock said "6 minutes → 6 minutes, closer to the end". It now only shows when the shown time changes. [js/09-screens.js]
- "Tech was already full, so you got 2 energy instead" showed twice for one choice. Now merged into one line with the total. [js/06-chances.js]
- Focus on a full stat said "it can't go any higher" though it quietly gave energy. It now says how much energy you got and that you can change the focus. [js/05-focus.js]
- "Humanity worked on Tech" appeared billions of years before humans. Early life now says "the world". [js/05-focus.js]
- Jump options showed "People −1 while you're away" with no reason. They now say "nobody looks after People: People −1". [js/05-focus.js]
- "Why it matters" text can name a stat you don't track (e.g. "costs Fairness" for Builder). It now adds "(You don't track Fairness; it counts as Peace.)". [js/09-screens.js]
- "A new future appears: X, Y" now reads "New futures appear" when there are several. [js/09-screens.js]
- Oracle: "The Oracle is not always right" was confusing; now "Bet 5 energy on whether it comes true. Guess right and you win 12." [js/13-oracle.js]
- "It happened the way history remembers" no longer shows for moments after today. [js/09-screens.js]
- Ladder steps 8 and 9 both said "The future (you pick at 2026)"; now "A future you pick at 2026" and "Further into that future". [js/06-chances.js]

How it was tested: every script passes `node --check`; the changed functions were loaded into the live game in a browser and checked by hand. The local folder could not be served, so a full click-through of the local copy and `node tools/sim.js` still need doing (sim needs `npm i playwright`).

Noticed but not changed (need Anu's call):
- Builder hits Tech 10 within a few moments. (Focus is gone since v0.19; Builder's average dropped a little.)
- Reloading the page mid-run loses the run on GitHub Pages (saving only works inside claude.ai).
- Stats you don't track get moved to one you do, so a stromatolite "grows with People" and single cells give "People +2". Works, but reads oddly in the early eras.
- Early-life finds are all "relics", so "Herd of grazers glows in shaking hands" in the battle log.
- The coin flip on "Vague but exciting" (the web, 1989) is about the Berlin Wall press conference.
- "Challenge Fate" shows on every jump screen after the 3rd moment until you open it (the rule says every 3 moments).
- A skipped boss can show "your best finds would only just lose" and then win, because skipped disasters before it change your stats first.

## Open issues and ideas
- Balance: skipped disasters cause most deaths; later bosses are hard because cards get used up. Watch the simulation after each change.
- Never reached in the simulation: raptor, heron (Roman steam), basic, flares, twilight, heavy, natives, galaxy. Some only appear in specific futures or hidden branches.
- The simple simulated player ignores coin flips, Fate, and the Oracle. It picks one of the two cards at random, like a blind pick.
- Old single-file version: prototype/index.html in the project files (v0.17), kept for reference only.
