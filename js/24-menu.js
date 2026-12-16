/* After Life: the Menu, the report of past runs, your cards, and the book of secret truths */
const menuEl=$('#menu'),menuPane=$('#menuPane'),sheetEl=$('#sheet'),sheetIn=$('#sheetIn');
const inRun=()=>!!(S&&S.strat&&S.cur&&!['death','end','replay','start'].includes(S.scr));
const ago=ts=>{if(!ts)return '';const m=Math.round((Date.now()-ts)/60000);if(m<2)return 'Just now';if(m<60)return m+' minutes ago';const h=Math.round(m/60);if(h<24)return h+' hour'+(h>1?'s':'')+' ago';const d=Math.round(h/24);return d===1?'Yesterday':d<7?d+' days ago':d<14?'Last week':new Date(ts).toLocaleDateString()};
const mbars=(v,n=10)=>Array.from({length:n},(_,i)=>`<i class="${i<v?'on':''}"></i>`).join('');
let confirmEnd=false;
function howHtml(){const b=bestEver();const LN=ladderNames();return `<ol class="steps">
 <li><pre>  o\n /|\\</pre><span><b>You start at the first life</b>, about 4 billion years ago, and move forward through history.</span></li>
 <li><pre> ? ?</pre><span><b>Each moment, make a choice.</b> Every choice shows its chance of working. The things you look after make chances better.</span></li>
 <li><pre> >>></pre><span><b>Jump ahead to skip moments.</b> Jumps cost energy. Moments you skip still happen, without your help. You cannot jump past a moment that could end humanity: you have to face it.</span></li>
 <li><pre> [#]</pre><span><b>Collect a card at each stop.</b> When a moment could end humanity, you pick up to three cards to fight it.</span></li>
 <li><pre>  0</pre><span><b>Keep your five things above zero.</b> If one reaches zero, humanity ends and the run is over.</span></li></ol>
 <div class="mladder">${LADDER.map((l,i)=>`<i class="${i<b?'best':''}" title="${i+1}. ${esc(LN[i])}"></i>`).join('')}</div><div class="ladfoot"><span>First life</span><span>The galaxy</span></div>
 <p class="small">Your score is how many of these 10 steps humanity reaches.${b?` Your best is ${b}: ${esc(LN[b-1])}.`:''}</p><p class="small" style="margin-top:8px">Keys: arrow keys move between actions, Space or Enter does the highlighted one, 1 to 5 pick a choice or a jump. W the world right now, P your cards, O Oracle, Y 2026, J journey, B book, M menu, S sound on or off, Esc closes.</p>`}
function openMenu(){closePop();confirmEnd=false;renderMenu();menuEl.classList.toggle('fromR',!document.body.classList.contains('introOn'));menuEl.hidden=false;setTimeout(()=>menuPane.querySelector('button')?.focus(),20)}
function closeMenu(){menuEl.hidden=true}
function renderMenu(){const run=inRun();const o=lvlOpen();const LN=ladderNames();const last=ATLAS[ATLAS.length-1];
 const runBox=run?`<div><h3>This run</h3><p>${esc(strat().n)} · ${esc(fmtY(curY()))} · ${esc(byId[S.cur].era)}</p><div class="mrow"><button class="btn ghost" id="mCards">Your cards (${(S.cards||[]).length})</button>${confirmEnd?'':`<button class="btn ghost" id="mEnd">End this run</button>`}</div>${confirmEnd?`<div class="confirm"><p><b>End this run?</b> History plays on without you, fast, until humanity ends or reaches the far future. You cannot undo this. The run is saved with the steps humanity reaches, but it does not count towards your best or unlock anything.</p><div class="mrow"><button class="btn danger" id="mEndYes">Yes, end this run</button><button class="btn ghost" id="mEndNo">Keep playing</button></div></div>`:''}</div>`:'';
 const vis=PREFS.visions.map(id=>VISIONS.find(v=>v.id===id)).filter(Boolean);
 PREFS.mfold=PREFS.mfold||{};const fold=(id,title,peek,body)=>`<details class="mf" data-mf="${id}" ${PREFS.mfold[id]?'open':''}><summary><span class="mft">${title}</span><span class="mfp">${peek}</span></summary><div class="mfb">${body}</div></details>`;
 menuPane.innerHTML=`<div class="mtop"><h2>Menu</h2><button class="x" id="menuX">Close</button></div>
 <div class="mquick" id="mQuick"><label class="chk"><input type="checkbox" id="mFast" ${PREFS.fast?'checked':''}> Show story text instantly</label></div>
 ${runBox}
 ${fold('how','How a run works','Rules, keys and your score',howHtml())}
 ${fold('runs','Your past runs',ATLAS.length?`${ATLAS.length} run${ATLAS.length>1?'s':''} · best ${bestEver()} of 10`:'None yet',`<p>${ATLAS.length?`Furthest: ${esc(LN[bestEver()-1]||'nothing yet')}, ${bestEver()} of 10.${last?` Last: ${esc(last.sn||last.strat||'')}, ${last.m} of 10.`:''}`:'After your first run, a report of how it went appears here.'}</p>${ATLAS.length?'<button class="lk" id="mReport">Open the report</button>':''}`)}
 ${fold('book','Book of secret truths',`${BOOK.length} of ${TRUTHS.length} found`,`<p>Odd true stories you uncover as you play.</p>${BOOK.length?'<button class="lk" id="mBook">Open the book</button>':''}`)}
 ${fold('vis','Visions seen',`${vis.length} seen`,`<p>${vis.length?vis.map(v=>esc(v.n)).join(' · '):'None yet. The Oracle shows visions of what only your timeline can reach.'}</p>`)}
 ${fold('daily','Today’s timeline',PREFS.daily?'On':'Off',`<label class="chk"><input type="checkbox" id="mDaily" ${PREFS.daily?'checked':''} ${run?'disabled':''}> Everyone gets the same luck today, so you can compare with friends.</label>${run?'<p class="small">Changes apply to your next run.</p>':''}`)}
 ${fold('lvl','Difficulty',o?esc(LEVELS[PREFS.lvl||0].n):'Locked',o?`<div class="lvls">${LEVELS.slice(0,o+1).map((l,i)=>`<button class="lvb${(PREFS.lvl||0)===i?' on':''}" data-lvl="${i}" ${run?'disabled':''} title="${esc(l.t)}">${esc(l.n)}</button>`).join('')}</div><p class="small">${esc(LEVELS[PREFS.lvl||0].t)}</p>`:'<p>Harder levels unlock when humanity reaches step 9.</p>')}`}
