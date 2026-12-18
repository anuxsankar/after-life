/* ---------- keyboard play: arrow keys move between the actions on screen, Space or Enter does the highlighted one ----------
   Every screen's actions (choices, cards to keep, jump targets, stances, buttons) form one list in reading order.
   After a new screen appears, a keyboard player's highlight lands on its first action, with a short guard so a
   held or double-tapped Space can't pick something unseen. Letters open the dock: W world right now, P party, O Oracle, Y 2026, J journey, B book, M menu. */
(()=>{let kb=false,guardT=0;
const ACT='.whatif,.ch,.tr,[data-stance],.rps,[data-stake],[data-pick],.btn,#frow .fslot[tabindex],.board .dc';
const vis=el=>el.offsetParent!==null&&!el.disabled&&el.getAttribute('aria-disabled')!=='true'&&!el.closest('[hidden],.picked');
function scope(){const o=$('#oracleov');if(o)return o.classList.contains('shown')?[o]:[];const r=$('#reward');if(r)return r.classList.contains('shown')?[r]:[];
 if(document.body.classList.contains('introOn')||!$('#menu').hidden||(!$('#sheet').hidden&&!$('#sheet').classList.contains('float')))return null;return [$('#panel'),$('#move')].filter(Boolean)}
function acts(){const sc=scope();if(!sc)return null;const seen=new Set(),out=[];sc.forEach(z=>z.querySelectorAll(ACT+(z.id==='oracleov'?',[data-ov]':'')).forEach(el=>{if(!seen.has(el)&&vis(el)&&!el.closest('.lnk')){seen.add(el);out.push(el)}}));
 // a card already kept: its sibling is no longer an action
 if(S&&S.foundKept!=null)return out.filter(el=>el.dataset.pick==null);return out}
function mark(el){if(!el)return;if(!el.hasAttribute('tabindex')&&!/^(BUTTON|A|INPUT)$/.test(el.tagName))el.tabIndex=0;el.focus({preventScroll:true});el.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}
addEventListener('pointerdown',()=>{kb=false},true);
// screens that change part of themselves (a new fight round) can hand a keyboard player's highlight to their next action
window.kbMark=el=>{if(kb&&el){guardT=performance.now()+350;mark(el)}};
addEventListener('keydown',e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.target.closest&&e.target.closest('input,textarea'))return;
 if(/^Arrow|^ $|^Enter$/.test(e.key))kb=true;
 if((e.key===' '||e.key==='Enter')&&typeof typingNow==='function'&&typingNow)return; // Space skips typing first
 const k=e.key;
 // letters open a tab; the same letter again (or Esc) closes it
 if(/^[a-z]$/i.test(k)&&!$('#oracleov')&&!$('#reward')&&S&&S.strat&&!document.body.classList.contains('introOn')){const kk=k.toLowerCase(),m={p:'party',o:'oracle',y:'world',j:'journey',b:'book',w:'now'}[kk];const sh=$('#sheet');
  if(kk==='m'){e.preventDefault();if(!$('#menu').hidden)closeMenu();else{if(!sh.hidden)closeSheet();$('#menuBtn')?.click()}return}
  if(m&&document.querySelector(`[data-dock="${m}"]`)){e.preventDefault();if(!$('#menu').hidden)closeMenu();if(!sh.hidden&&sh.dataset.k===m){closeSheet();return}openDock(m);return}}
 const list=acts();if(!list)return;
 if(!list.length)return;const a=document.activeElement,i=list.indexOf(a);
 if(/^Arrow(Up|Down|Left|Right)$/.test(k)){e.preventDefault();const d=k==='ArrowDown'||k==='ArrowRight'?1:-1;mark(i<0?list[d>0?0:list.length-1]:list[(i+d+list.length)%list.length]);return}
 if(k===' '||k==='Enter'){if(performance.now()<guardT){e.preventDefault();return}
  if(i>=0){if(a.dataset.pick!=null||!/^(BUTTON|A)$/.test(a.tagName)){e.preventDefault();a.click()}return} // buttons click themselves
  e.preventDefault();const big=list.filter(el=>el.matches('.btn.big'));const pick=list.filter(el=>!el.matches('.btn,.fslot'));
  if(big.length&&!pick.length)big[0].click();else mark(list[0])}},false);
// a new screen: put a keyboard player's highlight on its first action
let pend=0;const settle=()=>{cancelAnimationFrame(pend);pend=requestAnimationFrame(()=>{if(!kb)return;const list=acts();if(!list||!list.length)return;const a=document.activeElement;if(list.includes(a))return;
 const first=list.find(el=>!el.matches('.btn:not(.big),.fslot'))||list[0];guardT=performance.now()+350;mark(first)})};
// cards found after a roll: once the result has been read, bring both cards fully into view (no Page Down needed)
let pickT=0;const showPick=()=>{clearTimeout(pickT);if(!$('#move .pair:not(.picked)'))return;pickT=setTimeout(()=>{const r=$('#move .reveal');if(!r||$('#move .pair.picked'))return;const b=r.getBoundingClientRect();const over=b.bottom+16-innerHeight;if(over>0)scrollBy({top:over,behavior:RM?'auto':'smooth'})},RM?0:1100)};
['#panel','#move'].forEach(q=>{const z=$(q);z&&new MutationObserver(()=>{settle();showPick()}).observe(z,{childList:true})});
new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.id==='reward'||n.id==='oracleov')))settle()}).observe(document.body,{childList:true});
// the Oracle overlay becomes usable once its visions are shown
new MutationObserver(()=>{['#oracleov','#reward'].forEach(q=>{const o=$(q);if(o&&o.classList.contains('shown')&&!o._kb){o._kb=1;settle()}})}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
// a small hint the first time a run starts, and whenever a keyboard player arrives at a new run
window.keyHint=()=>{if(matchMedia('(pointer:coarse)').matches||localStorage.getItem('al_kbhint')>2)return;localStorage.setItem('al_kbhint',(+localStorage.getItem('al_kbhint')||0)+1);
 const h=document.createElement('div');h.id='kbhint';h.innerHTML='<kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> move · <kbd>Space</kbd> choose · <kbd>P</kbd> cards · <kbd>O</kbd> Oracle · <kbd>M</kbd> menu';document.body.appendChild(h);
 requestAnimationFrame(()=>h.classList.add('on'));const bye=()=>{h.classList.remove('on');setTimeout(()=>h.remove(),500);removeEventListener('keydown',bye,true);removeEventListener('pointerdown',bye,true)};addEventListener('keydown',bye,true);addEventListener('pointerdown',bye,true);setTimeout(bye,5000)};
})();
