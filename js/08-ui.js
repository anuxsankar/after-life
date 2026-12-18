/* After Life: interface helpers. The header, popovers that explain every number, folding side boxes, typing. */
const panel=$('#panel');
const wait=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
const isTele=()=>{const y=curY();return S.cur&&y>=1700&&y<1946};
const firstSentence=s=>{const m=String(s||'').match(/^.*?[.!?](\s|$)/);return m?m[0].trim():String(s||'')};

/* ---------- typing: big moments type with a little personality; everything else appears at once ---------- */
let typingNow=null;
const textKey=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h.toString(36)};
/* skeleton placeholders: the shape of what is coming, so the page does not collapse and jump while it loads */
const SKEL={moment:()=>`<div class="zin skz" aria-hidden="true"><div class="skl tg"><i></i></div><div class="skl hh"><i></i></div><div class="skl"><i></i><i></i><i></i><i></i></div></div>`,move:(n=2)=>`<div class="skz" aria-hidden="true">${'<div class="skc"><div class="skl"><i></i><i></i></div></div>'.repeat(n)}</div>`,result:()=>`<div class="skz" aria-hidden="true"><div class="skl hh"><i></i></div><div class="skl"><i></i><i></i><i></i></div><div class="skc"><div class="skl"><i></i><i></i></div></div></div>`};
function typeOut(el,text,opt={}){return new Promise(res=>{const key=textKey(text);const seen=PREFS.seenText.includes(key);
 if(RM||!text||(PREFS.fast&&!opt.quick)||(!opt.big&&!opt.slow&&!opt.quick)||(seen&&!opt.always)){el.textContent=text;res();return}
 /* skeleton (Dec 14): the paragraph takes its full size first, with grey lines where the words will land, so nothing below it moves while it types */
 {el.textContent=text;const h=el.offsetHeight;el.textContent='';if(h){el.style.minHeight=h+'px';el.classList.add('sk')}const r0=res;res=()=>{el.classList.remove('sk');el.style.minHeight='';r0()}}
 let stop=false;const finish=()=>{stop=true};typingNow=finish;
 const words=text.split(' ');const cand=words.map((w,i)=>[w,i]).filter(([w])=>/^[a-z]{6,}$/.test(w));const slip=opt.big&&cand.length&&Math.random()<.7?cand[Math.floor(Math.random()*cand.length)][1]:-1;
 let out='';const base=opt.quick?7:opt.slow?38:20;
 (async()=>{for(let wi=0;wi<words.length;wi++){const w=words[wi]+(wi<words.length-1?' ':'');
   if(wi===slip&&!stop){const bad=w.slice(0,2)+w[3]+w[2]+w.slice(4,Math.max(5,w.length-2));for(const ch of bad){if(stop)break;out+=ch;el.textContent=out;await new Promise(r=>setTimeout(r,base))}await new Promise(r=>setTimeout(r,stop?0:380));for(let k=0;k<bad.length&&!stop;k++){out=out.slice(0,-1);el.textContent=out;await new Promise(r=>setTimeout(r,45))}}
   for(const ch of w){if(stop)break;out+=ch;el.textContent=out;await new Promise(r=>setTimeout(r,ch==='.'?(opt.slow?520:300):ch===','?150:base))}
   if(stop)break}
  el.textContent=text;typingNow=null;if(!PREFS.seenText.includes(key)){PREFS.seenText.push(key);if(PREFS.seenText.length>600)PREFS.seenText.splice(0,100);savePrefs()}res()})()})}
addEventListener('keydown',e=>{if(typingNow&&(e.key===' '||e.key==='Enter')&&!e.target.closest('input,button')){e.preventDefault();typingNow()}});
panel.addEventListener('click',()=>{if(typingNow)typingNow()});

/* ---------- the header: one line with year, era, clock, five stats, coins, energy and the menu ---------- */
/* themes (Dec 18): paper (black ink on off-white, the default) or night (the original dark look). The interface uses one
   mid-tone shade of the era colour (--ai) that reads on both; the art keeps the bright one (--a). */
function themeNow(){return PREFS.theme==='night'?'night':'paper'}
/* light layout (Dec 18): the story and the question stay on screen, the detail is one tap away; Menu "Show more detail" brings it all back */
function detailOn(){return !!PREFS.detail}
function applyTheme(){document.documentElement.classList.toggle('paper',themeNow()==='paper');document.documentElement.classList.toggle('light',!detailOn());const m=document.querySelector('meta[name=theme-color]');if(m)m.content=themeNow()==='paper'?'#e9e3d6':'#070707'}
/* one mid-tone shade of a colour that reads on black and on off-white alike (relative luminance about 0.17, Anu Dec 18) */
function midOf(hex){const h=String(hex).trim().replace('#','');if(h.length<6)return null;const c=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(...c),mn=Math.min(...c),d=mx-mn,l0=(mx+mn)/2;if(d<.12)return null;
 let hh=mx===c[0]?((c[1]-c[2])/d)%6:mx===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4;hh=(hh*60+360)%360;const S=Math.min(.78,Math.max(.5,d/(1-Math.abs(2*l0-1))));
 const rgb=L=>{const C=(1-Math.abs(2*L-1))*S,X=C*(1-Math.abs((hh/60)%2-1)),m=L-C/2,[a,b,e]=hh<60?[C,X,0]:hh<120?[X,C,0]:hh<180?[0,C,X]:hh<240?[0,X,C]:hh<300?[X,0,C]:[C,0,X];return [a+m,b+m,e+m]};
 const lum=v=>v.map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);let lo=0,hi=1;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(lum(rgb(m))<.17)lo=m;else hi=m}
 return '#'+rgb(lo).map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')}