menuPane.addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.mf){PREFS.mfold=PREFS.mfold||{};PREFS.mfold[d.dataset.mf]=d.open;savePrefs()}},true);
menuEl.addEventListener('click',e=>{if(e.target===menuEl){closeMenu();return}const t=e.target.closest('button,input');if(!t)return;const id=t.id;
 if(id==='menuX')closeMenu();else if(id==='mCards'){closeMenu();openParty()}else if(id==='mEnd'){confirmEnd=true;renderMenu();$('#mEndYes').focus()}else if(id==='mEndNo'){confirmEnd=false;renderMenu()}else if(id==='mEndYes'){closeMenu();endThisRun()}
 else if(id==='mReport'){closeMenu();openReport()}else if(id==='mBook'){closeMenu();renderBook()}
 else if(id==='mDaily'){PREFS.daily=t.checked;savePrefs()}else if(id==='mFast'){PREFS.fast=t.checked;savePrefs()}
 else if(t.dataset.lvl!=null){PREFS.lvl=+t.dataset.lvl;savePrefs();renderMenu()}});
$('#menuBtn').addEventListener('click',openMenu);

/* ---------- full pages: the report, your cards, the book ---------- */
/* full page (reports) or a floating window over the game (dock tools), which never stops play */
function openSheet(html,label,o={}){closePop();const fl=!!o.float;const was=!sheetEl.hidden&&sheetEl.classList.contains('float')&&sheetEl.dataset.k===o.k;sheetEl.classList.toggle('float',fl);sheetEl.dataset.k=o.k||'';sheetIn.innerHTML=fl?`<div class="fhead" id="fhead"><span>${esc(label)}</span>${o.chip||''}<button class="fx" id="sheetBack" aria-label="Close">×</button></div><div class="fbody" id="fbody">${html}</div>`:`<button class="btn ghost back" id="sheetBack">Back</button>${html}`;sheetEl.setAttribute('aria-label',label);sheetEl.hidden=false;if(fl){if(!was&&!o.keep){$('#fbody').scrollTop=0}}else{sheetEl.scrollTop=0;$('#sheetBack').focus()}}
const isFloat=()=>!sheetEl.hidden&&sheetEl.classList.contains('float');
/* drag the floating window by its title bar */
let FDRAG=null;sheetEl.addEventListener('pointerdown',e=>{if(!isFloat()||!e.target.closest('#fhead')||e.target.closest('button'))return;const r=sheetEl.getBoundingClientRect();FDRAG={dx:e.clientX-r.left,dy:e.clientY-r.top};e.preventDefault()});
addEventListener('pointermove',e=>{if(!FDRAG)return;const x=Math.max(0,Math.min(innerWidth-120,e.clientX-FDRAG.dx)),y=Math.max(0,Math.min(innerHeight-60,e.clientY-FDRAG.dy));sheetEl.style.left=x+'px';sheetEl.style.top=y+'px';sheetEl.style.right='auto';sheetEl.style.bottom='auto'});
addEventListener('pointerup',()=>FDRAG=null);
function closeSheet(){const k=sheetEl.dataset.k;sheetEl.hidden=true;if(typeof renderDock==='function')renderDock();
 /* closing Choose cards on a fight brief: refresh the brief so its forecast names the new cards */
 if(k==='party'&&!FIGHT&&S.scr==='event'&&byId[S.cur]&&isBoss(byId[S.cur]))renderEventBody(false)}
