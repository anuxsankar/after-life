# After Life: project notes and design history

These notes were exported from the Claude project's memory on Dec 10, 2026. They hold the design history, Anu's preferences and links to the research docs. For current rules and decisions, see GAME_RULES.md, DECISIONS.md and HANDOFF.md in the repo root, which take precedence over these notes.

## Research docs (claude.ai artifacts)
- Similar time-travel games: https://claude.ai/artifact/2Jjvckg5X3M17w8yFzgGzk
- Future world theories: https://claude.ai/artifact/7vTn8Hr22bgsGkcSTx1BU4
- Present-day base era: https://claude.ai/artifact/8n4Sqz3yH6QVsJXdK9BbKv
- Past events that changed the world: https://claude.ai/artifact/L6dhGpvr17MKk9NHxriAwr
- Game design doc v0.1 (outdated, behind the game): https://claude.ai/artifact/SHvsMbLLaAX9o8fG7khJfn
- Roguelike research: https://claude.ai/artifact/14aV8QGx8jS38tEimPENrb
- Visual direction: https://claude.ai/artifact/Xef3F6ZoYp423yZB9WBsna
- Playable artifact: https://claude.ai/artifact/JPZ3oc1zVHSehVuBPn7vWx
- Play link: https://anuxsankar.github.io/after-life/ (repo anuxsankar/after-life)

## Anu's standing preferences
- Names: plain, direct and easy to understand, never poetic or pretentious ("Nuclear war", not "The Long Winter"). The game's name is "After Life", written as two words, chosen to be approachable and open-ended.
- Writing: no jargon in game text. Write everything plainly so a new player understands it. Keep instructions short.
- Working style: small batches, one feature per round, each tested before the next. Brainstorm before building big mechanics.
- Death is final, and nothing carries over as fragments.
- Destruction should feel helpless. A win should feel godly and rewarding.
- Present-day public figures go by short names, and painful topics are handled with more distance. Real conspiracy topics are playful and true only in that timeline.
- Audience: Anu's friends, gamers, and history and world-events nerds.

## Design history (Dec 8-9)
- Origin: a time-based butterfly-effect game, text-based and simple in UI, a roguelike spanning dinosaurs to the far future, with the twist that the future affects the past. The story was parked. A shelved story idea: the world is an ended simulation run by beings deciding whether to reset it.
- Language drift as a clue mechanic was dropped because it hurt readability. Only small word delights remain.
- Early structure: start at the end of time, make a wish (pick an ending), steer from the origin. Later this was dropped for a survival score: how far humanity gets on a 10-step ladder from first life to the galaxy.
- Bets: one visible chance, decided by a d20 shown with a strip of faces. Coin flips, a doomsday clock and Energy for jumps (cost grows with distance).
- Stats: a pool of 11, and each strategy tracks 5. Strategies: Builder, Peacekeeper, Gardener, Greedy, Kind, Gambler (toned down) and Watcher. Every stat change must say why it happened.
- Friend playtest (Dec 9), 11 notes: timeline widget, less wordy text, varied jump costs, reactive art, multiple endings with a reward and a movie-style ASCII ending (grassy plain), a 2026 panel showing changes to things players know, visual hierarchy (gestalt, Jakob's law, Fitts's law), explaining stat losses, ways to play on after the present, a hidden personality result (an MBTI easter egg), and a visual intro of the world ending.
- Futures: they grow gradually from choices, and the future shows as "?" until reached.
- Traveller totem: an always-moving figure that evolves by era (cells, fish, ape, caveman, farmer, worker, modern person, cyberpunk human, being of light). Its mood reflects drift and stats, and it reacts to events (fire, frost, plague) and keeps scars.
- Other systems: Challenge Fate (rock paper scissors for energy, offered before jumps), cults, rumours that come true, hidden histories, exoplanets, a book of secret truths, Pushback (shown as "x of 5"), a daily timeline with a top 10 saved in the browser, harder levels, aliens and the Fermi paradox, Oracle prophecies, pandemics and climate.
- Focus was removed on Dec 10 (Anu): it was never clear and added little. Steering now happens through choices, the card you take and which futures you lean toward.
- Boss fights: the could-end-humanity moments. At each stop you collect finds, cards tied to a stat with Attack and Defence and revealed like loot. You pick a party of 3 and order it with arrows, and the fight plays itself. Your front card strikes first. Bosses show their moves and their weak and strong stats. Cards are used up after a fight. There is a single wave and no rematches. The battle log types out like reports from the front (reference: WikiGacha raids).
- Cards (v0.19): rarity (common, rare, epic, legendary, with 22 legendary finds). Two face-down cards per stop; you pick one blind and then see the one you passed on. The start button says Begin.

## Visual direction
- Night Signal: a black background (#070707) with readable grey text. Each era has its own accent colour: first life #7fe0d4, fire #ff8a1f, cities #f1c27a, industry #e9d24a, 2026 #f4f1ea, stars #cfd8ff, end #ff3b2f. Red #ff4b3a is reserved for loss.
- Art is line-drawn animated ASCII with glitch effects. One era colour dominates, with supporting colours for details.
- Fonts: Departure Mono for art, titles and numbers, and Atkinson Hyperlegible Next for story text.

## Roguelike research takeaways
- Use a survival ladder as the score, starting strategies, ending gifts that stack like relics, stats that can kill at both ends (the Reigns idea, not built yet), event tags, chance breakdowns, a shuffled event bag and opt-in difficulty tiers.
