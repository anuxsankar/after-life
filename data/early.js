/* After Life data: the early game, different for every way to play (Dec 13).
   - Way moments (way:'builder' ...): only that way meets them, and the jump list always offers the next one.
   - Pool moments (pool:'early' / pool:'humans'): each run deals a different mix of them (see POOLS).
   - Each way has one special kind of choice (sig): see WAYSIG for the rules, and the third choice of each way moment.
   - pr: a choice that works moves one of the "firsts" (getting around, healing, learning, weapons, food) ahead of our history.
   Plain content. Game logic lives in js/19-ways.js. All numbers are placeholders. */

/* ---------- the special choice of each way ---------- */
const WAYSIG={
 builder:{n:'Invest',d:'Pay a little now. It pays back more when you reach the next age.'},
 greedy:{n:'Take now, pay later',d:'A big gain now. The bill comes when you reach the next age.'},
 kind:{n:'Protect',d:'Shield the weakest of your five things from its next loss.'},
 gardener:{n:'Prepare',d:'The next disaster that hits you does no harm.'},
 peace:{n:'Settle it',d:'Two small gains. It can’t go wrong.'},
 watcher:{n:'Look ahead',d:'Save 5 energy, and every choice at your next stop gets +15%.'},
 gambler:{n:'Double or nothing',d:'Double the gains of the best choice here, but no middle ground: it works or it goes wrong.'}
};
/* the special choice offered at shared moments (about one moment in three). Gambler's is built from the moment's best choice. */
const SIGGEN={
 builder:{t:'Invest: lay groundwork that pays off later',c:65,use:['tech'],fx:{wealth:-1},later:{wealth:2,tech:1,people:1},bf:{wealth:-1},out:['The groundwork is laid. Nobody notices yet.','The work is wasted.']},
 greedy:{t:'Grab it now and let someone else pay later',c:70,use:['wealth'],fx:{wealth:2,tech:1},later:{wealth:-2},bf:{peace:-1},out:['You grab it while you can. The bill is coming.','Someone notices you grabbing.']},
 kind:{t:'Protect the weakest first',c:70,use:['trust'],fx:{trust:1,unity:1},bf:{},out:['People close ranks around whoever is struggling.','It doesn’t hold.']},
 gardener:{t:'Prepare for the next disaster',c:70,use:['wisdom'],fx:{life:1},bf:{life:-1},out:['Seeds are stored, shelters dug. Whatever comes next, they are ready.','The stores rot.']},
 peace:{t:'Settle it: a small, safe deal',c:80,use:['peace'],fx:{peace:1,unity:1},bf:{},out:['Nobody gets everything. Nobody fights.','']},
 watcher:{t:'Wait, watch and learn what comes next',c:75,use:['wisdom'],fx:{wisdom:1,peace:1},bf:{},out:['You watch the patterns until the next step is obvious.','']},
 gambler:{t:'Double or nothing',c:0,use:[],fx:{},bf:{},out:['It paid double.','It went all wrong.']}
};