applyTheme();
function bar(y,label){const acc=S.scr==='death'?'#ff4b3a':ACC[label]||'#e8e6df';document.documentElement.style.setProperty('--a',acc);document.documentElement.style.setProperty('--ai',midOf(acc)||'var(--ink)');
 $('#yr').textContent=y==null?'The end of time':fmtY(y);$('#era').textContent=label||'';
 const on=!!S.strat&&!['start','strat','book'].includes(S.scr);
 $('#res').innerHTML=on?`${S.coins?`<button class="coins tapx" data-tap="coin" aria-label="Coins: ${S.coins}">${I('coin')}<b>${S.coins}</b></button>`:''}<button class="energy tapx${['',' elow',' ecrit'][eLevel()]}" data-tap="energy" aria-label="Energy ${S.drift}${eLevel()?', running low':''}. Tap for details.">${I('energy')}<span class="el">${isTele()?'ENERGY':'Energy'}</span><b>${S.drift}</b></button>`:'';
 const ck=$('#clk');if(S.scr==='death'){ck.hidden=false;ck.className='clk near';ck.innerHTML=`${I('clock')}<b>midnight</b>`}
 else if(on){const s=clockSecs();const prev=S.clock;ck.hidden=false;ck.className='clk tapx'+(s<120?' near':'')+(prev&&s<prev&&!RM?' tick':'');ck.dataset.tap='clock';ck.innerHTML=`${I('clock')}<span class="cl">Doomsday clock: </span><b>${clockShort(s)}</b>`;S.clockPrev=prev;S.clock=s}else ck.hidden=true;
 $('#menuBtn').hidden=!on;document.body.classList.toggle('inrun',on);if(on&&!['trail','jumping','replay','death','end'].includes(S.scr))setTimeout(eWarnCheck,900)}
const ly=y=>y<2026?-Math.log10(2027-y):Math.log10(y-2025);
const unly=v=>v<0?2027-Math.pow(10,-v):2025+Math.pow(10,v);
function odometer(a,b,ms=1000){return new Promise(r=>{if(RM||a==null){r();return}const la=ly(a),lb=ly(b),st=performance.now();(function f(){const k=Math.min(1,(performance.now()-st)/ms),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;$('#yr').textContent=fmtY(Math.round(unly(la+(lb-la)*e)));if(k<1)requestAnimationFrame(f);else r()})()})}
let lastDSig='';
function renderStats(){const el=$('#hstats');if(!S.strat||['start','strat'].includes(S.scr)){el.innerHTML='';return}const d=S.delta||{};const sig=JSON.stringify(d)+S.path.length;const fresh=sig!==lastDSig&&Object.keys(d).length>0;lastDSig=sig;
 el.innerHTML=TR().map(k=>{const v=S.st[k];const dl=d[k]?`<span class="dl ${d[k]>0?'up':'dn'}">${d[k]>0?'+':'−'}${Math.abs(d[k])}</span>`:'';return `<button class="st tapx${v<=2?' low':''}${d[k]?(d[k]>0?' gup':' gdn')+(fresh&&!RM?' pulse':''):''}" data-tap="stat:${k}" aria-label="${SN[k]} ${v} of 10. Tap for details."><span class="l">${I(k)}<span class="sn">${SN[k]}</span><b>${v}</b>${dl}</span><span class="pips">${Array.from({length:10},(_,i)=>`<i class="${i<v?'on':''}"></i>`).join('')}</span></button>`}).join('')}

/* ---------- popovers: every number or status can be tapped for what it is, what moves it, and what to do ---------- */
const popEl=$('#pop');let popFor=null;
function pop(anchor,html){if(popFor===anchor&&!popEl.hidden){closePop();return}popFor=anchor;popEl.innerHTML=html+'<button class="pclose" aria-label="Close">×</button>';popEl.hidden=false;const r=anchor.getBoundingClientRect();const w=Math.min(340,innerWidth-16);popEl.style.width=w+'px';let x=r.left;if(x+w>innerWidth-8)x=innerWidth-8-w;popEl.style.left=Math.max(8,x)+'px';popEl.style.top=(r.bottom+8+scrollY)+'px'}
function closePop(){popEl.hidden=true;popFor=null}
popEl.addEventListener('click',e=>{if(e.target.closest('.pclose'))closePop()});
document.addEventListener('click',e=>{const t=e.target.closest('[data-tap]');if(t){e.preventDefault();e.stopPropagation();if(hovPop&&popFor===t&&!popEl.hidden){hovPop=false;return}hovPop=false;const k=t.dataset.tap;pop(t,k.startsWith('stat:')?statInfo(k.slice(5)):k==='energy'?energyInfo():k==='clock'?clockInfo():k==='coin'?coinInfo():k==='world'?worldInfo():k==='fight'?fightInfo():'');return}if(!popEl.hidden&&!e.target.closest('#pop'))closePop()},true);
addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});
function statInfo(k){const v=S.st[k];const src=S.statSrc[k];const ch=byId[S.cur]?byId[S.cur].ch.filter(c=>(c.use||[]).map(mapStat).includes(k)).length:0;
 return `<h3>${SI(k)}: ${v} of 10</h3><p>${esc(SD[k])}</p><p><b>What it does.</b> Every choice that depends on ${SN[k]} gets ${v>3?'+':''}${(v-3)*5}% (5% for each point above 3).${ch?` ${ch} choice${ch>1?'s':''} here depend${ch>1?'':'s'} on it.`:''}</p><p><b>What moves it.</b> Choices that list “${SN[k]} +” when they work, and disasters, choices that go wrong, and moments you skip.</p>${src?`<p class="muted">Last raised at ${esc(src.n)}: “${esc(src.t)}”.</p>`:''}<p class="${v<=2?'bad':'muted'}">${v<=2?`<b>Danger.</b> If it reaches 0, humanity ends. Pick choices that raise ${SN[k]}, and avoid ones that cost it.`:'If it ever reaches 0, humanity ends.'}</p>`}
function worldInfo(){if(!S.strat||!S.cur)return `<h3>The end of time</h3><p>Nothing is left. Only you.</p>`;const e=byId[S.cur],y=e.y;const h=HIST[e.id];const m=milestone();const LN=ladderNames();const hd=S.branch||headingTowards();const ch=(typeof facts==='function'?facts():[]).filter(f=>f.ch);
 return `<div class="world"><p class="eyebrow">The world in</p><h3>${esc(fmtY(y))}</h3><p class="muted">${esc(e.era)} · ${esc(e.n)}</p>${typeof worldMini==='function'?worldMini():''}${h?`<p><b>In our history:</b> ${esc(h.h)}.</p>`:''}<p class="es">Humanity right now</p><ul class="wst">${TR().map(k=>`<li class="${S.st[k]<=2?'bad':''}">${SI(k)}<i><u style="width:${S.st[k]*10}%"></u></i><b>${S.st[k]}</b></li>`).join('')}</ul><p class="es">How far humanity got</p><p>Step ${m} of 10${m?': '+esc(LN[m-1]):''}</p>${hd?`<p class="es">${S.branch?'Your future':'Heading towards'}</p><p>${esc(BR[hd].n)}</p>`:''}<p class="es">Different from our world</p>${S.fp.length||ch.length?`<ul class="wch">${S.fp.slice(-4).map(f=>`<li>${esc(fpPlain(f))}</li>`).join('')}${ch.slice(0,3).map(f=>`<li>2026: ${esc(f.l)} ${esc(f.v)} <small>(ours: ${esc(f.was)})</small></li>`).join('')}</ul>`:'<p class="muted">Nothing yet. It is still our history.</p>'}</div>`}
