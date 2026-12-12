/* After Life: the Oracle. At the first moment of each age, if no vision is running, it offers two.
   Following one is free. Choices that lead to it are marked. If it comes true you get a coin (up to 3),
   spent on "Reroll (1 coin)" when a choice doesn't work. Failing a vision costs nothing. */
const visionOf=id=>VISIONS.find(v=>v.id===id);
/* a vision is still possible if every step lies ahead (or is done right) and its moments can still happen */
function visionPossible(v){let ok=true,started=false;for(const s of v.steps){const e=byId[s.ev];if(!e)return false;const p=S.path.find(q=>q.id===s.ev);if(p&&p.o!=null){if(s.ch!=null&&!(p.ch===s.ch&&p.o===0))return false;started=true;continue}if(S.skip.includes(s.ev)||e.y<=curY())return false}return ok}
function visionDone(v){return v.steps.every(s=>{const p=S.path.find(q=>q.id===s.ev);return p&&p.o!=null&&(s.ch==null||(p.ch===s.ch&&p.o===0))})}
function nextStep(v){return v.steps.find(s=>{const p=S.path.find(q=>q.id===s.ev);return !(p&&p.o!=null)})}
function growGoal(){const fut=avail().filter(e=>e.y>curY()&&!S.done.includes(e.id)&&!S.skip.includes(e.id));if(fut.length<4)return null;const k=TR().slice().sort((a,b)=>S.st[a]-S.st[b])[0];if(S.st[k]>=8)return null;const by=fut[Math.min(4,fut.length-1)];return{id:'grow',grow:1,k,v:Math.min(10,S.st[k]+2),by:by.id,n:`${SN[k]} reaches ${Math.min(10,S.st[k]+2)}`,t:`I see ${SN[k]} at ${Math.min(10,S.st[k]+2)} before ${by.n}.`}}
/* called when you arrive at a moment */
function oracleArrive(e){if(S.vision||e.final)return;const era=e.era;S.oracleEra=S.oracleEra||{};if(S.oracleEra[era])return;S.oracleEra[era]=1;
 const opts=VISIONS.filter(v=>!S.visions.includes(v.id)&&visionPossible(v)&&!nextStepIsHere(v,e)).sort(()=>rnd()-.5).slice(0,2);const g=growGoal();while(opts.length<2&&g&&!opts.includes(g))opts.push(g);if(opts.length)S.oracleOffer=opts.map(o=>o.grow?o:o.id)}
function nextStepIsHere(v,e){const s=nextStep(v);return false&&s&&s.ev===e.id}
function followVision(i){const o=S.oracleOffer&&S.oracleOffer[i];if(!o)return;S.vision=typeof o==='string'?{id:o}:o;S.oracleOffer=null;refresh();if(S.scr==='event')renderEventBody(false)}
function leadsTo(e,i){const v=S.vision;if(!v||v.grow)return false;const vv=visionOf(v.id);const s=nextStep(vv);return s&&s.ev===e.id&&s.ch===i}
function growLeads(c){const v=S.vision;return v&&v.grow&&Object.keys(eff(c.fx)).includes(v.k)&&eff(c.fx)[v.k]>0}
/* after each moment: did the vision come true, or fail? */
function visionCheck(){const v=S.vision;if(!v)return '';if(v.grow){if(S.st[v.k]>=v.v)return visionWin(v,`${SN[v.k]} reached ${v.v}.`);const by=byId[v.by];if(S.done.includes(v.by)||S.skip.includes(v.by)||curY()>=by.y){S.vision=null;toast(`<b>The vision fades</b><span>${SN[v.k]} did not reach ${v.v} in time. It costs you nothing.</span>`,{ic:'oracle'});return ''}return ''}
 const vv=visionOf(v.id);if(visionDone(vv))return visionWin(v,vv.n+'.');if(!visionPossible(vv)){S.vision=null;toast(`<b>The vision fades</b><span>${esc(vv.n)}. This timeline can’t reach it now. It costs you nothing.</span>`,{ic:'oracle'});return ''}return ''}
