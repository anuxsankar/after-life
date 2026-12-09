# After Life: handoff

Read this first if you are a new Claude chat (or a new person) picking up the game.

## What it is
A text-based browser roguelike about consequences. The world has already ended. You are a nameless something at the end of time. You go back to the first life on Earth and steer history forward, one moment at a time, with dice, energy for time jumps, collected finds and boss fights. Your score is how far humanity gets on a 10-step survival ladder, from "Life survives the early Earth" to "Influence across the galaxy".

- Play: https://anuxsankar.github.io/after-life/ (after the repo rename; until then https://anuxsankar.github.io/time-game/)
- Repo: github.com/anuxsankar/after-life (currently time-game)
- Owner: Anu. Audience: Anu's friends, gamers, history and world-events nerds.

## Read next
- **GAME_RULES.md**: every rule and number. The source of truth.
- **DECISIONS.md**: dated log of Anu's calls. Check it before changing direction.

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
  01-core 02-events 03-state 04-rules 05-focus 06-chances 07-art 08-ui 09-screens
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

## Current state (Dec 9, 2026)
- Version 0.18 (restructured). Last tuning: stats start at 5, strong stat 7, boss health lowered (see GAME_RULES.md 8).
- Simulation (1,000 runs, before the last boss tuning): average ladder step about 6 for most strategies, Greedy and Watcher about 4.6 to 4.7. Toba too easy (first boss, fine as a tutorial); Petrov was too hard (now lowered). Most deaths come from skipped disasters and stats hitting 0.

## Open issues and ideas
- Balance: skipped disasters cause most deaths; later bosses are hard because cards get used up. Watch the simulation after each change.
- Never reached in the simulation: raptor, heron (Roman steam), basic, flares, twilight, heavy, natives, galaxy. Some only appear in specific futures or hidden branches.
- The simple simulated player ignores coin flips, Fate, the Oracle and focus changes.
- Repo rename to after-life is waiting on Anu (GitHub Settings > Rename).
- Old single-file version: prototype/index.html in the project files (v0.17), kept for reference only.
