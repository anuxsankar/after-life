/* After Life: starting a run, resuming one after a refresh, and booting into the title screen */
async function dive(id){S=fresh();S.strat=id;const s=strat();S.lvl=PREFS.lvl||0;S.daily=!!PREFS.daily;
 RNG=S.daily?mulberry(seedOf(todayKey()+':'+S.strat)):Math.random;S.dayKey=S.daily?todayKey():null;S.heat=0;
 if(S.lvl>=3)STATS.forEach(k=>S.st[k]=3);if(s.base)STATS.forEach(k=>S.st[k]=s.base);Object.assign(S.st,s.st||{});
 S.drift=100+(s.drift||0)+(gifts().includes('stars')?15:0)-(S.lvl>=2?15:0);if(gifts().includes('garden')){S.st.life++;S.st.health++}
 const nz={builder:'T',greedy:'T',kind:'F',gardener:'F',gambler:'P',peace:'J',watcher:'N'}[s.id];if(nz)S.pers[nz]++;
 S.jumps=0;S.fEra={};S.newFuture=[];S.cards=[];S.party=null;S.found=null;S.cur='origin';S.path=[{id:'origin',o:null}];S.scr='event';wayStart();
 panel.innerHTML='';setMove('');measure();setScene('vents');scrollTo(0,0);renderEvent()}
/* the run comes back exactly where it was; a roll in progress finishes with the same number */
function resumeRun(r){S=Object.assign(fresh(),r.S);S.flipping=false;wayRestore();if(S.daily&&S.dayKey)RNG=mulberry(seedOf(S.dayKey+':'+S.strat+':'+S.path.length));measure();const e=byId[S.cur];setScene(e.sc,e.v);
 const s=S.scr;
 if(s==='rolling'&&S.pending){S.scr='event';bet(S.pending.i,S.pending.roll);return}
 if(s==='result'&&S.last){renderResult();return}
 if(s==='trail'||s==='jumping'){S.scr='trail';renderTrail();return}
 if((s==='boss'||s==='fighting'||s==='prize')&&isBoss(e)){S.prize=null;S.scr='boss';renderBoss();return}
 if(s==='duel'){renderTrail();return}
 S.scr='event';renderEvent()}
function boot(){S=fresh();if(!RM)requestAnimationFrame(frame);const r=loadRun();showIntro(ATLAS.length>0,r)}
window.__tg={get S(){return S},set S(v){S=v},renderBoss,renderEvent,findCard,renderTrail,byId,renderTimeline,renderEnd,renderDeath,showFinale,refresh,renderBook,bookCheck,dive,resumeRun,endThisRun,openMenu,openReport,openCards,jump,bet};
boot();
