/* After Life: headless balance simulation.
   Plays many runs using the real game data and rule functions (calc, cost, applyFx,
   bossSim, findCard, focusApply, resolvePassed...) inside a headless browser, with a
   simple automatic player. Only the screen flow is re-created here, in runOne() below.
   Usage:  node tools/sim.js [runs] [strategy|all] [policy: best|random]
   Needs playwright (npm i playwright) and a Chromium. Prints a report and writes tools/sim-report.json. */
const path=require('path'),fs=require('fs');
let pw;try{pw=require('playwright')}catch(e){pw=require(process.env.PW||'playwright-core')}
const RUNS=+(process.argv[2]||1000),ONLY=process.argv[3]||'all',POLICY=process.argv[4]||'best';
(async()=>{
const b=await pw.chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});
const p=await b.newPage();await p.route(/fonts\.(googleapis|gstatic)|jsdelivr|fontsource/,r=>r.abort());
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(300);
const rep=await p.evaluate(async({RUNS,ONLY,POLICY})=>{
 tOn=false;const strats=STRATS.map(s=>s.id).filter(id=>ONLY==='all'||id===ONLY);
 const R={runs:0,byStrat:{},ends:{},visits:{},skipped:{},boss:{},energyOut:0,energyLeft:[],steps:[],futures:{}};
 EV.forEach(e=>{R.visits[e.id]=0;R.skipped[e.id]=0});
 const bossRes=(e,res)=>{const x=R.boss[e.id]=R.boss[e.id]||{win:0,close:0,lose:0,auto:0};x[res]++};
 async function runOne(sid){
  S=fresh();S.strat=sid;S.scr='event';const s=strat();RNG=Math.random;S.heat=0;Object.assign(S.st,s.st||{});if(s.base)STATS.forEach(k=>S.st[k]=s.base);S.drift=100+(s.drift||0);
  S.focus=Object.keys(s.st||{}).find(k=>s.stats.includes(k))||s.stats[0];S.fprog=0;S.ngProg=0;S.jumps=0;S.fAt={[S.focus]:0};S.fEra={};S.lean={stars:0,garden:0,machines:0,united:0};S.cards=[];S.cur='origin';S.path=[{id:'origin',o:null}];
  let steps=0,cause='';
  while(steps++<200){const e=byId[S.cur];R.visits[e.id]++;S.log=[];S.why=[];S.delta={};
   if(isBoss(e)){const B=bossOf(e);const party=bestParty(B);const F=bossSim(B,party,e.n);bossRes(e,F.res);S.cards=S.cards.filter(c=>!party.includes(c));S.done.push(e.id);
    if(F.res==='win'){const c=e.ch[0];applyFx(c.fx,1);if(c.fp&&!S.fp.includes(c.fp))S.fp.push(c.fp)}else if(!B.fatal){applyFx(e.loss,F.res==='close'?1:2)}else if(F.res==='close'){applyFx({[B.wk]:-2},1);const o=TR().filter(k=>k!==B.wk)[0];applyFx({[o]:-1},1)}else{cause='boss:'+e.id;break}}
   else{const ps=e.ch.map(c=>calc(e,c).p);const i=POLICY==='random'?Math.floor(Math.random()*e.ch.length):ps.indexOf(Math.max(...ps));const c=e.ch[i];const k=calc(e,c);const roll=1+Math.floor(rnd()*20);const o=roll<=k.W?0:roll>20-k.Bf?2:1;{const ci=S.cards.findIndex(x=>x.charm);if(ci>=0)S.cards.splice(ci,1)}S.streak=o===0?0:S.streak+1;
    if(o===0){leanAdd(eff(c.fx));applyFx(c.fx,1);if(c.fp&&!S.fp.includes(c.fp))S.fp.push(c.fp);if(S.strat==='builder'&&['Invention','Discovery'].includes(e.sub))applyFx({tech:1});if(S.strat==='greedy'&&!c.soft&&!e.final)applyFx(rnd()<.5?{wealth:1,fair:-1}:{wealth:1})}
    if(o===2){let bf=c.bf||{};if(S.strat==='peace')bf=Object.fromEntries(Object.entries(eff(bf)).map(([k,v])=>[k,Math.max(-1,v)]));applyFx(bf,1)}
    if(e.loss&&!(o===0&&c.soft))applyFx(softLoss(e.loss),1);if(o===0&&!e.final)S.heat=(S.heat||0)+(c.fp?2:1);S.done.push(e.id);S.path[S.path.length-1]={id:e.id,o,ch:i};if(!e.final)findCard();
    if(e.final){S.ended=true;S.galaxy=o===0;cause='ended';break}}
   if(deadStat()){cause='stat:'+deadStat();break}
   if(e.id==='present'&&!S.branch){let op=leanOpen();const L=S.lean;if(op.length<2)op=Object.keys(BR).sort((a,b)=>(L[b]||0)-(L[a]||0)).slice(0,2);S.branch=op[Math.floor(Math.random()*op.length)]}
   const op=trailOpts().filter(x=>cost(curY(),x.y)<=S.drift);
   if(!op.length){R.energyOut++;if(!S.branch)S.branch=pickBranchAuto();const rest=avail().filter(x=>x.y>curY()&&!S.done.includes(x.id)&&!S.skip.includes(x.id)&&!x.final);rest.forEach(x=>R.skipped[x.id]++);rest.filter(isBoss).forEach(x=>bossRes(x,'auto'));const ok=await resolvePassed(rest);cause=ok?'ran out of energy':'skipped:'+S.deathAt;if(ok){S.ended=true;S.galaxy=false}break}
   let pool=op;if(POLICY==='best'){const safe=op.filter(x=>passed(x).filter(isBoss).every(y=>{const B=bossOf(y);return bossSim(B,bestParty(B)).res!=='lose'}));if(safe.length)pool=safe}const to=pool[Math.floor(Math.random()*pool.length)];const c=cost(curY(),to.y);const pass=passed(to);pass.forEach(x=>R.skipped[x.id]++);pass.filter(isBoss).forEach(x=>bossRes(x,'auto'));S.drift-=c;const ok=await resolvePassed(pass);if(!ok){cause='skipped:'+S.deathAt;break}
   S.jumps++;S.fAt[S.focus]=S.jumps;focusApply(c-3);if(deadStat()){cause='stat:'+deadStat();break}S.cur=to.id;S.path.push({id:to.id,o:null})}
  const m=milestone();const st=R.byStrat[sid]=R.byStrat[sid]||{runs:0,sum:0,dist:Array(11).fill(0)};st.runs++;st.sum+=m;st.dist[m]++;R.ends[cause.replace(/:.*/,'')]=(R.ends[cause.replace(/:.*/,'')]||0)+1;R.energyLeft.push(S.drift);R.steps.push(steps);if(S.branch)R.futures[S.branch]=(R.futures[S.branch]||0)+1;R.runs++}
 for(let i=0;i<RUNS;i++)await runOne(strats[i%strats.length]);
 return R},{RUNS,ONLY,POLICY});