/* hover shows the same details as a tap, on devices with a mouse */
let hovT=null,hovPop=false;
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const t=e.target.closest&&e.target.closest('#bar [data-tap]');if(!t||t.contains(e.relatedTarget))return;clearTimeout(hovT);hovT=setTimeout(()=>{if(popFor===t&&!popEl.hidden)return;const k=t.dataset.tap;pop(t,k.startsWith('stat:')?statInfo(k.slice(5)):k==='energy'?energyInfo():k==='clock'?clockInfo():k==='coin'?coinInfo():k==='world'?worldInfo():'');hovPop=true},220)});
document.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse')return;const t=e.target.closest&&e.target.closest('#bar [data-tap]');if(!t||t.contains(e.relatedTarget))return;clearTimeout(hovT);const to=e.relatedTarget;if(to&&to.closest&&to.closest('#pop'))return;if(hovPop){hovT=setTimeout(()=>{if(!popEl.matches(':hover')){closePop();hovPop=false}},200)}});
popEl.addEventListener('pointerleave',e=>{if(hovPop&&e.pointerType==='mouse'){hovT=setTimeout(()=>{closePop();hovPop=false},200)}});
popEl.addEventListener('pointerenter',()=>clearTimeout(hovT));
/* energy warnings: 1 = low (not enough to stop at most moments), 2 = only a few jumps left */
function eNeed(){if(!S||!S.cur)return 0;const pre=curY()<2026;const n=avail().filter(e=>e.y>curY()&&(!pre||e.y<=2026)&&!S.done.includes(e.id)&&!S.skip.includes(e.id)&&!e.final).length+(pre?0:1);return Math.max(3,Math.round(n*.6)*3)}
function eLevel(){if(!S||S.drift==null||!S.cur||S.ended||S.mFrozen!=null)return 0;return S.drift<=9?2:S.drift<eNeed()?1:0}
function eWarn(){const l=eLevel();if(!l)return '';const j=Math.floor(S.drift/3),goal=curY()<2026?'2026':'the end';
 return l===2?`Only ${S.drift} energy left: about ${j} short jump${j===1?'':'s'}. When it runs out, your run is over.`:`Energy is running low: ${S.drift} left. Stopping at most moments to ${goal} needs about ${eNeed()}. Skip small moments, or win more.`}
function eWarnCheck(){const l=eLevel(),was=S.ewarn||0;if(l>was)toast(`<b>${l===2?'Almost out of energy':'Energy is running low'}</b><br>${eWarn()}`,{ic:'energy',ms:9000});S.ewarn=l}
function stopsTo2026(){return avail().filter(e=>e.y>curY()&&e.y<=2026&&!S.done.includes(e.id)&&!S.skip.includes(e.id)).length}
function energyInfo(){const n=stopsTo2026();const near=Math.min(n,Math.round(n*.6))*3,big=curY()<2026?cost(curY(),2026)-0:0;
 return `<h3>${I('energy')}Energy: ${S.drift}</h3>${eLevel()?`<p class="ewarn${eLevel()>1?' crit':''}">${I('danger')}${eWarn()}</p>`:''}<p>Energy pays for jumps through time. A near moment costs 3. Skipping ahead costs more: 1 for each small moment you skip, 2 for each big one.</p>${curY()<2026?`<div class="eg"><span>Reach 2026 stopping often</span><b>about ${Math.max(9,near)}</b></div><div class="eg"><span>Reach 2026 in one jump</span><b>${big}</b></div>`:''}<p class="es">Ways to get more</p><div class="ew"><b>Challenge Fate</b><span>Rock, paper, scissors on the “Where next?” screen. Win 10, lose 10.</span></div><div class="ew"><b>Full stats</b><span>A gain to a stat that is already 10 turns into 2 energy.</span></div><p class="es">If it runs out, history runs on without you, to the end.</p>`}
function clockInfo(){const s=clockSecs();return `<h3>${I('clock')}Doomsday clock: ${clockText(s)}</h3><p>How close humanity is to ending. It is worked out from your weakest stat and your average stat.</p><p><b>Moves towards midnight</b> when your weakest stats fall, or when a moment that could end humanity is close.</p><p><b>Moves away</b> when your stats rise.</p>`}
function coinInfo(){return `<h3>${I('coin')}Coins: ${S.coins} of 3</h3><p>The Oracle pays a coin when one of its visions comes true.</p><p><b>Spend one</b> on a reroll: when a choice doesn’t work, the dice screen offers “Reroll (1 coin)” to throw the die again.</p><p class="muted">You can hold 3. They don’t carry over to the next run.</p>`}

/* ---------- side boxes fold. Closed: one key fact and the whole box is tappable. Open: the title row folds it. ---------- */
function box(id,title,key,body,o={}){if(BOXRAW)return `<div class="rawbox">${body}</div>`;const open=PREFS.fold[id]!=null?PREFS.fold[id]:!!o.open&&detailOn();return `<section class="box${open?' open':''}${o.cls?' '+o.cls:''}" data-box="${id}">${o.art||''}<button class="bh" aria-expanded="${open}"><span class="t">${title}</span><span class="k">${key}</span><span class="pm" aria-hidden="true">${open?'−':'+'}</span></button><div class="bb">${body}</div></section>`}
$('#side').addEventListener('click',e=>{const b=e.target.closest('.box');if(!b)return;const head=e.target.closest('.bh');if(b.classList.contains('open')&&!head)return;if(!b.classList.contains('open')&&e.target.closest('a,input'))return;const id=b.dataset.box;const now=!b.classList.contains('open');b.classList.toggle('open',now);b.querySelector('.bh').setAttribute('aria-expanded',now);b.querySelector('.pm').textContent=b.classList.contains('dbox')?(now?'Less':'More'):now?'−':'+';PREFS.fold[id]=now;savePrefs()});

