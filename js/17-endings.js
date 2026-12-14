/* After Life: how a run ends, the record it leaves, and ending a run early */
function runRecord(){const m=milestone();const e=S.deathAt?byId[S.deathAt]:null;const b=S.branch?BR[S.branch]:null;
 const how=e?S.cause:S.endText||(b?(S.galaxy?ENDTXT[S.branch][0]:ENDTXT[S.branch][1]):'Humanity lasted to the end of time.');
 const cause=S.endedBy==='stat'&&S.zeroStat?`${SN[S.zeroStat]} hit zero`:S.endedBy==='fight'?'Lost the fight':S.endedBy==='filter'?'A choice went wrong':S.endedBy==='skip'?'Skipped, and it went wrong':S.endedBy==='early'?'You ended the run':S.endedBy==='ran out'?'Ran out of energy':e?'Humanity ended':(S.galaxy?'The best ending':'An ending');
 const turns=(S.turns||[]).map((t,i)=>({...t,i})).sort((a,c)=>c.w-a.w||c.i-a.i).slice(0,5).sort((a,c)=>a.i-c.i).map(t=>t.t);
 const cz=S.earlyEnd&&S.endedBy!=='early'?'You ended the run, then: '+cause.charAt(0).toLowerCase()+cause.slice(1):S.outEnergy&&S.endedBy!=='ran out'?'Ran out of energy, then: '+cause.charAt(0).toLowerCase()+cause.slice(1):cause;
 return{m,strat:S.strat,sn:strat().n,endY:e?e.y:null,year:e?fmtY(e.y):(b?'Far future':''),ev:e?e.n:null,how,cause:cz,endedBy:S.endedBy||null,bad:!!e,
  st:TR().map(k=>[k,S.st[k]]),turns,jumps:S.jumps||0,energy:Math.max(0,S.drift|0),stops:S.path.length,br:S.branch||null,best:!!(S.galaxy&&S.bestEnd!==false),galaxy:!!S.galaxy,
  end:e?`${fmtY(e.y)}. ${S.cause}`:b?(S.galaxy?b.end:b.quiet):'Humanity lasted to the end of time.',fp:S.fp.slice(),early:!!S.earlyEnd,lvl:S.lvl||0,day:S.dayKey||null,when:Date.now()}}
function finish(){if(S._fin)return S._fin;const before=bestEver();const had=endingsFound();const rec=runRecord();ATLAS.push(rec);saveAtlas();clearRun();
 const unl=rec.early?[]:STRATS.filter(s=>s.need&&before<s.need&&rec.m>=s.need);const gift=rec.galaxy&&rec.br&&!had.includes(rec.br)?{n:BR[rec.br].gift,t:BR[rec.br].gt}:null;
 S._fin={m:rec.m,rec,best:rec.early?before:Math.max(before,rec.m),newBest:!rec.early&&rec.m>before,unl,gift};return S._fin}
/* ending a run midway: no planet breakup; the screen glitches apart (torn slices, colour split, flicker), then "Humanity is over" (Anu) */
function glitchOut(ms=1100){return new Promise(res=>{if(RM)return res();const g=document.createElement('div');g.id='glitch';document.body.appendChild(g);document.body.classList.add('glitching');
 const CH='▓▒░█<>/\\|_-=+*#%01';const t0=performance.now();(function f(){const t=(performance.now()-t0)/ms;if(t>=1){g.remove();document.body.classList.remove('glitching');return res()}
  let h='';const n=4+Math.floor(t*14);for(let i=0;i<n;i++){const top=Math.random()*100,hh=1+Math.random()*(3+t*9),w=20+Math.random()*80;let tx='';for(let j=0;j<Math.floor(w*1.4);j++)tx+=Math.random()<.5?CH[Math.floor(Math.random()*CH.length)]:' ';h+=`<i style="top:${top}%;height:${hh}%;left:${Math.random()*(100-w)}%;width:${w}%;--o:${(Math.random()*24-12).toFixed(1)}px">${tx}</i>`}
  g.innerHTML=h;g.style.setProperty('--dark',Math.max(0,(t-.55)/.45).toFixed(2));$('#main')&&($('#main').style.transform=Math.random()<.5?`translate(${(Math.random()*16-8).toFixed(0)}px,${(Math.random()*6-3).toFixed(0)}px) skewX(${(Math.random()*6-3).toFixed(1)}deg)`:'');setTimeout(f,55+Math.random()*45)})()}).then(()=>{$('#main')&&($('#main').style.transform='')})}
function renderDeath(){if(!S._glitched&&!RM){S._glitched=1;S.scr='death';return glitchOut().then(renderDeath)}scrollTo(0,0);S.scr='death';const R=finish();setScene('void');bar(byId[S.deathAt].y,'Humanity has ended');refresh();panel.innerHTML='';setMove('');
 const e=byId[S.deathAt];const m=endMode(e);const go=()=>showFinale('death',finaleHtml(R,'Humanity is over',fmtY(e.y),S.cause+' It watches humanity end, earlier than it hoped. It will try again.'));
 /* every run ends with the glitch, then Humanity is over (Anu); the planet breakup stays on the title screen */setTimeout(go,RM?0:250);return;if(RM||!window.playWorldEnd){setTimeout(go,RM?0:1400);return}setTimeout(async()=>{await playWorldEnd(m,'HUMANITY HAS ENDED',`${fmtY(e.y)}. ${firstSentence(S.cause||'')}`);go()},700)}