/* ---------- way moments: three per way, from first life to the first farms ---------- */
const WAYEV=[
 /* Builder */
 {id:'b_cells',way:'builder',y:-6e8,era:'Early life',sc:'ocean',w:'small',sub:'Invention',n:'Cells team up',
  t:'For three billion years every living thing has been a single cell. Now some cells stick together and split the work: some feed, some move, some guard the rest. It is the first body.',
  why:'Bodies are the first machines. More Tech now means faster progress later.',
  ch:[{t:'Let them become many kinds of cell',c:50,use:['tech'],fx:{tech:1,people:1},bf:{people:-1}},{t:'Keep it simple: sponges and mats',c:65,use:['people'],fx:{people:1},bf:{}},{t:'Invest: grow nerves, slowly',c:65,use:['tech'],fx:{wealth:-1},later:{wealth:2,tech:1},sig:'invest',bf:{wealth:-1}}]},
 {id:'b_tools',way:'builder',y:-2.6e6,era:'First humans',sc:'land',v:'cave',w:'turn',sub:'Invention',n:'The first stone tools',
  t:'An early human strikes one stone against another and a sharp flake breaks off. It cuts meat from bones faster than any tooth. The trick has to be shown; nobody guesses it.',
  why:'This is the first thing anyone ever made. It decides how fast making things catches on.',
  ch:[{t:'Show the trick to the children',c:55,use:['tech'],fx:{tech:1,people:1},pr:{learn:1},bf:{tech:-1}},{t:'Shape the flakes into hand axes',c:45,use:['tech'],fx:{tech:2},pr:{arms:1},bf:{peace:-1}},{t:'Invest: find the best stone and keep the spot',c:70,use:['tech'],fx:{wealth:-1},later:{wealth:2,tech:1},sig:'invest',bf:{wealth:-1}}]},
 {id:'b_needle',way:'builder',y:-5e4,era:'First humans',sc:'land',v:'cave',w:'small',sub:'Invention',n:'The sewing needle',
  t:'In a cave in Siberia someone drills a hole through a sliver of bird bone. Now skins can be sewn into fitted clothes, and fitted clothes mean people can live where winter used to kill them.',
  why:'Warm clothes open the cold half of the world.',
  ch:[{t:'Sew warm clothes and head north',c:55,use:['reach'],fx:{reach:2},pr:{move:1},bf:{people:-1}},{t:'Sew nets and bags for food',c:60,use:['tech'],fx:{wealth:1,tech:1},pr:{food:1},bf:{wealth:-1}},{t:'Invest: teach sewing to every camp',c:70,use:['tech'],fx:{wealth:-1},later:{reach:1,tech:1},sig:'invest',bf:{wealth:-1}}]},
 /* Greedy */
 {id:'g_land',way:'greedy',y:-4.7e8,era:'Early life',sc:'land',w:'small',sub:'Empire',n:'Plants grab the empty land',
  t:'Every continent is bare rock. The first small plants creep out of the water and find a whole world with nobody on it. Whoever spreads first takes it all.',
  why:'The first land grab in history. Wealth here means spare food for everything that follows.',
  ch:[{t:'Spread fast and claim every shore',c:55,use:['wealth'],fx:{wealth:2},bf:{peace:-1}},{t:'Share the shore with fungi',c:60,use:['fair'],fx:{fair:1,peace:1},bf:{}},{t:'Take the land now; the soil pays later',c:70,use:['wealth'],fx:{wealth:2,reach:1},later:{wealth:-2},sig:'take',bf:{wealth:-1}}]},
 {id:'g_obsidian',way:'greedy',y:-3.2e5,era:'First humans',sc:'land',w:'small',sub:'Money',n:'Stone worth walking for',
  t:'In the Rift Valley, people carry black volcanic glass from places up to 90 kilometres away. It is sharper than any local stone. Nobody walks that far for one piece; they swap with the next group along.',
  why:'This is the first trade. It decides whether wealth flows or gets stuck.',
  ch:[{t:'Swap fairly with every group',c:55,use:['fair'],fx:{fair:1,wealth:1},pr:{move:1},bf:{}},{t:'Control the source of the glass',c:50,use:['wealth'],fx:{wealth:2,tech:1},bf:{peace:-1}},{t:'Take the best glass now, settle up later',c:70,use:['wealth'],fx:{wealth:2,tech:1},later:{wealth:-2},sig:'take',bf:{peace:-1}}]},
 {id:'g_granary',way:'greedy',y:-9300,era:'First farms',sc:'land',v:'fields',w:'turn',sub:'Money',n:'The first grain store',
  t:'In the Jordan Valley people build raised stone stores for wild grain, with floors that keep out damp and mice. For the first time food can be saved for next year. Whoever holds the store holds the village.',
  why:'Saved food is the first wealth. Who controls it shapes fairness for thousands of years.',
  ch:[{t:'Share the store with every family',c:55,use:['fair'],fx:{fair:2},pr:{food:1},bf:{wealth:-1}},{t:'Let the strongest family keep the key',c:60,use:['wealth'],fx:{wealth:2},bf:{fair:-1}},{t:'Fill it now, ration it later',c:70,use:['wealth'],fx:{wealth:2,tech:1},later:{wealth:-2},pr:{food:1},sig:'take',bf:{fair:-1}}]},
 /* Kind */
 {id:'k_mito',way:'kind',y:-2e9,era:'Early life',sc:'ocean',w:'small',sub:'Contact',n:'One cell moves into another',
  t:'A big cell swallows a small one, but doesn’t digest it. The small one stays inside and makes energy for both. This truce will power every animal, plant and person that ever lives.',
  why:'The first partnership. Trust here makes every later meeting easier.',
  ch:[{t:'Let them live together for good',c:55,use:['trust'],fx:{trust:1,health:1},bf:{health:-1}},{t:'Let the big cell eat it, as usual',c:60,use:['health'],fx:{health:1},bf:{}},{t:'Protect the small cell inside',c:75,use:['trust'],fx:{trust:1},sig:'protect',bf:{}}]},
 {id:'k_elder',way:'kind',y:-1.77e6,era:'First humans',sc:'land',w:'turn',sub:'Disease',n:'The toothless elder',
  t:'At Dmanisi, in Georgia, an old man lost all his teeth but one years ago. He can’t chew meat or roots. Yet he is still alive, because someone has been softening his food for him.',
  why:'Caring for people who can’t give anything back is where healing starts.',
  ch:[{t:'Keep caring for him',c:60,use:['fair'],fx:{fair:1,trust:1},pr:{heal:1},bf:{wealth:-1}},{t:'Leave him; food is short',c:70,use:['health'],fx:{health:1},bf:{trust:-1}},{t:'Protect the weakest: everyone looks after the old',c:75,use:['unity'],fx:{unity:1},sig:'protect',bf:{}}]},
 {id:'k_wound',way:'kind',y:-6e4,era:'First humans',sc:'land',v:'cave',w:'small',sub:'Disease',n:'Caring for the wounded',
  t:'In Shanidar Cave a Neanderthal man lives for years with a crushed arm, a blind eye and a bad leg. He can’t hunt. His group carries him along anyway, and someone gathers healing plants.',
  why:'Whether healing is shared decides how well people resist disease later.',
  ch:[{t:'Teach the healing plants to everyone',c:55,use:['health'],fx:{health:2},pr:{heal:1},bf:{health:-1}},{t:'Share care with the other kind of human',c:40,use:['trust'],fx:{trust:1,unity:1},bf:{unity:-1}},{t:'Protect the weakest: nobody is left behind',c:75,use:['trust'],fx:{trust:1},sig:'protect',bf:{}}]},
 /* Gardener */
 {id:'gd_forest',way:'gardener',y:-3.85e8,era:'Early life',sc:'forest',w:'small',sub:'Nature',n:'The first forests',
  t:'Plants learn to grow wood and stand tall. The first forests spread across the swamps. Their roots crack rock into soil and their leaves pull carbon from the air, cooling the whole planet.',
  why:'Forests make soil and air. More Life now softens every later disaster.',
  ch:[{t:'Let the forests spread everywhere',c:55,use:['life'],fx:{life:2},bf:{life:-1}},{t:'Keep open wetlands between them',c:60,use:['wisdom'],fx:{life:1,wisdom:1},bf:{}},{t:'Prepare: let the roots hold the soil for hard times',c:70,use:['life'],fx:{life:1},sig:'prepare',bf:{life:-1}}]},
 {id:'gd_flowers',way:'gardener',y:-1.3e8,era:'Early life',sc:'forest',w:'small',sub:'Nature',n:'The first flowers',
  t:'Small plants by quiet lakes start making flowers, and insects carry pollen from one to the next. Within a few million years flowers cover the land, and with them come fruit, seeds and nuts.',
  why:'Flowers will feed most animals, and one day most people.',
  ch:[{t:'Pair flowers with bees',c:55,use:['life'],fx:{life:1,health:1},bf:{life:-1}},{t:'Let fruit and seeds spread far',c:60,use:['life'],fx:{life:1,people:1},bf:{}},{t:'Prepare: seeds that wait out bad years',c:70,use:['wisdom'],fx:{life:1},sig:'prepare',bf:{life:-1}}]},
 {id:'gd_dogs',way:'gardener',y:-3.2e4,era:'First humans',sc:'land',v:'fire',w:'small',sub:'Nature',n:'Wolves at the fire',
  t:'Some wolves stop running from people and start following them, eating scraps at the edge of camp. Over many generations they become something new: the first animal humans ever tame. Dogs.',
  why:'The first friendship between humans and another animal.',
  ch:[{t:'Let the bold wolves stay',c:55,use:['life'],fx:{life:1,people:1},pr:{food:1},bf:{people:-1}},{t:'Keep the wild apart',c:65,use:['wisdom'],fx:{wisdom:1},bf:{}},{t:'Prepare: dogs guard the camp in hard winters',c:70,use:['life'],fx:{health:1},sig:'prepare',bf:{}}]},
 /* Peacekeeper */
 {id:'p_jaws',way:'peace',y:-4.2e8,era:'Early life',sc:'reef',w:'small',sub:'War',n:'Jaws',
  t:'A fish grows bones at the front of its head that can open and snap shut. Jaws. For the first time animals can really bite, and the sea fills with hunters.',
  why:'The first arms race. How it settles shapes how violent life becomes.',
  ch:[{t:'Let the hunters rule the sea',c:55,use:['life'],fx:{life:1,unity:1},bf:{peace:-1}},{t:'Give the gentle feeders armour',c:55,use:['peace'],fx:{peace:1,life:1},bf:{life:-1}},{t:'Settle it: hunters and hunted share the reef',c:80,use:['peace'],fx:{peace:1,life:1},sig:'settle',bf:{}}]},
 {id:'p_waterhole',way:'peace',y:-1e6,era:'First humans',sc:'land',w:'turn',sub:'War',n:'Two bands, one waterhole',
  t:'A dry season. Two bands of early humans reach the last waterhole on the same evening. Both are thirsty. Both have sharpened sticks. Neither has words yet for “take turns”.',
  why:'The first time strangers have to share. It sets the tone for every meeting after.',
  ch:[{t:'Take turns: one by day, one by night',c:50,use:['trust'],fx:{trust:1,peace:1},bf:{peace:-1}},{t:'Drive the other band away',c:65,use:['unity'],fx:{unity:1,life:1},bf:{peace:-2}},{t:'Settle it: drink, then part ways',c:80,use:['peace'],fx:{peace:1,trust:1},sig:'settle',bf:{}}]},
 {id:'p_battle',way:'peace',y:-11400,era:'First humans',sc:'land',w:'turn',sub:'War',n:'The first known war',
  t:'Beside the Nile, at a place now called Jebel Sahaba, groups fight again and again as the climate turns harsh. Arrowheads are found in the bones of men, women and children. It is the oldest war we know of.',
  why:'War has started. How it ends here echoes through every age after.',
  ch:[{t:'Help one side win quickly with bows',c:55,use:['unity'],fx:{unity:1,trust:1},pr:{arms:1},bf:{peace:-1,life:-1}},{t:'Move one group upriver',c:50,use:['peace'],fx:{peace:2},bf:{unity:-1}},{t:'Settle it: split the river banks',c:80,use:['peace'],fx:{peace:1,fair:1},sig:'settle',bf:{}}]},
 /* Watcher */
 {id:'w_moon',way:'watcher',y:-1.4e9,era:'Early life',sc:'sea',w:'small',sub:'Nature',n:'The Moon pulls the tides',
  t:'The Moon is much closer than today, and its pull drags huge tides across the shallow seas. The Earth spins fast: a day lasts only about 18 hours. Every tide stirs up the life on the shore.',
  why:'Rhythms are the first thing worth learning. Wisdom now helps you plan everything after.',
  ch:[{t:'Let the tides stir the shallows',c:55,use:['life'],fx:{life:1,wisdom:1},bf:{life:-1}},{t:'Let the Moon slowly drift away',c:65,use:['wisdom'],fx:{wisdom:1,peace:1},bf:{}},{t:'Look ahead: learn the rhythm of the tides',c:75,use:['wisdom'],fx:{life:1},sig:'look',bf:{}}]},
 {id:'w_lebombo',way:'watcher',y:-4.4e4,era:'First humans',sc:'land',v:'cave',w:'small',sub:'Knowledge',n:'Counting the Moon',
  t:'In a cave in southern Africa someone cuts 29 notches into a baboon’s leg bone. Some think it counts the days from one full Moon to the next. It is one of the oldest counting tools ever found.',
  why:'Counting is the start of planning ahead.',
  ch:[{t:'Teach the counting to everyone',c:55,use:['wisdom'],fx:{wisdom:1,tech:1},pr:{learn:1},bf:{}},{t:'Use it to time the hunts',c:60,use:['reach'],fx:{peace:1,life:1},bf:{life:-1}},{t:'Look ahead: count what is coming',c:75,use:['wisdom'],fx:{peace:1},sig:'look',bf:{}}]},
 {id:'w_calendar',way:'watcher',y:-8000,era:'First farms',sc:'land',v:'fields',w:'small',sub:'Knowledge',n:'The first calendar',
  t:'In Scotland, hunters dig twelve pits in a long line. They follow the Moon through the year and line up with the midwinter sunrise. It may be the oldest calendar ever found.',
  why:'A calendar lets people prepare for what hasn’t happened yet.',
  ch:[{t:'Use it to time the planting',c:55,use:['wisdom'],fx:{wisdom:1,life:1},pr:{food:1},bf:{}},{t:'Keep it for the few who can read it',c:60,use:['tech'],fx:{tech:1,wisdom:1},bf:{peace:-1}},{t:'Look ahead: plan the whole year',c:75,use:['wisdom'],fx:{life:1},sig:'look',bf:{}}]},
 /* Gambler */
 {id:'gb_comet',way:'gambler',y:-1.2e9,era:'Early life',sc:'space',w:'small',sub:'Nature',n:'A comet passes close',
  t:'A comet swings past the young Earth, close enough to light the night sky for months. If it hits, the seas boil. If it only grazes the air, its dust will rain water and carbon onto the planet for years.',
  why:'A gamble with the whole planet. Life now carries into every later disaster.',
  ch:[{t:'Nudge it closer for the dust',c:45,use:['life'],fx:{life:2},bf:{life:-1}},{t:'Push it safely away',c:65,use:['life'],fx:{life:1},bf:{}},{t:'Double or nothing: let it skim the air',c:45,use:['life'],fx:{life:2,reach:2},sig:'don',bf:{life:-2}}]},
 {id:'gb_sea',way:'gambler',y:-6.5e4,era:'First humans',sc:'sea',w:'turn',sub:'Migration',n:'Crossing the sea to Australia',
  t:'From the last islands of Asia, people see smoke from fires beyond the horizon. Getting there means paddling rafts over open sea for days. Nobody has ever done this. They go.',
  why:'The first voyage into the unknown. Reach decides how far humanity will dare to go.',
  ch:[{t:'Build bigger rafts and go together',c:50,use:['reach'],fx:{reach:2},pr:{move:1},bf:{life:-1}},{t:'Send a few scouts first',c:65,use:['reach'],fx:{reach:1},bf:{}},{t:'Double or nothing: everyone goes at once',c:45,use:['reach'],fx:{reach:2,wealth:2},pr:{move:1},sig:'don',bf:{life:-2}}]},
 {id:'gb_dice',way:'gambler',y:-2700,era:'Ancient world',sc:'town',v:'market',w:'small',sub:'Money',n:'The first dice',
  t:'In a town in the Iranian desert, people play a board game with a pair of carved dice. The rolls decide who moves and who wins. For the first time, luck has rules.',
  why:'Games of chance teach people to think about odds. Or to lose everything.',
  ch:[{t:'Let the game spread along the trade roads',c:55,use:['wealth'],fx:{wealth:1,peace:1},bf:{}},{t:'Ban it: luck belongs to the gods',c:60,use:['peace'],fx:{peace:1,tech:1},bf:{wealth:-1}},{t:'Double or nothing: bet the harvest on a roll',c:45,use:['wealth'],fx:{wealth:2,tech:2},sig:'don',bf:{wealth:-2}}]}
];

