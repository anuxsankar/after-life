/* After Life: the early game by way to play (Dec 13).
   - Each run deals a different mix of early moments (POOLS) and each way meets its own moments (e.way).
   - Each way has one special kind of choice (WAYSIG): in its own moments, and at about one shared moment in three.
   - Firsts: getting around, healing, learning, weapons and food move through the ages; choices can push them ahead.
   - The world right now: a floating window with numbers, food, daily life and odd habits for the year you are in.
   Content lives in data/early.js. */
const SIGKEY={builder:'invest',greedy:'take',kind:'protect',gardener:'prepare',peace:'settle',watcher:'look',gambler:'don'};
STRATS.forEach(s=>{const g=WAYSIG[s.id];if(g&&!s.rule.includes('Special choice'))s.rule+=` Special choice: ${g.n}. ${g.d}`});
IC.home=["...#...","..###..",".#####.","#######",".#...#.",".#.#.#.",".#.#.#."];
DOCK.unshift(['now','home','World']);
const wayName=id=>(STRATS.find(s=>s.id===id)||{}).n||'';
const wayTag=e=>e&&e.way?`<span class="tag waytag">${I('star')}Only for ${esc(wayName(e.way))}</span>`:'';
const nextEra=e=>ERAS[Math.min(ERAS.length-1,ERAS.indexOf(e.era)+1)];

/* ---------- dealing a run ---------- */
const sigOk=e=>!e.way&&!e.cult&&!e.final&&!e.br&&e.w!=='filter'&&e.w!=='calamity'&&!isBoss(e)&&!['origin','present'].includes(e.id);
function wayStart(){const R=typeof rnd==='function'?rnd:Math.random;S.deal=[];
 for(const p of Object.values(POOLS)){const ids=[...p.ids];for(let i=ids.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}S.deal.push(...ids.slice(0,p.n))}
 S.sigAt=EV.filter(sigOk).filter(()=>R()<.34).map(e=>e.id);S.prog={move:0,heal:0,learn:0,arms:0,food:0};S.later=[];S.shield=null;S.prep=0;S.foresee=0;
 S.fSeen={};for(const t in FIRSTS)S.fSeen[t]=fState(t,-4e9).idx;wayApply()}
/* a run saved before this update keeps every moment */
function wayRestore(){if(!S.deal)S.deal=Object.values(POOLS).flatMap(p=>p.ids);if(!S.sigAt)S.sigAt=[];S.prog=S.prog||{move:0,heal:0,learn:0,arms:0,food:0};S.later=S.later||[];
 if(!S.fSeen){S.fSeen={};for(const t in FIRSTS)S.fSeen[t]=fState(t).idx}wayApply()}
/* the special choice is added to the moments picked for this run (and removed from the last run's) */
function wayApply(){EV.forEach(e=>{const n=e.ch.length;e.ch=e.ch.filter(c=>!c.gen);if(e.ch.length<n&&OUT[e.id])OUT[e.id].length=e.ch.length});
 if(!S||!S.strat)return;(S.sigAt||[]).forEach(id=>{const e=byId[id];const c=e&&genSig(e);if(!c)return;e.ch.push(c);OUT[id]=OUT[id]||[];OUT[id][e.ch.length-1]=c.out})}
function genSig(e){const g=SIGGEN[S.strat];if(!g)return null;const cp=o=>JSON.parse(JSON.stringify(o));
 if(S.strat==='gambler'){let best=null,bs=0;e.ch.forEach((c,i)=>{if(c.soft||c.sig||c.who)return;const gain=Object.values(c.fx||{}).filter(v=>v>0).reduce((a,b)=>a+b,0);if(gain*c.c>bs){bs=gain*c.c;best=[c,i]}});if(!best)return null;
  const [b,bi]=best;const fx={},bf={};Object.entries(b.fx).forEach(([k,v])=>{if(v>0){fx[k]=Math.min(2,v*2);if(Object.keys(bf).length<2)bf[k]=-1}});const o=(OUT[e.id]||[])[bi]||[];
  return{t:'Double or nothing: '+b.t.replace(/^./,m=>m.toLowerCase()),c:Math.max(30,b.c-10),use:[...b.use],fx,bf,sig:'don',gen:true,out:[o[0]||g.out[0],g.out[1]]}}
 return Object.assign(cp(g),{sig:SIGKEY[S.strat],gen:true})}