/* ---------- Looking ahead: the next moment that could end humanity ---------- */
function dangers(){return avail().filter(e=>(e.y>curY()||e.id===S.cur&&isBoss(e)&&S.scr!=='result')&&!S.done.includes(e.id)&&!S.skip.includes(e.id)&&(isBoss(e)||e.w==='filter'))}
function stopsBetween(e){return avail().filter(x=>x.y>curY()&&x.y<e.y&&!S.done.includes(x.id)&&!S.skip.includes(x.id)).length}
function partyLine(e,B){const P=partyFor(B);const n=P.filter(Boolean).length;const v=forecastHtml(B,P,e,1);return `<div class="pline"><span>${I('cards')}${n?`Your cards: ${n} of ${sizeOf(B)} · ${v}`:'No cards yet: villagers will fight'}</span>${n?'<button class="btn ghost sm" data-dock="party">Change</button>':''}</div>`}
function dangerBox(){const D=dangers();const e=D[0];if(!e)return '';const B=isBoss(e)?bossOf(e):null;const st=stopsBetween(e);const far=e.id===S.cur?'Now':st===0?'The next moment':st+' stop'+(st>1?'s':'')+' away';const info=DANGER[e.id]||{};
 const key=`<b class="dn">${esc(e.n)}</b><span>${far}${B?' · '+B.hp+' health':''}</span>${B?`<span>Weak to ${SI(B.wk)}</span><span class="wkx2">${SN[B.wk]} cards hit twice as hard</span>`:`<span>Skip it: humanity gets through ${skipChance(e)}% of the time</span>`}`;
 const keyL=`<b class="dn">${esc(e.n)}</b><span>${far}${B?` · weak to ${SI(B.wk)}`:` · ${skipChance(e)}% get through`}</span>`;
 const body=`<dl class="facts"><dt>When</dt><dd>${esc(fmtY(e.y))}</dd>${info.where?`<dt>Where</dt><dd>${esc(info.where)}</dd>`:''}<dt>What</dt><dd>${esc(firstSentence(e.t))}</dd>${info.toll?`<dt>Toll</dt><dd>${esc(info.toll)}</dd>`:''}</dl><p class="rule">${B?'You can jump to it, but not past it: it must be fought.':`You can skip it, and humanity gets through ${skipChance(e)}% of the time.`}</p>${B?`<div class="wk">${B.sh?`<span>Shrugs off ${SI(B.sh)}</span>`:''}</div>${S.bossBoost?`<p class="warn small">${S.bossBoost} extra health, because you built fast.</p>`:''}${B.easier&&S.fp.includes(B.easier.fp)?`<p class="muted small">${-B.easier.hp} less health: ${esc(B.easier.why)}.</p>`:''}`:''}${D[1]?`<p class="then">After that: ${esc(D[1].n)}, ${esc(fmtY(D[1].y))}.</p>`:''}`;
 const open=PREFS.fold.danger!=null?PREFS.fold.danger:false;
 const near=e.id===S.cur||st<=3;
 return `<section class="box danger dbox${open?' open':''}${near?' near':''}" data-box="danger"><button class="bh" aria-expanded="${open}"><span class="t">${I('danger')}Danger ahead</span><span class="pm" aria-hidden="true">${open?'Less':'More'}</span></button><pre class="dart" aria-hidden="true" data-dart="${e.id}"></pre><div class="dkey">${detailOn()?key:keyL}</div>${B&&(detailOn()||near)?partyLine(e,B):''}<div class="bb">${body}</div></section>`}
function runStrip(){const m=milestone(),b=bestEver();const LN=ladderNames();const h=S.branch||headingTowards();return `<section class="runstrip"><p class="eyebrow">How far humanity got</p><p class="rs"><b>Step ${m} of 10</b>${m?' · '+esc(LN[m-1]):''}</p><div class="steps">${LADDER.map((l,i)=>`<i class="${i<m?'on':''}${i>=m&&i<b?' best':''}"></i>`).join('')}</div>${b?`<p class="muted small">Your best ever: step ${b}</p>`:''}${h?`<p class="eyebrow">${S.branch?'Your future':'Heading towards'}</p><p class="rs">${esc(BR[h].n)}</p>`:''}</section>`}
/* the dock: tools that open when you want them */
function coinChip(){const n=S.coins||0;return `<span class="cchip" title="Coins: ${n} of 3. A vision that comes true pays a coin. Spend one to reroll a choice that doesn’t work.">${I('coin')}${n}/3</span>`}
function coinsLine(){const n=S.coins||0;return `<div class="coinsrow"><span class="cc">${[0,1,2].map(i=>`<i class="${i<n?'on':''}">${I('coin')}</i>`).join('')}</span><span><b>Coins: ${n} of 3</b><small>${n?'Spend one to reroll a choice that doesn’t work.':'A vision that comes true pays a coin.'}</small></span></div>`}
const DOCK=[['party','cards','Cards'],['oracle','oracle','Oracle'],['world','city','2026'],['journey','big','Journey'],['book','book','Book']];
function dockHtml(){const F=fighters().length;const ch=facts().filter(f=>f.ch).length;S.dockSeen=S.dockSeen||{};const dot={party:fighters().length>(S.dockSeen.party||0),oracle:!!S.oracleOffer,world:ch>(S.dockSeen.world||0),journey:false,book:BOOK.length>(PREFS.bookSeen||0)};const badge={party:F,world:ch,oracle:S.vision&&!S.vision.grow&&visionOf(S.vision.id)?(()=>{const vv=visionOf(S.vision.id);return vv.steps.filter(st=>{const p=S.path.find(q=>q.id===st.ev);return p&&p.o!=null}).length+'/'+vv.steps.length})():S.coins?S.coins+'c':'',book:BOOK.length};
 return DOCK.map(([id,ic,n])=>`<button class="dk${dot[id]?' new':''}" data-dock="${id}" aria-label="${n}${dot[id]?' (new)':''}">${I(ic)}<span>${n}</span>${badge[id]?`<b>${badge[id]}</b>`:''}</button>`).join('')}