/* ---------- shared pool moments: each run deals some of these (and some of the old early ones) ---------- */
const POOLEV=[
 {id:'s_legs',pool:'early',y:-3.75e8,era:'Early life',sc:'sea',w:'small',sub:'Nature',n:'Fish with legs',
  t:'In shallow, muddy streams a fish with thick, bony fins pushes itself up into the air to snap at insects. Its fins have wrists. Its great-great-grandchildren will walk.',
  why:'Every land animal, including you, comes from fins like these.',
  ch:[{t:'Help it crawl up the mudflats',c:50,use:['life'],fx:{life:1,reach:1},bf:{life:-1}},{t:'Keep it safe in the water',c:65,use:['life'],fx:{life:1},bf:{}}]},
 {id:'s_devonian',pool:'early',y:-3.72e8,era:'Early life',sc:'ocean',w:'calamity',sub:'Disaster',n:'The seas lose their breath',loss:{life:-1},
  t:'The new forests on land wash soil and food into the sea. Slime blooms, then rots, and the water runs out of oxygen. Reefs that took millions of years to grow die in a few thousand.',
  why:'This will happen. You can only soften what is lost.',
  ch:[{t:'Keep the deep water stirred',c:45,use:['life'],soft:1,fx:{},bf:{life:-1}},{t:'Save the reef builders',c:50,use:['life'],fx:{life:1},bf:{life:-1}}]},
 {id:'s_mammals',pool:'early',y:-2e8,era:'Early life',sc:'forest',w:'small',sub:'Nature',n:'The first mammals',
  t:'Animals the size of a shrew, with fur and warm blood, hunt insects at night while dinosaurs rule the day. They feed their young on milk and stay hidden. They will wait a very long time.',
  why:'Your ancestors are hiding here.',
  ch:[{t:'Keep them small and hidden',c:65,use:['life'],fx:{life:1},bf:{}},{t:'Give them bigger brains',c:45,use:['life'],fx:{life:1,tech:1},bf:{life:-1}}]},
 {id:'s_upright',pool:'humans',y:-3.2e6,era:'First humans',sc:'land',w:'small',sub:'Migration',n:'Walking upright',
  t:'In East Africa a small ape, about a metre tall, walks across the open grass on two legs. Her hands are free to carry food and children. Scientists will call her Lucy.',
  why:'Walking frees the hands. Hands will build everything.',
  ch:[{t:'Stand up and walk the open grass',c:55,use:['reach'],fx:{reach:1,life:1},pr:{move:1},bf:{life:-1}},{t:'Stay close to the trees',c:65,use:['life'],fx:{life:1},bf:{}}]},
 {id:'s_erectus',pool:'humans',y:-1.8e6,era:'First humans',sc:'land',w:'turn',sub:'Migration',n:'Leaving Africa',
  t:'Tall early humans with long legs walk out of Africa for the first time. Within a few hundred thousand years they reach what is now Georgia, China and Java. Nobody planned it; they followed the animals.',
  why:'The first time humans spread across the world.',
  ch:[{t:'Keep walking east',c:55,use:['reach'],fx:{reach:2},pr:{move:1},bf:{people:-1}},{t:'Stay where the food is known',c:65,use:['people'],fx:{people:1,peace:1},bf:{}}]},
 {id:'s_spear',pool:'humans',y:-3.3e5,era:'First humans',sc:'land',w:'small',sub:'Invention',n:'Wooden spears',
  t:'In what is now Germany, hunters carve long throwing spears from spruce, balanced like a modern javelin. They bring down wild horses with them. It is the oldest complete weapon ever found.',
  why:'Hunting from a distance changes what people eat, and how they fight.',
  ch:[{t:'Hunt the horses together',c:55,use:['tech'],fx:{tech:1,wealth:1},pr:{food:1},bf:{life:-1}},{t:'Keep the spears for guarding camp',c:60,use:['peace'],fx:{peace:1,tech:1},pr:{arms:1},bf:{peace:-1}}]},
 {id:'s_art',pool:'humans',y:-4.35e4,era:'First humans',sc:'land',v:'cave',w:'small',sub:'Knowledge',n:'Painting the cave walls',
  t:'On an island in what is now Indonesia, someone paints a wild pig on a cave wall in red ochre, and blows paint around their hand beside it. It says: we were here.',
  why:'Art means people can share ideas that are not in front of them.',
  ch:[{t:'Paint the animals you hunt',c:60,use:['wisdom'],fx:{wisdom:1,tech:1},pr:{learn:1},bf:{}},{t:'Paint hands: “we were here”',c:55,use:['unity'],fx:{unity:1,trust:1},bf:{}}]}
];
/* which early moments are shuffled, and how many of each pool a run gets. Moments not listed always appear. */
const POOLS={early:{ids:['oxygen','snow','dying','s_legs','s_devonian','s_mammals'],n:4},humans:{ids:['s_upright','s_erectus','s_spear','s_art'],n:2}};

