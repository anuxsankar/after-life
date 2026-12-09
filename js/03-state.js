/* After Life: state */
/* ---------- state ---------- */
let S;
const fresh=()=>({scr:'start',strat:null,drift:100,st:{life:5,peace:5,tech:5,fair:5,reach:5,wealth:5,people:5,trust:5,health:5,unity:5,wisdom:5},fp:[],cur:null,done:[],skip:[],path:[],last:null,log:[],coinDone:false,coin:null,streak:0,galaxy:false,branch:null,why:[],pers:{E:0,I:0,N:0,S:0,T:0,F:0,J:0,P:0},seen:[],deathAt:null,cause:null,aside:null,delta:null});
let ATLAS=[];
try{ATLAS=JSON.parse(localStorage.getItem('timegame.atlas.v2')||'[]')}catch(e){ATLAS=[]}
const saveAtlas=()=>{try{localStorage.setItem('timegame.atlas.v2',JSON.stringify(ATLAS.slice(-40)))}catch(e){}};
const bestEver=()=>ATLAS.reduce((m,a)=>Math.max(m,a.m),0);
const endingsFound=()=>[...new Set(ATLAS.filter(a=>a.br&&a.m>=10).map(a=>a.br))];
const gifts=()=>endingsFound();
const strat=()=>STRATS.find(s=>s.id===S.strat)||STRATS[0];
const TR=()=>strat().stats;const tracked=k=>TR().includes(k);
const mapStat=k=>tracked(k)?k:(REL[k]||[]).find(tracked);
function eff(fx){const o={};for(const[k,v]of Object.entries(fx||{})){const r=mapStat(k);if(r&&v)o[r]=clamp((o[r]||0)+v,-2,2)}for(const k in o)if(!o[k])delete o[k];return o}