let BOXRAW=false,LASTOPTS=null,FLOATBUSY=false;
function openDock(id,keep){S.dockSeen=S.dockSeen||{};closePop();if(id==='party'){S.dockSeen.party=fighters().length;openParty(keep)}else if(id==='book'){PREFS.bookSeen=BOOK.length;savePrefs();renderBook()}else{BOXRAW=true;let h='';try{if(id==='oracle'){h=`${S.oracleOffer?'':'<p class="lede">At the start of each age the Oracle may offer you a vision of a different history. Following one is free. Choices that lead to it are marked with the eye '+I('oracle')+'. If it comes true, you win a legendary card, a change in 2026 and a coin.</p>'}${oracleBox()||'<p class="muted">No vision right now. The Oracle speaks at the start of each new age.</p>'}`}
 else if(id==='world'){S.dockSeen.world=facts().filter(f=>f.ch).length;h=`<p class="lede">What the present looks like if history keeps going the way you are steering it.</p>${nowBox()}<h2 class="zl">How far humanity got</h2>${ladderBox()}`}
 else if(id==='journey'){h=journeyTimeline(S.scr==='trail'?LASTOPTS:null);setTimeout(()=>{const c=document.querySelector('#sheet .jtl .cur');c&&c.scrollIntoView({block:'center'})},60)}}finally{BOXRAW=false}openSheet(`<div class="dsheet">${h}</div>`,{oracle:'The Oracle',world:'2026, in this timeline',journey:'Your journey'}[id],{float:true,k:id,keep,chip:id==='oracle'?coinChip():''})}saveRun();renderDock()}
function renderDock(){const d=$('#dock');if(!d)return;const run=!!S.strat&&!['start','strat','book','death','end'].includes(S.scr);d.hidden=!run;if(run)d.innerHTML=dockHtml()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-dock]');if(b){e.stopPropagation();if(b.classList.contains('dk')&&isFloat()&&sheetEl.dataset.k===b.dataset.dock){closeSheet();return}openDock(b.dataset.dock)}},true);
document.addEventListener('click',e=>{if(e.target.closest('#sheet [data-ovopen]')){e.stopPropagation();closeSheet();openOracle();return}const b=e.target.closest('#sheet [data-vis]');if(b){e.stopPropagation();const i=+b.dataset.vis;if(i<0)S.oracleOffer=null;else followVision(i);closeSheet();refresh()}const g=e.target.closest('#sheet [data-go]');if(g&&!g.disabled&&S.scr==='trail'){e.stopPropagation();closeSheet();jump(g.dataset.go)}},true);
/* ---------- Your run: 2026, the ladder, the journey ---------- */
function headingTowards(){const L=S.lean||{};const tot=Object.values(L).reduce((a,b)=>a+b,0);if(!tot)return null;return Object.keys(BR).sort((a,b)=>(L[b]||0)-(L[a]||0))[0]}
function nowBox(){if(!S.strat)return '';const F=facts();const ch=F.filter(f=>f.ch);const h=S.branch||headingTowards();const L=S.lean||{};const mx=Math.max(6,...Object.values(L));
 const fut=S.branch?`<p class="hd">${S.branch?'Your future':'Heading towards'}: <b>${esc(BR[S.branch].n)}</b></p>`:h?`<div class="leans"><p class="hd">Heading towards: <b>${esc(BR[h].n)}</b></p>${Object.entries(BR).map(([b,x])=>`<div class="ln${b===h?' on':''}"><span>${esc(x.n)}</span><i><u style="width:${Math.min(100,100*(L[b]||0)/mx)}%"></u></i></div>`).join('')}<p class="muted small">Your choices decide the future. When you reach 2026, the strongest pull wins.</p></div>`:'';
 const pw=S.branch||curY()>=2026?`<p class="pw">${powerLine()}</p>`:'';
 const list=ch.length?`<ul class="nowl">${ch.slice(0,6).map(f=>`<li><span class="fl">${esc(f.l)}</span> <span class="v${f.bad?' bad':''}">${esc(f.v)}</span><small>Ours: ${esc(f.was)}${f.why?' · '+esc(f.why):''}</small></li>`).join('')}</ul>`:`<p class="muted small">${curY()<-2e5?'Nothing about 2026 has changed yet.':'Everything is still as in our world.'}</p>`;
 const key=ch.length?`${ch.length} change${ch.length>1?'s':''} · ${esc(ch[0].l)}: ${esc(ch[0].v)}`:'No changes yet';
 return box('now','2026, in this timeline',key,fut+pw+list)}
function powerLine(){const m=milestone();if(m>=10)return 'Power: the light of many suns, across the galaxy (Type III).';if(m>=9)return 'Power: most of the light of a whole sun (Type II).';if(m>=8)return 'Power: all the sunlight that reaches Earth (Type I).';return 'Power: a sliver of Earth’s sunlight, mostly from burning old plants (about Type 0.7).'}
function ladderBox(){const m=['start','strat'].includes(S.scr)?0:milestone(),b=bestEver();const LN=ladderNames();
 const body=`<ol class="ladder">${LADDER.map((l,i)=>`<li class="${i<m?'got':''}${i===m-1?' lnow':''}${i>=m&&i<b?' best':''}"><span>${i<m?'●':i<b?'○':'·'}</span><span>${i+1}. ${esc(LN[i])}${l.type?` <small>${l.type}</small>`:''}</span></li>`).join('')}</ol>`;
 return box('ladder','How far humanity got',`Step ${m} of 10${b?' · best ever '+b:''}`,body)}
