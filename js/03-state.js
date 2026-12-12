/* After Life: state, saved runs, and the run in progress */
let S;
const fresh=()=>({scr:'start',strat:null,drift:100,st:{life:5,peace:5,tech:5,fair:5,reach:5,wealth:5,people:5,trust:5,health:5,unity:5,wisdom:5},
 fp:[],cur:null,done:[],skip:[],path:[],last:null,log:[],coinDone:false,coin:null,streak:0,galaxy:false,bestEnd:false,branch:null,why:[],
 pers:{E:0,I:0,N:0,S:0,T:0,F:0,J:0,P:0},seen:[],deathAt:null,cause:null,endedBy:null,aside:null,delta:null,
 coins:0,swarm:0,bossBoost:0,turns:[],statSrc:{},subMem:{},visions:[],prizeEra:{},rerolled:false,lean:{stars:0,garden:0,machines:0,united:0}});

/* ---------- past runs (kept between runs) ---------- */
let ATLAS=[];
try{ATLAS=JSON.parse(localStorage.getItem('timegame.atlas.v2')||'[]')}catch(e){ATLAS=[]}
const saveAtlas=()=>{try{localStorage.setItem('timegame.atlas.v2',JSON.stringify(ATLAS.slice(-40)))}catch(e){}};
const bestEver=()=>ATLAS.reduce((m,a)=>a.early?m:Math.max(m,a.m),0);
const endingsFound=()=>[...new Set(ATLAS.filter(a=>a.br&&(a.best||a.m>=10&&a.best!==false)).map(a=>a.br))];
const gifts=()=>endingsFound();
const strat=()=>STRATS.find(s=>s.id===S.strat)||STRATS[0];
const TR=()=>strat().stats;const tracked=k=>TR().includes(k);
const mapStat=k=>tracked(k)?k:(REL[k]||[]).find(tracked);
function eff(fx){const o={};for(const[k,v]of Object.entries(fx||{})){const r=mapStat(k);if(r&&v)o[r]=clamp((o[r]||0)+v,-2,2)}for(const k in o)if(!o[k])delete o[k];return o}

/* ---------- the run in progress survives a refresh ---------- */
const RUNKEY='afterlife.run.v1';
const SAFE_SCREENS=['event','result','trail','boss','oracle','duel','prize'];
function saveRun(){if(!S||!S.strat||!S.cur)return;if(S.scr==='death'||S.scr==='end'||S.ended&&S.scr!=='result'){clearRun();return}try{localStorage.setItem(RUNKEY,JSON.stringify({v:1,when:Date.now(),S}))}catch(e){}}
function loadRun(){try{const r=JSON.parse(localStorage.getItem(RUNKEY)||'null');if(!r||!r.S||!r.S.strat||!r.S.cur||!byId[r.S.cur])return null;return r}catch(e){return null}}
function clearRun(){try{localStorage.removeItem(RUNKEY)}catch(e){}}

/* ---------- settings and things seen across runs ---------- */
let PREFS={};try{PREFS=JSON.parse(localStorage.getItem('afterlife.prefs.v1')||'{}')}catch(e){PREFS={}}
const savePrefs=()=>{try{localStorage.setItem('afterlife.prefs.v1',JSON.stringify(PREFS))}catch(e){}};
PREFS.fold=PREFS.fold||{};PREFS.seenText=PREFS.seenText||[];PREFS.visions=PREFS.visions||[];

/* ---------- turning points: the few moments that shaped this run, for the past-runs report ---------- */
function turn(txt,w=1){S.turns=S.turns||[];S.turns.push({t:txt,w,y:curY()});}
