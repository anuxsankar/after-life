/* After Life: chances, costs, the ladder and how stats change */

/* ---------- time ---------- */
const cost=(a,b)=>{if(!S||!S.cur)return 3;return (avail().some(e=>e.way&&e.y===b)?1:3)+avail().filter(e=>e.y>a&&e.y<b&&!S.done.includes(e.id)&&!S.skip.includes(e.id)).reduce((n,e)=>n+(e.way?0:e.w==='small'?1:2),0)};
const span=(a,b)=>{const d=Math.abs(b-a);return d>=1e9?(+(d/1e9).toFixed(1))+' billion years':d>=1e6?(+(d/1e6).toFixed(d>=1e7?0:1))+' million years':d>=1e4?Math.round(d/1000).toLocaleString('en-US')+' thousand years':Math.round(d).toLocaleString('en-US')+' years'};
function fmtY(y){if(y<=-10000){const a=-y;if(a>=1e9)return(+(a/1e9).toFixed(1))+' billion years ago';if(a>=1e6)return(+(a/1e6).toFixed(a>=1e7?0:1))+' million years ago';return a.toLocaleString('en-US')+' years ago'}if(y<0)return(-y).toLocaleString('en-US')+' BCE';if(y<1000)return Math.round(y)+' CE';if(y>=1e9)return(+(y/1e9).toFixed(1))+' billion years from now';if(y>=1e6)return(+(y/1e6).toFixed(1))+' million years from now';if(y>=10000)return 'Year '+Math.round(y).toLocaleString('en-US');return Math.round(y)+' CE'}
const avail=()=>EV.filter(e=>(!e.br||e.br===S.branch)&&(!e.req||e.req(S))&&(!e.way||e.way===S.strat)&&(!e.pool||!S.deal||S.deal.includes(e.id)));
const curY=()=>S&&S.cur?byId[S.cur].y:-4e9;

/* ---------- the survival ladder ---------- */
function milestone(){if(S.mFrozen!=null)return S.mFrozen;let m=0;LADDER.slice(0,7).forEach((l,i)=>{if(curY()>=l.y&&!(S.deathAt&&byId[S.deathAt].y===l.y&&i>0))m=i+1});if(S.branch&&m>=7){BR[S.branch].ms.forEach((id,i)=>{if((S.done.includes(id)||S.skip.includes(id))&&S.deathAt!==id)m=Math.max(m,8+i)})}if(S.ended)m=Math.max(m,9);if(S.galaxy&&S.ended)m=10;return Math.min(m,10)}
const ladderNames=()=>LADDER.map(l=>l.n);
const ladderType=i=>LADDER[i]&&LADDER[i].type?LADDER[i].type:'';

/* ---------- chances ---------- */
function statMod(k){return(S.st[k]-3)*5}
MORAL.forEach(([id,c,o])=>{const e=byId[id];if(!e)return;e.ch.push(c);OUT[id]=OUT[id]||[];OUT[id][e.ch.length-1]=o});
/* earlier choices come back: the last choice you made about the same kind of thing */
function echoOf(e){const m=(S.subMem||{})[e.sub];if(!m||m.id===e.id||m.o===1)return null;return m}
function calc(e,c){const parts=[['Starting chance',c.c]];
 [...new Set((c.use||[]).map(mapStat).filter(Boolean))].forEach(k=>{const v=statMod(k);if(v)parts.push([SN[k]+' is '+S.st[k],v])});
 const sb=strat().bon(e);if(sb)parts.push(['Playing as '+strat().n,sb]);
 const ec=echoOf(e);if(ec)parts.push([ec.o===0?`Because “${ec.t}” worked at ${ec.n}`:`Because “${ec.t}” went wrong at ${ec.n}`,ec.o===0?5:-5]);
 if(gifts().includes('machines'))parts.push(['Gift: Spare circuit',5]);
 if(S.paid)parts.push(['You paid for luck',15]);
 {const ch=(S.cards||[]).find(x=>x.charm);if(ch)parts.push(['Lucky charm: '+ch.n,10])}
 if(S.fp.includes('Early climate action')&&['heat','storms'].includes(e.id))parts.push(['You acted early on climate',15]);
 if(S.lvl)parts.push([LEVELS[S.lvl].n+' level',-5]);
 if(heatLvl())parts.push(['The timeline pushing back',-5*heatLvl()]);
 CULTS.forEach(cu=>{if(S.fp.includes(cu.fp)&&cu.up.includes(e.sub))parts.push(['You backed the '+cu.n,15])});
 if(S.streak>=(gifts().includes('united')?1:2))parts.push(['Bad luck lately',10]);
 if(typeof wayParts==='function')wayParts(e,c,parts);
 const W=clamp(Math.round(parts.reduce((a,b)=>a+b[1],0)/5),1,19);let Bf=Math.min(20-W,Math.max(1,Math.round((20-W)/(S.strat==='gambler'?2:4))));if(c.sig==='settle')Bf=0;else if(c.sig==='don')Bf=20-W;
 return{p:W*5,parts,bf:Bf*5,W,Bf}}
