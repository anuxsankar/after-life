/* After Life: core */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
STRATS.forEach(s=>s.bon=e=>s.up.includes(e.sub)?10:s.down.includes(e.sub)?-5:0);