EV.push(...WAYEV,...POOLEV);

/* what happens after each choice: [if it works, if it goes wrong] */
Object.assign(OUT,{
 b_cells:[['Cells take on jobs: skin, gut, muscle. A body is a team.','The team falls apart into loose cells.'],['Sponges and mats spread quietly over the sea floor.','Nothing changes.'],['Thin threads start carrying signals from one end of a body to the other.','The threads wither.']],
 b_tools:[['Children copy their parents, flake by flake. The trick will never be lost.','The children lose interest. The trick fades.'],['Teardrop hand axes, sharp on both edges, spread across Africa.','A sharp edge turns on its maker.'],['The best stone is found and remembered, generation after generation.','The quarry floods.']],
 b_needle:[['Fitted furs carry people deep into the frozen north.','The cold wins. Few come back.'],['Bags and nets mean more food carried home.','The nets tear.'],['Every camp learns the stitch.','The trick stays with one family.']],
 g_land:[['Green crusts race over the rock. The land belongs to the fastest.','Too fast: the thin soil washes away.'],['Plants and fungi trade sugar for minerals, root to root.','Nothing changes.'],['The shores are claimed. The soil will be tired later.','The land grab fails.']],
 g_obsidian:[['Glass passes from hand to hand across the valley. Everyone gains.','Nothing changes.'],['One group holds the source and grows rich. Others resent it.','Fights break out at the source.'],['You get the best glass first. Someone will want something back.','The deal goes sour.']],
 g_granary:[['Every family has bread in the dry months.','The shared store is raided.'],['One family holds the key. Everyone else works for them.','Resentment boils over.'],['The store fills high. Rations will be tight later.','The grain rots.']],
 k_mito:[['The small cell becomes the powerhouse inside every complex cell.','The partnership fails.'],['The small cell is eaten, as always.','Nothing changes.'],['The small cell is safe inside its host.','']],
 k_elder:[['He lives on, telling the young where the water is in dry years.','Feeding him costs the group dearly.'],['The group moves on without him.','The group feels the loss.'],['The old are fed and carried. Nobody is left behind.','']],
 k_wound:[['Yarrow and chamomile, chewed and pressed on wounds, become shared knowledge.','The wrong plant makes people sick.'],['The two kinds of human share their medicine.','The meeting turns to suspicion.'],['The group waits for its slowest member.','']],
 gd_forest:[['Forests cover the swamps. The air cools.','The forests burn in a dry spell.'],['Wetlands and forests trade water and soil.','Nothing changes.'],['Deep roots hold the ground together.','The soil slips away.']],
 gd_flowers:[['Bees and flowers need each other. Both spread everywhere.','The pairing fails.'],['Fruit and seeds travel far in animal bellies.','Nothing changes.'],['Seeds learn to sleep through bad years.','The seeds don’t wake.']],
 gd_dogs:[['A wolf curls up by the fire. Dogs will follow people everywhere.','A wolf bites a child. The wolves are driven off.'],['Wolves stay wolves.','Nothing changes.'],['Dogs bark at night and keep the camp safe.','']],
 p_jaws:[['Sharks and big fish rule the seas.','The hunters overfish the reef.'],['Shells and plates protect the gentle feeders.','The armour slows them down.'],['Hunters and hunted settle into a balance.','']],
 p_waterhole:[['One band drinks by day, one by night. Nobody dies.','The truce breaks at dawn.'],['The stronger band keeps the water.','Blood in the water.'],['Both drink and walk away.','']],
 p_battle:[['The war ends fast. One side keeps the river.','The fighting spreads.'],['One group walks upriver. The killing stops.','The move splits families.'],['Each side keeps one bank of the river.','']],
 w_moon:[['The tides mix the water and life thrives at the shore.','The tides wreck the shallows.'],['The Moon drifts away and the days slowly lengthen.','Nothing changes.'],['You learn the rhythm: high, low, high, low.','']],
 w_lebombo:[['Counting spreads from camp to camp.','Nothing changes.'],['Hunts are timed to the full Moon.','The hunters get it wrong.'],['You see the count and where it leads.','']],
 w_calendar:[['Seeds go in at the right time. Harvests grow.','Nothing changes.'],['A few people hold the secret of the seasons.','The secret causes a quarrel.'],['You plan the year ahead.','']],
 gb_comet:[['The comet grazes the sky and seeds the seas.','Too close. Fire falls.'],['The comet sails away.','Nothing changes.'],['It skims the air. Water and carbon rain down for years.','It hits.']],
 gb_sea:[['Rafts land on a new continent. Humans reach Australia.','The sea takes the rafts.'],['The scouts come back with news of land.','Nothing changes.'],['Everyone lands at once on a new continent.','The rafts are lost at sea.']],
 gb_dice:[['Dice games spread from town to town.','Nothing changes.'],['Gambling is banned. The gods keep their luck.','People gamble in secret anyway.'],['The harvest is doubled on one lucky roll.','The harvest is gone on one bad roll.']],
 s_legs:[['A fish drags itself onto the mud and breathes.','The tide strands it.'],['It stays in the water a little longer.','Nothing changes.']],
 s_devonian:[['The deep water keeps some oxygen. More survives.','The seas suffocate.'],['A few reef builders hang on.','The reefs are gone.']],
 s_mammals:[['They wait in the dark. They will outlast the giants.','Nothing changes.'],['Bigger brains make them clever hunters.','Big brains are hungry brains.']],
 s_upright:[['She walks out into the open, hands free.','A big cat finds her in the grass.'],['Her people stay in the trees a while longer.','Nothing changes.']],
 s_erectus:[['Humans spread across Asia.','The long walk kills many.'],['They stay close to home.','Nothing changes.']],
 s_spear:[['A horse hunt feeds the band for weeks.','A horse kicks back.'],['Nobody dares attack the camp.','A spear is turned on a neighbour.']],
 s_art:[['Paintings of animals cover the walls.','Nothing changes.'],['Hands of every size cover the wall.','Nothing changes.']]
});

