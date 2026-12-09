/* After Life: travel */
/* ---------- where next ---------- */
function trailOpts(){const c=avail().filter(e=>e.y>curY()&&!S.done.includes(e.id)&&!S.skip.includes(e.id)&&(S.branch||e.y<=2026));const idx=S.strat==='watcher'?[0,1,3,6]:[0,2,5];const out=[];idx.forEach(i=>{const e=c[Math.min(i,c.length-1)];if(e&&!out.includes(e))out.push(e)});const un=c.find(e=>e.req&&!out.includes(e));if(un){if(out.length>=3)out[1]=un;else out.push(un)}const cu=c.slice(0,7).find(e=>e.cult&&!out.includes(e));if(cu){if(out.length>=3)out[out[1]===un?2:1]=cu;else out.push(cu)}return[...new Set(out)].sort((a,b)=>a.y-b.y)}
function passed(to){return avail().filter(e=>e.y>curY()&&e.y<to.y&&!S.done.includes(e.id)&&!S.skip.includes(e.id))}