/* the Journey tab: a timeline of the run, oldest at the top. Each stop shows its year, what happened, and how far you jumped to get there; skipped moments are faint; dangers ahead close it. */
const fmtDur=d=>d>=1e9?(d/1e9).toFixed(1).replace(/\.0$/,'')+' billion years':d>=1e6?(d/1e6).toFixed(d>=1e7?0:1).replace(/\.0$/,'')+' million years':d>=1e4?Math.round(d/1e3).toLocaleString('en')+' thousand years':Math.round(d).toLocaleString('en')+' year'+(Math.round(d)===1?'':'s');
function journeyTimeline(opts){const seen=new Set();const items=[];S.path.forEach(p=>{if(byId[p.id]&&!seen.has(p.id)){seen.add(p.id);items.push({e:byId[p.id],p})}});(S.skip||[]).forEach(id=>{if(byId[id]&&!seen.has(id)){seen.add(id);items.push({e:byId[id],skip:1})}});items.sort((a,b)=>a.e.y-b.e.y);
 const OUT=[['worked','g','It worked'],['flat','f','Nothing changed'],['bad','x','It went wrong']];let h='<ol class="jtl">',era=null,lastY=null;
 for(const it of items){const e=it.e;if(e.era!==era){era=e.era;h+=`<li class="jera"><span>${esc(era)}</span></li>`}
  if(!it.skip&&lastY!=null&&e.y-lastY>0)h+=`<li class="jgap"><span>${fmtDur(e.y-lastY)} later</span></li>`;
  const o=it.p&&it.p.o!=null?OUT[it.p.o]:null;const cur=e.id===S.cur;
  h+=`<li class="jst${it.skip?' skip':''}${cur?' cur':''}${isBoss(e)?' boss':''}"><i class="dot ${o?o[1]:''}"></i><span class="jy">${esc(fmtY(e.y))}</span><b>${WI(e.w)}${esc(e.n)}</b><span class="jo ${o?o[1]:''}">${it.skip?'Skipped: it happened without you':cur&&!o?'You are here':o?o[2]+(isBoss(e)?(it.p.o===0?': you beat it':''):''):''}</span></li>`;
  if(!it.skip)lastY=e.y}
 if(opts&&opts.length)h+=`<li class="jera now"><span>Where you can go next</span></li>`+opts.map(e=>{const c=cost(curY(),e.y);return `<li class="jst opt"><i class="dot"></i><span class="jy">${esc(fmtY(e.y))}</span><button class="lnk" data-go="${e.id}" ${c>S.drift?'disabled':''}>${WI(e.w)}${esc(e.n)}</button><span class="jo">${fmtDur(e.y-curY())} ahead · ${c} energy</span></li>`}).join('');
 const dz=dangers().slice(0,3);if(dz.length)h+=`<li class="jera ahead"><span>Dangers ahead</span></li>`+dz.map(e=>`<li class="jst ahead${isBoss(e)?' boss':''}"><i class="dot"></i><span class="jy">${esc(fmtY(e.y))}</span><b>${WI(e.w)}${esc(e.n)}</b><span class="jo">${isBoss(e)?'A fight that could end humanity':'Could end humanity'}</span></li>`).join('');
 h+=`<li class="jera end"><span>${S.branch?'Further ahead':'The future'} · ? ? ?</span></li></ol>`;
 return `<p class="lede">Your run so far, ${S.path.length} stop${S.path.length===1?'':'s'}, oldest at the top.</p>${h}<p class="key">${["small","turn","calamity","filter"].map(w=>`<span>${WI(w)}${WT[w][1]}</span>`).join("")}</p>`}
function journeyBox(opts){const av=avail();const odx=new Set((opts||[]).map(e=>e.id));const ci=ERAS.indexOf(byId[S.cur||'origin'].era);let h='';let count=0;
 ERAS.forEach((er,ei)=>{const evs=av.filter(e=>e.era===er&&(S.path.some(p=>p.id===e.id)||S.skip.includes(e.id)||odx.has(e.id)));if(!evs.length)return;const past=ei<ci&&![...odx].some(id=>byId[id].era===er);count+=evs.filter(e=>S.path.some(p=>p.id===e.id)).length;
  if(past){h+=`<div class="band past">▸ ${esc(er)} · ${evs.length} moment${evs.length>1?'s':''}</div>`;return}
  h+=`<div class="band"><div class="bn">▾ ${esc(er)}</div>`;evs.forEach(e=>{const ic=WI(e.w);const p=S.path.find(q=>q.id===e.id);if(p){const o=p.o==null?'':p.o===0?' <span class="g">+</span>':p.o===2?' <span class="x">!</span>':'';h+=`<div class="node ${e.id===S.cur?'cur':'v'}"><span>${ic}</span><span>${esc(e.n)}${o}</span></div>`}else if(odx.has(e.id)){const c=cost(curY(),e.y);h+=`<button class="node opt" data-go="${e.id}" ${c>S.drift?'disabled':''}><span>${ic}</span><span>→ ${esc(e.n)} · ${c}</span></button>`}else h+=`<div class="node s"><span>${ic}</span><span>${esc(e.n)}</span></div>`});h+='</div>'});
 h+=`<div class="band past">▸ ${S.branch?'Further ahead':'The future'} · ? ? ?</div><p class="key">${["small","turn","calamity","filter"].map(w=>`<span>${WI(w)}${WT[w][1]}</span>`).join("")}</p>`;
 return box('journey','Your journey',`${esc(byId[S.cur||'origin'].era)} · ${S.path.length} stop${S.path.length>1?'s':''}`,h)}
$('#side').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&!b.disabled&&S.scr==='trail'){e.stopPropagation();jump(b.dataset.go)}if(e.target.id==='allCards'){e.stopPropagation();openParty()}},true);
function refresh(opts){const scrWas=document.body.dataset.scr;document.body.dataset.scr=S.scr||'';if(scrWas!==document.body.dataset.scr&&typeof measure==='function')measure();const run=!!S.strat&&!['start','strat','book'].includes(S.scr);document.body.classList.toggle('onstart',!run);
 LASTOPTS=S.scr==='trail'?(opts||LASTOPTS):null;$('#sDanger').innerHTML=run?dangerBox():'';$('#sOracle').innerHTML=run?oracleBox():'';$('#sRun').innerHTML=run?runStrip():'';renderDock();
 renderTimeline(opts);renderStats();if(isFloat()&&!FLOATBUSY){FLOATBUSY=true;try{const k=sheetEl.dataset.k;if(k&&k!=='party')openDock(k,true);else if(k==='party'&&S.scr!=='boss')openParty(true)}finally{FLOATBUSY=false}}drawDanger(performance.now()/1000);saveRun()}

/* ---------- small shared pieces ---------- */
const dieArt=n=>{const s=String(n).padStart(2,' ');return [' .-------.',' |       |',` |   ${s}  |`,' |       |'," '-------'"].join('\n')};
const dieArt2=n=>{const s=String(n).padStart(2,' ');return ['   .-----.','  /     /|',' .-----. |',` | ${s}  | '`," '-----'"].join('\n')};
const tagsHtml=e=>`<div class="tags">${typeof wayTag==='function'?wayTag(e):''}<span class="tag w-${e.w}">${WI(e.w)}${WT[e.w][1]}</span><span class="tag">${esc(e.sub)}</span>${e.skip&&!isBoss(e)?`<span class="tag">If skipped, depends on ${[...new Set(e.skip.use.map(mapStat).filter(Boolean))].map(k=>SN[k]).join(' and ')||'luck only'}</span>`:''}</div>`;

