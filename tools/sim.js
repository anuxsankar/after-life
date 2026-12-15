/* After Life: headless balance simulation (v0.23: pick-a-card fights).
   Plays many runs with the real game data and rule functions (calc, cost, applyFx, simFight, bestParty,
   trailOpts with boss gates, resolvePassed, pickBranchAuto...) inside a headless browser, with a simple
   automatic player. Only the screen flow is re-created here, in runOne() below.
   Usage:  node tools/sim.js [runs] [strategy|all] [policy: best|random]
   Needs playwright and a Chromium. Prints a report and writes tools/sim-report.json. */
const path=require('path'),fs=require('fs');
let pw;try{pw=require('playwright')}catch(e){pw=require(process.env.PW||'playwright-core')}
const RUNS=+(process.argv[2]||1000),ONLY=process.argv[3]||'all',POLICY=process.argv[4]||'best';
(async()=>{
const b=await pw.chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});
const p=await b.newPage();await p.route(/fonts\.(googleapis|gstatic)|jsdelivr|fontsource/,r=>r.abort());
await p.addInitScript(({h,d})=>{localStorage.clear();if(h)globalThis.__HPMUL=h;if(d)globalThis.__DMGMUL=d},{h:process.env.HPMUL,d:process.env.DMGMUL});
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
const rep=await p.evaluate(async({RUNS,ONLY,POLICY})=>{
 hideIntro();const strats=STRATS.map(s=>s.id).filter(id=>ONLY==='all'||id===ONLY);
 const R={runs:0,byStrat:{},ends:{},killers:{},visits:{},skipped:{},boss:{},energyOut:0,energyLeft:[],steps:[],futures:{},priced:0,cards:[]};
 EV.forEach(e=>{R.visits[e.id]=0;R.skipped[e.id]=0});
 const bossRes=(e,res)=>{const x=R.boss[e.id]=R.boss[e.id]||{win:0,close:0,lose:0,auto:0};x[res]++};
 function fightBoss(e){const B=bossOf(e);const party=bestParty(B);const F=simFight(B,party);bossRes(e,F.res);R.cards.push(fighters().length);
  S.cards=S.cards.filter(c=>{const i=party.indexOf(c);return i<0||c.keep||F.cs[i].hp>0});R.fell=R.fell||[];R.fell.push(F.cs.filter(x=>!x.c.fill&&x.hp<=0).length);R.rounds=R.rounds||[];if(F.res==='win')R.rounds.push(F.r);S.done.push(e.id);S.bossBoost=0;
  {const fl=F.cs.filter(x=>x.c.fill&&x.in);if(fl.length&&(F.res!=='lose'||!B.fatal))applyFx({[payK()]:-Math.min(3,fl.length+fl.filter(x=>x.hp<=0).length)},1)}
  if((F.res!=='lose'||!B.fatal)&&!e.final){const pr=drawPair(F.res==='win'&&!B.mini);if(pr.length)S.cards.push(pr[Math.floor(Math.random()*pr.length)])}
  if(F.res==='win'){const ps=party.map(c=>c.k);const sc=e.ch.map(c=>(c.use||[]).map(mapStat).filter(k=>ps.includes(k)).length);const c=e.ch[sc.indexOf(Math.max(...sc))];applyFx(c.fx,1);if(c.fp&&!S.fp.includes(c.fp))S.fp.push(c.fp);return true}
  if(!B.fatal){applyFx(F.res==='close'?softLoss(lossOf(e)):lossOf(e),F.res==='close'?1:2,'The disaster hit');return true}
  if(F.res==='close'){applyFx({[B.wk]:-2},1);const o=TR().filter(k=>k!==B.wk).sort((a,b)=>S.st[b]-S.st[a])[0];applyFx({[o]:-1},1);return true}
  return false}
 async function runOne(sid){
  S=fresh();S.strat=sid;S.scr='event';const s=strat();RNG=Math.random;S.heat=0;if(s.base)STATS.forEach(k=>S.st[k]=s.base);Object.assign(S.st,s.st||{});S.drift=100+(s.drift||0);
  S.jumps=0;S.cards=[];S.cur='origin';S.path=[{id:'origin',o:null}];wayStart();
  let steps=0,cause='';
  while(steps++<220){const e=byId[S.cur];R.visits[e.id]++;S.log=[];S.why=[];S.delta={};
   if(e.id==='present'&&!S.branch){S.branch=pickBranchAuto()}
   if(isBoss(e)){if(!fightBoss(e)){cause='fight:'+e.id;break}S.path[S.path.length-1]={id:e.id,o:0}}
   else{const low=TR().filter(k=>S.st[k]<=3);const ps=e.ch.map(c=>{const k=calc(e,c);const f=eff(c.fx);let sc=k.p;low.forEach(x=>{if((f[x]||0)>0)sc+=12*(4-S.st[x]);if((f[x]||0)<0)sc-=15*(4-S.st[x])});if(wouldKill(Object.fromEntries(Object.entries(c.fx).filter(([a,v])=>v<0))))sc-=200;return sc});const i=POLICY==='random'?Math.floor(Math.random()*e.ch.length):ps.indexOf(Math.max(...ps));const c=e.ch[i];if(c.price)R.priced++;const k=calc(e,c);const roll=1+Math.floor(rnd()*20);const o=roll<=k.W?0:roll>20-k.Bf?2:1;{const ci=S.cards.findIndex(x=>x.charm);if(ci>=0)S.cards.splice(ci,1)}S.streak=o===0?0:S.streak+1;
    if(o===0){leanAdd(eff(c.fx));applyFx(c.fx,1);if(S.strat==='gambler'&&!c.soft){const bb=Object.entries(eff(c.fx)).filter(([k,v])=>v>0).sort((a,b)=>b[1]-a[1])[0];if(bb)applyFx({[bb[0]]:1})}if(S.strat==='builder'&&['Invention','Discovery'].includes(e.sub))applyFx({tech:1});if(c.fp&&!S.fp.includes(c.fp))S.fp.push(c.fp);if(S.strat==='greedy'&&!c.soft&&!e.final)applyFx(rnd()<1/4?{wealth:1,fair:-1}:{wealth:1});if(c.sw)S.swarm=clamp((S.swarm||0)+c.sw,0,1);if(c.risk)S.bossBoost=(S.bossBoost||0)+c.risk}
    if(o===2){let bf=c.bf||{};if(S.strat==='peace')bf=Object.fromEntries(Object.entries(eff(bf)).map(([k,v])=>[k,Math.max(-1,v)]));applyFx(bf,1)}
    wayResolve(e,c,i,o);
    if(e.loss&&!(o===0&&c.soft))applyFx(softLoss(e.loss),1,'The disaster hit');
    S.subMem=S.subMem||{};S.subMem[e.sub]={id:e.id,n:e.n,t:c.t,o};if(o===0&&!e.final)S.heat=(S.heat||0)+(c.fp?2:1);
    if(e.w==='filter'&&o===2){cause='filter:'+e.id;break}
    S.done.push(e.id);S.path[S.path.length-1]={id:e.id,o,ch:i};if(!e.final){const pr=drawPair();if(pr.length)S.cards.push(pr[Math.floor(Math.random()*pr.length)])}
    if(e.final){S.ended=true;S.galaxy=o===0;cause='ended';break}}
   if(deadStat()){cause='stat:'+deadStat();break}
   const op=trailOpts().filter(x=>cost(curY(),x.y)<=S.drift);
   if(!op.length){R.energyOut++;S.mFrozen=milestone();cause='ran out';break}
   let pool=op;if(POLICY==='best'){const near=op.filter(x=>passed(x).length<=1);if(near.length&&Math.random()<.6)pool=near}
   const to=pool[Math.floor(Math.random()*pool.length)];S.drift-=cost(curY(),to.y);passed(to).forEach(x=>R.skipped[x.id]++);
   const ok=await resolvePassed(passed(to));if(!ok){cause=(S.endedBy==='stat'?'stat:'+S.zeroStat:'skip:'+S.cur);break}
   S.jumps++;wayArrive(to);if(rnd()<1/6+heatLvl()*.08){applyFx({[TR()[Math.floor(rnd()*5)]]:rnd()<(heatLvl()>=2?.3:.5)?1:-1})}if(deadStat()){cause='stat:'+deadStat();break}S.cur=to.id;S.path.push({id:to.id,o:null})}
  if(S.branch)R.futures[S.branch]=(R.futures[S.branch]||0)+1;
  const m=milestone();const st=R.byStrat[sid]=R.byStrat[sid]||{runs:0,sum:0,dist:Array(11).fill(0)};st.runs++;st.sum+=m;st.dist[m]++;
  const ck=cause.replace(/:.*/,'');R.ends[ck]=(R.ends[ck]||0)+1;R.killers[cause]=(R.killers[cause]||0)+1;R.energyLeft.push(S.drift);R.steps.push(steps);R.runs++}
 for(let i=0;i<RUNS;i++)await runOne(strats[i%strats.length]);
 return R},{RUNS,ONLY,POLICY});
