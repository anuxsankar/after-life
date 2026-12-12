/* After Life: interface helpers. The header, popovers that explain every number, folding side boxes, typing. */
const panel=$('#panel');
const wait=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
const isTele=()=>{const y=curY();return S.cur&&y>=1700&&y<1946};
const firstSentence=s=>{const m=String(s||'').match(/^.*?[.!?](\s|$)/);return m?m[0].trim():String(s||'')};

/* ---------- typing: big moments type with a little personality; everything else appears at once ---------- */
let typingNow=null;
const textKey=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h.toString(36)};
function typeOut(el,text,opt={}){return new Promise(res=>{const key=textKey(text);const seen=PREFS.seenText.includes(key);
 if(RM||!text||PREFS.fast||(!opt.big&&!opt.slow)||(seen&&!opt.always)){el.textContent=text;res();return}
 let stop=false;const finish=()=>{stop=true};typingNow=finish;
 const words=text.split(' ');const cand=words.map((w,i)=>[w,i]).filter(([w])=>/^[a-z]{6,}$/.test(w));const slip=opt.big&&cand.length&&Math.random()<.7?cand[Math.floor(Math.random()*cand.length)][1]:-1;
 let out='';const base=opt.slow?38:20;
 (async()=>{for(let wi=0;wi<words.length;wi++){const w=words[wi]+(wi<words.length-1?' ':'');
   if(wi===slip&&!stop){const bad=w.slice(0,2)+w[3]+w[2]+w.slice(4,Math.max(5,w.length-2));for(const ch of bad){if(stop)break;out+=ch;el.textContent=out;await new Promise(r=>setTimeout(r,base))}await new Promise(r=>setTimeout(r,stop?0:380));for(let k=0;k<bad.length&&!stop;k++){out=out.slice(0,-1);el.textContent=out;await new Promise(r=>setTimeout(r,45))}}
   for(const ch of w){if(stop)break;out+=ch;el.textContent=out;await new Promise(r=>setTimeout(r,ch==='.'?(opt.slow?520:300):ch===','?150:base))}
   if(stop)break}
  el.textContent=text;typingNow=null;if(!PREFS.seenText.includes(key)){PREFS.seenText.push(key);if(PREFS.seenText.length>600)PREFS.seenText.splice(0,100);savePrefs()}res()})()})}
addEventListener('keydown',e=>{if(typingNow&&(e.key===' '||e.key==='Enter')&&!e.target.closest('input,button')){e.preventDefault();typingNow()}});
panel.addEventListener('click',()=>{if(typingNow)typingNow()});

/* ---------- the header: one line with year, era, clock, five stats, coins, energy and the menu ---------- */
function bar(y,label){document.documentElement.style.setProperty('--a',S.scr==='death'?'#ff4b3a':ACC[label]||'#e8e6df');
 $('#yr').textContent=y==null?'The end of time':fmtY(y);$('#era').textContent=label||'';
 const on=!!S.strat&&!['start','strat','book'].includes(S.scr);
 $('#res').innerHTML=on?`${S.coins?`<button class="coins tapx" data-tap="coin" aria-label="Coins: ${S.coins}">${I('coin')}<b>${S.coins}</b></button>`:''}<button class="energy tapx" data-tap="energy" aria-label="Energy ${S.drift}. Tap for details.">${I('energy')}<span class="el">${isTele()?'ENERGY':'Energy'}</span><b>${S.drift}</b></button>`:'';
 const ck=$('#clk');if(S.scr==='death'){ck.hidden=false;ck.className='clk near';ck.innerHTML=`${I('clock')}<b>midnight</b>`}
 else if(on){const s=clockSecs();const prev=S.clock;ck.hidden=false;ck.className='clk tapx'+(s<120?' near':'')+(prev&&s<prev&&!RM?' tick':'');ck.dataset.tap='clock';ck.innerHTML=`${I('clock')}<span class="cl">Doomsday clock: </span><b>${clockShort(s)}</b>`;S.clockPrev=prev;S.clock=s}else ck.hidden=true;
 $('#menuBtn').hidden=!on;document.body.classList.toggle('inrun',on)}