/* ---------- notices: small, at the top right, gone after a few seconds ---------- */
const TOASTQ=[];
function toast(html,o={}){if($('#toasts .toast:not(.out)')){TOASTQ.push([html,o]);if(TOASTQ.length>4)TOASTQ.shift();return}let w=$('#toasts');if(!w){w=document.createElement('div');w.id='toasts';w.setAttribute('aria-live','polite');document.body.appendChild(w)}const t=document.createElement('div');t.className='toast';t.innerHTML=`${o.ic?I(o.ic):''}<div>${html}${o.dock?`<button class="lnk" data-dock="${o.dock}">${o.act||'Open'}</button>`:''}</div><button class="tx" aria-label="Dismiss">×</button>`;w.appendChild(t);const kill=()=>{if(t.classList.contains('out'))return;t.classList.add('out');setTimeout(()=>{t.remove();const n=TOASTQ.shift();if(n)toast(n[0],n[1])},300)};t.querySelector('.tx').onclick=kill;t.addEventListener('click',e=>{if(e.target.closest('[data-dock]'))kill()});let tm=setTimeout(kill,o.ms||6000);t.onmouseenter=()=>clearTimeout(tm);t.onmouseleave=()=>{tm=setTimeout(kill,2500)};while(w.children.length>3)w.firstChild.remove()}

/* ---------- the Oracle's eye: it looks around, blinks, and rays turn around it ---------- */
function oracleArt(t,shut){const W=30,H=9,g=Array.from({length:H},()=>Array(W).fill(' '));const cx=15,cy=4;
 const rays='\\|/-';if(shut!==2)for(let i=0;i<12;i++){const a=i/12*Math.PI*2+t*.35;const r=12+Math.sin(t*2+i)*1.2;const x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r*.42);if(x>=0&&x<W&&y>=0&&y<H&&(i+Math.floor(t*3))%3)g[y][x]=Math.sin(t*3+i)>.3?'*':'.'}
 const blink=shut?true:(t%5)>4.75;const lid=shut===2?['<--------------->']:blink?['  .----------.  ','<--------------->','  `----------`  ']:['   .-~~~~~~-.   ',' .\'  .----.  \'. ','<   (      )   >',' `.  `----`  .` ','   `-~~~~~~-`   '];
 const top=shut===2?4:blink?3:2;lid.forEach((r,k)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')g[top+k][cx-8+i]=r[i]});
 if(!blink){const px=Math.round(Math.sin(t*.9)*2.4);const p='(@)';for(let i=0;i<3;i++)g[cy][cx-1+px+i]=p[i]}
 return g.map(r=>r.join('')).join('\n')}
/* first moment of a run: the Oracle's eye stays shut, then opens (STAGE set when you arrive from the warp) */
const stageT=()=>window.__stage?(performance.now()-window.__stage)/1000:99;
function drawOracleArt(){const t=RM?1:performance.now()/1000;const st=stageT();const shut=RM?0:st<1.6?2:st<2.0?1:0;document.querySelectorAll('[data-oart]').forEach(el=>el.textContent=oracleArt(t,shut))}
setInterval(drawOracleArt,RM?2000:120);
/* fill art the moment a box is re-rendered, so boxes never render empty and jump when the art arrives */
{let q=0;const fill=()=>{if(q)return;q=1;queueMicrotask(()=>{q=0;drawOracleArt();window.drawBossArt&&drawBossArt()})};new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches('[data-oart],[data-dart],[data-boss]')||n.querySelector('[data-oart],[data-dart],[data-boss]')))))fill()}).observe(document.body,{childList:true,subtree:true})}

/* ---------- attention: the text to read next decodes like the title (one pattern across screens) ---------- */
function attn(el,dur=800){if(!el||RM||!window.decodeText)return;const sp=el.classList.contains('lv')?[...el.children]:[];const t=sp.length&&sp.every(x=>x.dataset.c!=null)?sp.map(x=>x.dataset.c).join(''):el.textContent;if(!t.trim())return;window.decodeText(el,t,dur)}
/* after that, the cards waiting to be picked wobble once to say "you're next" */
function nudgeCards(delay=900){if(RM)return;setTimeout(()=>{document.querySelectorAll('.pair .flip[data-pick]:not(.open)').forEach((f,i)=>{f.classList.remove('nudge');void f.offsetWidth;f.style.animationDelay=(i*.12)+'s';f.classList.add('nudge')})},delay)}

/* ---------- big moments in an overlay: one system (Oracle visions, boss reward) ----------
   1. a scene animation fills the screen (its motif: ripples for the Oracle, a burst of light for a reward)
   2. it settles into an animated anchor art in the middle, which rises to the top and keeps moving there
   3. the content (heading + choices) appears under the anchor.  Click or any key skips to 3. */
const MOTIF={
 ripples(x,t,c){const {cols,rows,cw,chh,cx,cy,shown,col}=c;const CH=' .·:-=+*≈#',R=Math.max(cols,rows*2),front=t*R*.55;
  const ax=cx+Math.sin(t*.7)*cols*.1,ay=cy+Math.cos(t*.5)*rows*.06,bx=cx-Math.sin(t*.6)*cols*.1,by=cy-Math.cos(t*.8)*rows*.06;x.font='13px "Departure Mono",monospace';x.fillStyle=col;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const dd=Math.hypot(i-cx,(j-cy)*2);if(dd>front||dd<14)continue;const d1=Math.hypot(i-ax,(j-ay)*2),d2=Math.hypot(i-bx,(j-by)*2);let v=(Math.sin(d1*.42-t*3.2)+Math.sin(d2*.42-t*3.2))/2;
   const edge=Math.max(0,1-(front-dd)/3);v=v*.5+.5;v=v*v;v=Math.min(1,v*(1.15-Math.min(1,dd/(R*.7)))*1.3+edge*.35);const k=Math.floor(v*(CH.length-1));if(k<2)continue;x.globalAlpha=(shown?.14:.7)*(.35+v*.65);x.fillText(CH[k],i*cw,j*chh)}},
 burst(x,t,c){const {W,H,ax,ay,shown,col,P}=c;const R=Math.hypot(W,H)/2;x.font='14px "Departure Mono",monospace';x.textAlign='center';x.textBaseline='middle';
  if(t<.3){x.globalAlpha=1-t/.3;x.fillStyle=col;x.beginPath();x.arc(W/2,H/2,8+t*220,0,6.283);x.fill()}
  for(const p of P){const r=R*p.v*(1-Math.exp(-t*2.6));const life=(t*.5+p.v)%1.4;const fade=t<1.6?Math.max(0,1-t/1.6):.0;const drift=shown?Math.max(0,.5-life)*.5:0;const a=Math.max(fade,drift);if(a<=0)continue;
   x.globalAlpha=a*(shown?.5:1);x.fillStyle=p.w?'#e8e6df':col;const rr=shown&&t>1.6?(life*R*.35):r;x.fillText(p.c,(shown&&t>1.6?ax:W/2)+Math.cos(p.a)*rr,(shown&&t>1.6?ay:H/2)+Math.sin(p.a)*rr*.6)}
  if(t<1.2){x.globalAlpha=Math.max(0,.6-t/2);x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.ellipse(W/2,H/2,t*R*1.2,t*R*.84,0,0,6.283);x.stroke()}
  x.textAlign='start';x.textBaseline='top'}};