/* which of the four world endings fits how this run ended */
function endMode(e){const t=((e&&e.id)||'')+' '+(S.cause||'').toLowerCase();if(/asteroid|rock|impact|comet/.test(t))return 0;if(/heat|boil|sun|burn|fire|warm/.test(t))return 1;if(/war|bomb|nuclear|arkhipov|petrov|lastday|mirror|dark|lights|peace/.test(t))return 2;return 3}
function renderEnd(){scrollTo(0,0);S.scr='end';if(!S.branch)S.branch=pickBranchAuto();const R=finish();const b=BR[S.branch];setScene('void');bar(null,'');refresh();panel.innerHTML='';setMove('');
 const dst=S.branch==='stars'&&(S.fp.find(f=>f.startsWith('Dest: '))||'').slice(6);
 const story=S.endText||ENDTXT[S.branch][S.galaxy?0:1];
 const over=S.endedBy==='ran out'||S.endedBy==='early';
 if(over)return showFinale(S.branch+'-q',finaleHtml(R,'Your run is over',S.endedBy==='ran out'?`You ran out of energy at step ${R.m} of 10`:`You ended the run at step ${R.m} of 10`,'Without you, history went on like this: '+b.quiet+' This part does not count towards your score.'));
 showFinale(S.branch+(S.galaxy?'':'-q'),finaleHtml(R,S.galaxy?'The best ending':'An ending',S.galaxy?b.end:b.quiet,story+(dst?` It all began on ${dst}.`:'')))}

/* ---------- End this run: history plays on without you, fast, to wherever it ends ---------- */
let replayFast=false;
async function endThisRun(kind){const out=kind==='energy';if(!S.strat||!S.cur||['death','end','replay'].includes(S.scr))return;closeMenu();closePop();S.mFrozen=milestone();S.scr='replay';window.__replayAt=performance.now();S.endedBy=null;if(out)S.outEnergy=true;else S.earlyEnd=true;replayFast=RM;
 const rest=avail().filter(e=>e.y>curY()&&!S.done.includes(e.id)&&!S.skip.includes(e.id)&&!e.final);
 setMove('');$('#zMove').hidden=true;const from=curY();
 panel.innerHTML=`<div class="zin"><h1>${out?'Out of energy. Your run is over.':'History plays on without you'}</h1><p class="why">${out?`You reached step ${S.mFrozen} of 10. What follows is only so you can see what happens; it doesn't change your score.`:'Nothing you do now changes it.'} Press Space or tap “Faster” to speed it up.</p><ol class="replay" id="rlog"></ol><div class="row act" id="rnext"><button class="btn ghost sm" id="rfast">Faster</button></div></div>`;
 const log=$('#rlog');for(const e of rest){if(S.scr!=='replay')return;const before={...S.st};S.log=[];
  const ok=await resolvePassed([e]);S.cur=e.id;bar(e.y,e.era);setScene(e.sc,e.v);renderStats();
  const d=Object.keys(before).filter(k=>tracked(k)&&S.st[k]!==before[k]).map(k=>`${SN[k]} ${S.st[k]>before[k]?'+':'−'}${Math.abs(S.st[k]-before[k])}`).join(', ');
  const li=document.createElement('li');li.className=ok?'':'bad';li.innerHTML=`<span>${esc(fmtY(e.y))}</span> <b>${esc(e.n)}</b> ${ok?(d?esc(d):'got through'):'humanity did not get through'}`;log.appendChild(li);li.scrollIntoView({block:'nearest'});
  if(!ok){S.endedBy=S.endedBy||'skip';await replayDone('See how it ended');return renderDeath()}
  await wait(replayFast?60:e.w==='filter'||isBoss(e)?1300:650)}
 if(!S.branch)S.branch=pickBranchAuto();const fin=byId[FINAL[S.branch]];S.cur=fin.id;S.skip.push(fin.id);S.ended=true;S.galaxy=false;S.endedBy=out?'ran out':'early';turn(out?'You ran out of energy and history played out without you':'You ended the run and let history play out',1);await replayDone('See the ending');await glitchOut();renderEnd()}
/* the list stays on screen until you are ready: nothing glitches away before you have read it */
function replayDone(label){return new Promise(res=>{const r=$('#rnext');if(!r)return res();r.innerHTML=`<button class="btn big" id="rgo">${label}</button>`;const b=$('#rgo');b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'});b.onclick=()=>res()})}
document.addEventListener('click',e=>{if(S&&S.scr==='replay'&&e.target.closest&&e.target.closest('#rfast'))replayFast=true});
addEventListener('keydown',e=>{if(S&&S.scr==='replay'&&performance.now()-(window.__replayAt||0)>500&&(e.key===' ')&&!document.querySelector('#rgo')){e.preventDefault();replayFast=true}});
