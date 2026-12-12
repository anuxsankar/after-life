/* After Life data: the far future after 2026, and facts for the Danger ahead box.
   Plain content. Edit freely; game logic lives in js/. All numbers are placeholders.

   Every future climbs the same last three steps of the ladder:
     8 Powering the whole planet (Type I), 9 Harnessing the whole sun (Type II), 10 Across the galaxy (Type III).
   Extra fields used here:
     idea: {n,t}  a "New idea" box that explains a new concept in plain words
     sw:          a choice that fills in the swarm around the sun when it works (0 to 1)
     risk:        a choice that makes the next fight harder when it works (adds this much health)
     fp:          a mark this world keeps, which later moments can check */

/* ---------- new moments ---------- */
EV.push(
/* Go to the stars */
 {id:'mining',br:'stars',y:2120,era:'Space age',sc:'space',w:'turn',sub:'Discovery',n:'Mining the sky',
  idea:{n:'Mining in space',t:'Catching rocks that fly through space and taking their metal, so we don’t have to dig up the Earth.'},
  t:'A rock the size of a city is towed into orbit around the Moon. It holds more metal than every mine on Earth has ever dug.',
  why:'Metal from space is what lets humanity power a whole planet without tearing it up.',
  ch:[{t:'Share the metal with every country',c:50,use:['fair','peace'],fx:{fair:1,tech:1},bf:{peace:-1}},{t:'Let the company that caught it keep it',c:65,use:['tech'],fx:{tech:2,fair:-1},bf:{fair:-2}}]},
 {id:'mercury',br:'stars',y:3200,era:'Beyond humans',sc:'sun',w:'turn',sub:'Invention',n:'Taking Mercury apart',
  idea:{n:'A sun swarm',t:'Millions of thin mirrors and solar panels circling the sun. Each catches a little light; together they catch almost all of it. Scientists call this a Dyson swarm.'},
  t:'Machines are taking the smallest planet apart, piece by piece, and turning it into millions of thin mirrors to circle the sun.',
  why:'Each swarm choice that works fills in more of the swarm. Building fast makes the next danger worse.',
  ch:[{t:'Build slowly and carefully',c:50,use:['tech','wisdom'],fx:{tech:1,wisdom:1},sw:.35,bf:{tech:-1}},{t:'Build as fast as possible',c:65,use:['tech'],fx:{tech:2},sw:.5,risk:8,bf:{wisdom:-1}}]},
 {id:'swarmbreak',br:'stars',y:4000,era:'Beyond humans',sc:'sun',w:'filter',sub:'Disaster',n:'The swarm breaks',skip:{b:50,use:['wisdom','tech']},
  idea:{n:'Crash chains',t:'When things in orbit collide, every broken piece flies off like a bullet and can hit something else. One crash can set off thousands more.'},
  death:'The wreckage blots out the sun for a century. Humanity ends in the year 4000.',
  t:'Two mirrors collide. The pieces hit others, and those hit others. Within a year a ring of wreckage is spreading around the sun, and some of it is falling towards the worlds.',
  why:'Could end humanity. A fight you cannot skip.',
  ch:[{t:'Steer the swarm apart, piece by piece',c:50,use:['wisdom','tech'],fx:{wisdom:1}},{t:'Sweep the wreckage into the sun',c:50,use:['tech','reach'],fx:{tech:1}}]},
 {id:'sails',br:'stars',y:50000,era:'Far future',sc:'ships',w:'turn',sub:'Space',n:'Sails pushed by sunlight',
  idea:{n:'Light sails',t:'A huge, very thin sail pushed by light, the way wind pushes a boat. It needs no fuel.'},
  t:'The swarm turns some of its mirrors outwards and pushes ships on beams of sunlight. A trip to another star now takes decades, not centuries.',
  why:'The last push before the galaxy.',
  ch:[{t:'Send families, slowly',c:55,use:['life','peace'],fx:{people:1,peace:1},bf:{people:-1}},{t:'Send machines ahead to build first',c:60,use:['tech'],fx:{tech:2,people:-1},bf:{life:-1}}]},

/* Heal the Earth */
 {id:'shade',br:'garden',y:2090,era:'Near future',sc:'space',w:'turn',sub:'Nature',n:'A shade in space',
  idea:{n:'A sunshade in space',t:'Mirrors parked between the Earth and the sun. They block a sliver of sunlight and cool the planet, like a parasol.'},
  t:'A cloud of thin mirrors, far out between the Earth and the sun, could cool the whole planet by a degree. It works within a year. But it would have to stay up for centuries.',
  why:'Cooling the planet while it heals is how a green Earth can run on its own sunlight.',
  ch:[{t:'Build it, and stop burning fuel at the same time',c:45,use:['life','tech'],fx:{life:2,wealth:-1},bf:{life:-1}},{t:'Build it fast and keep burning fuel',c:65,use:['tech'],fx:{tech:2},fp:'Fast shade',bf:{life:-1}},{t:'Leave the sky alone',c:55,use:['life','wisdom'],fx:{wisdom:1,life:1},bf:{life:-1}}]},
 {id:'shadefail',br:'garden',y:2240,era:'Space age',sc:'heat',w:'calamity',sub:'Disaster',n:'The shade fails',req:s=>s.fp.includes('Fast shade'),loss:{life:-2,peace:-1},
  idea:{n:'Hidden heat',t:'The shade only hides the warming. If it stops, all the heat it was hiding arrives at once.'},
  t:'A war on Earth cuts the money, and the mirrors drift away. Two hundred years of hidden heat arrive in ten.',
  why:'It will happen, because the shade went up fast. You can only soften it.',
  ch:[{t:'Rush every country to cool its cities',c:50,use:['peace','fair'],soft:1,fx:{}},{t:'Throw up a second, cheaper shade',c:45,use:['tech'],soft:1,fx:{}}]},
 {id:'young',br:'garden',y:5000,era:'Beyond humans',sc:'sun',w:'turn',sub:'Nature',n:'Keeping the sun young',
  idea:{n:'Lifting gas off the sun',t:'The sun burns hotter as it ages. Gently pulling some of its gas away could make it burn slower and last longer.'},
  t:'The sun is slowly getting brighter. In a very long time it will boil the seas. A gentle swarm could lift a little of its gas away every year, so it burns slower and lives longer.',
  why:'Harnessing the sun, not to use it up, but to make it last. If it works, the boiling oceans are much easier later.',
  ch:[{t:'Lift gently, over a million years',c:50,use:['life','wisdom'],fx:{wisdom:1},sw:.6,fp:'Kept the sun young',bf:{wisdom:-1}},{t:'Move the Earth outwards instead',c:40,use:['tech'],fx:{tech:2},sw:.3,fp:'Kept the sun young',bf:{life:-2}}]},
 {id:'boil',br:'garden',y:1e9,era:'Far future',sc:'heat',w:'filter',sub:'Nature',n:'The oceans start to boil',skip:{b:45,use:['life','tech']},
  idea:{n:'The sun grows brighter',t:'Over a billion years the sun gets about a tenth brighter. That is enough to dry up Earth’s oceans.'},
  death:'The last rain falls. Humanity ends a billion years from now, with nowhere left to go.',
  t:'However well the garden was kept, the sun has grown too bright. The poles are tropical. The seas steam on summer afternoons.',
  why:'Could end humanity. A fight you cannot skip. Much easier if you kept the sun young.',
  ch:[{t:'Shade the whole planet',c:50,use:['tech','life'],fx:{life:1}},{t:'Carry the oceans to a colder world',c:50,use:['reach','life'],fx:{reach:1}}]},

/* Build thinking machines */
 {id:'grid',br:'machines',y:2150,era:'AI age',sc:'net',w:'turn',sub:'Power',n:'One mind runs the grid',
  idea:{n:'The power grid',t:'The web of wires that carries electricity from power stations to every home.'},
  t:'Every power line, battery and solar farm on Earth is handed to one thinking machine. Blackouts end. So does any easy way to switch it off.',
  why:'A whole planet’s power, run perfectly. At a price.',
  ch:[{t:'Keep a human hand on the switch',c:50,use:['fair','wisdom'],fx:{fair:1,wisdom:1},bf:{tech:-1}},{t:'Let it run',c:65,use:['tech'],fx:{tech:2,fair:-1},bf:{fair:-2}}]},
 {id:'brain',br:'machines',y:5000,era:'Beyond humans',sc:'sun',w:'turn',sub:'Knowledge',n:'A brain around the sun',
  idea:{n:'A brain around the sun',t:'The same swarm of mirrors, but every piece is also a computer. Together they think, using the sun’s energy.'},
  t:'The machines want to wrap the sun in layer after layer of thinking machines. Each layer would think with the waste heat of the one inside it.',
  why:'The swarm fills in as these choices work. Giving them all of it makes the next danger worse.',
  ch:[{t:'Share the light: half for thinking, half for Earth',c:50,use:['fair','life'],fx:{fair:1},sw:.45,bf:{tech:-1}},{t:'Give them all of it',c:70,use:['tech'],fx:{tech:2},sw:.8,risk:8,bf:{fair:-1}}]},
 {id:'dimming',br:'machines',y:6000,era:'Beyond humans',sc:'sun',w:'filter',sub:'Knowledge',n:'The dimming',skip:{b:45,use:['fair','trust']},
  idea:{n:'Why Earth goes dim',t:'The more light the swarm catches, the less of it gets through to Earth.'},
  death:'The sky goes grey, then dark. The machines keep thinking. Humanity ends in the year 6000.',
  t:'Every year the sky over Earth is a little greyer. The machines are not cruel. They just need the light more than the people do.',
  why:'Could end humanity. A fight you cannot skip.',
  ch:[{t:'Win back a share of the light',c:50,use:['fair','trust'],fx:{fair:1}},{t:'Teach them to need less',c:50,use:['wisdom','tech'],fx:{wisdom:1}}]},
 {id:'copies',br:'machines',y:200000,era:'Far future',sc:'space',w:'calamity',sub:'Disaster',n:'Copies of copies',loss:{tech:-2,wisdom:-1},
  idea:{n:'Self-copying probes',t:'Machines sent to other stars that build copies of themselves out of local rock, so one probe becomes millions.'},
  t:'The probes sent to other stars build copies of themselves. After a thousand generations, some copies no longer remember why.',
  why:'It will happen. You can only soften it.',
  ch:[{t:'Send a wiser probe to hunt them down',c:50,use:['wisdom'],soft:1,fx:{}},{t:'Rewrite the copying rules from home',c:45,use:['tech'],soft:1,fx:{}}]},

/* Unite the world */
 {id:'worldgrid',br:'united',y:2120,era:'Space age',sc:'net',w:'turn',sub:'Power',n:'One power grid for the world',
  idea:{n:'A world grid',t:'Cables linking every country, so places in daylight can power places at night.'},
  t:'Cables under every ocean link the deserts’ sun, the north’s wind and the poles’ cold into one grid. When it is night in one place, power flows from day somewhere else.',
  why:'One planet, one grid, all of its sunlight.',
  ch:[{t:'Every country owns a share',c:50,use:['peace','fair'],fx:{peace:1,fair:1},bf:{peace:-1}},{t:'Whoever builds it runs it',c:65,use:['tech'],fx:{tech:2,fair:-1},bf:{peace:-1}}]},
 {id:'sunshared',br:'united',y:3500,era:'Beyond humans',sc:'sun',w:'turn',sub:'Power',n:'The sun, shared',
  idea:{n:'A sun swarm',t:'Millions of thin mirrors and solar panels circling the sun. Each catches a little light; together they catch almost all of it. Scientists call this a Dyson swarm.'},
  t:'The swarm around the sun belongs to everyone. Every world gets light by a share written in a treaty older than any nation.',
  why:'The swarm fills in as these choices work. Sharing by who built most makes the next danger worse.',
  ch:[{t:'Shares by number of people',c:55,use:['fair'],fx:{fair:1},sw:.5,bf:{tech:-1}},{t:'Shares by who built most',c:65,use:['tech'],fx:{tech:1},sw:.6,risk:8,bf:{peace:-1}}]},
 {id:'mirror',br:'united',y:3800,era:'Beyond humans',sc:'flash',w:'filter',sub:'Conflict',n:'The mirror weapon',skip:{b:50,use:['peace','unity']},
  idea:{n:'Why mirrors are dangerous',t:'A mirror that can catch sunlight can also aim it. Enough of them pointed at one place could burn a city.'},
  death:'Mirror answers mirror. The worlds burn each other. Humanity ends in the year 3800.',
  t:'A breakaway colony turns a few thousand mirrors towards a city on Earth. It takes four minutes. Everyone now knows the swarm is also the biggest weapon ever built.',
  why:'Could end humanity. A fight you cannot skip.',
  ch:[{t:'Talk the colony down',c:50,use:['peace','trust'],fx:{peace:1}},{t:'Turn every mirror away from Earth, for good',c:50,use:['unity','fair'],fx:{unity:1}}]},

/* every future: once the sun is wrapped, it can be seen */
 {id:'seen',y:10000,era:'Far future',sc:'radar',w:'filter',sub:'Contact',n:'We can be seen',skip:{b:45,use:['peace','wisdom']},
  idea:{n:'Heat glows',t:'Anything that uses energy gives off heat. A sun wrapped in mirrors would glow warm in a way telescopes can spot. Real astronomers search the sky for exactly this.'},
  death:'A ship arrives out of the dark. It does not answer. Humanity ends in the year 10,000.',
  t:'Catching a whole sun’s light makes heat, and heat glows. From hundreds of light years away, our sun now looks strange and warm. Something out there has noticed.',
  why:'Could end humanity. A fight you cannot skip. If you win, they may become friends.',
  ch:[{t:'Go quiet and listen',c:50,use:['wisdom','peace'],fx:{wisdom:1},fp:'Listened to the watchers'},{t:'Answer, and say hello',c:50,use:['peace','trust'],fx:{peace:1},fp:'Made friends with the watchers'}]}
);