/* the real history behind the new moments */
Object.assign(HIST,{
 b_cells:{h:'Many-celled life, over 600 million years ago',t:'Living things with many cells that do different jobs appeared several times, but animals with bodies only became common shortly before the Cambrian.',odd:'Sponges, among the simplest animals alive today, have no nerves, muscles or organs.',w:'Multicellular organism'},
 b_tools:{h:'The oldest stone tools, about 2.6 to 3.3 million years ago',t:'Simple sharp flakes knocked off stones (the Oldowan tools) appear about 2.6 million years ago in East Africa. Even older tools, 3.3 million years old, were found at Lomekwi in Kenya.',odd:'The oldest tools may have been made before our own genus, Homo, existed.',w:'Oldowan'},
 b_needle:{h:'Bone needles, about 50,000 years ago',t:'Before eyed needles, people punched holes with pointed awls and laced skins together. A needle with an eye pulls the thread through in one go, making tighter, warmer seams. Bone needles later spread across Europe and Asia.',odd:'It may have been made by Denisovans, a kind of human known mostly from a finger bone and a few teeth.',w:'Sewing needle'},
 g_land:{h:'Plants reached land about 470 million years ago',t:'The first land plants were small, like mosses. They had no roots and grew close to water.',odd:'Fungi probably helped them: plant roots and fungi still trade sugar for minerals today.',w:'Evolutionary history of plants'},
 g_obsidian:{h:'Long-distance stone swaps, about 300,000 years ago',t:'At Olorgesailie in Kenya, people had obsidian brought from 25 to 95 kilometres away, a sign of early exchange between groups.',odd:'They also used red and black pigments, perhaps to colour their bodies or tools.',w:'Olorgesailie'},
 g_granary:{h:'The oldest granaries, about 11,300 years ago',t:'At Dhra’ in Jordan, people built raised stone granaries for wild barley, before plants were fully farmed.',odd:'Suspended floors with air gaps kept the grain dry and away from mice.',w:'Dhra’'},
 k_mito:{h:'Complex cells, about 2 billion years ago',t:'Mitochondria, the energy makers inside our cells, were once free-living bacteria that ended up living inside another cell.',odd:'Mitochondria still have their own tiny set of genes.',w:'Symbiogenesis'},
 k_elder:{h:'The Dmanisi toothless skull, about 1.8 million years ago',t:'One early human skull from Dmanisi, Georgia, had lost all but one tooth years before death. Some scientists think others must have helped him eat.',odd:'Dmanisi is one of the oldest sites of early humans outside Africa.',w:'Dmanisi skulls'},
 k_wound:{h:'Shanidar 1, a Neanderthal who survived terrible injuries',t:'The skeleton was dug up in 1957 by Ralph Solecki in northern Iraq. Studies of his ear bones suggest he was also nearly deaf. He lived to about 40, old for a Neanderthal, which most scientists read as a sign of care.',odd:'Chemicals from yarrow and chamomile were found in the teeth of a Neanderthal from El Sidrón in Spain.',w:'Shanidar Cave'},
 gd_forest:{h:'The first forests, about 385 million years ago',t:'The oldest fossil forest known was found in a quarry near Cairo, New York, with roots of trees about 385 million years old. Early trees like Archaeopteris had wood and leaves like a modern tree, but made spores instead of seeds. Pulling so much carbon from the air may have helped cause later ice ages.',odd:'The oldest known fossil forest was found in a quarry in Cairo, New York.',w:'Archaeopteris'},
 gd_flowers:{h:'Flowering plants, from about 130 million years ago',t:'Flowering plants appeared in the age of dinosaurs and spread quickly. Today they make up most plant species and nearly all of human food.',odd:'Charles Darwin called their sudden spread an “abominable mystery”.',w:'Flowering plant'},
 gd_dogs:{h:'Dogs were tamed from wolves before farming',t:'Where it happened is still argued: Europe, Siberia and East Asia all have a case. Studies of ancient DNA suggest the wolves that gave rise to dogs have died out, so today’s grey wolves are cousins of dogs, not their parents.',odd:'A dog was buried beside two people at Bonn-Oberkassel in Germany about 14,000 years ago.',w:'Domestication of the dog'},
 p_jaws:{h:'Jawed fish, over 420 million years ago',t:'Jaws evolved from bones that once supported gills. Jawed fish soon became the main hunters of the sea.',odd:'Your jaw, ear bones and throat all come from those old gill bones.',w:'Evolution of fish'},
 p_waterhole:{h:'Early humans lived in small roaming bands',t:'For most of human history, people lived in small groups of hunters and gatherers. Sharing water and land with neighbours was a constant problem.',odd:'Some hunter-gatherers today still have strict rules for sharing waterholes in dry seasons.',w:'Hunter-gatherer'},
 p_battle:{h:'Jebel Sahaba, about 13,400 years ago',t:'A cemetery in Sudan, near the Nile, holds dozens of people, many with stone arrow points in their bones from repeated fights. It is often called the oldest known evidence of war.',odd:'Some of the wounds had healed, so people survived several attacks.',w:'Jebel Sahaba'},
 w_moon:{h:'Shorter days in the past',t:'The Moon slowly moves away from Earth and its pull slows Earth’s spin. About 1.4 billion years ago a day may have lasted about 18 hours.',odd:'The Moon is still moving away, about 3.8 centimetres a year.',w:'Tidal acceleration'},
 w_lebombo:{h:'The Lebombo bone, about 43,000 years ago',t:'Notched tally sticks were used to count for tens of thousands of years. England’s treasury still recorded debts on wooden tallies until 1826, and burning the old ones in 1834 started the fire that destroyed the Houses of Parliament.',odd:'29 is close to the number of days between two full Moons.',w:'Lebombo bone'},
 w_calendar:{h:'Warren Field, about 10,000 years ago',t:'Archaeologists first spotted the pits from the air in 1976, as marks in a crop field. A 2013 study argued they were used to keep track of months and to reset the count each midwinter, thousands of years before the first written calendars in Mesopotamia.',odd:'It is thousands of years older than Stonehenge.',w:'Warren Field'},
 gb_sea:{h:'People reached Australia at least 50,000 years ago',t:'Getting from Asia to Australia always meant crossing open sea, even when sea levels were low. Some sites suggest people arrived 65,000 years ago.',odd:'It may be the first long sea voyage humans ever made.',w:'Prehistory of Australia'},
 gb_dice:{h:'Ancient dice and board games',t:'A backgammon-like board game with dice, about 4,500 to 5,000 years old, was found at the Burnt City (Shahr-e Sukhteh) in Iran.',odd:'Even older dice-like objects were made from animal ankle bones, called knucklebones.',w:'Shahr-e Sukhteh'},
 s_legs:{h:'Tiktaalik, about 375 million years ago',t:'A fish with a neck, strong fins and wrist-like bones lived in shallow streams. It helped show how fish became land animals.',odd:'It was found in the Canadian Arctic, which was near the equator back then.',w:'Tiktaalik'},
 s_devonian:{h:'The Late Devonian extinction, about 372 million years ago',t:'A series of die-offs killed many sea species, especially reef builders. Low oxygen in the sea was likely one cause.',odd:'Reefs took millions of years to recover.',w:'Late Devonian extinction'},
 s_mammals:{h:'The first mammals, about 200 million years ago',t:'Early mammals were small, furry and probably active at night, living alongside the dinosaurs.',odd:'Many of them were about the size of a shrew.',w:'Evolution of mammals'},
 s_upright:{h:'Lucy, about 3.2 million years ago',t:'Lucy is a famous skeleton of Australopithecus afarensis found in Ethiopia. She walked upright but could still climb trees.',odd:'She was named after a Beatles song that was playing at the dig camp.',w:'Lucy (Australopithecus)'},
 s_erectus:{h:'Homo erectus left Africa about 1.8 million years ago',t:'The oldest fossils outside Africa come from Dmanisi in Georgia, about 1.8 million years old: several skulls found together, small-brained and very different from each other. Homo erectus made big teardrop-shaped hand axes, and may have been the first to use fire.',odd:'Homo erectus survived for well over a million years, much longer than our species so far.',w:'Homo erectus'},
 s_spear:{h:'The Schöningen spears, hundreds of thousands of years old',t:'They were found between 1994 and 1998 in an open coal mine at Schöningen, and are about 300,000 years old. Before that, many experts thought early humans mostly scavenged. The spears showed they planned hunts of big, fast animals.',odd:'They were balanced so well that copies fly like modern javelins.',w:'Schöningen spears'},
 s_art:{h:'The oldest known cave painting, about 45,000 years ago',t:'A painting of a warty pig in a cave on Sulawesi, Indonesia, is one of the oldest known artworks of an animal.',odd:'Hand stencils were made by blowing paint around a hand pressed to the wall.',w:'Leang Tedongnge'}
});

