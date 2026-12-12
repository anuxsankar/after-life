/* After Life data: Stats, strategies, the survival ladder, eras and era colours.
   Plain content. Edit freely; game logic lives in js/. All numbers are placeholders. */
/* ---------- stats, strategies, ladder (all numbers are placeholders) ---------- */
const STATS=['life','peace','tech','fair','reach','wealth','people','trust','health','unity','wisdom'];
const SN={life:'Life',peace:'Peace',tech:'Tech',fair:'Fairness',reach:'Reach',wealth:'Wealth',people:'People',trust:'Trust',health:'Health',unity:'Unity',wisdom:'Wisdom'};
const SD={life:'How alive the planet is: forests, oceans, animals.',peace:'How few wars there are.',tech:'What people know how to build.',fair:'How evenly things are shared.',reach:'The drive to explore and leave home.',wealth:'Spare food and money. Low means famine.',people:'How many humans there are.',trust:'How much people believe each other and their leaders.',health:'How well people resist disease.',unity:'Whether humans feel like one people or many rival tribes.',wisdom:'Knowing when not to use what you have built.'};
const ZERO={life:'Life ran out. The planet could not hold them any more.',peace:'Peace ran out. The wars never stopped, and nothing was left to fight over.',tech:'Tech ran out. People forgot how to make things, and slowly faded.',fair:'Fairness ran out. The few at the top let everyone else fall, and then fell too.',reach:'Reach ran out. Nobody tried to explore again, and humanity never left home.',wealth:'Wealth ran out. The famines came and did not stop.',people:'People ran out. Too few were left to carry on.',trust:'Trust ran out. Nobody believed anyone, and everything that needs cooperation fell apart.',health:'Health ran out. A sickness came that nobody could fight.',unity:'Unity ran out. Humanity split into tribes that destroyed each other.',wisdom:'Wisdom ran out. People built things they could not control.'};
const STRATS=[
 {id:'builder',st:{tech:7},n:'Builder',d:'Race ahead with inventions and hope nothing blows up.',stats:['tech','wealth','reach','people','peace'],up:['Invention','Discovery'],down:['War'],rule:'Inventions and discoveries are more likely to work, and each one that works adds 1 extra Tech. Stopping wars is a little harder.'},
 {id:'peace',st:{peace:7},n:'Peacekeeper',d:'Slow and safe, with a risk of standing still.',stats:['peace','unity','trust','fair','life'],up:['War','Empire','Uprising'],down:['Invention'],rule:'When a choice goes wrong, each stat loses at most 1 point. Ending wars and handling empires is easier. Inventions are a little harder.'},
 {id:'gardener',st:{life:7},n:'Gardener',d:'Protect the living world and the people in it.',stats:['life','health','people','peace','wisdom'],up:['Nature','Disease','Famine','Disaster'],down:[],drift:-10,rule:'Every disaster hits 1 point softer. Nature, sickness and famine are easier. You start with 10 less energy.'},
 {id:'greedy',st:{wealth:7},n:'Greedy',d:'Get rich fast and let others pay for it.',stats:['wealth','tech','fair','peace','reach'],up:['Empire','Money'],down:[],rule:'Every win makes you a little richer, and a third of the time a little less fair. You can pay 1 Wealth for a better chance on any choice.'},
 {id:'kind',st:{fair:7},n:'Kind',d:'Look after everyone, even if progress is slower.',stats:['fair','trust','unity','health','tech'],up:['Contact','Migration','Disease'],down:['Invention'],rule:'Once per run, when one of your five things would hit zero, people pull together and save it at 1. Meeting strangers, moving to new lands and fighting sickness are easier.'},
 {id:'gambler',n:'Gambler',d:'Big wins, big risks.',stats:['life','peace','tech','wealth','reach'],up:[],down:[],lock:'Get humanity as far as Industry once',need:5,rule:'When a choice works, its biggest effect gets 1 extra point. But choices go wrong twice as often.'},
 {id:'watcher',st:{wisdom:6},n:'Watcher',d:'Plans far ahead, weaker in the moment.',stats:['life','peace','tech','wisdom','reach'],up:[],down:[],base:4,drift:20,lock:'Get humanity to the present once',need:7,rule:'You see one extra place to jump to each time and start with more energy for jumping through time, but everything starts a little weaker.'}
];
const LADDER=[
 {n:'Life survives the early Earth',y:-6.5e7},
 {n:'Fire and tools',y:-1.5e6},
 {n:'Farming',y:-9500},
 {n:'Writing and cities',y:-3200},
 {n:'Industry',y:1769},
 {n:'The atomic age survived',y:1984},
 {n:'The present',y:2026},
 {n:'Powering the whole planet',y:Infinity,type:'Type I'},
 {n:'Harnessing the whole sun',y:Infinity,type:'Type II'},
 {n:'Across the galaxy',y:Infinity,type:'Type III'}
];
const ERAS=['Early life','First humans','First farms','Ancient world','Middle Ages','Industrial age','Cold War and after','The Present','Near future','AI age','Space age','Beyond humans','Far future'];
const WT={small:['dot','Small moment'],turn:['big','Big moment'],calamity:['storm','Disaster: you can only soften it'],filter:['danger','Could end humanity']};
const ASIDES=['It has seen this before. It does not remember where.','It has made this choice before.','It counts something. The count is wrong.','The moment holds still a little too long.','It is not sure it was here first.','It notices rain that should not have fallen yet.','It leaves no footprints. Something else does.','Something shifts when it arrives.'];
const REL={life:['health','people','wisdom','peace'],health:['life','people','wealth'],people:['life','health','wealth'],peace:['unity','trust','wisdom'],unity:['peace','trust','fair'],trust:['unity','fair','peace'],fair:['trust','unity','peace'],tech:['wealth','wisdom','reach'],wealth:['tech','people','fair'],reach:['tech','wealth','people'],wisdom:['peace','tech','life']};
const FV={life:'caring for nature',peace:'keeping the peace',tech:'inventing',fair:'sharing fairly',reach:'exploring',wealth:'getting rich',people:'raising families',trust:'building trust',health:'healing the sick',unity:'pulling together',wisdom:'learning'};
const ACC={'Early life':'#7fe0d4','First humans':'#ff8a1f','First farms':'#b7d66b','Ancient world':'#f1c27a','Middle Ages':'#c9a2ff','Industrial age':'#e9d24a','Cold War and after':'#8fd0ff','The Present':'#f4f1ea','Near future':'#5ce0a0','AI age':'#ff7ad9','Space age':'#cfd8ff','Beyond humans':'#b4f06a','Far future':'#ffb3c7'};
/* ---------- harder levels ---------- */
const LEVELS=[{n:'Normal',t:'The game as it is.'},{n:'Hard',t:'Every choice is 5% less likely to work.'},{n:'Very hard',t:'Also: you start with 15 less energy, and disasters you skip hit 1 harder.'},{n:'Brutal',t:'Also: every stat starts at 3.'}];
const SCOL={life:'#7fe0d4',peace:'#9fd3ff',tech:'#e9d24a',fair:'#f1c27a',reach:'#cfd8ff',wealth:'#ffb347',people:'#f0a6ff',trust:'#b8f28a',health:'#ff9a8a',unity:'#8ae0b0',wisdom:'#c3a6ff'};
const ERAP={'Early life':'the early Earth','First humans':'the time of the first humans','First farms':'the first farming days','Ancient world':'the ancient world','Middle Ages':'the Middle Ages','Industrial age':'the industrial age','Cold War and after':'the Cold War years','The Present':'the present','Near future':'the near future','AI age':'the AI age','Space age':'the space age','Beyond humans':'the age beyond humans','Far future':'the far future'};