/* ---------- firsts ---------- */
/* where a track is at year y: base = our history, idx = your timeline (ahead/behind by your choices) */
function fState(t,y){y=y==null?curY():y;const F=FIRSTS[t];let base=-1;F.m.forEach((m,i)=>{if(m[0]<=y)base=i});const p=(S&&S.prog&&S.prog[t])||0;
 let idx=y<-3.5e6?-1:Math.max(-1,Math.min(F.m.length-1,base+p));return{base,idx,ahead:idx-base,m:F.m[idx]||null,next:F.m[idx+1]||null}}
const fAhead=t=>{const s=fState(t);return s.idx>=0?s.ahead:0};
function wayParts(e,c,parts){if(!S||!S.strat)return;if(S.foresee&&S.done.length===S.foresee&&!c.sig)parts.push(['You looked ahead',15]);
 for(const[t,F]of Object.entries(FIRSTS)){if(!F.subs.includes(e.sub))continue;const a=fAhead(t);if(a>0)parts.push([F.n+' is ahead of our history',5*a]);else if(a<0)parts.push([F.n+' is behind our history',5*a])}}
const prOf=(e,c,i)=>c.pr||(PRG[e.id]||[])[i]||null;

/* ---------- a choice resolved (o: 0 worked, 1 nothing, 2 went wrong) ---------- */
function wayResolve(e,c,i,o){S.why=S.why||[];const pr=prOf(e,c,i);
 if(o===0&&c.sig){const k=c.sig;
  if(k==='invest'||k==='take'){S.later=S.later||[];S.later.push({fx:c.later,era:ERAS.indexOf(e.era)+1,kind:k,n:e.n});S.why.push({why:k==='invest'?`You invested: ${dText(eff(c.later))} when you reach ${nextEra(e)}`:`The bill comes later: ${dText(eff(c.later))} when you reach ${nextEra(e)}`,d:{}})}
  if(k==='protect'){const w=TR().slice().sort((a,b)=>S.st[a]-S.st[b])[0];S.shield=w;S.why.push({why:`${SN[w]} is shielded from its next loss`,d:{}})}
  if(k==='prepare'){S.prep=1;S.why.push({why:'You are prepared: the next disaster that hits you does no harm',d:{}})}
  if(k==='look'){S.drift+=5;S.foresee=S.done.length+1;S.why.push({why:'You looked ahead: +15% on every choice at your next stop',d:{},full:'look',n:5})}}
 if(pr&&o!==1)for(const[t,v]of Object.entries(pr)){if(!v)continue;const b=fState(t);S.prog=S.prog||{};
  if(o===0){S.prog[t]=Math.min(2,(S.prog[t]||0)+v);const a=fState(t);if(a.idx>b.idx&&a.m)S.why.push({why:`${FIRSTS[t].n} moves ahead of our history: ${a.m[1]} arrives early`,d:{},first:t})}
  else{S.prog[t]=Math.max(-1,(S.prog[t]||0)-1);const a=fState(t);if(a.idx<b.idx)S.why.push({why:`${FIRSTS[t].n} falls behind our history`,d:{}})}}}
/* investments pay and bills come due when you reach a later age */
function wayArrive(to){if(!S.later||!S.later.length)return;const ei=ERAS.indexOf(to.era);const due=S.later.filter(x=>ei>=x.era);S.later=S.later.filter(x=>ei<x.era);
 due.forEach(x=>{const inv=x.kind==='invest';const d=applyFx(x.fx,1,inv?`Your investment at ${x.n} paid off`:`The bill for ${x.n} came due`);S.log=S.log||[];S.log.push((inv?`Your investment at ${x.n} paid off: `:`The bill for what you took at ${x.n} came due: `)+(dText(d)||'nothing changed')+'.')})}

/* shields and preparing: checked whenever stats change */
const _applyFx=applyFx;
applyFx=function(fx,m=1,why,src){if(S&&(S.shield||S.prep)&&fx){const e2=eff(fx);const neg=Object.keys(e2).filter(k=>e2[k]*m<0);
  if(S.prep&&neg.length&&why&&/disaster/i.test(why)){S.prep=0;S.why=S.why||[];S.why.push({why:'You prepared for it: the disaster did no harm',d:{}});const keep={};for(const k in e2)if(e2[k]*m>0)keep[k]=e2[k];return _applyFx(keep,m,why,src)}
  if(S.shield&&neg.includes(S.shield)&&tracked(S.shield)){const k=S.shield;S.shield=null;S.why=S.why||[];S.why.push({why:`Your shield held: ${SN[k]} lost nothing`,d:{}});const f2={...e2};delete f2[k];return _applyFx(f2,m,why,src)}}
 return _applyFx(fx,m,why,src)};