function overlayMoment(d,o){const show=()=>{if(d.classList.contains('shown'))return;d.classList.add('shown');setTimeout(()=>{attn(d.querySelector('.rwh'),800);o.done&&o.done()},150)};
 d.classList.add('moment');if(RM){d.classList.add('shown','still');setTimeout(()=>o.done&&o.done(),0);return}d.classList.add('intro');
 const cv=document.createElement('canvas');cv.className='mcanvas';d.prepend(cv);const x=cv.getContext('2d');const col=getComputedStyle(document.body).getPropertyValue('--a').trim()||'#7fe0d4';
 let W,H,cw=8,chh=16,cols,rows,ew=10,eh=18;const size=()=>{const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;x.setTransform(r,0,0,r,0,0);x.font='13px "Departure Mono",monospace';cw=Math.ceil(x.measureText('M').width)||8;cols=Math.ceil(W/cw);rows=Math.ceil(H/chh);x.font='16px "Departure Mono",monospace';ew=x.measureText('M').width||10};size();addEventListener('resize',size);
 const P=Array.from({length:160},(_,i)=>({a:Math.random()*6.283,v:.25+Math.random()*.9,c:'*+·.×'[i%5],w:Math.random()<.25}));
 const t0=performance.now();let skipped=false,off=0;const skip=()=>{skipped=true};d.addEventListener('pointerdown',skip,{once:true});addEventListener('keydown',skip,{once:true});
 const ease=u=>u<=0?0:u>=1?1:1-Math.pow(1-u,3);const T=o.at||{appear:0,rise:1.35,show:1.75};
 (function f(now){if(!d.isConnected){removeEventListener('resize',size);removeEventListener('keydown',skip);return}let t=Math.max(0,(now-t0)/1000)+off;if(skipped&&t<T.show+.45){off+=T.show+.45-t;t=T.show+.45}
  const rise=ease((t-T.rise)/.6),eyY=H/2+((o.top||78)-H/2)*rise;if(t>=T.show)show();const shown=d.classList.contains('shown');
  x.clearRect(0,0,W,H);x.textBaseline='top';const art=o.art(t).split('\n'),aw=art[0].length*ew,ah=art.length*eh,ex=W/2-aw/2,ey=eyY-ah/2;
  MOTIF[o.motif](x,t,{W,H,cols,rows,cw,chh,cx:cols/2,cy:eyY/chh,ax:W/2,ay:eyY,shown,col,P});
  if(t>=T.appear){x.font='16px "Departure Mono",monospace';x.fillStyle=col;x.globalAlpha=Math.min(1,(t-T.appear)*3);art.forEach((r,k)=>x.fillText(r,ex,ey+k*eh))}
  x.globalAlpha=1;requestAnimationFrame(f)})(t0)}
/* the reward's anchor: a trophy (rewardArt), light sweeping across it */
/* the boss reward: a trophy, so it reads as "you won" at a glance; light sweeps over it and rays turn around it */
const TROPHY=["  ___________  "," '._==_==_=_.' "," .-\\:      /-. ","| (|:.     |) |"," '-|:.     |-' ","   \\::.    /   ","    '::. .'    ","      ) (      ","    _.' '._    ","   `\"\"\"\"\"\"\"`   "];
function rewardArt(t){const W=34,H=10,g=Array.from({length:H},()=>Array(W).fill(' '));const cx=17,cy=4.5;
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2+t*.5;const r=13+Math.sin(t*2.4+i*1.7)*1.2;const x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r*.38);if(x>=0&&x<W&&y>=0&&y<H&&(i+Math.floor(t*4))%3)g[y][x]=(i+Math.floor(t*3))%5?'*':'+'}
 const ox=cx-7,sh=Math.floor((t*9)%26)-6;TROPHY.forEach((r,k)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch===' ')continue;const lit=Math.abs(i-k*.5-sh)<1.2&&ch!=='`';g[k]&&(g[k][ox+i]=lit?'#':ch)}});
 return g.map(r=>r.join('')).join('\n')}

/* changes fly to where they live: a small copy of each gain or cost travels from the line that explains it to its stat (or energy) in the header, so players learn where the bars are */
function flyChip(from,k,v,delay=0){if(RM||!from)return;const to=k==='energy'?$('#res .energy'):$(`#hstats [data-tap="stat:${k}"]`);if(!to)return;
 setTimeout(()=>{const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();if(!a.width||!b.width)return;const ax=a.left,ay=Math.max(60,Math.min(innerHeight-40,a.top));const c=document.createElement('div');c.className='flychip '+(v>0?'up':'dn');c.innerHTML=`${I(k)}${v>0?'+':'−'}${Math.abs(v)}`;c.style.left=ax+'px';c.style.top=ay+'px';document.body.appendChild(c);
  const dx=b.left+b.width/2-ax-c.offsetWidth/2,dy=b.top+b.height/2-ay-c.offsetHeight/2;
  const an=c.animate([{transform:'translate(0,0) scale(1)',opacity:0},{transform:'translate(0,-6px) scale(1.05)',opacity:1,offset:.15},{transform:`translate(${dx}px,${dy}px) scale(.8)`,opacity:.9}],{duration:750,easing:'cubic-bezier(.5,0,.3,1)'});
  an.onfinish=()=>{c.remove();to.classList.remove('landed');void to.offsetWidth;to.classList.add('landed');setTimeout(()=>to.classList.remove('landed'),600)}},delay)}
function flyChanges(root,delay=800){if(RM||!root)return;const seen={};let i=0;root.querySelectorAll('.chg [data-k]').forEach(el=>{const k=el.dataset.k;if(seen[k])return;seen[k]=1;flyChip(el,k,+el.dataset.v,delay+i++*140)})}