const avg=a=>a.reduce((x,y)=>x+y,0)/Math.max(1,a.length);
console.log(`\nAfter Life simulation: ${rep.runs} runs, policy ${POLICY}\n`);
console.log('Average ladder step by strategy (0-10):');for(const[k,v]of Object.entries(rep.byStrat))console.log(`  ${k.padEnd(10)} ${(v.sum/v.runs).toFixed(2)}   spread ${v.dist.join(' ')}`);
console.log('\nHow runs ended:',rep.ends);console.log('Futures picked:',rep.futures);
console.log(`Ran out of energy: ${(100*rep.energyOut/rep.runs).toFixed(1)}%   average energy left: ${avg(rep.energyLeft).toFixed(1)}   average stops: ${avg(rep.steps).toFixed(1)}`);
console.log('\nBoss fights (win / just lost / lost, and how often fought without you):');for(const[k,v]of Object.entries(rep.boss)){const n=v.win+v.close+v.lose;const flag=n>=10&&v.win/n<.05?'  <-- nearly impossible':n>=10&&v.win/n>.95?'  <-- too easy':'';console.log(`  ${k.padEnd(10)} ${v.win}/${v.close}/${v.lose}  skipped ${v.auto}${flag}`)}
const never=Object.keys(rep.visits).filter(k=>!rep.visits[k]&&!rep.skipped[k]);const unvisited=Object.keys(rep.visits).filter(k=>!rep.visits[k]&&rep.skipped[k]);
console.log('\nNever reached (not even skipped):',never.join(', ')||'none');console.log('Only ever skipped, never played:',unvisited.join(', ')||'none');
fs.writeFileSync(path.resolve(__dirname,'sim-report.json'),JSON.stringify(rep,null,1));await b.close()})();