const ly=y=>y<2026?-Math.log10(2027-y):Math.log10(y-2025);
const unly=v=>v<0?2027-Math.pow(10,-v):2025+Math.pow(10,v);
function odometer(a,b,ms=1000){return new Promise(r=>{if(RM||a==null){r();return}const la=ly(a),lb=ly(b),st=performance.now();(function f(){const k=Math.min(1,(performance.now()-st)/ms),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;$('#yr').textContent=fmtY(Math.round(unly(la+(lb-la)*e)));if(k<1)requestAnimationFrame(f);else r()})()})}
function renderStats(){const el=$('#hstats');if(!S.strat||['start','strat'].includes(S.scr)){el.innerHTML='';return}const d=S.delta||{};
 el.innerHTML=TR().map(k=>{const v=S.st[k];const dl=d[k]?`<span class="dl ${d[k]>0?'up':'dn'}">${d[k]>0?'+':'−'}${Math.abs(d[k])}</span>`:'';return `<button class="st tapx${v<=2?' low':''}" data-tap="stat:${k}" aria-label="${SN[k]} ${v} of 10. Tap for details."><span class="l">${I(k)}<span class="sn">${SN[k]}</span><b>${v}</b>${dl}</span><span class="pips">${Array.from({length:10},(_,i)=>`<i class="${i<v?'on':''}"></i>`).join('')}</span></button>`}).join('')}

/* ---------- popovers: every number or status can be tapped for what it is, what moves it, and what to do ---------- */
const popEl=$('#pop');let popFor=null;
function pop(anchor,html){if(popFor===anchor&&!popEl.hidden){closePop();return}popFor=anchor;popEl.innerHTML=html+'<button class="pclose" aria-label="Close">×</button>';popEl.hidden=false;const r=anchor.getBoundingClientRect();const w=Math.min(340,innerWidth-16);popEl.style.width=w+'px';let x=r.left;if(x+w>innerWidth-8)x=innerWidth-8-w;popEl.style.left=Math.max(8,x)+'px';popEl.style.top=(r.bottom+8+scrollY)+'px'}
function closePop(){popEl.hidden=true;popFor=null}
popEl.addEventListener('click',e=>{if(e.target.closest('.pclose'))closePop()});
document.addEventListener('click',e=>{const t=e.target.closest('[data-tap]');if(t){e.preventDefault();e.stopPropagation();const k=t.dataset.tap;pop(t,k.startsWith('stat:')?statInfo(k.slice(5)):k==='energy'?energyInfo():k==='clock'?clockInfo():k==='coin'?coinInfo():k==='fight'?fightInfo():'');return}if(!popEl.hidden&&!e.target.closest('#pop'))closePop()},true);
addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});
function statInfo(k){const v=S.st[k];const src=S.statSrc[k];const ch=byId[S.cur]?byId[S.cur].ch.filter(c=>(c.use||[]).map(mapStat).includes(k)).length:0;
 return `<h3>${SI(k)}: ${v} of 10</h3><p>${esc(SD[k])}</p><p><b>What it does.</b> Every choice that depends on ${SN[k]} gets ${v>3?'+':''}${(v-3)*5}% (5% for each point above 3).${ch?` ${ch} choice${ch>1?'s':''} here depend${ch>1?'':'s'} on it.`:''}</p><p><b>What moves it.</b> Choices that list “${SN[k]} +” when they work, and disasters, choices that go wrong, and moments you skip.</p>${src?`<p class="muted">Last raised at ${esc(src.n)}: “${esc(src.t)}”.</p>`:''}<p class="${v<=2?'bad':'muted'}">${v<=2?`<b>Danger.</b> If it reaches 0, humanity ends. Pick choices that raise ${SN[k]}, and avoid ones that cost it.`:'If it ever reaches 0, humanity ends.'}</p>`}
function stopsTo2026(){return avail().filter(e=>e.y>curY()&&e.y<=2026&&!S.done.includes(e.id)&&!S.skip.includes(e.id)).length}
function energyInfo(){const n=stopsTo2026();const near=Math.min(n,Math.round(n*.6))*3,big=curY()<2026?cost(curY(),2026)-0:0;
 return `<h3>${I('energy')}Energy: ${S.drift}</h3><p>Energy pays for jumps through time. A near moment costs 3. Skipping ahead costs more: 1 for each small moment you skip, 2 for each big one.</p>${curY()<2026?`<div class="eg"><span>Reach 2026 stopping often</span><b>about ${Math.max(9,near)}</b></div><div class="eg"><span>Reach 2026 in one jump</span><b>${big}</b></div>`:''}<p class="es">Ways to get more</p><div class="ew"><b>Challenge Fate</b><span>Rock, paper, scissors on the “Where next?” screen. Win 10, lose 10.</span></div><div class="ew"><b>Full stats</b><span>A gain to a stat that is already 10 turns into 2 energy.</span></div><p class="es">If it runs out, history runs on without you, to the end.</p>`}