/* ---------- firsts: how getting around, healing, learning, weapons and food change across the ages.
   m: [year it happened in our history, name, what it means]. A choice with pr moves that track one step ahead of our history
   (at most 2); a choice with pr that goes wrong sets it back one step. Being ahead gives +5% per step on related moments. */
const FIRSTS={
 move:{n:'Getting around',ic:'reach',subs:['Migration','Contact','Space','Discovery'],m:[
  [-3.2e6,'Walking upright','People walk on two legs across open grass.'],
  [-6.5e4,'Rafts','People paddle rafts across open sea.'],
  [-8000,'Dugout canoes','Canoes are carved from whole tree trunks.'],
  [-3500,'The wheel','Carts roll on solid wooden wheels.'],
  [-2000,'Riding horses','People ride horses and race chariots.'],
  [-1000,'Sailing ships','Ships with sails cross whole seas.'],
  [1100,'The compass','Sailors steer by a magnetic needle, even under clouds.'],
  [1825,'Steam trains','Steam trains carry people faster than any horse.'],
  [1886,'Cars','Motor cars rattle down the roads.'],
  [1903,'Planes','People fly.'],
  [1957,'Rockets','Rockets reach space.'],
  [1969,'The Moon','People have walked on the Moon.']]},
 heal:{n:'Healing',ic:'health',subs:['Disease'],m:[
  [-1.8e6,'Caring for the sick','People feed and look after the sick and the old.'],
  [-5e4,'Healing plants','People chew bitter plants to treat illness.'],
  [-7000,'Skull drilling','Healers drill holes in skulls and teeth, and some patients live.'],
  [-1600,'Written medicine','Doctors write down how to treat wounds.'],
  [-400,'Looking for causes','Doctors look for natural causes of illness instead of curses.'],
  [805,'Hospitals','Hospitals take in anyone who is sick.'],
  [1796,'Vaccines','A vaccine protects people from smallpox.'],
  [1846,'Sleeping through surgery','Patients are put to sleep for operations.'],
  [1867,'Clean surgery','Surgeons clean hands and tools to stop infection.'],
  [1928,'Antibiotics','Penicillin cures infections that used to kill.'],
  [1980,'Smallpox gone','Smallpox is wiped out across the world.'],
  [2020,'Vaccines in a year','A vaccine for a brand-new disease is made within a year.']]},
 learn:{n:'Learning',ic:'wisdom',subs:['Knowledge','Invention'],m:[
  [-2.6e6,'Showing how','Adults show children how to make tools.'],
  [-4.4e4,'Counting and cave art','People count on notched bones and paint on cave walls.'],
  [-3200,'Writing','People write things down.'],
  [-1050,'The alphabet','A short alphabet that anyone can learn.'],
  [-285,'Great libraries','A library tries to collect every book in the known world.'],
  [427,'Universities','Students travel far to study at great universities.'],
  [1450,'Printed books','Printed books spread ideas cheaply.'],
  [1870,'School for every child','In many countries every child must go to school.'],
  [1989,'The web','Anyone can read almost anything, instantly.'],
  [2023,'Talking machines','Machines answer questions in plain words.']]},
 arms:{n:'Weapons',ic:'swords',subs:['War','Conflict','Empire','Uprising'],m:[
  [-2.6e6,'Sharp stones','People cut and fight with sharp stone flakes.'],
  [-4e5,'Spears','People hunt with wooden spears.'],
  [-6.4e4,'Bows and arrows','People hunt and fight with bows.'],
  [-3300,'Bronze blades','Swords and axes are cast in bronze.'],
  [-1200,'Iron weapons','Iron swords: cheaper, and soon everywhere.'],
  [1000,'Gunpowder','Gunpowder fire arrows and bombs.'],
  [1350,'Cannons','Cannons knock down castle walls.'],
  [1884,'Machine guns','One gun fires hundreds of shots a minute.'],
  [1945,'Atomic bombs','One bomb can destroy a city.'],
  [1959,'Missiles','Missiles can hit any city on Earth within half an hour.']]},
 food:{n:'Food',ic:'wealth',subs:['Famine','Power','Money'],m:[
  [-2.6e6,'Scavenging','People eat roots, fruit and meat scraped from bones.'],
  [-1e6,'Cooking','Food is cooked over fire.'],
  [-3e4,'Flour','People grind wild seeds into flour.'],
  [-9500,'Farming','People grow wheat, barley and lentils.'],
  [-6000,'Watering the fields','Canals carry river water to the fields.'],
  [-4000,'The plough','Oxen pull ploughs through the fields.'],
  [1550,'Food from across the ocean','Potatoes, maize and tomatoes cross the oceans.'],
  [1810,'Tinned food','Food is sealed in tins and keeps for years.'],
  [1913,'Fertiliser from the air','Fertiliser made from air feeds billions.'],
  [1965,'Bigger harvests','New kinds of wheat and rice double the harvests.']]}
};
/* existing moments whose choices move a first ahead: id -> one entry per choice */
const PRG={fire:[{food:1},{learn:1}],farm:[{food:1},{food:1}],writing:[{learn:1},{learn:1}],bronze:[{arms:1},{}],alexandria:[{learn:1},{}],heron:[{move:1},{}],
 silk:[{move:1},{}],zhenghe:[{move:1},{}],press:[{learn:1},{learn:1}],columbus:[{},{move:1},{}],plague:[{heal:1},{}],steam:[{move:1},{}],haber:[{food:1},{}],
 fleming:[{heal:1},{heal:1}],bomb:[{arms:1},{}],moon:[{move:1},{}],web:[{learn:1},{learn:1}],flu1918:[{heal:1},{}],covid:[{heal:1},{}]};