function visionWin(v,what){S.vision=null;S.coins=Math.min(3,(S.coins||0)+1);let extra='';if(!v.grow){const vv=visionOf(v.id);S.visions.push(v.id);if(!PREFS.visions.includes(v.id)){PREFS.visions.push(v.id);savePrefs()}turn('A vision came true: '+vv.n,2);
  if(vv.card){const c=visionCard(vv);S.cards=S.cards||[];S.cards.push(c);extra+=` <b>${esc(c.n)}</b> joins your cards: a legendary card that is never used up.`}if(vv.now)extra+=` Your 2026 changes: ${esc(vv.now[0].toLowerCase())} is now <b>${esc(vv.now[1])}</b>.`;
  toast(`<b>A vision came true</b><span>${esc(vv.n)}. ${vv.card?esc(vv.card.n)+' joined your cards.':''}</span>`,{ic:'oracle',dock:'party',act:'See your party'})}
 return `<div class="newm oracle win"><pre class="oracle-art oart" aria-hidden="true" data-oart></pre><p>${I('oracle')}<b>The vision comes true:</b> ${esc(what)}${extra} You also get a coin (${S.coins} of 3) to reroll a choice that doesn’t work.</p></div>`}
/* what a vision pays, shown before you choose it */
function visionCard(v){const era=byId[S.cur]?byId[S.cur].era:'';return{n:v.card.n,k:mapStat(v.card.k)||TR()[0],A:v.card.A,D:v.card.D,kind:v.card.kind,rar:'legendary',keep:1,era,vis:v.id}}
function prizeHtml(v,big){if(v.grow)return `<p class="vpz">${I('coin')}If it comes true: a coin to reroll a choice that doesn’t work.</p>`;
 if(!big)return `<p class="vpz">${I('cards')}Prize: <b>${esc(v.card.n)}</b> (legendary) · ${I('city')}a change in 2026 · ${I('coin')}a coin</p>`;
 return `<div class="vprize"><p class="vpl">If it comes true, you get</p><div class="vprow">${bigCard(visionCard(v),'sm')}<ul><li>${I('cards')}<span><b>${esc(v.card.n)}</b>, a legendary card that is never used up</span></li><li>${I('city')}<span>In 2026, ${esc(v.now[0].toLowerCase())}: <b>${esc(v.now[1])}</b> <small>(in our world: ${esc(v.now[2])})</small></span></li><li>${I('coin')}<span>A coin to reroll a choice that doesn’t work</span></li></ul></div></div>`}
/* the offer as its own moment: an overlay with the two visions side by side */
function openOracle(){if($('#oracleov')||$('#reward')||!S.oracleOffer)return;const opts=S.oracleOffer.map(o=>typeof o==='string'?visionOf(o):o);const d=document.createElement('div');d.id='oracleov';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','The Oracle offers you a vision');
 d.innerHTML=`<div class="obox"><h2 class="rwh">The Oracle offers you a vision</h2><p class="osub">Follow one for free. If your timeline makes it come true, you win its prize. Nothing is lost if it fails.</p><div class="ovis">${opts.map((v,i)=>ovCard(v,i)).join('')}</div><div class="row ovact"><button class="lnk" data-ov="-1">No thanks</button><button class="lnk" data-ov="later">Decide later</button></div></div>`;
 document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));oracleWaves(d);
 d.addEventListener('click',ev=>{const b=ev.target.closest('[data-ov]');if(!b){if(ev.target===d&&d.classList.contains('shown'))closeOracle();return}const v=b.dataset.ov;if(v==='later')return closeOracle();if(v==='-1'){S.oracleOffer=null;closeOracle();refresh();return}closeOracle();followVision(+v);toast(`<b>You follow the vision</b><span>Choices that lead to it are marked ${I('oracle')}.</span>`,{ic:'oracle'})})}