function clockInfo(){const s=clockSecs();return `<h3>${I('clock')}Doomsday clock: ${clockText(s)}</h3><p>How close humanity is to ending. It is worked out from your weakest stat and your average stat.</p><p><b>Moves towards midnight</b> when your weakest stats fall, or when a moment that could end humanity is close.</p><p><b>Moves away</b> when your stats rise.</p>`}
function coinInfo(){return `<h3>${I('coin')}Coins: ${S.coins} of 3</h3><p>The Oracle pays a coin when one of its visions comes true.</p><p><b>Spend one</b> on a reroll: when a choice doesn’t work, the dice screen offers “Reroll (1 coin)” to throw the die again.</p><p class="muted">You can hold 3. They don’t carry over to the next run.</p>`}

/* ---------- side boxes fold. Closed: one key fact and the whole box is tappable. Open: the title row folds it. ---------- */
function box(id,title,key,body,o={}){const open=PREFS.fold[id]!=null?PREFS.fold[id]:!!o.open;return `<section class="box${open?' open':''}${o.cls?' '+o.cls:''}" data-box="${id}">${o.art||''}<button class="bh" aria-expanded="${open}"><span class="t">${title}</span><span class="k">${key}</span><span class="pm" aria-hidden="true">${open?'−':'+'}</span></button><div class="bb">${body}</div></section>`}
$('#side').addEventListener('click',e=>{const b=e.target.closest('.box');if(!b)return;const head=e.target.closest('.bh');if(b.classList.contains('open')&&!head)return;if(!b.classList.contains('open')&&e.target.closest('a,input'))return;const id=b.dataset.box;const now=!b.classList.contains('open');b.classList.toggle('open',now);b.querySelector('.bh').setAttribute('aria-expanded',now);b.querySelector('.pm').textContent=now?'−':'+';PREFS.fold[id]=now;savePrefs()});

/* ---------- Looking ahead: the next moment that could end humanity ---------- */
function dangers(){return avail().filter(e=>e.y>curY()&&!S.done.includes(e.id)&&!S.skip.includes(e.id)&&(isBoss(e)||e.w==='filter'))}
function stopsBetween(e){return avail().filter(x=>x.y>curY()&&x.y<e.y&&!S.done.includes(x.id)&&!S.skip.includes(x.id)).length}
function dangerBox(){const D=dangers();const e=D[0];if(!e)return '';const B=isBoss(e)?bossOf(e):null;const st=stopsBetween(e);const far=st===0?'next':st+' stop'+(st>1?'s':'');const info=DANGER[e.id]||{};
 const key=`${esc(e.n)} · ${far}${B?' · weak to '+SN[B.wk]:''}`;
 const body=`<p class="ev">${esc(e.n)}</p><dl class="facts"><dt>When</dt><dd>${esc(fmtY(e.y))}</dd>${info.where?`<dt>Where</dt><dd>${esc(info.where)}</dd>`:''}<dt>What</dt><dd>${esc(firstSentence(e.t))}</dd>${info.toll?`<dt>Toll</dt><dd>${esc(info.toll)}</dd>`:''}<dt>How far</dt><dd>${st===0?'It is the next moment.':st+' moment'+(st>1?'s':'')+' away.'} ${B?'You can jump to it, but not past it: it must be fought.':`You can skip it, and humanity gets through ${skipChance(e)}% of the time.`}</dd></dl>${B?`<div class="wk"><span>Weak to ${SI(B.wk)}</span>${B.sh?`<span>Shrugs off ${SI(B.sh)}</span>`:''}<span>${bossHp(e)} health</span></div>${S.bossBoost?`<p class="warn small">${S.bossBoost} extra health, because you built fast.</p>`:''}${B.easier&&S.fp.includes(B.easier.fp)?`<p class="muted small">${-B.easier.hp} less health: ${esc(B.easier.why)}.</p>`:''}`:''}${D[1]?`<p class="then">After that: ${esc(D[1].n)}, ${esc(fmtY(D[1].y))}.</p>`:''}`;
 return box('danger',`${I('danger')}Danger ahead`,key,body,{open:true,cls:'danger',art:`<pre class="dart" aria-hidden="true" data-dart="${e.id}"></pre>`})}