/* ---------- showing it ---------- */
function sigLine(e,c){const g=WAYSIG[S.strat];if(!g)return '';let d='';
 if(c.sig==='invest')d=`Pays later: <b>${fxText(c.later)}</b> when you reach ${esc(nextEra(e))}.`;
 else if(c.sig==='take')d=`The bill: <b>${fxText(c.later)}</b> when you reach ${esc(nextEra(e))}.`;
 else if(c.sig==='protect'){const w=TR().slice().sort((a,b)=>S.st[a]-S.st[b])[0];d=`Shields ${SI(w)} (your weakest now) from its next loss.`}
 else if(c.sig==='prepare')d=S.prep?'You are already prepared. This adds nothing more.':'The next disaster that hits you does no harm.';
 else if(c.sig==='settle')d='It can’t go wrong.';
 else if(c.sig==='look')d=`${I('energy')}Energy +5, and +15% on every choice at your next stop.`;
 else if(c.sig==='don')d='It works or it goes wrong. Nothing in between.';
 return `<div class="sig">${I('star')}<b>${esc(g.n)}:</b> <span>${d}</span></div>`}
function prLine(e,c,i){const pr=prOf(e,c,i);if(!pr)return '';return Object.entries(pr).filter(([t,v])=>v).map(([t])=>{const b=fState(t);if(b.idx<0&&curY()<-3.5e6)return '';const p=(S.prog[t]||0);if(p>=2||!b.next)return '';return `<div class="pr">${I(FIRSTS[t].ic)}Also: ${esc(FIRSTS[t].n)} moves ahead of our history (${esc(b.next[1])})</div>`}).join('')}
const _choiceHtml=choiceHtml;
choiceHtml=function(e,c,i){let h=_choiceHtml(e,c,i);const x=(c.sig?sigLine(e,c):'')+prLine(e,c,i);if(x)h=h.replace('<div class="w">',x+'<div class="w">');if(c.sig)h=h.replace('class="ch','class="ch sigch');return h};

/* a toast when a new first appears in your timeline */
const _renderEvent=renderEvent;
renderEvent=function(){_renderEvent();try{firstsToast()}catch(err){console.error(err)}};
function firstsToast(){if(!S||!S.strat)return;S.fSeen=S.fSeen||{};const y=curY();const fresh=[];
 for(const t in FIRSTS){const st=fState(t,y);const was=S.fSeen[t]==null?-1:S.fSeen[t];if(st.idx>was&&st.m)fresh.push([t,st]);if(st.idx>was)S.fSeen[t]=st.idx}
 if(!fresh.length)return;const [t,st]=fresh[0];
 const one=fresh.length===1?`<b>New in your timeline: ${esc(st.m[1])}</b><span>${esc(st.m[2])}${st.ahead>0&&st.m[0]>y?` In our history this came ${esc(span(y,st.m[0]))} later.`:''}</span>`:`<b>New in your timeline</b><span>${fresh.map(([t2,s2])=>esc(s2.m[1])).join(', ')}.</span>`;
 toast(one,{ic:FIRSTS[t].ic,dock:'now',act:'See the world right now'})}