/* one vision, read top to bottom: what it is, what 2026 would look like, the card you win, how hard it is */
function ovCard(v,i){const steps=v.grow?'':`<span class="ochip">${v.steps.length} step${v.steps.length>1?'s':''}</span><span class="oclue">First: ${esc(v.steps[0].clue)}</span>`;
 if(v.grow)return `<div class="ovc"><p class="ovn">${I(visIcon(v))}<b>${esc(v.n)}</b></p><p class="ovq">“${esc(v.t)}”</p><div class="onow"><span class="onl">Prize</span><b>A coin</b><small>Reroll a choice that doesn’t work.</small></div><button class="btn big" data-ov="${i}">Follow this vision</button></div>`;
 return `<div class="ovc"><p class="ovn">${I(visIcon(v))}<b>${esc(v.n)}</b></p><p class="ovq">“${esc(v.t)}”</p>
 <div class="onow"><span class="onl">${I('city')}Your 2026 if it comes true</span><span class="onk">${esc(v.now[0])}</span><b>${esc(v.now[1])}</b><small>In our world: ${esc(v.now[2])}</small></div>
 <div class="owin">${bigCard(visionCard(v),'md')}<div class="owt"><span class="onl">${I('cards')}You win</span><b>${esc(v.card.n)}</b><span>A legendary card that is never used up.</span><span class="ocoin">${I('coin')}Plus a coin to reroll a choice.</span><div class="odiff">${steps}</div></div></div>
 <button class="btn big" data-ov="${i}">Follow this vision</button></div>`}
/* opening: ripples spread around the Oracle's closed eye, it opens, rises to the top, and the visions appear under it. Click or any key skips. */
function oracleWaves(d){const show=()=>{if(d.classList.contains('shown'))return;d.classList.add('shown');setTimeout(()=>attn(d.querySelector('.rwh'),800),150)};
 if(RM){d.classList.add('shown','still');return}d.classList.add('intro');const cv=document.createElement('canvas');cv.className='owaves';d.prepend(cv);const x=cv.getContext('2d');
 const col=getComputedStyle(document.body).getPropertyValue('--a').trim()||'#7fe0d4';const CH=' .·:-=+*≈#';let W,H,cw=8,chh=16,cols,rows,ew=10,eh=18;
 const size=()=>{const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;x.setTransform(r,0,0,r,0,0);x.font='13px "Departure Mono",monospace';cw=Math.ceil(x.measureText('M').width)||8;chh=16;cols=Math.ceil(W/cw);rows=Math.ceil(H/chh);x.font='16px "Departure Mono",monospace';ew=x.measureText('M').width||10};size();addEventListener('resize',size);
 const t0=performance.now();let skipped=false;const skip=()=>{skipped=true};d.addEventListener('pointerdown',skip,{once:true});addEventListener('keydown',skip,{once:true});
 const ease=u=>u<=0?0:u>=1?1:1-Math.pow(1-u,3);let off=0;
 (function f(now){if(!d.isConnected){removeEventListener('resize',size);removeEventListener('keydown',skip);return}
  let t=(now-t0)/1000+off;if(skipped&&t<2.2){off+=2.2-t;t=2.2}
  const shut=t<.75?2:t<1?1:0,rise=ease((t-1.35)/.6),topY=78,eyY=H/2+(topY-H/2)*rise;
  if(t>=1.75)show();const shown=d.classList.contains('shown');
  x.clearRect(0,0,W,H);x.textBaseline='top';x.fillStyle=col;x.font='13px "Departure Mono",monospace';
  const cx=cols/2,cy=eyY/chh,R=Math.max(cols,rows*2),front=t*R*.55;
  const ax=cx+Math.sin(t*.7)*cols*.1,ay=cy+Math.cos(t*.5)*rows*.06,bx=cx-Math.sin(t*.6)*cols*.1,by=cy-Math.cos(t*.8)*rows*.06;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const dx=i-cx,dy=(j-cy)*2,dd=Math.hypot(dx,dy);if(dd>front||dd<14)continue;
   const d1=Math.hypot(i-ax,(j-ay)*2),d2=Math.hypot(i-bx,(j-by)*2);let v=(Math.sin(d1*.42-t*3.2)+Math.sin(d2*.42-t*3.2))/2;
   const edge=Math.max(0,1-(front-dd)/3);v=v*.5+.5;v=v*v;v=Math.min(1,v*(1.15-Math.min(1,dd/(R*.7)))*1.3+edge*.35);
   const k=Math.floor(v*(CH.length-1));if(k<2)continue;x.globalAlpha=(shown?.14:.7)*(.35+v*.65);x.fillText(CH[k],i*cw,j*chh)}
  const art=oracleArt(t,shut).split('\n'),aw=art[0].length*ew,ah=art.length*eh,ex=W/2-aw/2,ey=eyY-ah/2;
  x.font='16px "Departure Mono",monospace';x.globalAlpha=Math.min(1,t*3);art.forEach((r,k)=>x.fillText(r,ex,ey+k*eh));
  x.globalAlpha=1;requestAnimationFrame(f)})(t0)}
