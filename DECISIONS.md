# After Life: decisions log

Anu's calls, newest last. Add a dated line whenever Anu decides something.

## Dec 8, 2026
- Text-based time game about consequences. The future affects the past. Roguelike runs from the first life onward.
- Plain, direct names and no jargon in any game text. Write for a new player with no context.
- Bets show a chance; a d20 decides. Death is final; no fragments carry over.
- Dropped: picking an ending at the start, language drift as a clue mechanic, Influence as a resource.
- New direction after the first playtest: just play; the score is how far humanity survives (best: across the galaxy).
- 5 visible stats per run, chosen by strategy from a wider pool.
- Show the luck: a visible d20 and coin flips. Peeking at 2026 is free (became a permanent sidebar panel).
- Art: detailed animated ASCII. Visual direction "Night Signal": black background, readable grey text, each era its own accent colour; red only for loss. Fonts: Departure Mono + Atkinson Hyperlegible Next.
- Laptop (~1366×768) is the baseline screen. Full width on big screens.

## Dec 9, 2026
- Friend playtest notes (11) all addressed: timeline widget, less wordy text, different jump costs, reactive art, full-page ASCII endings, 2026 panel shows familiar facts changing, visual hierarchy, every stat change explained, ways to play on after 2026, hidden personality result, visual intro.
- Branching future at 2026 with 4 futures, each with its own ending and gift. The future is hidden as "?" until reached.
- Traveller totem: an evolving walking figure that reacts to events.
- Rock, paper, scissors bet against Fate. Gambler toned down.
- Cults, conspiracies that come true (playfully, never as real), hidden histories, real exoplanets with altered names, a book of secret truths, pushback, today's timeline, harder levels.
- Aliens and the Fermi paradox, prophecies you can bet on, pandemics and climate change.
- Focus: choose what humanity works on while you're away.
- The rival is dropped. Boss fights are card raids against the moments that could end humanity: finds collected each stop, pick a party of 3, the fight plays itself. Cards are used up once used.
- The game is called **After Life** (two words). The repo is renamed to after-life.
- Playtest round (Anu): new opening (a strange world destroyed by an asteroid), "The world as we knew it has ended" typed on the start screen with strategies appearing below; no 2026 stamp, no news ticker; bigger traveller; energy easy to see; pushback as "x of 5"; focus is a one-line reminder; coin flip easy to notice; Challenge Fate before spending energy; boss fights get their own screen with a typed battle log (like WikiGacha's raid log), arrows to reorder, a forecast, and the front card strikes first; finds revealed as cards; lucky charms; points over 10 become energy; futures emerge from choices instead of a sudden pick; morally grey choices; today's timeline gets a top 10 saved in the browser (no server).
- Restructure (approved): split code into small files by system, content in data files, this log, GAME_RULES.md as the source of truth, a simulation script, and one feature per round from now on, each tested.
- Start screen (Anu): the old copy is back ("Everything has stopped… It goes back to the first life to try again."), typed once with no glitch. The button says **Begin**, never "Try again" (felt depressing).
- Card pulls (Anu): finds have rarity (common, rare, epic, legendary) and legendary pulls exist. Two cards are dealt per stop and you **keep 1 of 2** (Anu's pick over getting both, or 2 only sometimes).

## Dec 10, 2026
- Title screen: "AFTER LIFE" and its line get their own band above the scene art (the art clashed behind them).
- **Focus removed** (Anu). It never made sense to Anu and showed even before humans existed. Stats now move only through choices.
- Card pick is blind (Anu): no rarity glow before the flip. You tap one of two face-down cards to take it, then see the one you passed on.

## Dec 12, 2026: v0.20 playtest, round 4
- **Pattern (Anu)**: the title's decode animation marks the text to read next on a screen: "It worked" / "Nothing changed" / "It went wrong", fight results, "Where next?", "You found two cards". Then the cards to pick wobble once to show they are the next action. Helper: attn(el) and nudgeCards() in js/08-ui.js.
- Card flip: both faces swap exactly edge-on (ease-in-out, swap at half time), so nothing vanishes mid-turn.
- Health icon is a smaller plus, to sit with the others.
- The Oracle window and box show your coins as a small chip at the top right ("2/3"; hover explains). Anu: vertical space is precious.
- Every moment and boss screen decodes its title the first time you see it (Anu: event screens like The Great Dying get the same decode).
- The two face-down cards now tease the reveal by turning left and right in 3D (twice), instead of a flat wobble. Revealed cards are no longer cut off at the bottom on short screens and phones.
- Fights show the turn order each round: your cards hit in place order (front, middle, back), helpers heal, then the disaster hits back if still standing (Anu could not tell who hits next).
- When nothing changes, the result now says what actually happened: the real history for real moments, or a written "left alone" outcome (LEFT in data/history.js) for made-up and future ones. Never just "as history remembers".
- Running out of energy ends the run, like a stat at 0 (Anu). Your score is frozen at the step you reached; history then plays out only so you can see what happens, and the end screen says "Your run is over", never an ending you won.
- Oracle vision options have a small icon on the left as a visual anchor.
- Guard, Striker and Helper cards look different: Guard has a double frame with Defence lit, Striker a solid frame with Attack lit, Helper a dashed frame; each shows its job as an icon chip. Your other cards are grouped by job.
- Dice roll to result is no longer a hard cut: the top of the screen stays put and the outcome, changes and Where next fade in one after another.
- Cards size to their content everywhere (the job chip no longer pushes Attack and Defence off the bottom of a card).
- Beating a boss gives a reward: pick one of two strong cards (both Rare or better, one Epic or better). Other fight results give the usual two cards, like every stop (Anu: defeating a boss came with no reward).
- The boss reward opens as its own overlay ("You beat X · Your reward") right after the win, instead of sitting under the fight log (Anu: it felt unimportant). Pick a card (tap, or keys 1/2), then "Take it and continue".
- Bug: after a fight the art was measured while hidden (30 columns); it now re-measures whenever the screen changes.

## Dec 12, 2026: v0.20 playtest, round 3
- Cards grow to fit long names; attack and defence always show; "Weak spot" sits under the card, not over the art.
- Rock paper scissors: detailed side-on hands that face each other (Fate's are drawn mirrored, no flip transform, so nothing spins).
- The Start warp ends in darkness (dark streaks grow, a dark iris closes, the game fades in), never a white flash. The first moment's title then decodes like the AFTER LIFE title and its text types out fast.
- Fights are visible: the acting card jumps out and strikes, damage numbers fly off the boss (gold for a weak spot), helpers glow and show +health, the boss lunges and hit cards shake.

## Dec 12, 2026: v0.20 playtest, round 2
- Dock tools (Party, Oracle, 2026, Journey, Book) open as a **floating window** over the game (draggable by its title bar, play continues underneath), not a new page.
- Way cards **loop forever**. The 3D cylinder was dropped later the same day (Anu: broken); the row is flat again with a small lift on hover.
- More space between every icon and its word.
- The Oracle has an animated eye (looks around, blinks, rays turn).
- When humanity ends in a run, the **title's world-ending animation plays** (Earth, then the ending that fits: rock, sun, lights out, comes apart), then the finale. Click or Space skips.

## Dec 12, 2026: v0.20 playtest fixes (Anu played the preview)
- **Prize fights removed** (Anu: bad choice and complexity; one came right before Toba).
- **Your party**: the player fills all 3 places, any time (dock, Danger ahead, boss screen), by drag and drop or tap. Only the first fight of a run suggests an order. Cards have one shape (5:7) at three sizes; every card and the boss card tilts in 3D on hover; no sheen.
- **Fight choices renamed** Attack / Protect / Heal, with the fitting one marked "Good now" and why.
- **Right side**: only Danger ahead (art and key facts even when folded, party status) and a small "how far" strip. Everything else moved to a **dock** at the bottom right: Party, Oracle, 2026, Journey, Book (a dot when something new is inside). A running Oracle offer still shows on the right while it waits for an answer.
- **Header**: years always carry a unit (1450 CE); the year opens "The world in ..." (stats, ladder step, what is different) on hover or tap; stat details open on hover again; stat changes pulse with a filled +N; energy and Menu are the same height; timeline has more room and no floating "not decided yet".
- **Moment**: art tall again (14 rows), dice bigger with the die art back, the real history has a book icon, Because of you / While you were away sit below the choices, the whole coin flip is the button, moment kinds use pixel icons with words (no o/O/#/X). New truths, new moments and fading visions are small notices at the top right, not boxes.
- **Way cards** curve like a cylinder (edges turn away), no hover sheen; Start has a warp-line animation; the warp year sits at the exact centre.
- **Rock paper scissors**: drawn hands, Fate's hand cycles shapes before you pick, the winning hand lunges and the line says why (Paper wraps rock).
- Five-eyed animals mark redrawn as a creature with five eyes on stalks, only in the early seas.

## Dec 11-12, 2026 (built into v0.20)
- **Build style** (Anu, Dec 12): no small play-test rounds for the redesign. Everything designed Dec 11-12 is built together as one release, v0.20, because the changes affect each other.
- **UI rules** (Anu, Dec 12) apply to every screen: main action visible at 1366x768; labelled zones ("This moment", "Your move", "Looking ahead", "Your run"); side boxes fold and remember; one-line sticky header; 10 pixel icons beside their words; every number taps open an explanation; gains and costs on separate lines; history folded ("The real history · 1 min read"); anything permanent asks first; refresh resumes the run.
- **Terms**: "card" (not find), "round", "way to play" (not strategy) in player-facing text.
- **Title screen** locked as mock v3 (seeded Earth close-up, four endings, text decodes and scatters). After the destruction everything clears to a dark void with twinkling stars; no slow motion. **End of time** = mock v13: story over the void, then way cards in a row of 5 with reveal on pick (no auto-select), details band, Start = fast star-streak warp with years rolling back.
- **Copy**: "Nothing survived. Except you." / returning: "It ended again. You are still here." / "Go back to the first life and give humanity another chance."
- **Bosses as gates**: you must fight them; no skipping, no auto-fights when jumping.
- **Choices decide the future**: no future menu at 2026; the strongest "Heading towards" pull wins. Steps 8-10 are the same for every future (Type I, II, III; real Kardashev words are fine).
- **Real words** are fine for universal and scientific things (Dyson swarm, Kardashev, real star names: Proxima Centauri b, TRAPPIST-1e, Kepler-452b).
- **Oracle**: visions (outcomes only your timeline reaches) pay a coin; coins buy a reroll ("a lovely mechanic", Anu). Energy bets removed.
- **Raid** rework (Guard / Striker / Helper, stance per round), prize fights, choices with a price, earlier choices coming back: built as proposed in the gameplay study.
- **End this run** (Menu, confirm): fast hands-off replay; score is the steps reached. Claude's call: such runs don't count towards best or unlocks, so ending early is never a shortcut.
- Balance (Claude, from the sim): Arkhipov 38→33, boil 46→38, dimming 44→40, We can be seen 46→42; Greedy's fairness loss half→a third of wins; Watcher starts Wisdom 6.

## Dec 12 (after the v0.20 release): playtest round 7
- Way cards show as many whole cards as fit (up to 6), plus part of the next card on each side, so it is clear there are more. Uses the room on large screens. On phones one card sits in the middle with its neighbours peeking, and the picked card's details scroll below it instead of overlapping the Menu.
- Every game card is the same height everywhere (Anu: cards in a row must match). The name always gets the same two-line box; long names get a smaller font instead of a taller card. Guard's double frame is drawn inside the card so it no longer adds height.
- The die keeps the same size from roll to result, so the screen no longer jumps.
- First moment of a run: the Oracle's eye stays shut, then opens after about 1.6 seconds, then the Danger ahead art (Toba) erupts at about 2.8 seconds.
- Boss reward overlay: cards centred with even spacing, both cards the same height.
- Taller number strip under the die. Boss cards get a slow light sweep to mark them as special; other cards get a faint light that follows the pointer (Anu).
- Empty places in a fight are filled by "Villagers": a real card with its own animated crowd art (plainer, dashed frame, "Not your card"), and the battle log says villagers joined the fight (Anu).
- First life scene redrawn: the vents are wide craggy mounds on the sea floor with smoke drifting off sideways, instead of tall pillars with round bubbles (Anu: the old art read as phallic).
- Oracle visions made enticing (Anu agreed to my pick): each vision promises a unique legendary card (never used up) and a visible 2026 change, plus the coin, all shown before you choose. The offer opens as an overlay with two vision cards; the box keeps tracking progress.
- The Oracle's eye always shows in the sidebar, even with no vision (Anu liked seeing it all the time).
- Oracle overlay opens with an animation: interference ripples (two drifting sources) drawn as text spread from the centre, then the visions fade in over them; click or any key skips (Anu).
- Big screens: the header rows (year, stats, energy, Menu, timeline) are capped to the content width and centred, so stats and energy sit above the play area instead of at the screen edges (Anu: players missed them on large displays).
- Keyboard play (Anu: arrow keys and Space are the way to play; a playtester's arm got tired from clicking): arrow keys move a highlight between the actions on screen in reading order (choices, cards to keep, jump targets, stances, buttons, Oracle visions, boss reward), Space or Enter does the highlighted one. A new screen puts a keyboard player's highlight on its first action, with a 0.35s guard so a double-tapped Space can't pick something unseen. Way cards: arrows move between cards, Space picks, Space again starts. Letters: P party, O Oracle, Y 2026, J journey, B book, M menu. A key hint shows at the start of the first 3 runs (not on touch screens), and the Menu lists the keys.
- Leaving a boss result before taking the reward now opens the reward instead of silently keeping the first card.
- Ending a run midway (End this run, or out of energy): no planet breakup at the end; after the fast timeline replay the screen glitches apart and goes dark, then "Humanity is over" (Anu).
- The Menu opens from the side its button is on: right during a run, left on the title and choosing screens (Anu: right button opening on the left felt buggy).
- Oracle (Anu: the wave animation blocked play, even in the first life; layout hard to scan, cards too small, visions not enticing): it never opens by itself, only from "See the visions". The animation: ripples spread around the closed eye, it opens, rises to the top, then the visions appear under it. Each vision reads top to bottom: name, quote, "Your 2026 if it comes true" (big), the legendary card at full size with "You win", then steps and the first clue, then a full-width Follow button.
- Cards found after a roll: once the result has been read (about 1 second), the screen scrolls so both cards are fully in view, for mouse and keyboard players. "Where next?" appears only after you take a card, so it never covers them, and the highlight moves to it (Space, Space: take a card, move on) (Anu).
- End screen personality label "What kind of god were you?" renamed to "How you played" (Anu: felt pretentious).
- Title destruction: the "HOW IT ENDS" label stays above the red answer (only the other corner labels scatter), so the answer keeps its question (Anu).
- "The lights go out" ending: the Earth no longer crumbles and falls like powder; with the sun gone it just darkens, speck by speck, into the void, then the stars (Anu).
- Choices and jumps that lead to your vision are marked with the Oracle eye icon instead of ◉ (Anu).
- Fix: sidebar boxes jumped up and down on every re-render because the Danger ahead and Oracle art filled in a tick later; the art now draws the moment a box is rendered (Anu).
- Boss fights go on until one side falls, at most 6 rounds (Anu picked this on the decision card). Each boss gets a "braces" turn (no hit, your next hits do half, shown with a shield on its card) and a "heals" turn, plus its biggest attack again. Boss health multiplier 1.55 -> 2.1, so win rates stay close to before (sim, 400 runs: average ladder 7.40, same as before). Late bosses change weak spot from round 4 (was round 3).
- When the boss shrugs off a hit it resists, or is braced, a shield flares on its card with "Shrugs it off / only X damage" (Anu).
- Between rounds you can tap two of your cards to swap their places (Anu asked to change the order mid-fight). The three cards you brought stay the same.
- Your party is locked while a fight is on (Anu found the Party tab could change cards mid-fight); the tab shows the fighting order and points to swapping places on the fight screen.
- The Journey tab is now a timeline (Anu): oldest at the top, grouped by age; each stop shows its year, an outcome dot (era colour = worked, grey = nothing changed, red = went wrong) and "X years later" between stops; skipped moments are faint; where you can jump next (on Where next) and the next dangers close it.
- Fight screen shows which round it is: "Round 3 of 6" with one pip per round (done, now, to come; brace and heal turns marked), flashing as each round starts (Anu couldn't tell the round).
- Boss reward opens with its own animation: the beaten boss bursts into sparks and a ring of light, then the two cards rise into view; click or any key skips (Anu).
- Boss screens have "The real history" fold under the boss headline, like moments (Anu; first put on the card, moved under the headline to keep the card short).
- More than 6 rounds? Not now: in the sim (300 runs, 1,553 fights) only 7% of fights reach round 6 with both sides standing; most end in rounds 2-4.
- Hover (or focus) a round on the boss card: the cards it would hit light up red with the damage and the health left ("−7 · 2/9 left", or "Out"); brace and heal rounds label the boss instead. Works on the fight screen (current health) and the boss screen before the fight (Anu).
- Fix: the Oracle dock tab showed two eyes.
- Tab shortcuts toggle (Anu): P, O, Y, J, B open their tab and the same key closes it; M opens and closes the Menu; another letter switches tabs.
- Fix: the round preview label for heal and brace rounds stretched into a long broken box; it is now a small tag over the boss art ("+8 / It heals").
- Every run ending (a stat at zero, a lost fight, ending midway, out of energy) now plays the glitch, then "Humanity is over". The planet breakup plays only on the title screen (Anu: it played for a Fairness ending for no reason). This replaces the round 2 call to reuse playWorldEnd() on death.
- One system for big moments in an overlay (Anu: "think in systems"): overlayMoment() in js/08-ui.js. 1) a scene animation fills the screen (motif: ripples for the Oracle, a burst of light for a reward), 2) it settles into an animated anchor art that rises to the top and keeps moving there, 3) the heading and choices appear under it. Click or any key skips. The Oracle uses ripples + its eye; the boss reward uses a burst + two cards held up with light pouring from behind and a shine sweeping across. New overlay moments should use the same system with their own motif and anchor.
- Boss card kept short (Anu: it clipped; a long card doesn't look good): it shows the next two rounds, with all 6 in an "All 6 rounds" fold; the round boxes under your cards also preview a round on hover. Fixed a CSS rule that shifted the card 110px down (the clipping).
- Fix: notes in the battle log (villagers joining, swaps, weakness changes) wrapped one word per line; they now span the full width.

## Dec 12 (night): villagers want paying, energy warnings, changes fly to the header
- Villagers who fill an empty place in a fight want paying (Anu: "they shouldn't work for free"): 1 point of People (or Health, or the nearest stat you track) for each band that joins, 1 more for each band that falls, at most 3 a fight. Shown on the empty place, in the battle log, and as a cost line after the fight. Skipped bosses pay the same. Sim (400 runs): average ladder 7.26 (was 7.40).
- Energy warnings (Anu): low = less than you need to stop at most moments to 2026 (or the end); almost out = 9 or less. The header energy chip gets the era colour (low) or a red pulse (almost out), a toast fires once when a level is crossed, Where next shows the warning line, and a jump that leaves under 3 energy says "last jump".
- Gains and costs fly from the line that explains them to their stat (or energy) in the header, so players learn where the bars are (Anu: keep it simple). Jumps send their energy cost to the energy chip too. Off with reduced motion.
- Fix: the scene glitch sometimes drew the word "undefined".

## Dec 13, 2026: v0.20.2, playtest feedback (Kind to Toba, Builder to 1918, phone opening)
Anu's direction: make consequences clear before the player commits. Keep the visible d20 odds, "Because of you" callbacks, the run recap and the in-fight Attack/Protect hints. Late-game balance left alone.
- Empty party: with cards owned and none placed, Start the fight asks "No cards are equipped. Villagers will fight instead. Start anyway?" with Equip cards (back to the board, first card highlighted) and Start anyway.
- Travel costs: jump options say "Skipping X costs People −2 (2 → 0)" instead of "Skips X (People −2)", which read like avoiding the loss. Costs are worked out exactly as the jump charges them, summed over every skipped disaster. A jump that would take a stat to 0 is red and needs a second press.
- Forecast: it was the same with 0 and 3 cards at Toba because villagers alone also win. It now says how the fight goes (rounds, cards that fall, health left, weak-spot hits, villager cost), so it changes with the party, and the verdict changes when the matchup does.
- Sidebar: Danger ahead stays on the current boss through its moment and fight, then moves to the next.
- Weakness: "Weak to Health" now says "Health cards deal double damage" (Danger ahead, the boss moment, the party tab). Face-down cards show their stat (and "×2 against" the next boss when it matches). This relaxes the Dec 10 blind pick a little: rarity stays hidden.
- Phone (390x844) and keyboard: stat names under the header icons; choice odds column no longer squeezes the text; reward cards side by side; boss card no longer covers the forecast; fight forecast label no longer overlaps. Keyboard: cards on the party board can be reached with arrows and placed with Enter/Space (focus stays on the card); each fight round puts the highlight on the suggested move; title scramble always settles into the real words. Enter on a focused way card selects it, Enter again starts (checked).
- Anu (Dec 13, on the preview): reward/face-down cards show only the stat type; drop the "×2 against" tag (players should learn weak spots). Asked about coding the stat as a pattern instead of a word: DECIDED (Anu, decision card): back tiled with the stat's pixel icon, no word; stars for charms.

## Dec 13, 2026: difficulty pass
- Anu asked for a difficulty tuning pass. Targets proposed on a decision card (careful player: ~85% reach Industry, ~55% reach 2026, ~12% the galaxy; won fights last 3 to 5 rounds and usually cost a card). Built to the recommended curve while Anu decides.
- The sim left out reward cards, pushback, used-up charms, the arrival change and the frozen score on running out of energy. Fixed; the real game was easier than reported (careful 7.5, galaxy 24%).
- Boss health × 2.1 -> × 2.4, boss hits × 1.0 -> × 1.2 (DMGMUL, new). Per boss: Arkhipov 33->30, Petrov 26->29, last day 30->34, leaving Earth 40->46, swarm 42->46, boil 38->35, dimming 40->37, mirror 44->48, seen 42->40. Result: careful 6.5 (Industry 80%, 2026 50%, galaxy 13%), random 4.4. See GAME_RULES 13.

## Dec 14, 2026: a richer end screen
- Anu reached step 10 and the end screen felt thin: "I need to feel rewarded". Asked for art of the world at that time, key moments, population and other data.
- Built (js/21b-epilogue.js, css/ending.css): 3 animated postcards of the world per future (click or dots to change, auto-advance every 7 s); "The world, in the year X" numbers (people alive, worlds, sun's light caught, Kardashev type, and one or two per future); "What life is like" lines (plus one for your strongest stat); final stats as bars; key moments with their years; a journey strip from first life to the end with a dot per moment; "Your run in numbers".
- Claude's calls: the far-future numbers are invented but steady, worked out from People, Life, the swarm and the run's own path, so each run reads a little differently. Death screens get the numbers, stats, key moments and journey.
- Anu added: if humanity ends but the planet survives, show how the planet carried on without us and how it ended. Death screens now get "After us" postcards (cities overgrown, Earth without us, the sun swallowing Earth) and an "After us" timeline from the year humanity ended to the sun becoming a red giant (about 7.6 billion years from now), with the first line matching how humanity ended.

## Dec 13, 2026: the early game differs by way to play
- Anu: every run starts with the same choices whatever the way, and the start is where most players drop off. Proposal (3 parts) approved as "all three": own moments per way, a shuffled early pool, one special choice per way.
- Anu added: glimpses of early advancements across the ages (getting around, healing, learning, weapons...) -> "firsts", five tracks of real firsts your choices can push ahead of our history; how people get around also moves across the scene.
- Anu added: as a player you can't tell what the world is like at any time (how many people, what they eat, what they do, quirks) -> "The world right now" window (dock: World, key W).
- Claude's calls: own moments cost 1 to reach and nothing to skip (they are extra, and energy ran short in the sim); 4 of 6 early-life moments dealt per run (3 made the game too easy); Greedy's Fairness drain 1 in 4 wins (was 1 in 3) because Greedy was weakest; Watcher's own moments give Life and Peace (what kills Watchers).

## Dec 13-14, 2026: sound
- All sound is made by code in the browser (Web Audio), no audio files. Reference: "marine electronica" (Oxis): glitchy, watery, breathy.
- Anu: no background music; music only marks moments: a short era chime on reaching a new era, a boss theme during fights, light looping music on ending screens (major for good endings; when humanity ends, the same slow sad piece as the opening). No drums in gameplay music; the bass carries the rhythm. No doomsday-clock heartbeat (annoying).
- Boss theme: alien and ominous, no drum loop, but a looping 7-beat pulse (without it, "a graveyard"); slowed and softened because fights aren't that tense.
- Opening "world has ended" screen (Dec 14, Anu): sad, not wonder, and no chimes. A slow minor piece: soft breathy chords, low bass, a lonely voice sighing, the boss pulse far below. (A faint boss-theme tease came first; Anu found it still had chimes.)
- Time warp (Dec 14, Anu: "too surface level, not a journey"): deep and low now; a sub swell, a rumbling tunnel and passing whooshes that speed up, a low chord rising, then a soft voice chord and a muffled boom on arrival. No bright bell.
- Jumping in time between moments (Dec 14, Anu asked for its own sound): a low pull of air that bends down like time slowing, one pass of air side to side, a deep soft thud as you step through, then low watery ripples. Anu: "missing some wonder", so a soft choir opens as you pass through and glassy notes drift down after landing (mid-range, no bright bell). Different from the opening warp.
- Opening: the Earth's destruction is silence in orbit then a muffled low bang, with no sparkles after it.
- Phones: the breaking Earth no longer splits apart when the screen resizes mid-destruction (address bar or rotation); the intro measures again once the remains have cleared.
## Dec 14, 2026: playtest notes on fights and cards (v0.22)
Anu's notes after playing v0.21, built as one batch:
- Loading placeholders ("skeletons") so the page stops jumping: the moment text takes its full size before it types (grey lines show where words will land); a moment-shaped placeholder fills the screen during a time jump; the dice screen holds space for the result; during a fight round the choice area keeps its size.
- Coin flip sound was too sharp: now a low, muffled spin and a warm two-note clink (js/26-sound.js coin).
- Card backs: the stat icon now sits exactly in the centre of a card emblem (a tall diamond with notched points and a double line) instead of a circle, with small icons in two corners like a playing card.
- Danger ahead art now scales to fill the full width of its box (fitArt in js/15-raid.js).
- See the visions did nothing when the Oracle was opened from the dock. Fixed.
- Real history repeated the moment text for 23 moments. Rewritten so each fold adds something new (how we know, what happened next, who else was involved). Odd but true lines kept.
- Card tags "Weak spot ×2" / "Shrugs off ×½" read as the card being weak. Now "▲ Deals 2× damage" / "▼ Deals ½ damage"; boss card says "People cards deal double damage".
- Fights: the boss's health now drops with each card's hit (a lighter trail shows what was just lost), not all at once at the first hit. The battle log moved right under your cards at a fixed height.
- Phone fights: the boss (small art, health bar) and your three cards are pinned together at the top of the screen while a fight plays, so every hit is visible.
- Boss reward: a trophy instead of two "???" cards, headed "You beat X" with "pick 1 of these 2 cards to keep".
- DECIDED (Anu, decision card): losing a world-ending fight = "Still standing means the end". If the disaster has more than a tenth of its health left when the fight ends, humanity ends; a near-win (10% or less) survives, badly hurt (weak stat −2, another −2). Was 25% with −2/−1.
- DECIDED (Anu, decision card): "Spread out + mini-bosses". Petrov becomes a mini-boss; new mini-bosses at Bronze Age collapse, Rome falls, The great flu and The crash. 2 cards, 3 rounds, can't end humanity, only fallen cards are used up, not gates. Claude's calls: which moments, their numbers (base 12 to 14), Petrov becomes a "disaster you can only soften" when skipped, Toba 24 -> 22. Sim (400 runs): careful 6.2 (was 6.55), mini-bosses won about 90%, cards at a big boss 8.7 (was 7.7).

## Dec 14, 2026 (later): preview notes, round 2
- Anu: "loading screens everywhere was not the answer" (dice and fight rounds looked like the site was slow; on phone the grey lines stayed until the words finished). Placeholders now only hold space invisibly; no grey bars anywhere.
- Fight plays: hovering a play (Attack / Protect / Heal) tags each of your cards with what it does (Hits ×1.5, Shields others · takes ½, Heals ×2...); the tags stay on while the round plays, the round panel lists them, and the battle log says "Attack: +50%" / "Heal: twice as much".
- Phone fight stage: card art back (small), equal card heights, play tags under the cards.
- Face it: now a fight brief (boss art, first 3 moves, weak spot, your cards and forecast, if you win / if you lose) with the animated fight button.
- End this run: the list plays slower, the click that ended the run no longer fast-forwards it, and it waits on "See how it ended" / "See the ending" before the glitch.
- Menu: quick settings at the top (sound, text speed), then This run, then folded sections with one key fact each (fold state remembered).
- Phone way cards: sit lower with a bottom margin; on short screens the intro scrolls instead of cutting the cards.
- Sound notes (no chimes on the world-ended screen, a sadder ending, deeper time warp) and the "planet carries on after humanity" ending went to the sound and end-screen threads.

## Dec 15, 2026: welcome scenes instead of the Earth close-up (preview, not live yet)
- Anu: the Earth was a good idea, but the opening should connect with what is happening on Earth. The title screen now shows ground-level scenes of one last evening, one after another with a short glitch between them: a river valley, a small town, mountains over a lake, a herd on the grassland, a beach at sunset, a forest at dusk. Each is seeded (different every world) and laid out for the screen size, so phones get their own composition.
- Small signs of life in each: farm smoke and lit windows, windows going on and off and a car passing, a cabin by the lake, elephants walking across the sun, people walking the shore and a child's kite, a deer and fireflies.
- Corner labels now name the scene and a small living fact (windows lit, animals, fireflies) and the local time this last evening.
- On a key press the camera tilts up to the sky while things go wrong below (birds scatter, animals bolt, lights flicker, the sea pulls back, fireflies go out), the first sign appears in the sky, then the world ends one of the same four ways and clears to the starry void and "The world as we know it has ended."
- Code: js/22a-scenes.js (art), js/22-intro.js (scene cycle, camera tilt, endings). The opening music is unchanged.

## Dec 15, 2026: time jump warp plays inside the art
- Anu: when travelling to a different time, the warp animation should play in the art, and the rest of the screen should glitch like interference.
- Built: a successful jump now calls doWarp() (js/07-art.js): the art box becomes a tunnel of streaking stars, the old moment falls away and the new one forms. While it plays, body.interf adds jitter, RGB split and moving scan lines to the header, sidebar, panel and move area (css/style.css). Death paths still use the old glitch. Off under reduced motion.
## Dec 15, 2026: "pick a card" fights (v0.23)

Anu asked to look at how deck-builders handle card fights and simplify ours so new players get it fast, with room to add techniques later. Study page with a playable mock: https://claude.ai/artifact/8cGcKMgncKbxPDg2Q5WwAD (8 games compared: Slay the Spire, Balatro, Inscryption, Dicey Dungeons, Monster Train, Luck be a Landlord, Cobalt Core, Backpack Hero).
- Found: a v0.22 fight asked a new player to learn about 17 ideas. New core has about 7.
- New rule: each round, tap one card. It hits first, then takes the disaster's hit. Weak stat hits ×2.
- DECIDED (Anu): standing cards come home after a fight ("that makes the strategy"). Replaces Dec 9 "cards are used up after a fight": now only fallen cards are used up, in every fight.
- DECIDED (Anu): fate dice. Each round a dice (−2 to +3) is rolled before you pick, so luck is something you plan around. A coin rerolls it. Rolls are fixed when the fight starts, so reloading can't change them.
- Abilities on existing cards, only Rare or better (Anu: "okay good"): Blocks half, Heals 3, Hits twice. No mid-fight changes to the cards you brought.
- Anu: "rework all the fight screens ... simplify the instructions, and reduce unnecessary clicks and info". Built:
  - Face it goes straight into the fight (the separate party screen is gone). Your cards are picked for you (your picks first, then your best others); "Change cards" until the first card is played.
  - One tap per round: each card shows what it would do ("Hits 9 ×2 · takes 4 · falls"). No forecast paragraph, no play buttons, no swap step.
  - The round panel is two lines: round and fate dice, then the disaster's next hit.
  - Boss card: health, weak spot, every round's move (next marked). Removed: shrugs off, brace and heal turns, changing weak spot, front/middle/back places, Guard/Striker/Helper.
  - Cards say Hit and Health (were Attack and Defence). Dock button and sheet renamed "Cards".
  - Help text ("How fights work") is three short paragraphs.
- Retuned with the sim (HPMUL 2.4 -> 1.6, DMGMUL 1.2 -> 1.3, small fights × 1.35, Toba 20, Arkhipov 34): careful player 6.3, bosses won 59 to 98%.
- Round 2 (Anu's first play of v0.23: "fate needs its own area", "×2 hard to find", "status line expanded when hit", "I had no chance to fight back"):
  - DECIDED (Anu, card): reserves step in. Bring 3 fighting cards + 2 reserves (small fights 2 + 1); when one falls, the next reserve takes its place. Anu: reserves are cards the player picks; villagers only fill empty places, so they never appear out of nowhere and can't spawn endlessly.
  - Fate gets its own box with a rolling dice; the next move has its own box beside it. Each card's Deals/Takes panel is a fixed size; weak-spot cards wear a ×2 badge.
  - Retuned: HPMUL 1.6 -> 1.8, Toba 20 -> 18. Sim: careful 6.21, 0.71 cards fall per fight, won fights 3.0 rounds.
- Your move cleanup (Anu: "I am never reading the grey text ... retain only useful info, keep the layout narrow and clean, group similar info"): each choice card is now its title, its chance (number + bar), and short labelled rows: Works / Costs / the way's special row / Fails. Removed from view: the grey one-line outcome, the chance breakdown, "x% nothing · y% wrong" and "who pays" (all moved into the card's tooltip). "Also: X moves ahead of our history" became a chip in the Works row ("School for every child sooner"). Cards are at most 720px wide. Coin flip line shortened to "Free coin flip." + Flip.
- Anu (same night): "we need to explain more about the choices and the consequences ... this is a space to explore the reasoning behind choices, not just for the stats, but ethics, morality and personal choices". So the cards now say in words what happens if it works and if it fails (OUT text), plus "Who pays". DECIDED (Anu, card): one "The dilemma" line per moment above the choices (data/dilemmas.js, 121 lines): a plain question, never telling the player which answer is right.
- Anu (Dec 16): fate shown as Fate's hand (like Challenge Fate's rock-paper-scissors hands) throwing a die in the game's ASCII style, not a 3D cube; next attack box made louder (red); reserves get real card spaces, and empty reserve places are never filled with villagers.
- Later layers proposed, not built: boss twists (one per boss, shown up front), each way to play bends the fight once, play two cards a round for players who want more.

## Dec 18, 2026: paper theme and a lighter screen (v0.24, preview)
- Paper is the default look: black text on warm off-white, four paper shades for order (page, zone, card, raised). Night (the old black look) stays as a Menu option. Art plates, title, end of time, warp, Oracle and "Humanity is over" stay dark in both.
- One set of mid-tone accent colours works on both themes (Anu: "use colors that can be used in dark and white"). Bright era colours stay inside the art. Red only for loss.
- Light layout is the default: story, dilemma and result first; works/fails sentences behind "What could happen"; way rule, why it matters and the rules fold away; side boxes start closed (Danger opens itself within 3 stops). Menu "Show more detail" brings everything back.
- Squircle corners, pixel icons on zone labels, bigger chevrons on every fold.
- The art box gives off a soft glow of its own colours (like YouTube's ambient mode).
- New card frame: art plate with rarity gems, HIT/HEALTH stamps, name, stat chip, one flavour line, ability chip. Rare = blue edge, Epic = slow rainbow foil, Legendary = gold with a light sweep.
- Toasts show one at a time for 6s; the key hint hides after the first key or tap.

## Dec 18, 2026 (later): Anu's playtest of the v0.24 preview, round 2
- Buttons on dark screens use dark text; buttons on paper always use the mid-tone era colour with off-white text.
- The art glow is gone: the moment box gets a soft era-colour wash at the top that fades into the box colour.
- More room under the art and inside the numbered choice cards. Chevrons 25% smaller.
- Danger ahead (light layout) is two lines: the name, then distance and weakness. The card line shows only when the fight is near.
- Oracle and reward overlays are paper too; the art plates stay dark.
- Card backs: dark with an Art Nouveau frame (arched window, sun halo, vines, lily), edge colour by rarity.
- Time jump: no page shake or warp. Every short text on screen decodes through glitch glyphs, and the art box tears with glitch rows and TV static (js/16b-jump-glitch.js).
- Opening: the wallpaper fades into the void instead of cutting. Way cards, the detail sheet and Start are paper on the dark sky, and the warp ends in a paper iris, so the game does not surprise.
- Opening sound: each wallpaper scene gets its own last-evening sound (city traffic and a horn, deep-sea hum and a whale, savanna wind and crickets, coast waves and a foghorn, orbit telemetry beeps), then a rising tone as the light grows, the muffled blast at the moment it hits, then the sad opening piece.