/* how people get around, drawn moving across the scene */
const MOVESPR=[[' o','/|\\','/ \\'],['  o','=====~'],[' o','\\___/'],['[__]o','o  o '],['  o','~/\\_','/  \\'],['  |\\','  |_\\','\\____/'],[' |\\|\\',' |_|_\\','\\_____/'],[' _[]___','|_|___|=','oo   oo'],['  ___','_/_|_\\_','-o---o-'],['__\\__','==)==>','  /']];
const _worldMarks=worldMarks;
worldMarks=function(t){_worldMarks(t);try{const st=fState('move');if(st.idx<0||(window.NEWSCENES&&NEWSCENES.has(sceneKey))||['space','void','asteroid','sun','flash','radar','net','sub','vents','ice'].includes(sceneKey))return;const R=ROWS-1;
 if(st.idx>=10){const x=COLS-6,yy=Math.floor(R-((t*3)%(R+4)));[' /\\ ','|  |','/__\\',' ** '].forEach((r,k)=>{for(let i=0;i<r.length;i++)if(r[i]!==' '&&yy+k>=0&&yy+k<=R)pt(x+i,yy+k,r[i],1)});return}
 const sp=MOVESPR[st.idx];const plane=st.idx===9;const x=Math.floor((t*(plane?7:2.5))%(COLS+12))-9;const y0=plane?2:R-sp.length;sp.forEach((r,k)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')pt(x+i,y0+k,r[i],1)})}catch(err){}};

/* ---------- the world right now ---------- */
function wnum(s,y){if(y<=s[0][0])return s[0][1];for(let i=1;i<s.length;i++){if(y<=s[i][0]){const[y0,v0]=s[i-1],[y1,v1]=s[i];const k=(y-y0)/(y1-y0);return v0>0&&v1>0?Math.exp(Math.log(v0)+k*(Math.log(v1)-Math.log(v0))):v0+k*(v1-v0)}}return s[s.length-1][1]}
function bigN(n){if(n>=1e9)return(+(n/1e9).toFixed(1))+' billion';if(n>=1e6)return(n>=1e8?Math.round(n/1e6):+(n/1e6).toFixed(1))+' million';if(n>=1e4)return Math.round(n/1000)+' thousand';if(n>=1000)return(Math.round(n/100)*100).toLocaleString('en-US');return Math.round(n).toLocaleString('en-US')}
const statOr=(k,d=5)=>{const m=mapStat(k);return m?S.st[m]:d};
function worldNums(y){const out=[];if(y<-3.3e6)return out;const ours=wnum(WNUM.people,y);const f=clamp(1+.08*(statOr('people')-5),.5,1.5);const mine=ours*f;
 out.push(['People alive','about '+bigN(mine),Math.abs(f-1)>=.05?bigN(ours):null]);
 const lo=wnum(WNUM.life,y),lm=Math.max(15,Math.round(lo+1.5*(statOr('health')-5)));out.push(['Average lifespan',lm+' years',Math.round(lo)!==lm?Math.round(lo)+' years':null]);
 if(y>=-7000){const c=WCITY.filter(w=>w[0]<=Math.min(y,2026)).pop();out.push(['Biggest town',`${c?c[1]+', ':''}about ${bigN(wnum(WNUM.city,Math.min(y,2026)))} people`,null])}
 if(y<2026&&y>-4e4){const k=1+(S.fp.includes('Neanderthals survived')?1:0)+(S.fp.includes('Denisovans survived')?1:0);if(k>1)out.push(['Kinds of human',String(k),'1'])}
 return out}
const periodAt=y=>WORLD.filter(p=>p.y<=y).pop()||WORLD[0];
function worldNowHtml(){if(!S||!S.cur)return '';const y=curY(),P=periodAt(y);
 const nums=[...worldNums(y),...P.nums.filter(n=>!(n[0]==='Kinds of human'&&worldNums(y).some(m=>m[0]==='Kinds of human'))).map(n=>[n[0],n[1],null])];
 const tracks=Object.entries(FIRSTS).map(([t,F])=>{const s=fState(t,y);if(s.idx<0)return '';const chain=F.m.slice(0,s.idx).map(m=>m[1]);const tag=s.ahead>0?'<span class="ftag">ahead of our history</span>':s.ahead<0?'<span class="ftag red">behind our history</span>':'';
  return `<li>${I(F.ic)}<div><b>${esc(F.n)}: ${esc(s.m[1])}</b> ${tag}<span>${esc(s.m[2])}</span>${chain.length?`<small>Before that: ${esc(chain.slice(-3).join(' · '))}</small>`:''}</div></li>`}).join('');
 const q=[...P.q,...S.fp.filter(f=>WQUIRK[f]).map(f=>WQUIRK[f])];
 return `<div class="wnow"><p class="lede">${esc(P.n)} · ${esc(byId[S.cur].era)}</p>
 ${nums.length?`<ul class="wnum">${nums.map(n=>`<li><span>${esc(n[0])}</span><b>${esc(n[1])}</b>${n[2]?`<small>ours: ${esc(n[2])}</small>`:''}</li>`).join('')}</ul>`:''}
 <h2 class="zl">What they eat</h2><p>${esc(P.eat)}</p><h2 class="zl">What they do all day</h2><p>${esc(P.days)}</p>
 <h2 class="zl">How they live</h2>${tracks?`<ul class="wtrk">${tracks}</ul>`:'<p class="muted">No people yet. Getting around, healing, learning, weapons and food begin with the first humans.</p>'}
 ${q.length?`<h2 class="zl">Odd but true</h2><ul class="wq">${q.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 <p class="muted small">Numbers are rough guesses from history. People alive and how long they live shift with your stats, so your timeline can differ from ours.</p></div>`}
/* the short version in the year's details */
function worldMini(){if(!S||!S.cur)return '';const y=curY(),P=periodAt(y);const n=worldNums(y)[0];return `<p class="es">Right now</p><p>${n?`${esc(n[1])} people alive. `:''}${esc(P.eat)}</p><button class="lnk" data-dock="now">See the world right now</button>`}
const _openDock=openDock;
openDock=function(id,keep){if(id!=='now')return _openDock(id,keep);closePop();openSheet(`<div class="dsheet">${worldNowHtml()}</div>`,'The world in '+fmtY(curY()),{float:true,k:'now',keep});saveRun();renderDock()};
