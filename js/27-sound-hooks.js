/* After Life: connects the sound (js/26-sound.js) to the game by wrapping existing global functions,
   so the game files need no sound code of their own. The title screen (inside an IIFE in 22-intro.js)
   calls AL_SND directly in two places: the destruction and the warp. Also: the Sound section in the Menu,
   and the S key to turn sound on or off. */
(function(){
const A=window.AL_SND;if(!A)return;
const wrap=(name,fn)=>{const o=window[name];if(typeof o!=='function')return;window[name]=function(...a){return fn.call(this,o,a)}};

/* a short chime when the run reaches a new era */
wrap('bar',(o,a)=>{const r=o(...a);if(a[1]&&S&&S.strat)A.era(a[1]);return r});
/* the run is over: music fades away */
wrap('renderDeath',(o,a)=>{A.stop(2);return o(...a)});
wrap('renderEnd',(o,a)=>{A.stop(3);return o(...a)});
/* ending screens: light looping music, good or bad */
wrap('showFinale',(o,a)=>{const k=String(a[0]||'');A.ending(k==='death'?'bad':/-q$/.test(k)?'good':'best');return o(...a)});
wrap('glitchOut',(o,a)=>{A.fx('glitch');return o(...a)});
/* back on the title screen: silence until the Earth is destroyed */
wrap('showIntro',(o,a)=>{A.stop(1.5);A.resetEra();return o(...a)});
/* boss fights get music, from facing the boss until the fight ends */
wrap('renderBoss',(o,a)=>{const r=o(...a);const e=byId[S.cur];if(e)A.fight(e.era);return r});
wrap('endFight',async(o,a)=>{A.stop(2.5);const r=await o(...a);const el=document.querySelector('#fend .result');if(el&&!el._snd){el._snd=1;A.fx(el.classList.contains('good')?'worked':el.classList.contains('bad')?'wrong':'flat',{quiet:true})}return r});
wrap('renderTrail',(o,a)=>{if(/boss/.test(A.playing||''))A.stop(1.5);return o(...a)});

/* dice: one tick per face change, timed like rollAnim's own waits (45 + j*j*1.6 ms, 16 steps) */
wrap('rollAnim',(o,a)=>{
 if(RM||PREFS.fast)A.fx('dice',{ticks:[],land:0});
 else{const ts=[];let d=0;for(let j=0;j<16;j++){ts.push(d/1000);d+=45+j*j*1.6}A.fx('dice',{ticks:ts.slice(0,-1),land:ts[15],extra:ts[15]})}
 return o(...a)});
/* the result of a choice: 0 worked, 1 so-so, 2 went wrong */
wrap('renderResult',(o,a)=>{const L=S&&S.last;const r=o(...a);if(L&&!L._snd){L._snd=1;A.fx(['worked','flat','wrong'][L.o]||'flat')}return r});
/* coin: 22 frames at 30 + j*j*0.35 ms */
wrap('flip',(o,a)=>{if(!S.coinDone){let d=0;if(!RM)for(let j=0;j<22;j++)d+=30+j*j*.35;A.fx('coin',{spin:Math.max(.25,d/1000)})}return o(...a)});
/* stats and energy flying to the header */
wrap('flyChip',(o,a)=>{const [from,k,v,delay]=a;if(from&&v)A.fx(k==='energy'?'energy':v>0?'statUp':'statDown',{delay:((delay||0)+520)/1000});return o(...a)});
/* time jumps */
wrap('jump',(o,a)=>{if(S.scr==='trail')A.fx('jump');return o(...a)});
/* cards */
wrap('pickReveal',(o,a)=>{A.fx('card');const c=S.found&&S.found[a[0]];if(c&&/legendary|epic/.test(c.rar||''))A.fx('rare',{delay:.45});return o(...a)});
wrap('openReward',(o,a)=>{if(!document.querySelector('#reward')&&S.found)A.fx('rare');return o(...a)});
/* the Oracle */
wrap('openOracle',(o,a)=>{if(!document.querySelector('#oracleov')&&!document.querySelector('#reward')&&S.oracleOffer)A.fx('oracle');return o(...a)});
/* fights */
wrap('showMove',(o,a)=>{const l=a[0]||{};if(l.who!=null&&l.dmg!=null)A.fx('hitYou',{delay:.22});else if(l.heal!=null)A.fx('heal',{delay:.2});else if(l.hit)A.fx('hitFate',{delay:.2});return o(...a)});
/* rock, paper, scissors with Fate */
wrap('duelMove',async(o,a)=>{const D=S.duel;if(!D||D.w>=2||D.l>=2)return o(...a);const w0=D.w,l0=D.l;if(!RM)A.fx('rps');const r=await o(...a);
 if(S.duel){if(S.duel.w>w0)A.fx(S.duel.w>=2?'worked':'statUp');else if(S.duel.l>l0)A.fx(S.duel.l>=2?'wrong':'statDown',{quiet:true});else A.fx('flat')}return r});
/* text that glitches into place (rarely, so it never chatters) */
let lastDecode=0;wrap('attn',(o,a)=>{const n=performance.now();if(a[0]&&n-lastDecode>1500){lastDecode=n;A.fx('decode')}return o(...a)});
/* a tiny tick on every button */
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button,.fslot,[data-pick]'))A.fx('click')},true);

/* ---------- Menu: Sound ---------- */
const pct=v=>Math.round(v*100);
const soundHtml=()=>`<div id="mSound"><h3>Sound</h3><label class="chk"><input type="checkbox" id="mSndOn" ${A.prefs.on?'checked':''}> Sound on <span class="small muted">(press S anytime)</span></label>
 <label class="snd"><span>Music</span><input type="range" id="mSndMusic" min="0" max="100" value="${pct(A.prefs.music)}" aria-label="Music volume"></label>
 <label class="snd"><span>Effects</span><input type="range" id="mSndFx" min="0" max="100" value="${pct(A.prefs.fx)}" aria-label="Sound effects volume"></label></div>`;
wrap('renderMenu',(o,a)=>{const r=o(...a);const mp=document.querySelector('#menuPane');if(mp&&!mp.querySelector('#mSound'))(mp.querySelector('#mQuick')||mp).insertAdjacentHTML(mp.querySelector('#mQuick')?'afterbegin':'beforeend',soundHtml());return r});
const mp=document.querySelector('#menuPane');
if(mp){mp.addEventListener('input',e=>{const t=e.target;if(t.id==='mSndMusic')A.setPref('music',t.value/100);else if(t.id==='mSndFx'){A.setPref('fx',t.value/100);clearTimeout(t._p);t._p=setTimeout(()=>A.fx('statUp'),120)}});
 mp.addEventListener('change',e=>{if(e.target.id==='mSndOn')A.setPref('on',e.target.checked)})}
const st=document.createElement('style');st.textContent='#mSound .snd{display:flex;align-items:center;gap:12px;margin:6px 0}#mSound .snd span{width:4.5em}#mSound input[type=range]{flex:1;max-width:220px;accent-color:var(--acc,#7fe0d4)}';document.head.appendChild(st);

/* S key: sound on or off */
addEventListener('keydown',e=>{if(e.key!=='s'&&e.key!=='S')return;if(e.metaKey||e.ctrlKey||e.altKey||(e.target.closest&&e.target.closest('input,textarea')))return;
 A.setPref('on',!A.prefs.on);const b=document.querySelector('#mSndOn');if(b)b.checked=A.prefs.on;if(typeof toast==='function')toast(A.prefs.on?'Sound on':'Sound off. Press S to turn it back on.')});
})();
