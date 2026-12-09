/* After Life: boot */
/* ---------- boot ---------- */
function start(data){S=Object.assign(fresh(),data&&data.S?data.S:{});if(S.scr!=='start'){tOn=false;tEl.hidden=true}else{tMeasure();if(RM)tDraw(1);else requestAnimationFrame(tLoop)}measure();if(!RM)requestAnimationFrame(frame);const s=S.scr;if(s==='event'&&S.cur)renderEvent();else if(s==='result'&&S.last){const e=byId[S.cur];setScene(e.sc,e.v);renderResult()}else if(s==='trail'&&S.cur){const e=byId[S.cur];setScene(e.sc,e.v);renderTrail()}else{S=fresh();renderStart()}if(RM)draw(1)}
window.__tg={get S(){return S},renderBoss,renderEvent,findCard,renderTrail,drawPlant,byId,renderTimeline,renderEnd,renderDeath,showFinale,refresh,renderBook,bookCheck};
window.claude?.hot?.snapshot?.(()=>({S}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
