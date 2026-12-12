/* After Life data: Cults, conspiracies, secret truths, 2026 facts, personalities and other flavour.
   Plain content. Edit freely; game logic lives in js/. All numbers are placeholders. */
/* ---------- Challenge Fate: rock, paper, scissors ---------- */
const HAND={rock:['    _______      ',"---'   ____)     ",'      (_____)    ','      (_____)    ','      (____)     ','---.__(___)      '],paper:['     _______     ',"---'    ____)____",'           ______)','          _______)','         _______) ','---.__________)  '],scissors:['    _______      ',"---'   ____)____ ",'          ______)','       __________)','      (____)     ','---.__(___)      ']};
/* Fate's hands face the other way */
const MIRC={'(':')',')':'(','/':'\\','\\':'/',"'":"'",'`':"'",'<':'>','>':'<'};
const HANDF=Object.fromEntries(Object.entries(HAND).map(([k,rows])=>{const w=Math.max(...rows.map(r=>r.length));return [k,rows.map(r=>[...r.padEnd(w)].reverse().map(c=>MIRC[c]||c).join(''))]}));
const HOW={rock:'Rock smashes scissors',paper:'Paper wraps rock',scissors:'Scissors cut paper'};
const BEATS={rock:'scissors',paper:'rock',scissors:'paper'};
const BEATEN={rock:'paper',paper:'scissors',scissors:'rock'};
/* ---------- cults ---------- */
const CULTS=[{n:'Fire Keepers',fp:'Joined: Fire Keepers',up:['Nature','Disaster','Invention']},{n:'Sun Kings',fp:'Joined: Sun Kings',up:['Empire','War','Money','Power']},{n:'Order of the Last Day',fp:'Joined: Order of the Last Day',up:['Disease','Famine','Uprising']},{n:'Church of the Machine',fp:'Joined: Church of the Machine',up:['Invention','Discovery','Contact','Knowledge']}];
/* ---------- conspiracies that came true here (for fun only) ---------- */
const CONSP=[['moonfake','The Moon landing','staged in a TV studio','real: 12 people walked there',()=>S.path.some(p=>p.id==='moon'&&p.o===2)||(curY()>=1969&&S.st.reach<=2)],
['atlantis','Atlantis','found under the sea off Spain','a story Plato made up',()=>S.fp.includes('Library saved')&&S.path.some(p=>p.id==='bronze')],
['nessie','The Loch Ness monster','real, and very shy','never found',()=>S.fp.includes('Dinosaurs survived')&&curY()>=2026],
['area51','Aliens at Area 51','officially confirmed','no evidence at all',()=>curY()>=1983&&S.st.trust<=2],
['birds','Birds','about a third are government drones','just birds',()=>curY()>=2026&&S.st.tech>=8],
['pyramids','Who built the pyramids','helpers from another star','Egyptian workers, with ramps',()=>S.fp.includes('Five-eyed animals')]];
const TRUTHS=[
['first','Life began more than once. Only one of the beginnings lasted.','Get past the first moment.',()=>S.done.length>0],
['death','Humanity has ended before. It will end again. Something always remembers.','Let humanity end.',()=>!!S.deathAt],
['toba','Once, one volcano nearly ended our kind. Only a few thousand people were left.','Lose humanity to Toba.',()=>S.deathAt==='toba'],
['dinos','The asteroid could have missed. Then the world would belong to feathers.','Spare the dinosaurs.',()=>has('Dinosaurs survived')],
['cousins','We were not always alone. There were other kinds of human, and we met them.','Keep our cousins alive.',()=>has('Neanderthals survived')||has('Denisovans survived')],
['rome','Every empire feels eternal. Every one has fallen. Almost.','Keep Rome standing.',()=>has('Rome never fell')],
['library','Some of what burned at Alexandria could have changed everything.','Save the library.',()=>has('Library saved')],
['heron','Rome had a working steam engine and used it as a toy.','Find the hidden history in the library.',()=>has('Roman steam')],
['ming','In 1433 China had the biggest fleet on Earth, and chose to stop sailing.','Keep the treasure fleet at sea.',()=>has('Ming fleet sails on')],
['cult','Every age has a cult that promises the end of the world. A few really try.','Back a cult.',()=>CULTS.some(c=>has(c.fp))],
['lastday','The world did not end in 1999. In one timeline, it nearly did.','Survive the last day.',()=>did('lastday')],
['upload','A copy of you is not you. The machines learned this late.','Survive the Church of the Machine.',()=>did('upload')],
['consp','In some worlds the wildest rumours turn out true. In ours, they mostly don’t.','See a conspiracy come true.',()=>conspNow().length>0],
['fate','Fate is not random. It answers your last move.','Beat Fate.',()=>!!S.beatFate],
['proxima','Proxima Centauri b is the closest world, and the angriest sun.','Reach Proxima Centauri b.',()=>has('Dest: Proxima Centauri b')&&S.ended],
['trappist','On TRAPPIST-1e, it is always evening.','Reach TRAPPIST-1e.',()=>has('Dest: TRAPPIST-1e')&&S.ended],
['kepler','Kepler-452b made humans short, strong and far from home.','Reach Kepler-452b.',()=>has('Dest: Kepler-452b')&&S.ended],
['e_stars','The galaxy can be crossed. It takes a million years and a lot of patience.','Find the stars ending.',()=>S.ended&&S.galaxy&&S.branch==='stars'],
['e_garden','Some futures end in grass. Those are the good ones.','Find the green Earth ending.',()=>S.ended&&S.galaxy&&S.branch==='garden'],
['e_machines','Minds smarter than ours can still be kind, if we teach them first.','Find the world of minds ending.',()=>S.ended&&S.galaxy&&S.branch==='machines'],
['e_united','Peace is possible. It just has to be chosen again every day.','Find the one people ending.',()=>S.ended&&S.galaxy&&S.branch==='united'],
['self','It is not as formless as it thinks. It has a character.','Reach any ending.',()=>S.ended||!!S.deathAt],
['plague','Every century has its plague. The ones shared out fairly end faster.','Soften a pandemic.',()=>['flu1918','covid','plague'].some(id=>S.path.some(p=>p.id===id&&p.o===0))],
['climate','The warning came in 1958. It could have been heeded.','Act on the first carbon warning.',()=>has('Early climate action')],
['fermi1','Where is everyone? Most worlds end themselves before they ever leave home.','Ask the visitors the big question.',()=>has('Asked the Fermi question')&&S.path.some(p=>p.id==='visitors'&&p.o===0)],
['fermi2','Where is everyone? They were here all along, waiting for someone to say hello first.','Welcome the visitors.',()=>has('Aliens welcomed')&&S.path.some(p=>p.id==='visitors'&&p.o===0)],
['fermi3','Where is everyone? Hiding. Everyone is hiding. That is the answer to the silence.','Hide from the visitors.',()=>has('Hid from the visitors')&&S.path.some(p=>p.id==='visitors'&&p.o===0)],
['oracle','The Oracle is right about half the time. So is everyone.','Win a bet on a prophecy.',()=>!!S.oracleWon]];
const ORACLE=[' .-""-. ','/  __  \\','| (()) |','\\  ‾‾  /',' `-..-` '];
const FORMNAME={cells:'two cells',fish:'a fish',mammal:'a small mammal',ape:'an ape',cave:'a cave person',farmer:'a farmer',worker:'a factory worker',modern:'a person in 2026',cyber:'part machine',light:'a being of light'};
/* ---------- 2026 facts ---------- */
const FACTS=[['Internet','tech',['never invented','never invented','only in a few rich cities','slow and patchy','in almost every pocket','fast, and everywhere','everywhere, even on the Moon','in almost everything people own','in almost everything people own','wired into people’s heads','wired into people’s heads']],
['Wars going on','peace',['war everywhere','over 120','about 90','about 75','about 60','about 30','about 10','2 or 3','none','none','none for a century']],
['People alive','people',['a few million','1 billion','3 billion','6 billion','8 billion','9 billion','10 billion','11 billion','12 billion','13 billion','14 billion']],
['Wild animals since 1970','life',['almost all gone','down 95%','down 90%','down 85%','down 73%','down 50%','down 25%','about the same','up 20%','up 50%','doubled']],
['Richest 1% own','fair',['almost everything','80% of it all','70% of it all','55% of it all','nearly half','a third','a quarter','a fifth','a tenth','a tenth','about 1%']],
['Life expectancy','health',['30 years','40 years','50 years','63 years','73 years','80 years','88 years','95 years','105 years','115 years','130 years']],
['People on the Moon','reach',['nobody, ever','nobody, ever','nobody, ever','2 visited, once','12 visited, last in 1972','a crew lives there','a small town','a town, plus a base on Mars','towns, plus towns on Mars','towns, plus towns on Mars','towns across the solar system']],
['People who trust their government','trust',['almost nobody','1 in 10','2 in 10','3 in 10','about 4 in 10','half','6 in 10','7 in 10','8 in 10','9 in 10','nearly everyone']],
['Global warming so far','life',['+3.5°C','+3°C','+2.4°C','+1.8°C','+1.3°C','+1.1°C','+0.9°C','+0.7°C','+0.5°C','+0.3°C','+0.2°C']],
['Average income','wealth',['$200 a year','$1,000 a year','$3,000 a year','$7,000 a year','about $13,000 a year','$20,000 a year','$30,000 a year','$45,000 a year','$60,000 a year','$80,000 a year','$100,000 a year']]];
const FPF=[['Neanderthals survived','Kinds of human alive','2','1'],['Denisovans survived','Kinds of human alive','2 or more','1'],['Latin everywhere','Most spoken language','Latin','English'],['Rome never fell','Biggest country','Rome','India'],['Dinosaurs survived','Biggest land animal','a dinosaur','the elephant'],['Tame dinosaurs','Farm animals','include raptors','cows, pigs, chickens'],['No Great War','World wars so far','0','2'],['Five-eyed animals','Eyes on most animals','5','2'],['Clean early industry','Big-city air','clean for 200 years','often smoky'],['Early common reading','Most people could read by','1600','about 1950'],['Roman steam','First steam trains','100 CE','1804'],['Early climate action','Clean power took off in','the 1960s','the 2010s'],['Waved at the visitor','Messages sent to aliens','one, after a passing rock','a handful, mostly from the 1970s'],['Ming fleet sails on','Main language of California','Mandarin','English'],['Joined: Church of the Machine','Biggest church in the world','the Church of the Machine','Catholic Church']];
/* ---------- personality (a quiet easter egg) ---------- */
const PERS={ESTJ:['The Dictator','You ran history like a strict boss: firm plans, hard choices, no time for coin flips.'],ENTJ:['The Emperor','You played to win, and you built something big. Not everyone liked it.'],ISTJ:['The Clockmaker','Careful, steady and patient. You fixed what was in front of you, one moment at a time.'],INTJ:['The Mastermind','You looked far ahead and took quiet, clever risks.'],ESTP:['The Daredevil','You jumped first and thought later. History was a ride.'],ENTP:['The Mad Inventor','You poked every button to see what it did.'],ISTP:['The Fixer','Quiet and practical. You liked tools, machines and things that work.'],INTP:['The Tinkerer','Curious about how it all fits together, and happy to experiment.'],ESFJ:['The Host','You wanted everyone at the table, fed and safe.'],ENFJ:['The Shepherd','You led people toward something better, and they followed.'],ISFJ:['The Guardian','You protected what was already good, and never left anyone behind.'],INFJ:['The Old Soul','You saw far, cared deeply and chose gently.'],ESFP:['The Party Starter','You made history fun. Lucky dice, big moments, loud choices.'],ENFP:['The Kid Soul','Curious, hopeful and a little reckless. You flipped every coin.'],ISFP:['The Wanderer','You drifted kindly through time, following your heart.'],INFP:['The Dreamer','You chose what should be, not what was likely.']};