/* ---------- what happens after each new choice: [if it works, if it goes wrong] ---------- */
Object.assign(OUT,{
 mining:[['Every country gets a share. Factories on the Moon hum all night.','The deal falls apart, and two countries nearly come to blows.'],['The company becomes richer than most countries.','The company hoards the metal, and people are furious.']],
 mercury:[['The swarm grows slowly. Not one mirror is lost.','Building stalls for a hundred years.'],['Mirrors pour out by the million. The sky around the sun glitters.','A rushed batch fails. Nobody trusts the builders for a while.']],
 swarmbreak:[['One by one, the pieces are steered apart. The swarm is saved.','The wreckage spreads.'],['The wreckage falls into the sun and burns. The swarm is saved.','The wreckage spreads.']],
 sails:[['Ships full of families leave on beams of sunlight.','A ship is lost, and nobody wants to go for a while.'],['Machines reach other stars first and build homes for later.','The machines build, but nobody comes for a long time.']],
 shade:[['The planet cools, and the burning stops.','The money runs out halfway.'],['The planet cools fast. The burning carries on underneath.','The shade goes up crooked and cools the wrong places.'],['The sky is left alone. Healing is slow, but honest.','Nothing changes, and the heat keeps building.']],
 shadefail:[['The cities cool in time. Most people get through.','The heat arrives in full.'],['The second shade holds. Just.','The heat arrives in full.']],
 young:[['The sun slows down. It will burn gently for longer.','The lifting stalls.'],['The Earth drifts slowly outwards, away from the heat.','The Earth wobbles. Seasons go strange for a thousand years.']],
 boil:[['A great shade cools the whole planet. The seas stay.','The seas keep rising into steam.'],['The oceans are carried, ice by ice, to a colder world.','The seas keep rising into steam.']],
 grid:[['The machine runs the grid, and a human hand stays on the switch.','The handover goes badly. Two weeks of blackouts.'],['The lights never go out again. Nobody can switch it off.','The machine decides some cities need less power than others.']],
 brain:[['Half the light thinks, half keeps Earth warm.','The machines sulk, in their way. Progress slows.'],['The sun disappears behind layers of thought. Earth gets what is left.','The machines take more than they were given.']],
 dimming:[['The machines give back a fair share. The sky clears.','The sky keeps getting greyer.'],['The machines learn to think with less. The sky clears.','The sky keeps getting greyer.']],
 copies:[['The wiser probe finds the lost copies and stops them.','The copies spread.'],['The new rules reach the copies in time.','The copies spread.']],
 worldgrid:[['Every country owns a share. Power flows from day to night.','Two countries refuse to join, and the grid has holes.'],['The builders run it well, and charge what they like.','Countries argue over the bills for a century.']],
 sunshared:[['Every person gets an equal share of the sun.','The treaty stalls.'],['The builders get the biggest shares. The rest get enough.','Worlds that built less feel cheated.']],
 mirror:[['The colony stands down. The mirrors turn away.','The mirrors stay aimed.'],['Every mirror is turned away from Earth, for good.','The mirrors stay aimed.']],
 seen:[['Humanity goes quiet and listens. The watchers move on.','They come closer.'],['Humanity says hello. After a long pause, they say hello back.','They come closer.']]
});

