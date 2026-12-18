/* ---------- time jump, round 2 (Anu, Dec 18) ----------
   The old jump shook the whole page (body.interf) and warped the art. Now it is calmer:
   every short piece of text on screen decodes through glitch glyphs, like the "world has ended"
   words on the title, and the art box tears with glitch rows and TV static.
   Overrides doWarp() from js/07-art.js (later scripts win). */
const JG_SEL='#bar, #tl, #side, #panel, #move, .zl';
const JG_GL='/\\|_-=#%01<>*+';
function jgNodes(){const out=[];document.querySelectorAll(JG_SEL).forEach(root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const t=n.data;if(!t.trim()||t.length>140)return NodeFilter.FILTER_REJECT;const p=n.parentElement;if(!p||p.closest('pre,svg,canvas,#scene,[aria-hidden=true]'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});let n;while((n=w.nextNode())&&out.length<400)out.push(n)});return out}
/* scramble every text node, strongest in the middle, then settle back; a node someone else rewrites is left alone */
function textGlitch(ms){return new Promise(res=>{const ns=jgNodes().map(n=>({n,o:n.data,last:n.data,d:Math.random()*.25}));const st=performance.now();
 (function f(){const k=(performance.now()-st)/ms;ns.forEach(x=>{if(!x.n.isConnected||x.n.data!==x.last)return;const kk=Math.min(1,Math.max(0,(k-x.d)/(1-x.d*.6)));const p=kk<.45?kk/.45:kk<.62?1:Math.max(0,1-(kk-.62)/.38);
  let s='';for(const ch of x.o)s+=ch===' '||ch==='\n'||Math.random()>p*.8?ch:JG_GL[Math.floor(Math.random()*JG_GL.length)];x.n.data=s;x.last=s});
  if(k<1)requestAnimationFrame(f);else{ns.forEach(x=>{if(x.n.isConnected&&x.n.data===x.last)x.n.data=x.o});res()}})()})}
function doWarp(ms=1150){return new Promise(r=>{if(RM){r();return}const z=document.getElementById('zone');z&&z.classList.add('static');
 textGlitch(ms*.9);pre.classList.remove('tear');void pre.offsetWidth;pre.classList.add('tear');
 const st=performance.now();const iv=setInterval(()=>{const k=(performance.now()-st)/ms;glitch=k<.4?.15+k*1.6:Math.max(0,.79-(k-.4)*1.3);if(k>=1){clearInterval(iv);glitch=0;z&&z.classList.remove('static');r()}},40)})}