/* ---------- the world right now: numbers, what people eat and do, and odd habits, for any year ----------
   Number series are [year, value]; values between two years are blended. People and how long they live
   shift with your stats, so your timeline can differ from ours (shown as "ours: ..."). */
const WNUM={
 people:[[-3.2e6,0],[-2.6e6,20000],[-1.8e6,100000],[-3e5,300000],[-7e4,100000],[-4e4,1000000],[-1e4,4000000],[-5000,5000000],[-3000,14000000],[-1000,50000000],[1,200000000],[1000,300000000],[1340,450000000],[1351,350000000],[1500,460000000],[1700,600000000],[1800,1000000000],[1900,1600000000],[1950,2500000000],[2000,6100000000],[2026,8200000000]],
 life:[[-2.6e6,20],[-3e5,30],[-1e4,30],[-7000,25],[-1000,26],[1,25],[1500,30],[1800,29],[1900,32],[1950,46],[2000,67],[2026,73]],
 city:[[-7000,7000],[-3000,40000],[-600,200000],[1,1000000],[500,400000],[1000,450000],[1200,1000000],[1500,670000],[1800,1100000],[1825,1300000],[1900,6500000],[1950,12000000],[2026,37000000]]
};
const WCITY=[[-7000,'Çatalhöyük'],[-3000,'Uruk'],[-600,'Babylon'],[1,'Rome'],[500,'Constantinople'],[1000,'Córdoba'],[1200,'Hangzhou'],[1500,'Beijing'],[1825,'London'],[1950,'New York'],[2000,'Tokyo']];
/* periods: from year y onward. nums: extra fixed numbers. eat / days: one line each. q: odd habits (true in our history). */
const WORLD=[
 {y:-4.1e9,n:'A young, wild Earth',nums:[['Living things','Not yet. Then single cells, in the sea only.'],['Air','No oxygen to breathe'],['A day lasts','well under 18 hours']],eat:'Cells feed on chemicals from hot vents.',days:'No days of anyone’s. Just tides, storms and volcanoes.',q:['The Moon looks far bigger in the sky than it ever will again.','There is no life on land at all, only bare rock.']},
 {y:-2.4e9,n:'Oxygen fills the air',nums:[['Living things','Single cells, and later simple seaweeds'],['Air','A little oxygen, slowly building'],['A day lasts','about 18 hours, a billion years from now']],eat:'Green slime feeds on sunlight.',days:'Slime mats grow in the shallows, layer on layer.',q:['Oxygen rusts the iron in the seas, painting red stripes in the rocks.','The land is still bare rock.']},
 {y:-5.4e8,n:'Animals fill the sea',nums:[['Living things','Animals with eyes, shells and legs, but only in the sea'],['A day lasts','about 21 hours'],['Biggest animal','Anomalocaris, a hunter about a metre long']],eat:'Hunters eat filter-feeders; filter-feeders eat the drifting slime.',days:'Everything is busy not being eaten.',q:['Some animals have five eyes.','Nothing lives on land yet.']},
 {y:-4.2e8,n:'Life moves onto land',nums:[['Living things','Fish with jaws in the sea; plants, then forests and insects on land'],['A day lasts','about 22 hours'],['Air','More oxygen than today, later in this age']],eat:'Insects eat plants; the first four-legged animals eat insects.',days:'Giant insects buzz through swampy forests.',q:['Dragonfly-like insects grow as wide as a hawk.','Dead trees pile up in the swamps faster than they rot. Much of our coal comes from them.']},
 {y:-2.52e8,n:'The age of dinosaurs',nums:[['Living things','Dinosaurs on land, giant reptiles in the sea, the first birds and mammals'],['A day lasts','about 23 and a half hours'],['Biggest animal','Long-necked dinosaurs of 70 tonnes']],eat:'Plant-eaters strip the treetops; hunters eat the plant-eaters.',days:'The giants rule the day; small furry mammals come out at night.',q:['There is no grass for most of this age.','All the continents start out joined as one, called Pangaea.']},
 {y:-6.6e7,n:'After the asteroid',nums:[['Living things','Mammals and birds take over the empty world'],['Biggest land animal','Paraceratherium, a hornless rhino 5 metres tall'],['Humans','not yet']],eat:'Mammals eat everything the dinosaurs left behind.',days:'Grass spreads, and with it grazing herds.',q:['Whales’ ancestors walk on land on four legs.','Apes appear in Africa and Asia.']},
 {y:-3.3e6,n:'The first humans',nums:[['Kinds of human','several'],['Biggest land animal','Elephants and mammoths']],eat:'Roots, fruit, nuts, and meat scraped from what big cats leave behind.',days:'Small bands walk all day looking for food and water, and sleep close together.',q:['Several kinds of human live at the same time.','As far as we know, nobody wears clothes yet.']},
 {y:-3e5,n:'People like us',nums:[['Kinds of human','several: us, Neanderthals, Denisovans and more'],['Biggest land animal','Mammoths, giant sloths, cave bears']],eat:'Hunted meat, fish, shellfish, nuts, roots and berries, often cooked.',days:'Hunting, gathering, making tools, telling stories by the fire.',q:['People wear shell beads and paint their bodies with red ochre.','Flutes are carved from bird bones and mammoth ivory.']},
 {y:-1e4,n:'The first farms',nums:[['Kinds of human','one: us']],eat:'Porridge and flatbread from wheat and barley, lentils, goat and sheep.',days:'Planting, weeding, herding, grinding grain. Farmers work longer hours than hunters did.',q:['In Çatalhöyük houses have no doors: people climb in through a hole in the roof.','People bury their dead under the floor of the house.']},
 {y:-3200,n:'The ancient world',nums:[],eat:'Bread, beer, onions, lentils and fish. Rich Romans love a fish sauce called garum.',days:'Most people farm. Some are scribes, soldiers, potters, priests, traders, or slaves.',q:['Egyptian pyramid workers are paid partly in bread and beer.','Roman laundries clean clothes with urine.']},
 {y:476,n:'The Middle Ages',nums:[],eat:'Bread, pottage (a thick vegetable stew), ale, cheese, and meat on feast days.',days:'Nine in ten people farm. Bells and the sun tell the time.',q:['Many people sleep in two shifts, with an hour awake in the middle of the night.','In parts of Europe animals are put on trial in court, pigs most of all.']},
 {y:1500,n:'Ships cross every ocean',nums:[],eat:'Bread and porridge, and now potatoes, maize, tomatoes and chocolate from the Americas.',days:'Most people still farm, but towns grow, and coffee houses fill with talk.',q:['In 1637 a single tulip bulb in Holland sells for more than a house.','London coffee houses are called “penny universities”: a penny buys coffee and the news.']},
 {y:1769,n:'The age of machines',nums:[],eat:'White bread, tea with sugar, and later tinned meat.',days:'Long shifts in factories and mines, often for children too.',q:['Ice is cut from lakes in Massachusetts and shipped all the way to India.','Railways force towns to set their clocks to the same time.']},
 {y:1914,n:'World wars and the Cold War',nums:[],eat:'Rationed food in the wars, then tinned food, frozen dinners and fizzy drinks.',days:'Factories, offices, radio, then television in the evenings.',q:['School children practise hiding under their desks in case of an atomic bomb.','In 1950s America you can buy a toy chemistry set with real uranium in it.']},
 {y:1991,n:'The connected world',nums:[],eat:'Rice for more than half the world, wheat, maize, and food shipped from everywhere.',days:'Most people now live in cities. Many work at screens.',q:['There are more mobile phones than people.','People spend about six and a half hours a day online.']},
 {y:2027,n:'Your future',nums:[],eat:'Whatever your timeline grows.',days:'Nobody has lived this yet. It is shaped only by your choices.',q:[]}
];
/* odd habits that only exist because of choices in your timeline */
const WQUIRK={'Dinosaurs survived':'Small feathered dinosaurs still hunt in the forests.','Tame dinosaurs':'Children ride tame feathered dinosaurs to the river.','Five-eyed animals':'Some animals look at you with five eyes.','Neanderthals survived':'Neanderthals live in the next valley, and trade with you.','Denisovans survived':'Denisovans still live in the mountains of Asia.','Roman steam':'Steam engines hiss in Roman workshops.','Rome never fell':'Rome still stands, and still rules.','Latin everywhere':'Half the world speaks Latin.','Library saved':'The Library of Alexandria still lends books.','Ming fleet sails on':'Chinese towns line the coast of California.','No Great War':'There was never a world war.','Early climate action':'The air is cleaner than in our world.'};
/* mark the old early moments that are now shuffled into the pool */
Object.entries(POOLS).forEach(([k,p])=>p.ids.forEach(id=>{const e=EV.find(x=>x.id===id);if(e)e.pool=k}));