function skipChance(e){let p=e.skip.b;[...new Set(e.skip.use.map(mapStat).filter(Boolean))].forEach(k=>p+=statMod(k));return clamp(p,5,97)}

/* ---------- changing stats. why: the reason shown to the player; src: the moment, remembered for "Because of you" ---------- */
function applyFx(fx,m=1,why,src){const d={};for(const[k,v]of Object.entries(eff(fx))){const raw=S.st[k]+Math.round(v*m);
  if(raw>10&&tracked(k)&&S.drift!=null){const over=Math.min(raw-10,Math.round(v*m));if(over>0){S.drift+=over*2;S.why=S.why||[];const o=S.why.find(w=>w.full===k);if(o){o.n+=over*2;o.why=`${SN[k]} was already full, so you got ${o.n} energy instead`}else S.why.push({why:`${SN[k]} was already full, so you got ${over*2} energy instead`,d:{},full:k,n:over*2})}}
  let nv=clamp(raw,curY()<-2e6?1:0,10);
  if(nv<=0&&S.strat==='kind'&&!S.saved&&tracked(k)){nv=1;S.saved=true;S.why=S.why||[];S.why.push({why:'Kind: people pulled together and saved '+SN[k]+' at 1 (once per run)',d:{}});turn('People pulled together and saved '+SN[k]+' from zero',2)}
  if(nv!==S.st[k]){d[k]=(d[k]||0)+nv-S.st[k];S.st[k]=nv}}
 S.delta=S.delta||{};for(const k in d)S.delta[k]=(S.delta[k]||0)+d[k];
 if(src)for(const k in d){if(d[k]>0){const o=S.statSrc[k];if(!o||d[k]>=o.d||o.y<curY()-1)S.statSrc[k]={d:d[k],...src}}}
 if(why&&Object.keys(d).length){S.why=S.why||[];S.why.push({why,d})}return d}
const softLoss=l=>{if(S.strat!=='gardener')return l;const o={};for(const[k,v]of Object.entries(eff(l)))if(v<-1)o[k]=v+1;return o};
const deadStat=()=>TR().find(k=>S.st[k]<=0);

/* ---------- writing changes down: gains and costs always on separate lines ---------- */
const chg=(k,v)=>`<span class="${v>0?'up':'dn'}" data-k="${k}" data-v="${v}">${I(k)}${SN[k]} ${v>0?'+':'−'}${Math.abs(v)}</span>`;
function fxSplit(fx){const g=[],c=[];for(const[k,v]of Object.entries(eff(fx)))(v>0?g:c).push(chg(k,v));return{g,c}}
const fxText=fx=>Object.entries(eff(fx)).filter(([k,v])=>v).map(([k,v])=>chg(k,v)).join(', ');
const dText=d=>Object.entries(d||{}).map(([k,v])=>`${SN[k]} ${v>0?'+':'−'}${Math.abs(v)}`).join(', ');
const dHtml=d=>Object.entries(d||{}).map(([k,v])=>chg(k,v)).join(' ');
/* would this change end humanity? returns the stat that would hit zero */
function wouldKill(fx,m=1){for(const[k,v]of Object.entries(eff(fx)))if(v<0&&S.st[k]+v*m<=0&&!(S.strat==='kind'&&!S.saved))return k;return null}

/* ---------- the doomsday clock ---------- */
function clockSecs(){const v=TR().map(k=>S.st[k]);const mn=Math.min(...v),av=v.reduce((a,b)=>a+b,0)/v.length;let safe=(mn/10)*.6+(av/10)*.4;const ahead=avail().filter(e=>e.y>=curY()&&!S.done.includes(e.id)&&!S.skip.includes(e.id)).slice(0,2);if(ahead.some(e=>e.w==='filter'))safe*=.75;return Math.max(5,Math.round(Math.pow(safe,1.6)*1800))}
const clockText=s=>s>=120?Math.round(s/60)+' minutes to midnight':s+' seconds to midnight';
const clockShort=s=>s>=120?Math.round(s/60)+' min':s+' sec';