sheetEl.addEventListener('click',e=>{if(e.target.id==='sheetBack')closeSheet()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!sheetEl.hidden){closeSheet();e.preventDefault()}else if(!menuEl.hidden){closeMenu();e.preventDefault()}});
function openReport(){const LN=ladderNames();const runs=ATLAS.slice().reverse();const best=bestEver();
 const byWay={};ATLAS.forEach(a=>{const k=a.sn||a.strat||'?';byWay[k]=Math.max(byWay[k]||0,a.m)});const topWay=Object.entries(byWay).sort((a,b)=>b[1]-a[1])[0];
 const tot=[[ATLAS.length,'Runs played'],[best+' of 10','Furthest humanity got'],[endingsFound().length+' of 4','Best endings found'],[topWay?topWay[0]:'None','Way that went furthest']];
 const rows=runs.map(r=>{const st=(r.st||[]).map(([k,v])=>`<div class="${v>0?'':'z'}"><span>${esc(SN[k]||k)}</span><span class="m">${mbars(v)}</span><span>${v}</span></div>`).join('');
  return `<div class="rrow"><div class="meta"><b>${r.m} of 10</b>${esc(ago(r.when))}<br>${esc(r.sn||r.strat||'')}${r.jumps!=null?`<br>${r.jumps} jump${r.jumps===1?'':'s'} · ${r.energy} energy left`:''}${r.early?'<br>Ended early':''}${r.day?'<br>Today’s timeline':''}${r.lvl?'<br>'+esc(LEVELS[r.lvl].n):''}</div>
  <div class="story"><b>Reached ${esc(LN[r.m-1]||'nothing')}.</b> ${r.year?(r.bad?`Ended in ${esc(r.year)}. `:''):''}${r.cause?`<span class="${r.bad?'red2':''}">${esc(r.cause)}.</span> `:''}${esc(r.how||r.end||'')}${r.turns&&r.turns.length?`<ul>${r.turns.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}${r.fp&&r.fp.length?`<p class="small">Different in this world: ${r.fp.slice(0,4).map(f=>esc(fpPlain(f))).join(' ')}</p>`:''}</div>
  <div class="mini">${st||'<span class="small">No details saved for this older run.</span>'}</div></div>`}).join('');
 openSheet(`<h1>Your past runs</h1><p class="lede">Every time humanity ended, and what led there. Newest first.</p><div class="totals">${tot.map(([b,s])=>`<div><b>${esc(String(b))}</b><span>${s}</span></div>`).join('')}</div>${rows||'<p>No runs yet.</p>'}`,'Your past runs')}
function openCards(){const C=S&&S.cards||[];openSheet(`<h1>Your cards</h1><p class="lede">${C.length?`${C.length} card${C.length>1?'s':''}. When a disaster comes, up to three of them fight it. A card that falls in a fight is used up; cards still standing come home.`:'No cards yet. You collect one at each stop.'}</p><div class="cgrid">${C.map(c=>bigCard(c)).join('')}</div><dl class="jobs"><dt>Hit</dt><dd>How hard it hits. It grows with its stat.</dd><dt>Health</dt><dd>How much it can take before it falls. It grows with its stat.</dd>${Object.values(ABIL).map(j=>`<dt>${esc(j.n)}</dt><dd>On some Rare or better cards: it ${esc(j.t)}.</dd>`).join('')}</dl>`,'Your cards')}
function renderBook(){openSheet(`<h1>The book of secret truths</h1><p class="lede">It fills up across all your runs. ${BOOK.length} of ${TRUTHS.length} truths found.</p><ol class="booklist">${TRUTHS.map(([id,t,hint])=>BOOK.includes(id)?`<li><span>${esc(t)}</span></li>`:`<li class="unk"><span>? ? ?</span><small>Hint: ${esc(hint)}</small></li>`).join('')}</ol>`,'The book of secret truths',{float:true,k:'book'})}
