# After Life: handoff

Read this first if you are a new Claude chat (or a new person) picking up the game.

## What it is
A text-based browser roguelike about consequences. The world has already ended. You are a nameless something at the end of time. You go back to the first life on Earth and steer history forward, one moment at a time, with dice, energy for time jumps, collected finds and boss fights. Your score is how far humanity gets on a 10-step survival ladder, from "Life survives the early Earth" to "Across the galaxy".

- Play: https://anuxsankar.github.io/after-life/
- Repo: github.com/anuxsankar/after-life
- Owner: Anu. Audience: Anu's friends, gamers, history and world-events nerds.

## Read next
- **GAME_RULES.md**: every rule and number. The source of truth.
- **DECISIONS.md**: dated log of Anu's calls. Check it before changing direction.
- **docs/PROJECT_NOTES.md**: design history, Anu's preferences and links to the research docs (exported from the Claude project, Dec 10). The three files above win where they differ.

## Files
```
index.html        page shell: intro (title + end of time), header, zones, sidebar, menu, sheet, finale
css/style.css     game styles. Paper (default, html.paper) and Night themes share var(--kXXXX) colours; --a = bright era colour for art, --ac = mid-tone era colour for UI text
css/intro.css     title screen, end of time, way cards
data/             plain content, no logic. Edit these to add or change content.
  world.js        stats, strategies, survival ladder, eras, era colours, difficulty levels
  events.js       every moment: text, choices, chances, effects, outcome text, coin flips, moral choices
  futures.js      the 4 futures, endings and gifts
  finds.js        collectible cards by era, lucky charms, card art, battle-log lines
  bosses.js       boss health, moves, weaknesses
  future.js       v0.20 future moments (steps 8-10 routes), their bosses, DANGER facts for every boss
  bossart.js      animated 38x16 boss art (BOSSART, baRender, BA_ALIAS)
  history.js      the real history behind each real moment (HIST)
  oracle.js       Oracle visions and prize fights
  early.js        the early game by way to play: own moments, shuffled pool, special choices, firsts, the world right now
  flavour.js      FLAV[card name] = one flavour line for the card frame
  lore.js         cults, conspiracies, secret truths, 2026 facts, personalities
js/               game logic, loaded in number order (classic scripts sharing globals)
  01-core 02-events(+prices) 03-state(+save/resume) 04-rules(empty) 05-icons 06-chances 07-art
  08-ui(header, boxes, popovers) 09-screens(moment, roll, result) 10-fate 11-lore 12-luck
  13-oracle(visions) 14-travel(gates) 15-raid(fights, prize fights) 16-jump 17-endings(+End this run)
  18-hud(timeline) 19-ways(early game, special choices, firsts, world right now) 19b-scenes(scene art for the new early moments) 20-present 21-finale 21b-epilogue(end screen postcards, numbers, journey) 22a-scenes(the six welcome scenes: valley, town, mountains and lake, herd, beach, forest) 22-intro(title, end of time, way cards, warp) 24-menu 25-keys 26-sound(Web Audio music and effects, no files) 27-sound-hooks(wraps game functions, Menu Sound, S key) 23-boot
tools/sim.js      headless simulation of many runs (balance check)
```
No build step. It runs as static files (GitHub Pages, or open index.html locally). Scripts are plain `<script src>` tags; top-level `const`/`function` names are shared between files, so load order matters for code that runs at load time.

