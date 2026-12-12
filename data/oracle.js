/* After Life data: the Oracle's visions, and optional prize fights.
   Plain content. Edit freely; game logic lives in js/. All numbers are placeholders.

   A vision is an outcome only your timeline can reach. Its steps are choices that must work, in order:
     {ev:'event id', ch: choice number}  the choice must work at that moment
     {ev:'event id'}                     you only need to be there
   Steps stay hidden as clues until you reach them. A vision that comes true pays a coin. */
const VISIONS=[
 {id:'fiveeyes',n:'Animals with five eyes rule the seas',t:'I see the seas crowded with hunters that have five eyes.',steps:[{ev:'cambrian',ch:0,clue:'When every body plan is being tried, favour the strangest one.'}]},
 {id:'dinos',n:'Dinosaurs hunting beside people',t:'I see people and feathered hunters chasing the same herd.',steps:[{ev:'chicx',ch:2,clue:'The rock from space must not take them all.'},{ev:'raptor',ch:0,clue:'Something with feathers learns to share a hunt.'}]},
 {id:'cousins',n:'Three kinds of human on one road',t:'I see three kinds of people trading silk on the same road.',steps:[{ev:'toba',ch:1,clue:'When the ash falls, shelter the people in Asia too.'},{ev:'neander',ch:0,clue:'When strangers meet in the cold, they trade instead of fight.'},{ev:'silk',clue:'Then walk the road with them.'}]},
 {id:'romansteam',n:'Steam engines in Roman workshops',t:'I see Roman workshops full of steam.',steps:[{ev:'alexandria',ch:0,clue:'Save the scrolls when the library burns.'},{ev:'heron',ch:0,clue:'A toy that spins on steam is put to work.'}]},
 {id:'latin',n:'All of Europe speaking Latin',t:'I see a whole continent speaking one old language.',steps:[{ev:'teuto',ch:0,clue:'Warn a general before he walks into the forest.'},{ev:'latin',ch:0,clue:'Then let one language unite them.'}]},
 {id:'ming',n:'Chinese towns in California',t:'I see Chinese towns on a coast across the ocean.',steps:[{ev:'zhenghe',ch:0,clue:'When the treasure fleet comes home, keep it sailing.'},{ev:'mingworld',clue:'Then go and see what they built.'}]},
 {id:'nowar',n:'A world that never had a world war',t:'I see the twentieth century without its great wars.',steps:[{ev:'sarajevo',ch:0,clue:'Stop one shot on a street corner.'},{ev:'longpeace',clue:'Then see how long the peace lasts.'}]},
 {id:'cleanair',n:'Cities without smoke in 1900',t:'I see factories that never filled the sky with smoke.',steps:[{ev:'steam',ch:1,clue:'When the first engines come, steer them to water and wind.'},{ev:'cleanair',clue:'Then breathe the air of 1900.'}]},
 {id:'climate',n:'Acting on the warning in time',t:'I see a world that listened the first time.',steps:[{ev:'keeling',ch:0,clue:'When a scientist on a mountain sounds the alarm, act on it.'}]}
];
/* Optional prize fights: at most one per age, with 2 cards. Losing never ends humanity; it only costs the cards.
   prize: coin | energy | legend (a legendary card that is never used up) | stat:<stat> */
const PRIZES=[
 {id:'bear',era:'First humans',n:'A cave bear wakes up',sub:'Nature',t:'The best shelter in the valley has a bear in it. Drive it out and the band sleeps warm all winter.',hp:20,weak:'people',mv:[['Swipe','front',5],['Roar','all',2],['Maul','strong',6]],prize:'coin',pt:'a coin'},
 {id:'raiders',era:'First farms',n:'Raiders at the granary',sub:'War',t:'Hungry raiders come for the stored grain. Beat them back and the village keeps its harvest.',hp:22,weak:'unity',mv:[['Torches','all',3],['Rush the gate','front',6],['Steal a sack','back',5]],prize:'stat:wealth',pt:'Wealth +2'},
 {id:'pirates',era:'Ancient world',n:'Pirates on the grain ships',sub:'War',t:'Pirates own the sea lanes. Clear them and trade flows again.',hp:24,weak:'reach',mv:[['Boarding hooks','front',6],['Fire arrows','all',3],['Ransom','strong',6]],prize:'energy',pt:'15 energy'},
 {id:'champions',era:'Middle Ages',n:'A cult’s champions',sub:'Cult',t:'A cult’s champions challenge anyone who doubts them. Beat them and a legend joins you.',hp:26,weak:'wisdom',mv:[['Fiery sermon','all',3],['Holy fury','front',7],['Ambush','back',6]],prize:'legend',pt:'a legendary card that is never used up'},
 {id:'smugglers',era:'Industrial age',n:'Smugglers in the fog',sub:'Money',t:'A smuggling ring is buying up the city’s medicine. Break it.',hp:26,weak:'trust',mv:[['Bribes','strong',6],['Knives in the fog','front',7],['Price war','all',3]],prize:'coin',pt:'a coin'},
 {id:'spies',era:'Cold War and after',n:'Spies in the lab',sub:'Conflict',t:'Someone is stealing secrets from a laboratory. Catch them.',hp:28,weak:'trust',mv:[['Stolen plans','strong',7],['Cover story','all',3],['Escape car','front',6]],prize:'legend',pt:'a legendary card that is never used up'},
 {id:'bots',era:'The Present',n:'A swarm of fake accounts',sub:'Knowledge',t:'Millions of fake accounts are drowning out the truth. Shut them down.',hp:28,weak:'trust',mv:[['Rumour storm','all',4],['Deepfake','strong',7],['Pile-on','front',6]],prize:'stat:trust',pt:'Trust +2'},
 {id:'drones',era:'Near future',n:'Rogue drones over the city',sub:'Invention',t:'Delivery drones stop listening. Ground them before something worse happens.',hp:30,weak:'tech',mv:[['Swarm','all',4],['Dive','front',7],['Jam the signal','strong',6]],prize:'coin',pt:'a coin'},
 {id:'strike',era:'Space age',n:'A mutiny on the Moon',sub:'Uprising',t:'Miners on the Moon seize the landing pads. Talk them down, or face them.',hp:30,weak:'fair',mv:[['Seize the pads','front',7],['Cut the air','all',4],['Hold the reactor','strong',7]],prize:'energy',pt:'15 energy'}
];