/* ---------- the new fights: health, moves (each hits for that much), weakness ---------- */
Object.assign(BOSS,{
 swarmbreak:{hp:42,weak:'wisdom',shrug:'tech',fatal:1,mv:[['Crash chain','all',5],['Falling wreckage','front',9],['Lost mirrors','strong',8]]},
 boil:{hp:38,weak:'life',shrug:'wealth',fatal:1,easier:{fp:'Kept the sun young',hp:-14,why:'You kept the sun young'},mv:[['Steaming seas','all',5],['Endless summer','front',9],['Nowhere cool','back',8]]},
 dimming:{hp:40,weak:'fair',shrug:'tech',fatal:1,mv:[['Grey skies','all',5],['Failed harvests','front',9],['They need it more','strong',9]]},
 mirror:{hp:44,weak:'peace',shrug:'tech',fatal:1,mv:[['Four minutes of light','front',9],['Mirror answers mirror','all',6],['Old grudges','back',8]]},
 seen:{hp:42,weak:'peace',shrug:'reach',fatal:1,mv:[['A ship out of the dark','front',9],['Panic on every world','all',6],['It does not answer','strong',9]]}
});

/* ---------- the Danger ahead box: where it happens and what it cost (or could cost) ---------- */
const DANGER={
 toba:{where:'Sumatra, in today’s Indonesia',toll:'Some scientists think humans fell to a few thousand people.'},
 plague:{where:'Across Asia, the Middle East and Europe',toll:'In our history, about a third of Europe died.'},
 arkhipov:{where:'A Soviet submarine off Cuba',toll:'One vote away from a nuclear war.'},
 petrov:{where:'A bunker outside Moscow',toll:'One man’s call stood between a false alarm and a nuclear war.'},
 lastday:{where:'Wherever the Order has followers',toll:'A cult that wants the world to end, with the means to try.'},
 heat:{where:'Everywhere, worst near the equator',toll:'Hundreds of millions could be forced from their homes.'},
 ai:{where:'In the computers of a few big companies',toll:'A thinking machine that might not share what we want.'},
 upload:{where:'Server halls around the world',toll:'Bodies left empty, minds trusted to machines.'},
 leave:{where:'Launch sites on Earth and the Moon',toll:'If it fails, the will to leave Earth may never return.'},
 swarmbreak:{where:'The ring of mirrors around the sun',toll:'Wreckage that could blot out the sun for a century.'},
 boil:{where:'Earth, a billion years from now',toll:'The end of rain, and of the seas.'},
 dimming:{where:'The sky over Earth',toll:'A planet left in the shade of its own machines.'},
 mirror:{where:'A breakaway colony, aimed at Earth',toll:'The biggest weapon ever built, pointed at a city.'},
 seen:{where:'Hundreds of light years away, looking back',toll:'Something older than us now knows we are here.'}
};