## How to work on it
- Anu now prefers larger connected batches (Dec 12); v0.20 shipped the whole Dec 11-12 redesign at once.
- After a change: open index.html and play a run; run `node tools/sim.js 300` to check balance; update GAME_RULES.md if a rule or number changed; log Anu's decisions in DECISIONS.md.
- Simulation needs `npm i playwright` (or set PW to a playwright-core path and CHROME to a Chrome binary). It reports average ladder step per strategy, how runs end, boss win rates (flags nearly impossible / too easy), energy problems and moments never reached.
- Publishing: the game is also a claude.ai artifact (multi-file). GitHub Pages serves the repo root from main.
- Saves in the browser (localStorage): `afterlife.run.v1` (the run in progress), `afterlife.prefs.v1` (fold state, seen text, visions, settings), `timegame.atlas.v2` (past runs, richer records from v0.20), `timegame.book.v1` (secret truths), `afterlife.daily.v1` (today's top 10). The old key names are kept so friends keep their progress.

## Anu's preferences
- Plain, direct words. No jargon, no poetic names ("Nuclear war", not "The Long Winter").
- Laptop screen (~1366×768) is the baseline; must also work on phones.
- Night Signal look: black, readable grey text, one prominent era colour per screen, red only for loss. Departure Mono for art/numbers, Atkinson Hyperlegible Next for story. Line-drawn ASCII art, animated.
- Wonder and destruction both. Destruction should feel helpless.
- Real conspiracy topics only lightly and playfully, never endorsed.
- Short replies; lead with the result.

## v0.24 (Dec 18, 2026): paper theme and light layout
See DECISIONS.md "Dec 18". Themes: applyTheme() in js/08-ui.js toggles html.paper (PREFS.theme, default paper; 'night' = the old look) and html.light (on unless PREFS.detail, Menu "Show more detail"). Every fixed colour in css/style.css outside the art/overlay rules is var(--kXXXX): the :root line has the Night value, html.paper the paper value. UI accents use --ac (set from midOf(era colour) in bar(), luminance ~.17 so it reads on both themes); --a stays the bright era colour, used only inside art. --loss is red for losses. Cinematic overlays (#intro, #fin, #oracleov, #reward, #glitch) reset to the Night vars. detailOn() gates long text: works/fails sentences behind "What could happen" (.whatif), way rule as a fold (.wayf), why-it-matters inside the history fold, change chips (.cchg), boxes closed by default, jump rules shown once (PREFS.seenJump). Toasts queue one at a time, 6s. js/07q-ambient.js = soft glow of the scene colours behind the art box (#ambi). bigCard() in js/15-raid.js = new frame (.pplate art, .gems rarity, .med HIT/HEALTH, .pfl flavour, .pab ability). js/07-art.js measure() now redraws once when reduced motion is on (the art was blank before).

## v0.23 (Dec 15, 2026): "pick a card" fights
See DECISIONS.md "Dec 15" and GAME_RULES 8. js/15-raid.js: fightRound(F,i) plays card i; outcome(F,i) is what a card would do this round (shown on the card, used by autoPick and the sim); fate rolls seeded per disaster (fateRolls, S.fseed) and saved mid-fight (fightSave, S.fstate); renderBoss() is now the fight screen itself (autoFill picks cards, partyFor(B) = the cards a fight would use); abil(c) gives Rare+ cards Blocks half / Heals 3 / Hits twice. Sim: tools/sim-400-pick-a-card.txt.
Round 2: reserves (cs[].slot, inPlay/waiting, formIdx/resOf/sizeOf; a fallen card's place goes to the first waiting reserve in fightRound), fate box (#fatebox, rollDie) and next box (#nxbox) in .rnow, fixed .fo2 panel per card, .x2 badge, reserves strip #rstrip. HPMUL 1.8, Toba 18. Choice cards rebuilt in choiceHtml (js/09-screens.js): rows via row(); js/19-ways.js fills the <!--works+--> (prLine chip) and <!--rows+--> (sigLine row) markers. Each card shows OUT[e.id][i] (works / fails sentences) and c.who. data/dilemmas.js: DILEMMA[id], shown as .dilemma above the choices; every new moment needs one. Fate is Fate's ASCII hand (HANDF from data/lore.js, the Challenge Fate hands) throwing an ASCII die: handScene()/rollDie() in js/15-raid.js (.fscene in css). Reserves are card spaces (resHtml, .rslot); empty reserve places stay empty (villagers only fill fighting places).

## v0.22 (Dec 14, 2026): playtest fixes for fights and cards
See DECISIONS.md "Dec 14". New: SKEL placeholders + typeOut reserves space (js/08-ui.js), fitArt for Danger ahead art, per-hit fight snapshots (l.s in fightRound) and the phone fight stage .fstage/#mboss (js/15-raid.js), trophy rewardArt (js/08-ui.js), card back emblem BFRAME.

## v0.21 (Dec 13, 2026): early game by way to play, sound, difficulty
Released together: playtest fixes (v0.20.2), the difficulty pass (DECISIONS Dec 13), the early game by way to play with firsts, the world right now and new scene art (GAME_RULES 14), and sound (GAME_RULES 15: no background music, era chimes, boss theme, ending music, effects, all made live with Web Audio).

## v0.20 (Dec 12, 2026): the full redesign
Built in one go from the Dec 11-12 designs: new title screen and end of time (ported from mocks in the project files: start-page/mock-v3, end-of-time/mock-v13), way cards and warp, new moment layout with zones and folding side boxes, tap-to-explain everywhere, bosses as gates with Danger ahead, raid rework with stances, prize fights, choices with a price, Because of you, the real history folds, Oracle visions and coin rerolls, future power steps 8-10 decided by your choices, the Menu (How a run works, past runs report, cards, book, settings, End this run), refresh resume.
Testing: a click-through bot (Playwright) played full runs with every way to play with no console errors; refresh/resume, End this run, finale and report checked; phone checked at iPhone 13 size. Sim baseline in GAME_RULES.md section 13.
Playtest fixes (Dec 12, same branch): see DECISIONS.md "v0.20 playtest fixes". New pieces: dock + toast() in js/08-ui.js, party board with drag and drop and openParty() in js/15-raid.js, cylinder row cyl() in js/22-intro.js.
Known gaps: new future bosses swarmbreak/dimming reuse older art via BA_ALIAS; typing personality is light; prize fights untested by the sim.

## v0.20.2 (Dec 13, 2026): playtest feedback
See DECISIONS.md "Dec 13". New: skipPreview() + armed lethal jumps (js/16-jump.js), tryFight()/equipBack() and a fuller forecastHtml() (js/15-raid.js), dangers() includes the current boss (js/08-ui.js), window.kbMark() (js/25-keys.js).

## Earlier state (Dec 9, 2026; playtest fixes Dec 10 above)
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

## Resume plan: fights (Dec 16, branch claude/project-thread-0fcelu, PR 9, not merged)
State: v0.23 pick-a-card fights + round 2 (reserves, Fate's hand throwing an ASCII die, Choose cards, full-size reserves, ×2 Double damage tab) + choice cards (dilemma per moment, works/fails sentences, costs on the Works line). Preview: https://claude.ai/artifact/XVRXD9W9HcrcLmZpcCBqfW. Tests used: Playwright scripts that set S at Toba, click #faceBoss, play #frow .fslot (recreate from this note).
Dec 16: items 1-4 done (sim 6.41, brief refresh on closing Choose cards in closeSheet, rules, phone reserves). Still to do, in order:
1. Re-run tools/sim.js (400 runs) after the "no villager reserves" change; keep careful ~6.2, won fights 3-5 rounds. Toba 18 / HPMUL 1.8 now.
2. Brief: after closing Choose cards on the fight brief, refresh the brief's "With X, Y: likely to win" line.
3. GAME_RULES.md 8: add Choose cards button, reserves as cards, empty reserves stay empty, Fate's hand dice.
4. Phone pass on the fight screen at 390px (fate scene font, reserves row of 2-3 cards).
5. Later layers (not started, need Anu's go): boss twists (one per boss), each way to play bends the fight once, two cards a round.
6. Release only when Anu says "push": merge PR 9 to main (art thread builds on this branch, so merge order with its PR matters).
