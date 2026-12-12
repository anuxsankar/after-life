/* After Life: hud */
/* ---------- peek ---------- */

/* ---------- timeline ---------- */
const TLY0=-9.61,TLF=.8;
function tlx(y){const v=ly(y);return v<0?Math.max(0,(1-v/TLY0))*TLF:TLF+(1-TLF)*Math.min(1,v/6)}
function renderTimeline(opts){const el=$('#tl');if(!el)return;el.hidden=!S.strat||S.scr==='start';if(el.hidden)return;const cy=curY();const known=Math.max(cy,...(opts||[]).map(e=>e.y),S.branch?2026:2026);const kx=tlx(known)*100;let h=`<div class="ax" style="width:${kx}%"></div><div class="ax k" style="width:${tlx(cy)*100}%"></div>`;
const TK=[[-4e9,'4 billion years ago'],[-5e8,'500 million'],[-6.6e7,'66 million'],[-2e6,'2 million'],[-1e5,'100,000'],[-1e4,'10,000'],[0,'year 1'],[1800,'1800'],[2026,'2026'],[2200,'2200'],[1e4,'year 10,000'],[1e6,'a million years on']];let lastX=-99;TK.forEach(([y,l],i)=>{const x=tlx(y)*100;if(y>known+1||(x-lastX<11||x>78&&y!==2026&&kx<80)&&i)return;lastX=x;h+=`<span class="tk${y===2026||i===0?' k':''}${i===0?' k0':''}" style="left:${x}%">${l}</span>`});
S.path.forEach(p=>{const e=byId[p.id];if(!e||p.id===S.cur)return;h+=`<span class="dt${p.o===2?' bad':''}" style="left:${tlx(e.y)*100}%" title="${esc(e.n)}, ${esc(fmtY(e.y))}"></span>`});S.skip.forEach(id=>{const e=byId[id];if(e&&e.y<=known)h+=`<span class="dt sk" style="left:${tlx(e.y)*100}%" title="Skipped: ${esc(e.n)}"></span>`});(opts||[]).forEach(e=>h+=`<span class="dt op" data-go="${e.id}" style="left:${tlx(e.y)*100}%" title="${esc(e.n)}, ${esc(fmtY(e.y))}: ${cost(cy,e.y)} energy"></span>`);
if(S.cur)h+=`<span class="cu" style="left:${tlx(cy)*100}%" title="You are here">▼</span>`;if(kx<99)h+=`<div class="fog" style="left:${kx}%"></div>${kx<80?`<span class="tk fut">The future · not decided yet</span>`:''}`;el.innerHTML=h}
$('#tl').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&S.scr==='trail')jump(b.dataset.go)});