const avg=a=>a.reduce((x,y)=>x+y,0)/Math.max(1,a.length);
console.log(`\nAfter Life simulation: ${rep.runs} runs, policy ${POLICY}\n`);
let tot=0,n=0;console.log('Average ladder step by way to play (0-10), and how many runs reached each step:');for(const[k,v]of Object.entries(rep.byStrat)){tot+=v.sum;n+=v.runs;console.log(`  ${k.padEnd(10)} ${(v.sum/v.runs).toFixed(2)}   spread ${v.dist.join(' ')}`)}console.log(`  all        ${(tot/n).toFixed(2)}`);
console.log('\nHow runs ended:',rep.ends);console.log('Top causes:',Object.entries(rep.killers).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([k,v])=>`${k} ${v}`).join(', '));console.log('Futures:',rep.futures);
console.log(`Ran out of energy: ${(100*rep.energyOut/rep.runs).toFixed(1)}%   average energy left: ${avg(rep.energyLeft).toFixed(1)}   average stops: ${avg(rep.steps).toFixed(1)}   priced choices taken per run: ${(rep.priced/rep.runs).toFixed(1)}   fighters at a boss: ${avg(rep.cards).toFixed(1)}`);
console.log(`\nCards that fell per fight: ${avg(rep.fell||[]).toFixed(2)}   rounds in a won fight: ${avg(rep.rounds||[]).toFixed(2)}   cards held at a fight: ${avg(rep.cards).toFixed(1)}`);console.log('\nBoss fights (win / close / lose):');for(const[k,v]of Object.entries(rep.boss)){const n=v.win+v.close+v.lose;console.log(`  ${k.padEnd(12)} ${v.win} / ${v.close} / ${v.lose}   win ${n?Math.round(100*v.win/n):0}%`)}
const never=Object.keys(rep.visits).filter(k=>!rep.visits[k]&&!rep.skipped[k]);
console.log('\nNever reached (not even skipped):',never.join(', ')||'none');
fs.writeFileSync(path.resolve(__dirname,'sim-report.json'),JSON.stringify(rep,null,1));await b.close()})();