function cardsBox(){if(!S.strat)return '';const C=S.cards||[];const F=fighters();const e=dangers().find(isBoss);let vs='',key=C.length?`${C.length} card${C.length>1?'s':''}`:'none yet';
 if(e&&F.length){const B=bossOf(e);const f=forecast(B,bestParty(B),e);key=f.res==='win'?`Ready for ${esc(e.n)}`:`Not enough for ${esc(e.n)} yet`;vs=`<div class="vs"><span>Against ${esc(e.n)}, your best 3 deal about ${f.dmg} over 3 rounds</span><div class="bar"><i style="width:${Math.min(100,100*f.dmg/f.hp)}%;background:var(--a)"></i></div><span>${esc(e.n)} has ${f.hp} health</span><div class="bar"><i style="width:100%;background:var(--hot)"></i></div></div><p class="verdict">${f.res==='win'?'Your best cards would probably win.':f.res==='close'?`Close. A <b>${SN[B.wk]}</b> card would tip it.`:`Not enough yet. Pick up <b>${SN[B.wk]}</b> cards on the way.`}</p>`}
 const list=C.length?`<ul class="mini">${C.slice(-8).reverse().map(c=>`<li class="${c.rar?'r-'+c.rar:''}"><b>${esc(c.n)}${c.rar==='legendary'?' ★':c.rar==='epic'?' ◆':''}</b><span>${c.charm?'charm':c.k?I(c.k)+SN[c.k]:''}</span><span class="ad">${c.charm?'':fAtk(c)+'/'+fDef(c)}</span></li>`).join('')}</ul>${C.length>8?`<p class="muted small">and ${C.length-8} more</p>`:''}`:'<p class="muted small">At each stop you pick one of two cards. They fight for you when something could end humanity.</p>';
 return box('cards',`${I('cards')}Your cards (${C.length})`,key,list+vs+(C.length?'<button class="lnk" id="allCards">See all cards</button>':''))}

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
function journeyBox(opts){const av=avail();const odx=new Set((opts||[]).map(e=>e.id));const ci=ERAS.indexOf(byId[S.cur||'origin'].era);let h='';let count=0;
 ERAS.forEach((er,ei)=>{const evs=av.filter(e=>e.era===er&&(S.path.some(p=>p.id===e.id)||S.skip.includes(e.id)||odx.has(e.id)));if(!evs.length)return;const past=ei<ci&&![...odx].some(id=>byId[id].era===er);count+=evs.filter(e=>S.path.some(p=>p.id===e.id)).length;
  if(past){h+=`<div class="band past">▸ ${esc(er)} · ${evs.length} moment${evs.length>1?'s':''}</div>`;return}
  h+=`<div class="band"><div class="bn">▾ ${esc(er)}</div>`;evs.forEach(e=>{const ic=WT[e.w][0];const p=S.path.find(q=>q.id===e.id);if(p){const o=p.o==null?'':p.o===0?' <span class="g">+</span>':p.o===2?' <span class="x">!</span>':'';h+=`<div class="node ${e.id===S.cur?'cur':'v'}"><span>${ic}</span><span>${esc(e.n)}${o}</span></div>`}else if(odx.has(e.id)){const c=cost(curY(),e.y);h+=`<button class="node opt" data-go="${e.id}" ${c>S.drift?'disabled':''}><span>${ic}</span><span>→ ${esc(e.n)} · ${c}</span></button>`}else h+=`<div class="node s"><span>${ic}</span><span>${esc(e.n)}</span></div>`});h+='</div>'});
 h+=`<div class="band past">▸ ${S.branch?'Further ahead':'The future'} · ? ? ?</div><p class="key">o small moment · O big moment · # disaster you can only soften · X could end humanity</p>`;
 return box('journey','Your journey',`${esc(byId[S.cur||'origin'].era)} · ${S.path.length} stop${S.path.length>1?'s':''}`,h)}
$('#side').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&!b.disabled&&S.scr==='trail'){e.stopPropagation();jump(b.dataset.go)}if(e.target.id==='allCards'){e.stopPropagation();openCards()}},true);
function refresh(opts){document.body.dataset.scr=S.scr||'';const run=!!S.strat&&!['start','strat','book'].includes(S.scr);document.body.classList.toggle('onstart',!run);
 $('#sDanger').innerHTML=run?dangerBox():'';$('#sOracle').innerHTML=run&&typeof oracleBox==='function'?oracleBox():'';$('#sCards').innerHTML=run?cardsBox():'';$('#sNow').innerHTML=run?nowBox():'';$('#sLadder').innerHTML=run?ladderBox():'';$('#sJourney').innerHTML=run?journeyBox(opts):'';
 renderTimeline(opts);renderStats();drawDanger(performance.now()/1000);saveRun()}

/* ---------- small shared pieces ---------- */
const dieArt=n=>{const s=String(n).padStart(2,' ');return [' .-------.',' |       |',` |   ${s}  |`,' |       |'," '-------'"].join('\n')};
const dieArt2=n=>{const s=String(n).padStart(2,' ');return ['   .-----.','  /     /|',' .-----. |',` | ${s}  | '`," '-----'"].join('\n')};
const tagsHtml=e=>`<div class="tags"><span class="tag w-${e.w}">${WT[e.w][0]} ${WT[e.w][1]}</span><span class="tag">${esc(e.sub)}</span>${e.skip&&!isBoss(e)?`<span class="tag">If skipped, depends on ${[...new Set(e.skip.use.map(mapStat).filter(Boolean))].map(k=>SN[k]).join(' and ')||'luck only'}</span>`:''}</div>`;
