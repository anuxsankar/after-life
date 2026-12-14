/* After Life: where you can jump next.
   Bosses are gates: you can jump to a fight, but never past one. */
function gateAhead(){return avail().find(e=>e.y>curY()&&!S.done.includes(e.id)&&!S.skip.includes(e.id)&&isGate(e))||null}
function trailOpts(){const gate=gateAhead();let c=avail().filter(e=>e.y>curY()&&!S.done.includes(e.id)&&!S.skip.includes(e.id)&&(S.branch||e.y<=2026));if(gate)c=c.filter(e=>e.y<=gate.y);
 const idx=S.strat==='watcher'?[0,1,3,6]:[0,2,5];const out=[];idx.forEach(i=>{const e=c[Math.min(i,c.length-1)];if(e&&!out.includes(e))out.push(e)});
 const un=c.find(e=>e.req&&!out.includes(e));if(un){if(out.length>=3)out[1]=un;else out.push(un)}
 const cu=c.slice(0,7).find(e=>e.cult&&!out.includes(e));if(cu){if(out.length>=3)out[out[1]===un?2:1]=cu;else out.push(cu)}
 if(gate&&!out.includes(gate)&&c.includes(gate)){out[out.length>=3?out.length-1:out.length]=gate}
 /* your way's next own moment is always offered */
 const wm=c.find(e=>e.way&&!out.includes(e));if(wm)out.push(wm);
 /* the vision's next moment is always reachable */
 const v=S.vision&&!S.vision.grow&&visionOf(S.vision.id);const vs=v&&nextStep(v);const ve=vs&&byId[vs.ev];if(ve&&c.includes(ve)&&!out.includes(ve)){if(out.length>=3)out[1]=ve;else out.push(ve)}
 return[...new Set(out)].sort((a,b)=>a.y-b.y)}
function passed(to){return avail().filter(e=>e.y>curY()&&e.y<to.y&&!S.done.includes(e.id)&&!S.skip.includes(e.id))}