function closeOracle(){const d=$('#oracleov');if(!d)return;d.classList.remove('on');setTimeout(()=>d.remove(),RM?0:250)}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#oracleov'))closeOracle()});
function scheduleOracle(){/* the Oracle no longer opens by itself (Anu): its box and dock show the offer, the player opens it */}
/* the Oracle's box in Looking ahead */
const VIC={fiveeyes:'life',dinos:'danger',cousins:'people',romansteam:'tech',latin:'book',ming:'city',nowar:'peace',cleanair:'city',climate:'storm'};
function visIcon(v){return v.grow?v.k:(VIC[v.id]||'star')}
function oracleBox(){if(!S.strat)return '';const eye='<pre class="oart" aria-hidden="true" data-oart></pre>';if(S.oracleOffer){const opts=S.oracleOffer.map(o=>typeof o==='string'?visionOf(o):o);return box('oracle',`${I('oracle')}The Oracle${coinChip()}`,`${opts.length} visions for you`,`${eye}<p class="small">It has <b>${opts.length} visions</b> for you, each with a prize: ${opts.map(v=>v.grow?'a coin':`<b>${esc(v.card.n)}</b>`).join(' or ')}.</p><div class="row"><button class="btn sm oglow" data-ovopen="1">${I('oracle')}See the visions</button><button class="lnk" data-vis="-1">No thanks</button></div>`,{open:true,cls:'oraclebox offer'})}
 const v=S.vision;if(!v)return box('oracle',`${I('oracle')}The Oracle${coinChip()}`,'Watching',`${eye}<p class="muted small">The Oracle is watching your timeline. At the start of each age it may offer you a vision with a prize.</p>`,{open:true,cls:'oraclebox'});if(v.grow)return box('oracle',`${I('oracle')}Your vision${coinChip()}`,esc(v.n),`<pre class="oart" aria-hidden="true" data-oart></pre><p>“${esc(v.t)}”</p><p class="muted small">Choices that raise ${SN[v.k]} are marked ${I('oracle')}. Deadline: ${esc(byId[v.by].n)}.</p>`,{open:true,cls:'oraclebox'});
 const vv=visionOf(v.id);const ns=nextStep(vv);return box('oracle',`${I('oracle')}Your vision${coinChip()}`,esc(vv.n),`<pre class="oart" aria-hidden="true" data-oart></pre><p>“${esc(vv.t)}”</p>${prizeHtml(vv)}<ol class="vsteps">${vv.steps.map(s=>{const p=S.path.find(q=>q.id===s.ev);const done=p&&p.o!=null;return `<li class="${done?'done':s===ns?'now':''}">${done?'✓ '+esc(byId[s.ev].n):s===ns?esc(s.clue):'? ? ?'}</li>`}).join('')}</ol><p class="muted small">Choices that lead to it are marked ${I('oracle')}.</p>`,{open:true,cls:'oraclebox'})}
$('#side').addEventListener('click',e=>{if(e.target.closest('[data-ovopen]')){e.stopPropagation();openOracle();return}const b=e.target.closest('[data-vis]');if(!b)return;e.stopPropagation();const i=+b.dataset.vis;if(i<0){S.oracleOffer=null;refresh();return}followVision(i)},true);
