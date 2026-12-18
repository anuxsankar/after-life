/* After Life: music and sound effects. Everything is made live with Web Audio: no audio files.
   Direction (Anu, Dec 13): glitchy, watery "marine electronica" (ref: Oxis), with real drums whose style changes by era.
   No background music (Anu, Dec 13: "music is unnecessary"). Music only marks moments:
   - a short era chime (~8 s) when you arrive in a new era: pad, the era's own sound and a bar of its drums, then gone;
   - a boss theme of its own during boss fights (from facing the boss until the fight ends): alien and ominous, no drum loop;
   - a slow, sad piece on the opening 'world has ended' screen and when humanity ends (no chimes), with the boss pulse far beneath;
   - light looping music on the ending screens (major for good endings, minor for humanity ending).
   Music dips under every sound effect. Sound is on by default; music never starts loud.
   Public: window.AL_SND = {fx(name,o), era(eraName), fight(eraName), stop(), unlock(), prefs, setPref(k,v)}.
   Hooks into the game live in js/27-sound-hooks.js. Sound test page: /mnt/project-files/sound/index.html */
(function(){
const mtof=m=>440*2**((m-69)/12);
const LS='al_sound';
const P=Object.assign({on:true,music:.55,fx:.8},(()=>{try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}})());
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(P))}catch(e){}};

/* ---------- music data ---------- */
const SEra={
 life:{bpm:84,beat:.8,pluck:1,groove:'lofi'},
 fire:{bpm:90,beat:1,pluck:.7,groove:'tribal'},
 cities:{bpm:92,beat:.95,pluck:.6,groove:'trip'},
 industry:{bpm:112,beat:1,pluck:.5,groove:'drive'},
 now:{bpm:90,beat:1,pluck:.6,groove:'boom'},
 stars:{bpm:82,beat:.8,pluck:.8,groove:'half'},
 end:{bpm:70,beat:.25,pluck:.25,groove:'end'}
};
/* the game's 13 eras share 7 sounds */
const MAP={'Early life':'life','First humans':'fire','First farms':'fire','Ancient world':'cities','Middle Ages':'cities','Industrial age':'industry','Cold War and after':'now','The Present':'now','Near future':'now','AI age':'industry','Space age':'stars','Beyond humans':'stars','Far future':'end'};
const LAYERS=[{id:'pad',in:0,v:.42},{id:'pluck',in:2,v:.42},{id:'era',in:3,v:.5},{id:'beat',in:4,v:.85},{id:'voice',in:6,v:.3}];
const CHORDS=[{root:38,pad:[50,53,57,60,64]},{root:34,pad:[46,50,53,57,62]},{root:41,pad:[48,52,53,57,60]},{root:33,pad:[45,48,52,55,64]}];
const SCALE=[62,65,67,69,72,74,77,79,81];
const GROOVES={
 lofi:{k:[0,7,10],s:[4,12],g:[15],h:16,sw:.22,sh:0},
 tribal:{k:[0,8],s:[],g:[],h:8,sw:.1,sh:1,toms:[3,6,10,11,14]},
 trip:{k:[0,3,10],s:[4,12],g:[7,9,15],h:16,sw:.15,sh:0},
 drive:{k:[0,4,8,12],s:[4,12],g:[14],h:16,sw:0,sh:1,open:[2,6,10,14]},
 boom:{k:[0,8,9],s:[4,12],g:[11,15],h:8,sw:.28,sh:0,rim:[6,14]},
 half:{k:[0,11],s:[8],g:[],h:8,sw:.1,sh:1},
 end:{k:[0],s:[],g:[],h:0,sw:0,sh:0}
};

/* ---------- audio graph ---------- */
let eveBus=null,ctx=null,master,comp,fxVol,musicVol,musicLP,duckG,sfx,verbFx,verbMus,crushIn,delayIn,nbuf,curVerb;
function impulse(sec,decay){const r=ctx.sampleRate,len=r*sec,b=ctx.createBuffer(2,len,r);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**decay}return b}
function gain(v=0){const g=ctx.createGain();g.gain.value=v;return g}
function filt(type,f,q=1){const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b}
function osc(type,f,t){const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);return o}
function noise(t,dur){const s=ctx.createBufferSource();s.buffer=nbuf;s.loop=true;s.start(t,Math.random()*1.5);s.stop(t+dur+.05);return s}
function env(g,t,a,peak,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(peak,.0002),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function out(node,dest,send=0){node.connect(dest);if(send){const s=gain(send);node.connect(s);s.connect(curVerb)}}
function play(o,t,dur){o.start(t);o.stop(t+dur+.05)}
function init(){
 if(ctx)return true;
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
 try{ctx=new AC()}catch(e){return false}
 nbuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);{const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;comp.attack.value=.005;comp.release.value=.2;
 master=gain(P.on?.9:0);comp.connect(master);master.connect(ctx.destination);
 fxVol=gain(P.fx);fxVol.connect(comp);
 musicVol=gain(P.music);musicVol.connect(comp);
 duckG=gain(1);duckG.connect(musicVol);
 musicLP=filt('lowpass',18000,.7);musicLP.connect(duckG);
 sfx=gain(.9);sfx.connect(fxVol);
 const v1=ctx.createConvolver();v1.buffer=impulse(3.2,2.6);verbFx=gain(1);const r1=gain(.55);verbFx.connect(v1);v1.connect(r1);r1.connect(fxVol);
 const v2=ctx.createConvolver();v2.buffer=impulse(3.2,2.6);verbMus=gain(1);const r2=gain(.55);verbMus.connect(v2);v2.connect(r2);r2.connect(musicLP);
 curVerb=verbFx;
 const ws=ctx.createWaveShaper(),n=1024,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;c[i]=Math.round(x*6)/6}ws.curve=c;crushIn=gain(1);crushIn.connect(ws);ws.connect(sfx);
 const dl=ctx.createDelay(2),fb=gain(.38),df=filt('lowpass',2600,.5),dw=gain(.5);delayIn=gain(1);delayIn.connect(dl);dl.connect(df);df.connect(fb);fb.connect(dl);df.connect(dw);dw.connect(musicLP);dl.delayTime.value=.5;delayIn._d=dl;
 return true;
}
function unlock(){if(!init())return;if(ctx.state==='suspended'&&!document.hidden)ctx.resume().catch(()=>{})}
const ready=()=>ctx&&ctx.state==='running'&&P.on;

/* ---------- small instruments ---------- */
function click(t,f,v,dest=sfx,len=.012){const n=noise(t,len+.01),b=filt('bandpass',f,3),g=gain();env(g,t,.001,v,len);n.connect(b);b.connect(g);g.connect(dest)}
function bell(t,f,v,d,dest=sfx,send=.4){[[1,1],[2.76,.35],[5.4,.12]].forEach(([r,a])=>{const o=osc('sine',f*r,t),g=gain();env(g,t,.003,v*a,d/r**.5);o.connect(g);out(g,dest,send);play(o,t,d+.1)})}
function twinkle(t,dest=sfx,v=.12){const m=SCALE[Math.floor(Math.random()*SCALE.length)]+24;bell(t,mtof(m),v,1.2,dest,.9)}
function blip(t,f1,f2,d,v,type='sine',dest=sfx){const o=osc(type,f1,t),g=gain();o.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,.005,v,d);o.connect(g);out(g,dest,.2);play(o,t,d+.05)}
function kick(t,v,dest){const o=osc('sine',150,t),g=gain();o.frequency.exponentialRampToValueAtTime(46,t+.09);o.frequency.exponentialRampToValueAtTime(38,t+.4);env(g,t,.002,v,.42);o.connect(g);g.connect(dest);play(o,t,.5);click(t,3500,v*.35,dest,.004)}
function snare(t,v,dest,tone=200){const n=noise(t,.3),b=filt('bandpass',1900,.6),h=filt('highpass',900,.5),g=gain();env(g,t,.002,v*.8,.2);n.connect(h);h.connect(b);b.connect(g);out(g,dest,.3);const o=osc('triangle',tone,t),g2=gain();o.frequency.exponentialRampToValueAtTime(tone*.75,t+.08);env(g2,t,.002,v*.7,.1);o.connect(g2);g2.connect(dest);play(o,t,.15)}
function rim(t,v,dest){const o=osc('square',1700,t),b=filt('bandpass',1700,4),g=gain();env(g,t,.001,v,.03);o.connect(b);b.connect(g);g.connect(dest);play(o,t,.05)}
function shaker(t,v,dest){const n=noise(t,.08),b=filt('bandpass',6500,1.5),g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+.07);n.connect(b);b.connect(g);g.connect(dest)}
function tom(t,f,v,dest){const o=osc('sine',f,t),g=gain();o.frequency.exponentialRampToValueAtTime(f*.65,t+.18);env(g,t,.002,v,.28);o.connect(g);out(g,dest,.25);play(o,t,.35)}
function hat(t,v,dest,len=.035){const n=noise(t,len+.02),h=filt('highpass',7200,.7),g=gain();env(g,t,.001,v,len);n.connect(h);h.connect(g);g.connect(dest)}
function waterPluck(t,m,v,dest,echo=true){const f=mtof(m),o=osc('sine',f*2.2,t),g=gain();o.frequency.exponentialRampToValueAtTime(f,t+.03);env(g,t,.003,v,.5);o.connect(g);g.connect(dest);if(echo){const s=gain(.55);g.connect(s);s.connect(delayIn)}play(o,t,.6)}
const VOWELS={a:[800,1150,2900],o:[350,800,2400],e:[400,1700,2600],u:[320,870,2240]};
function formant(src,vow){const sum=gain(1);VOWELS[vow].forEach((f,i)=>{const b=filt('bandpass',f,i?9:6),g=gain(i?.5:1);src.connect(b);b.connect(g);g.connect(sum)});return sum}
function voiceNote(t,m,len,v,dest,vow='a',send=.5,att=.01){const f=mtof(m),o=osc('sawtooth',f*.97,t);o.frequency.exponentialRampToValueAtTime(f,t+.06);const lfo=osc('sine',5.2,t),lg2=gain(f*.012);lfo.connect(lg2);lg2.connect(o.frequency);const br=noise(t,len+.1),bb=filt('highpass',2500,.5),bg=gain(.05);br.connect(bb);bb.connect(bg);const fo=formant(o,vow);bg.connect(fo);const g=gain();env(g,t,att,v,len);fo.connect(g);out(g,dest,send);play(o,t,len+att+.1);play(lfo,t,len+att+.1)}

/* ---------- music: one piece at a time ---------- */
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let piece=null,timer=null,endT=null,wrongUntil=0,lastEra=null,fightOn=false;
function newPiece(id){
 const r=mulberry(Math.floor(Math.random()*1e9)),E=SEra[id],bus=gain(.0001),L={};bus.connect(musicLP);
 LAYERS.forEach(l=>{L[l.id]=gain(0);L[l.id].connect(bus)});
 const pat={pluck:[],voice:[],fill:[r()<.5,r()<.5]};
 for(let i=0;i<64;i++){const strong=i%16%3===0;pat.pluck.push(r()<(strong?.55:.22)?Math.floor(r()*SCALE.length):-1)}
 for(let i=0;i<64;i++)pat.voice.push(r()<(i%16===2||i%16===10?.6:.07)?{m:SCALE[Math.floor(r()*5)],v:'aoeu'[Math.floor(r()*4)],st:r()<.35}:null);
 return{id,E,bus,L,pat,r,step:0,nextT:0};
}
const stepDur=()=>60/piece.E.bpm/4;
/* o.ins: bar each layer joins; o.bars: fade out after this many bars (none = until stop); o.fight: fuller drums */
function startPiece(id,o={}){
 if(!ready())return;
 fadeOutPiece(1.2);
 piece=newPiece(id);piece.fight=!!o.fight;if(o.boss){piece.boss=true;piece.E=Object.assign({},piece.E,{bpm:62})}if(o.sad){piece.sad=true;piece.E=Object.assign({},piece.E,{bpm:56})}if(o.ending){piece.ending=o.ending;piece.E=Object.assign({},piece.E,{bpm:o.ending==='bad'?68:78})}const t=ctx.currentTime,bar=stepDur()*16;piece.nextT=t+.08;
 delayIn._d.delayTime.setValueAtTime(stepDur()*3,t);
 piece.bus.gain.setValueAtTime(.0001,t);piece.bus.gain.exponentialRampToValueAtTime(o.level||1,t+(o.fadeIn||3));
 LAYERS.forEach(l=>{const g=piece.L[l.id].gain,at=t+(o.ins?o.ins[l.id]??99:l.in)*bar;g.setValueAtTime(0,t);g.setValueAtTime(0,at);g.linearRampToValueAtTime(l.v*(o.boss&&l.id==='era'?.4:1),at+bar*.6)});
 if(!timer)timer=setInterval(sched,25);
 clearTimeout(endT);endT=null;
 if(o.bars)endT=setTimeout(()=>fadeOutPiece(o.out||4),o.bars*bar*1000);
}
function fadeOutPiece(sec=4){
 if(!piece||!ctx)return;const p=piece,t=ctx.currentTime;piece=null;
 [...LAYERS].sort((a,b)=>b.in-a.in).forEach((l,k)=>{const g=p.L[l.id].gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+sec*.3+k*sec*.12)});
 p.bus.gain.cancelScheduledValues(t);p.bus.gain.setValueAtTime(Math.max(p.bus.gain.value,.0001),t);p.bus.gain.linearRampToValueAtTime(.0001,t+sec);
 setTimeout(()=>{try{p.bus.disconnect()}catch(e){}},sec*1000+400);
 clearTimeout(endT);endT=null;
}
function sched(){if(!piece||!ctx){clearInterval(timer);timer=null;return}while(piece.nextT<ctx.currentTime+.12){doStep(piece.step,piece.nextT);piece.nextT+=stepDur();piece.step++}}
function doStep(s,t){
 if(piece.boss||piece.ending||piece.sad){curVerb=verbMus;try{piece.sad?sadStep(s,t):piece.boss?bossStep(s,t):endStep(s,t)}finally{curVerb=verbFx}return}
 const p=piece,i=s%16,bar=Math.floor(s/16)%4,ch=CHORDS[bar],sd=stepDur(),quiet=t<wrongUntil,r=p.r;
 curVerb=verbMus;
 try{
  if(i===0)padChord(t,ch,sd*16);
  if(!quiet){
   bassLine(i,t,ch.root,p.E.groove,p.L.pad); // bass carries the rhythm; no drums (Anu, Dec 13)
   const pi=p.pat.pluck[s%64];if(pi>=0&&r()<p.E.pluck)waterPluck(t,SCALE[pi]+(p.id==='end'?-12:0),.22,p.L.pluck);
   const vc=p.pat.voice[s%64];if(vc&&r()<Math.max(.3,p.E.pluck)){voiceNote(t,vc.m,sd*.9,.3,p.L.voice,vc.v);if(vc.st)voiceNote(t+sd/2,vc.m,sd*.4,.22,p.L.voice,vc.v)}
   eraTouch(i,t,sd,ch);
  }
 }finally{curVerb=verbFx}
}
/* ---------- the boss theme: alien and ominous, no drum loop (Anu, Dec 13) ----------
   A looping pulse in an odd 7-beat pattern drives it (Anu: it needs a loop, not a graveyard), its filter opening
   over each 13-second cycle. layers: beat = the pulse + ticks + impacts, pad = a low drone that rubs against itself and slowly "talks",
 voice = wordless alien voices that bend and change vowel,
   pluck = cold metal shimmers and reversed swells, era = the era's own sound, quietly. */
const BOSS_HITS=[0,7,19,26,35,48,55],BOSS_NOTES=[62,63,68,69,74,75];
const PULSE=[0,12,7,13,0,12,6, 0,12,7,13,0,15,13],ACC=[0,3,5,7,10,12];
function alienVoice(t,m,len,v,dest){const f=mtof(m),o=osc('sawtooth',f,t),bend=(Math.random()<.5?-1:1)*(1+Math.random()*2);o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*2**(bend/12),t+len*.8);
 const lfo=osc('sine',3+Math.random()*4,t),lg=gain(f*.02);lfo.connect(lg);lg.connect(o.frequency);
 const sum=gain(1),A=VOWELS.u,Bv=VOWELS[Math.random()<.5?'e':'a'];A.forEach((fa,k)=>{const b=filt('bandpass',fa,k?10:7),g=gain(k?.5:1);b.frequency.setValueAtTime(fa,t);b.frequency.linearRampToValueAtTime(Bv[k],t+len*.7);o.connect(b);b.connect(g);g.connect(sum)});
 const g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+len*.35);g.gain.exponentialRampToValueAtTime(.0001,t+len);sum.connect(g);out(g,dest,1);play(o,t,len+.1);play(lfo,t,len+.1)}
function metal(t,f,v,d,dest,send=.8){[[1,1],[1.73,.6],[2.41,.45],[3.9,.25],[5.3,.12]].forEach(([q,a])=>{const o=osc('sine',f*q,t),g=gain();env(g,t,.002,v*a,d/(q**.3));o.connect(g);out(g,dest,send);play(o,t,d+.1)})}
function bossStep(s,t){
 const p=piece,i=s%64,sd=stepDur(),r=p.r,D=p.L.pad,B=p.L.beat;
 // the drone: a new 16-second layer every 64 steps, overlapping the last
 if(i===0){const len=sd*64+3;[38,39,44].forEach((m,k)=>{const o=osc('sawtooth',mtof(m),t);o.detune.value=(k-1)*6;const lp=filt('lowpass',300,8),lfo=osc('sine',.07+k*.03,t),lg=gain(260);lfo.connect(lg);lg.connect(lp.frequency);const g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+3);g.gain.setValueAtTime(.12,t+len-3);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(lp);lp.connect(g);out(g,D,.4);play(o,t,len);play(lfo,t,len)});
  // a slow metallic growl (FM) under it
  const c=osc('sine',mtof(38),t),m=osc('sine',mtof(38)*1.41,t),mi=gain(0),g=gain();mi.gain.setValueAtTime(10,t);mi.gain.linearRampToValueAtTime(140,t+len*.5);mi.gain.linearRampToValueAtTime(10,t+len);m.connect(mi);mi.connect(c.frequency);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+4);g.gain.setValueAtTime(.2,t+len-3);g.gain.exponentialRampToValueAtTime(.0001,t+len);c.connect(g);out(g,D,.3);play(c,t,len);play(m,t,len)}
 // the looping pulse (calmer since Anu found it too fast and tense): one note a step, a 7-beat pattern grouped 3+2+2, filter opening across the cycle
 for(let h=0;h<1;h++){const k=s%14,tt=t+h*sd/2,acc=ACC.includes(k),m=38+PULSE[k]+(i>=48&&k%7===4?12:0),o=osc('sawtooth',mtof(m),tt),o2=osc('square',mtof(m)*1.004,tt),lp=filt('lowpass',300,6),g=gain(),cut=260+i/64*700;
  lp.frequency.setValueAtTime(cut*(acc?2.4:1.5),tt);lp.frequency.exponentialRampToValueAtTime(cut*.6,tt+.12);env(g,tt,.006,acc?.13:.07,.28);o.connect(lp);o2.connect(lp);lp.connect(g);out(g,B,.25);play(o,tt,.32);play(o2,tt,.32);
  if(acc){click(tt,k%7===0?2600:3400,.12,B,.006);if(k===0||k===7){const sb=osc('sine',mtof(26),tt),sg=gain();env(sg,tt,.01,.3,.4);sb.connect(sg);sg.connect(B);play(sb,tt,.4)}}}
 // impacts at uneven times, far away
 if(BOSS_HITS.includes(i)){const o=osc('sine',58,t),g=gain();o.frequency.exponentialRampToValueAtTime(27,t+1.4);env(g,t,.01,.85,1.8);o.connect(g);out(g,B,.7);play(o,t,2);
  const n=noise(t,1.2),lp=filt('lowpass',400,.5),g2=gain();env(g2,t,.01,.3,1.1);n.connect(lp);lp.connect(g2);out(g2,B,.8);
  if(i%2===1||r()<.4)metal(t+.02,mtof(38+Math.floor(r()*3)*6),.16,2.5,B)}
 // reversed swells that suck in before the biggest hits
 if(i===60||i===31){const n=noise(t,sd*4),b=filt('bandpass',900,5),g=gain();b.frequency.setValueAtTime(400,t);b.frequency.exponentialRampToValueAtTime(3000,t+sd*4);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+sd*4-.02);g.gain.linearRampToValueAtTime(0,t+sd*4);n.connect(b);b.connect(g);out(g,p.L.pluck,.6)}
 // alien voices
 if(i%16===4&&r()<.75)alienVoice(t,BOSS_NOTES[Math.floor(r()*BOSS_NOTES.length)]-(r()<.5?12:0),sd*14,.14,p.L.voice);
 if(i===40&&r()<.6){alienVoice(t,62,sd*20,.1,p.L.voice);alienVoice(t,63,sd*20,.08,p.L.voice)}
 // cold shimmers and data chirps
 if(r()<.07)metal(t,mtof(86+Math.floor(r()*8)),.05,1.6,p.L.pluck,1);
 if(r()<.04)for(let k=0;k<5;k++)blip(t+k*.035,2000+r()*3000,1500+r()*3000,.02,.025,'square',p.L.pluck);
 // the era's own sound, quietly
 if(i%4===0)eraTouch((i/4)%16,t,sd*4,{root:38,pad:[50,51,56]});
}
/* ---------- ending screens: light, looping music (Anu, Dec 13) ----------
   good/best: warm major chords and a music-box melody that repeats every two bars, no drums (best adds stars);
   bad: the same shape in minor, slower, no drums, just a soft crackle. layers: pad = chords + bass, pluck = music box,
   beat = shaker and rim, era = sparkle or crackle */
const ECH={good:[{root:38,c:[62,66,69,73]},{root:35,c:[62,66,69,71]},{root:31,c:[62,66,67,71]},{root:33,c:[61,64,66,69]}],
 bad:[{root:38,c:[62,65,69,72]},{root:34,c:[62,65,69,70]},{root:41,c:[60,64,65,69]},{root:33,c:[60,64,67,69]}]};
function musicBox(t,m,v,dest){const f=mtof(m);[[1,1],[3,.18],[4.2,.06]].forEach(([q,a])=>{const o=osc('sine',f*q,t),g=gain();env(g,t,.003,v*a,.9/q);o.connect(g);out(g,dest,.45);play(o,t,1)})}
/* the world has ended (opening screen) and humanity's end: sad, slow, no chimes or bells (Anu, Dec 14).
   A breathy minor pad, a deep soft bass, one lonely voice sighing downwards, and far under it the boss pulse, faintly. */
const SAD=[{root:38,c:[50,53,57,62]},{root:34,c:[50,53,58,62]},{root:31,c:[50,55,58,62]},{root:33,c:[49,52,57,64]}];
const SIGH=[[69,67],[65,64],[62,64],[61,62]];
function sadStep(s,t){
 const p=piece,i=s%16,bar=Math.floor(s/16)%4,c=SAD[bar],sd=stepDur(),len=sd*16;
 if(i===0){c.c.forEach((m,k)=>[-6,6].forEach(dc=>{const o=osc('sawtooth',mtof(m),t);o.detune.value=dc;const fo=formant(o,k%2?'o':'u'),lp=filt('lowpass',420,.5),g=gain();o.connect(lp);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+1.6);g.gain.setValueAtTime(.06,t+len-.3);g.gain.exponentialRampToValueAtTime(.0001,t+len+1.8);fo.connect(g);lp.connect(g);out(g,p.L.pad,.7);play(o,t,len+1.9)}));
  const b=osc('sine',mtof(c.root),t),bg=gain();g2(bg,t,len);b.connect(bg);bg.connect(p.L.pad);play(b,t,len+.5)}
 if(bar%2===0&&(i===4||i===14)){const pr=SIGH[(Math.floor(s/32))%4],m=i===4?pr[0]:pr[1];voiceNote(t,m,sd*(i===4?9:14),.1,p.L.voice,'u',.9,.6)}
 if(i%2===0){const k=(s/2)%14,acc=ACC.includes(k),o=osc('sawtooth',mtof(38+PULSE[k]-12),t),lp=filt('lowpass',240,4),g=gain();env(g,t,.01,acc?.05:.025,.3);o.connect(lp);lp.connect(g);g.connect(p.L.beat);play(o,t,.35)}
}
function g2(g,t,len){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.6);g.gain.setValueAtTime(.35,t+len-.2);g.gain.exponentialRampToValueAtTime(.0001,t+len+.4)}
function endStep(s,t){
 const p=piece,i=s%16,bar=Math.floor(s/16)%4,kind=p.ending,set=ECH[kind==='bad'?'bad':'good'],c=set[bar],sd=stepDur(),r=p.r,len=sd*16;
 if(i===0){c.c.forEach(m=>{[['sine',1,.06],['triangle',1,.025]].forEach(([ty,q,a])=>{const o=osc(ty,mtof(m-12),t),g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(a,t+.8);g.gain.setValueAtTime(a,t+len-.3);g.gain.exponentialRampToValueAtTime(.0001,t+len+1);o.connect(g);out(g,p.L.pad,.5);play(o,t,len+1.1)})})}
 bassLine(i,t,c.root,kind==='bad'?'half':'ending',p.L.pad);
 if(!p.melody){p.melody=[];for(let k=0;k<32;k++)p.melody.push(k%2&&r()<.45?-1:Math.floor(r()*4)+(r()<.3?4:0))}
 if(i%2===0){const k=(Math.floor(s/2))%16+(bar%2)*16,n=p.melody[k%32];if(n>=0){const m=c.c[n%4]+(n>=4?12:0)+(kind==='bad'?0:12);musicBox(t,m,kind==='bad'?.1:.12,p.L.pluck)}}
 if(kind==='best'){if(r()<.12)twinkle(t,p.L.era,.06)}
 else if(r()<.5)click(t+r()*sd,3000+r()*4000,.04,p.L.era,.003);
}
/* the bass carries the rhythm instead of drums: a warm, round, plucked bass with its own pattern per era */
const BASSPAT={lofi:{0:0,3:0,6:7,10:12,14:7},tribal:{0:0,3:7,6:0,8:0,11:7,14:12},trip:{0:0,3:0,7:7,10:12,12:10},drive:{0:0,2:12,4:0,6:12,8:0,10:12,12:7,14:12},boom:{0:0,7:7,8:0,11:12},half:{0:0,11:7},end:{0:0},ending:{0:0,6:7,8:0,11:12,14:7}};
function bassNote(t,m,v,dest,len=.45){const f=mtof(m),o=osc('triangle',f,t),s2=osc('sine',f/2,t),lp=filt('lowpass',900,3),g=gain();lp.frequency.setValueAtTime(1100,t);lp.frequency.exponentialRampToValueAtTime(180,t+.2);env(g,t,.006,v,len);o.connect(lp);lp.connect(g);const sg=gain(.6);s2.connect(sg);sg.connect(g);g.connect(dest);play(o,t,len+.05);play(s2,t,len+.05)}
function bassLine(i,t,root,style,dest){const P=BASSPAT[style]||BASSPAT.lofi;if(P[i]==null)return;bassNote(t,root+12+P[i],i===0?.5:.38,dest)}
function drums(i,t,sd,bar){
 const p=piece,G=GROOVES[p.E.groove],B=p.L.beat,d=p.E.beat,r=p.r,sw=i%2?sd*G.sw:0,tt=t+sw;
 if(G.k.includes(i)&&r()<.7+d*.3)kick(t,.85,B);
 if(p.fight&&(i===0||i===8||i===14))kick(t,.7,B); // fights drive harder
 if(G.k.includes((i+15)%16)&&r()<.15*d)kick(t,.45,B);
 if(G.s.includes(i))snare(t,.65,B);
 if(G.g.includes(i)&&r()<.7)snare(tt,.16,B);
 if(G.rim&&G.rim.includes(i))rim(tt,.18,B);
 if(G.toms&&G.toms.includes(i))tom(t,i%3?190:140,.5,B);
 if(G.h&&(G.h===16||i%2===0))hat(tt,(i%4===0?.16:.08)+r()*.06,B);
 if(G.open&&G.open.includes(i))hat(tt,.1,B,.16);
 if(G.sh&&i%2===1)shaker(tt,.08,B);
 if(r()<.05*d)click(t+sd/2,1200+r()*4000,.25,B,.006);
 if(p.E.groove==='end')return;
 if(bar===3&&i>=12&&p.pat.fill[0]){for(let k=0;k<2;k++)hat(t+k*sd/2,.1,B,.02);if(i>=14)snare(t,.2,B)}
 if(bar===1&&i===15&&p.pat.fill[1])for(let k=0;k<4;k++)snare(t+k*sd/4,.12+k*.05,B);
}
function padChord(t,ch,len){
 const Pd=piece.L.pad,end=piece.id==='end';
 ch.pad.forEach((m,k)=>{[-7,7].forEach(dc=>{const o=osc('sawtooth',mtof(m),t);o.detune.value=dc;const fo=formant(o,k%2?'o':'u'),lp=filt('lowpass',480,.5);o.connect(lp);const g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.07,t+1.1);g.gain.setValueAtTime(.07,t+len-.2);g.gain.exponentialRampToValueAtTime(.0001,t+len+1.4);fo.connect(g);lp.connect(g);out(g,Pd,.6);play(o,t,len+1.5)})});
 const n=noise(t,len+1),b=filt('bandpass',1300,1.2),g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05,t+len*.5);g.gain.exponentialRampToValueAtTime(.0001,t+len+1);n.connect(b);b.connect(g);out(g,Pd,.5);
 const bo=osc('sine',mtof(ch.root),t),bt=osc('triangle',mtof(ch.root),t),blp=filt('lowpass',190,.8),bg=gain(),bm=gain(.5);bt.connect(blp);blp.connect(bm);bm.connect(bg);bo.connect(bg);env(bg,t,.12,end?.55:.18,len*.95);bg.connect(Pd);play(bo,t,len+.1);play(bt,t,len+.1);
}
function eraTouch(i,t,sd,ch){
 const E=piece.L.era,r=piece.r;
 switch(piece.id){
  case'life':if(r()<.3){const f=500+r()*900;blip(t+r()*sd,f,f*2.4,.07,.1,'sine',E)}break;
  case'fire':for(let k=0;k<3;k++)if(r()<.5)click(t+r()*sd,2000+r()*5000,.1+r()*.25,E,.004);break;
  case'cities':if(i%2===1&&r()<.55){const m=SCALE[Math.floor(r()*6)]-12,o=osc('sawtooth',mtof(m),t),lp=filt('lowpass',4000,2),g=gain();lp.frequency.setValueAtTime(4200,t);lp.frequency.exponentialRampToValueAtTime(300,t+.25);env(g,t,.002,.2,.45);o.connect(lp);lp.connect(g);out(g,E,.3);play(o,t,.5)}break;
  case'industry':if([0,3,6,8,11,14].includes(i)){const f=i%8?330:220;[1,1.414].forEach(q=>{const o=osc('square',f*q,t),b=filt('bandpass',2100,7),g=gain();env(g,t,.001,.25,.1);o.connect(b);b.connect(g);g.connect(E);play(o,t,.15)})}
   if(i===8){const n=noise(t,sd*6),h=filt('highpass',3000,.5),g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.08,t+sd*2);g.gain.exponentialRampToValueAtTime(.0001,t+sd*6);n.connect(h);h.connect(g);g.connect(E)}break;
  case'now':if((i===0||i===6||i===10)&&r()<.85){const m=ch.pad[Math.floor(r()*ch.pad.length)]+12,f=mtof(m);[[1,'sine',.3],[2,'triangle',.06]].forEach(([q,ty,a])=>{const o=osc(ty,f*q,t),g=gain();env(g,t,.004,a,1.4);o.connect(g);out(g,E,.4);play(o,t,1.5)})}break;
  case'stars':if(r()<.3)twinkle(t+r()*sd,E,.09);break;
  case'end':if(i===0){const o=osc('sine',mtof(ch.root-12),t),g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+1);g.gain.exponentialRampToValueAtTime(.0001,t+sd*16+1);o.connect(g);g.connect(E);play(o,t,sd*16+1.2)}break;
 }
}
function duck(t,hold=.7,depth=.3){const g=duckG.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(depth,t+.06);g.setValueAtTime(depth,t+hold);g.linearRampToValueAtTime(1,t+hold+1.2)}
/* something went wrong: the drums stutter out and only the pad is left for a few bars */
function musicWrong(t){if(!piece)return;const sd=stepDur();wrongUntil=t+.45+sd*32;const f=musicLP.frequency;f.cancelScheduledValues(t);f.setValueAtTime(18000,t);f.exponentialRampToValueAtTime(380,t+.35);f.setValueAtTime(380,wrongUntil-1.2);f.exponentialRampToValueAtTime(18000,wrongUntil+.2)}
function musicRight(t){wrongUntil=0;const f=musicLP.frequency;f.cancelScheduledValues(t);f.setValueAtTime(Math.max(40,f.value),t);f.exponentialRampToValueAtTime(18000,t+.3)}

/* ---------- sound effects ---------- */
const FX={
 destroy(t){ // silence in orbit, then a muffled low bang; o.bang = seconds of silence first
  const b=t+(this.bang??1);if(eveBus){eveBus.gain.cancelScheduledValues(t);eveBus.gain.setValueAtTime(.0001,b);eveBus=null}
  const a=noise(t,b-t+4.5),alp=filt('lowpass',260,.5),ag=gain();ag.gain.setValueAtTime(.0001,t);ag.gain.exponentialRampToValueAtTime(.025,b-.1);ag.gain.exponentialRampToValueAtTime(.0001,b+4.4);a.connect(alp);alp.connect(ag);ag.connect(sfx);
  const o=osc('sine',62,b),olp=filt('lowpass',150,.7),g=gain();o.frequency.exponentialRampToValueAtTime(24,b+2.4);env(g,b,.04,1,2.8);o.connect(olp);olp.connect(g);out(g,sfx,.25);play(o,b,3);
  const n=noise(b,5),lp=filt('lowpass',320,.6),g2=gain();lp.frequency.setValueAtTime(320,b);lp.frequency.exponentialRampToValueAtTime(70,b+4.5);env(g2,b,.08,.75,4.6);n.connect(lp);lp.connect(g2);out(g2,sfx,.45);
  for(let k=0;k<10;k++){const tt=b+.4+Math.random()**1.5*3,f=50+Math.random()*40,oo=osc('sine',f,tt),gg=gain(),fl=filt('lowpass',200,.5);oo.frequency.exponentialRampToValueAtTime(f*.6,tt+.3);env(gg,tt,.01,.12+Math.random()*.15,.4);oo.connect(fl);fl.connect(gg);gg.connect(sfx);play(oo,tt,.5)}
 },
 warp(t){ // a deep journey back through time (Anu, Dec 14: the old one was too surface-level and too high)
  const L=this.dur??1.4,end=t+L,tail=2.4;
  // a sub that rises and swells, felt more than heard
  const sb=osc('sine',30,t),sg=gain();sb.frequency.exponentialRampToValueAtTime(72,end);sb.frequency.exponentialRampToValueAtTime(40,end+tail);sg.gain.setValueAtTime(.0001,t);sg.gain.exponentialRampToValueAtTime(.55,end-.1);sg.gain.exponentialRampToValueAtTime(.0001,end+tail);sb.connect(sg);sg.connect(sfx);play(sb,t,L+tail);
  // the tunnel: rushing air through a resonance that slowly climbs, still low
  const n=noise(t,L+tail),dl=ctx.createDelay(.05),fb=gain(.72),bp=filt('bandpass',500,.7),tg=gain();dl.delayTime.setValueAtTime(.014,t);dl.delayTime.exponentialRampToValueAtTime(.0045,end);dl.delayTime.exponentialRampToValueAtTime(.009,end+tail);
  n.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(bp);bp.connect(tg);tg.gain.setValueAtTime(.0001,t);tg.gain.exponentialRampToValueAtTime(.32,end-.15);tg.gain.exponentialRampToValueAtTime(.0001,end+tail*.8);out(tg,sfx,.5);
  const rl=filt('lowpass',120,.5),rg=gain();rl.frequency.setValueAtTime(120,t);rl.frequency.exponentialRampToValueAtTime(420,end);rl.frequency.exponentialRampToValueAtTime(90,end+tail);rg.gain.setValueAtTime(.0001,t);rg.gain.exponentialRampToValueAtTime(.5,end-.1);rg.gain.exponentialRampToValueAtTime(.0001,end+tail);n.connect(rl);rl.connect(rg);rg.connect(sfx);
  // ages rushing past, left and right, closer and closer together
  [.2,.55,.85,1.1,1.3,1.45,1.56].forEach((f,k)=>{const tt=t+f*L/1.6,w=noise(tt,.6),wb=filt('bandpass',350,1.5),wg=gain();wb.frequency.setValueAtTime(350,tt);wb.frequency.exponentialRampToValueAtTime(1100,tt+.18);wb.frequency.exponentialRampToValueAtTime(300,tt+.45);
   wg.gain.setValueAtTime(.0001,tt);wg.gain.exponentialRampToValueAtTime(.18+k*.03,tt+.18);wg.gain.exponentialRampToValueAtTime(.0001,tt+.5);w.connect(wb);wb.connect(wg);
   if(ctx.createStereoPanner){const pn=ctx.createStereoPanner(),sd=k%2?1:-1;pn.pan.setValueAtTime(-.9*sd,tt);pn.pan.linearRampToValueAtTime(.9*sd,tt+.5);wg.connect(pn);out(pn,sfx,.3)}else out(wg,sfx,.3)});
  // a low chord that pulls upward, then settles on arrival
  [38,45,50].forEach((m,k)=>{const o=osc('sawtooth',mtof(m-5),t);o.detune.value=(k-1)*8;o.frequency.exponentialRampToValueAtTime(mtof(m),end);const lp=filt('lowpass',180,1),g=gain();lp.frequency.setValueAtTime(180,t);lp.frequency.exponentialRampToValueAtTime(700,end);lp.frequency.exponentialRampToValueAtTime(260,end+tail);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.07,end);g.gain.exponentialRampToValueAtTime(.0001,end+tail);o.connect(lp);lp.connect(g);out(g,sfx,.5);play(o,t,L+tail)});
  // arrival: a soft, deep breath of a chord instead of a bright bell
  [50,57,62].forEach((m,k)=>voiceNote(end+k*.06,m,1.8,.08,sfx,'o',.9,.25));
  const ob=osc('sine',55,end),obg=gain(),obl=filt('lowpass',160,.7);ob.frequency.exponentialRampToValueAtTime(32,end+1.2);env(obg,end,.03,.5,1.4);ob.connect(obl);obl.connect(obg);out(obg,sfx,.4);play(ob,end,1.6);
 },
 jump(t){ // skipping ahead in time (Anu, Dec 14: wanted its own sound): a low pull that bends down, a deep step through, ripples after
  const P=.7,land=t+P;
  // a reversed swell of low air that cuts off as you step through
  const n=noise(t,P+.05),lp=filt('lowpass',180,1.2),ng=gain();lp.frequency.setValueAtTime(180,t);lp.frequency.exponentialRampToValueAtTime(950,land);ng.gain.setValueAtTime(.0001,t);ng.gain.exponentialRampToValueAtTime(.32,land-.02);ng.gain.linearRampToValueAtTime(.0001,land+.03);n.connect(lp);lp.connect(ng);out(ng,sfx,.25);
  // time slowing: a low tone that sags like a tape winding down
  [0,7].forEach((d,k)=>{const o=osc('triangle',mtof(45+d),t);o.detune.value=k?6:-6;o.frequency.exponentialRampToValueAtTime(mtof(33+d),land);const f=filt('lowpass',500,2),g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,land-.1);g.gain.exponentialRampToValueAtTime(.0001,land+.05);o.connect(f);f.connect(g);out(g,sfx,.3);play(o,t,P+.2)});
  // one pass of air from side to side
  const w=noise(t+.2,.6),wb=filt('bandpass',300,1.4),wg=gain();wb.frequency.setValueAtTime(300,t+.2);wb.frequency.exponentialRampToValueAtTime(800,t+.55);wg.gain.setValueAtTime(.0001,t+.2);wg.gain.exponentialRampToValueAtTime(.14,t+.5);wg.gain.exponentialRampToValueAtTime(.0001,t+.75);w.connect(wb);wb.connect(wg);
  if(ctx.createStereoPanner){const pn=ctx.createStereoPanner();pn.pan.setValueAtTime(-.8,t+.2);pn.pan.linearRampToValueAtTime(.8,t+.75);wg.connect(pn);out(pn,sfx,.2)}else out(wg,sfx,.2);
  // the step through: a deep, soft thud
  const th=osc('sine',78,land),tg=gain();th.frequency.exponentialRampToValueAtTime(34,land+.35);env(tg,land,.004,.6,.5);th.connect(tg);out(tg,sfx,.3);play(th,land,.6);
  // ripples spreading out in the new time, low and watery
  [50,57,55,62].forEach((m,k)=>waterPluck(land+.08+k*.14,m,.13-k*.02,sfx,false));
  // wonder (Anu, Dec 14): a breathy choir that opens as you pass through, and glassy notes drifting down into the new time.
  // Soft and mid-range, never a bright high bell on top.
  [57,61,64,69].forEach((m,k)=>voiceNote(t+.25+k*.05,m,P+1.4,.05,sfx,'a',1,.5));
  [81,76,74,69,64].forEach((m,k)=>bell(land+.12+k*.17,mtof(m),.05-k*.006,1.6,sfx,1));
  const sh=noise(land,1.6),shb=filt('bandpass',2400,6),shg=gain();shb.frequency.setValueAtTime(3200,land);shb.frequency.exponentialRampToValueAtTime(1400,land+1.5);shg.gain.setValueAtTime(.0001,land);shg.gain.exponentialRampToValueAtTime(.05,land+.3);shg.gain.exponentialRampToValueAtTime(.0001,land+1.6);sh.connect(shb);shb.connect(shg);out(shg,sfx,1);
 },
 dice(t){ // o.ticks: seconds of each face change; o.land: when it lands
  (this.ticks||[]).forEach(d=>{click(t+d,1500+Math.random()*2200,.4,sfx,.01);blip(t+d,700+Math.random()*300,500,.03,.06,'sine')});
  const tt=t+(this.land||0);const o=osc('sine',190,tt),g=gain();o.frequency.exponentialRampToValueAtTime(80,tt+.18);env(g,tt,.002,.7,.25);o.connect(g);out(g,sfx,.2);play(o,tt,.3);click(tt,900,.5,sfx,.03);
 },
 coin(t){ // softer (Anu, Dec 14: the old one was too sharp): a low, muffled whirr while it spins, then a warm wooden-soft clink
  const L=this.spin??.7;const lp=filt('lowpass',1600,.7);lp.frequency.setValueAtTime(1600,t);lp.frequency.exponentialRampToValueAtTime(900,t+L);out(lp,sfx,.25);
  const o1=osc('triangle',620,t),o2=osc('sine',930,t),am=gain(0),lfo=osc('sine',7,t),la=gain(.5);lfo.frequency.exponentialRampToValueAtTime(22,t+L);lfo.connect(la);la.connect(am.gain);
  const g=gain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+.05);g.gain.setValueAtTime(.06,t+L*.7);g.gain.exponentialRampToValueAtTime(.0001,t+L);o1.connect(am);o2.connect(am);am.connect(g);g.connect(lp);[o1,o2,lfo].forEach(o=>play(o,t,L+.05));
  [[0,880,.09],[.09,1046,.05]].forEach(([d,f,v])=>{const tt=t+L+d;const o=osc('sine',f,tt),o3=osc('sine',f*2.01,tt),gg=gain(),g3=gain();env(gg,tt,.006,v,.45);env(g3,tt,.004,v*.18,.18);o.connect(gg);o3.connect(g3);gg.connect(lp);g3.connect(lp);play(o,tt,.55);play(o3,tt,.3)})},
 worked(t){[74,78,81,86].forEach((m,k)=>waterPluck(t+k*.07,m,.28,sfx,false));twinkle(t+.35);twinkle(t+.5)},
 flat(t){waterPluck(t,69,.2,sfx,false);waterPluck(t+.12,67,.16,sfx,false)},
 wrong(t){[62,60,56].forEach((m,k)=>{const tt=t+k*.16;[-25,25].forEach(dc=>{const o=osc('sawtooth',mtof(m),tt);o.detune.value=dc;o.frequency.exponentialRampToValueAtTime(mtof(m-1.5),tt+.3);const lp=filt('lowpass',1800,2),g=gain();lp.frequency.exponentialRampToValueAtTime(400,tt+.35);env(g,tt,.005,.12,.35);o.connect(lp);lp.connect(g);g.connect(crushIn);play(o,tt,.45)})});
  const o=osc('sine',80,t+.48),g=gain();o.frequency.exponentialRampToValueAtTime(35,t+.9);env(g,t+.48,.003,.7,.5);o.connect(g);out(g,sfx,.4);play(o,t+.48,1);
  for(let k=0;k<5;k++)click(t+.5+k*.035,800+k*400,.25,crushIn,.02)},
 statUp(t){blip(t,620,880,.09,.16,'triangle');blip(t+.09,880,1180,.12,.14,'triangle')},
 statDown(t){blip(t,760,520,.12,.16,'triangle');blip(t+.12,520,340,.18,.14,'triangle')},
 energy(t){blip(t,1300,900,.08,.12,'sine')},
 card(t){const n=noise(t,.18),b=filt('bandpass',700,2),g=gain();b.frequency.setValueAtTime(700,t);b.frequency.exponentialRampToValueAtTime(3800,t+.13);env(g,t,.01,.35,.14);n.connect(b);b.connect(g);out(g,sfx,.2);click(t+.15,1400,.35,sfx,.02)},
 rare(t){[...SCALE,86,89].forEach((m,k)=>bell(t+k*.045,mtof(m+12),.1,1.3,sfx,.9));for(let k=0;k<6;k++)twinkle(t+.5+k*.12,sfx,.06)},
 rps(t){[0,.32,.64].forEach(d=>{click(t+d,1800,.35);blip(t+d,660,640,.08,.18,'square')});blip(t+.96,990,960,.1,.2,'square')},
 hitYou(t){kick(t,.8,sfx);const n=noise(t,.12),h=filt('highpass',1800,.7),g=gain();env(g,t,.002,.5,.1);n.connect(h);h.connect(g);g.connect(crushIn);blip(t,1400,700,.08,.12,'square')},
 hitFate(t){const o=osc('sawtooth',72,t),lp=filt('lowpass',1200,3),g=gain();o.frequency.exponentialRampToValueAtTime(38,t+.4);lp.frequency.exponentialRampToValueAtTime(150,t+.4);env(g,t,.003,.45,.45);o.connect(lp);lp.connect(g);g.connect(crushIn);play(o,t,.5);
  kick(t,.8,sfx);for(let k=0;k<4;k++){hat(t+.12+k*.06,.25,crushIn,.03);click(t+.12+k*.06,500+Math.random()*1500,.3,crushIn,.03)}},
 heal(t){bell(t,mtof(79),.12,.8,sfx,.6);bell(t+.08,mtof(86),.1,.9,sfx,.6)},
 glitch(t){for(let k=0;k<7;k++){const tt=t+k*.05;click(tt,400+Math.random()*3000,.3,crushIn,.03);if(k%2)hat(tt,.2,crushIn,.03)}blip(t,300,90,.5,.2,'sawtooth',crushIn)},
 oracle(t){[62,69,74,77].forEach((m,k)=>voiceNote(t+k*.25,m,2.4,.14,sfx,'u',1,1.1));for(let k=0;k<8;k++)twinkle(t+.8+k*.3,sfx,.05);blip(t,200,800,2,.03,'sine')},
 /* ---- the opening (Anu, Dec 18): each wallpaper's last quiet seconds, the light that grows, then the blast ----
    'evening' plays from the key press until the blast cuts it (it lives on eveBus so 'approach' and 'destroy' can fade it) */
 evening(t){const scn=this.scn||'city',L=11;if(eveBus){try{eveBus.gain.cancelScheduledValues(t);eveBus.gain.setTargetAtTime(0,t,.1)}catch(e){}}
  const bus=gain(0);bus.gain.setValueAtTime(.0001,t);bus.gain.exponentialRampToValueAtTime(1,t+1.6);bus.connect(sfx);eveBus=bus;
  const bed=(f,q,v,type='lowpass')=>{const n=noise(t,L),fl=filt(type,f,q),g=gain(v);n.connect(fl);fl.connect(g);g.connect(bus);return g};
  const swell=(g,at,up,v,down)=>{g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(v,at+up);g.gain.linearRampToValueAtTime(v*.15,at+up+down)};
  if(scn==='city'){ // a far traffic rumble, the hum of a million windows, cars passing, one horn a few streets away
   bed(170,.6,.09);const h=osc('sine',60,t),hg=gain(.018);h.connect(hg);hg.connect(bus);play(h,t,L);const h2=osc('sine',120,t),hg2=gain(.008);h2.connect(hg2);hg2.connect(bus);play(h2,t,L);
   for(let k=0;k<3;k++){const at=t+.4+k*1.3+Math.random()*.4,n=noise(at,2.4),bp=filt('bandpass',500,1.2),g=gain();bp.frequency.setValueAtTime(380,at);bp.frequency.exponentialRampToValueAtTime(900,at+.9);bp.frequency.exponentialRampToValueAtTime(320,at+2.2);env(g,at,.9,.05,1.3);n.connect(bp);bp.connect(g);out(g,bus,.3)}
   [[311,370],[294,349]].forEach(([a,b],i)=>{const at=t+1.9+i*.55;[a,b].forEach(f=>{const o=osc('sawtooth',f,at),lp=filt('lowpass',700,.8),g=gain();env(g,at,.03,.012,.32);o.connect(lp);lp.connect(g);out(g,bus,.6);play(o,at,.4)})})}
  else if(scn==='deep'){ // the deep: pressure hum, slow bubbles, a whale calling far off
   bed(90,.7,.12);const d=osc('sine',41,t),dg=gain(.05);d.connect(dg);dg.connect(bus);play(d,t,L);
   const w=osc('sine',190,t+.8),wl=filt('lowpass',600,.7),wg=gain(),lfo=osc('sine',5,t+.8),lg=gain(6);lfo.connect(lg);lg.connect(w.frequency);w.frequency.setValueAtTime(190,t+.8);w.frequency.exponentialRampToValueAtTime(125,t+2.4);w.frequency.exponentialRampToValueAtTime(168,t+3.6);env(wg,t+.8,.7,.05,2.6);w.connect(wl);wl.connect(wg);out(wg,bus,.7);play(w,t+.8,3.5);play(lfo,t+.8,3.5);
   for(let k=0;k<12;k++){const at=t+.3+Math.random()*4;blip(at,320+Math.random()*200,700+Math.random()*500,.07,.02,'sine',bus)}}
  else if(scn==='savanna'){ // warm wind in the grass, crickets, one bird settling for the night
   const wg=bed(700,.5,.05,'bandpass');for(let k=0;k<3;k++)swell(wg,t+k*1.4,.7,.09,.7);
   for(let k=0;k<18;k++){const at=t+.2+k*.24+Math.random()*.05;for(let j=0;j<3;j++)blip(at+j*.035,4600,4500,.018,.006,'square',bus)}
   [2.1,2.5].forEach(d=>{blip(t+d,2300,3300,.09,.02,'sine',bus);blip(t+d+.12,3100,2500,.1,.016,'sine',bus)})}
  else if(scn==='coast'){ // waves rolling in, a gull, a foghorn from the lighthouse
   const wv=bed(520,.5,.0001);[0,2.2].forEach(d=>swell(wv,t+d,1.1,.14,1.1));
   const fh=osc('sawtooth',98,t+1.4),fl=filt('lowpass',380,1.1),fg=gain();env(fg,t+1.4,.25,.05,1.5);fh.connect(fl);fl.connect(fg);out(fg,bus,.8);play(fh,t+1.4,1.9);
   blip(t+.7,1500,950,.22,.018,'sine',bus);blip(t+1,1450,1000,.2,.014,'sine',bus)}
  else { // orbit: the station's hum, radio static, telemetry beeps
   bed(140,.6,.05);const crk=bed(2600,2,.0001,'bandpass');for(let k=0;k<4;k++)swell(crk,t+.3+k*1.1,.08,.05,.25);
   for(let k=0;k<5;k++){const at=t+.5+k*.8;blip(at,1180,1180,.06,.03,'sine',bus);blip(at+.1,1180,1180,.06,.025,'sine',bus)}}
  bus.gain.setTargetAtTime(.0001,t+L-1,.4)},
 /* a light far away grows: a rising tone and air pulled towards it, while the evening drains away */
 approach(t){const L=this.dur??3.5;if(eveBus){eveBus.gain.cancelScheduledValues(t);eveBus.gain.setValueAtTime(eveBus.gain.value||.5,t);eveBus.gain.linearRampToValueAtTime(.25,t+L*.8)}
  const o=osc('sine',180,t),o2=osc('triangle',181.5,t),g=gain();[o,o2].forEach(x=>x.frequency.exponentialRampToValueAtTime(820,t+L));g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+L*.9);g.gain.exponentialRampToValueAtTime(.0001,t+L+.05);o.connect(g);o2.connect(g);out(g,sfx,.5);play(o,t,L+.1);play(o2,t,L+.1);
  const n=noise(t,L+.1),lp=filt('lowpass',150,.8),ng=gain();lp.frequency.setValueAtTime(150,t);lp.frequency.exponentialRampToValueAtTime(2600,t+L);ng.gain.setValueAtTime(.0001,t);ng.gain.exponentialRampToValueAtTime(.16,t+L*.95);ng.gain.exponentialRampToValueAtTime(.0001,t+L+.06);n.connect(lp);lp.connect(ng);out(ng,sfx,.3);
  const sb=osc('sine',36,t),sg=gain();sb.frequency.exponentialRampToValueAtTime(58,t+L);sg.gain.setValueAtTime(.0001,t);sg.gain.exponentialRampToValueAtTime(.35,t+L);sg.gain.exponentialRampToValueAtTime(.0001,t+L+.1);sb.connect(sg);sg.connect(sfx);play(sb,t,L+.15)},
 click(t){click(t,2400,.16,sfx,.008)},
 decode(t){for(let k=0;k<14;k++){const tt=t+k*.03;blip(tt,1500+Math.random()*2800,1500+Math.random()*2800,.02,.018,'square')}}
};
/* how long the music stays dipped under each effect (seconds); 0 = no dip */
const HOLD={evening:0,approach:3.5,destroy:6,warp:3.6,oracle:3.4,dice:1.2,coin:1.2,rare:1.4,rps:1.3,wrong:1.2,worked:.9,hitFate:.7,hitYou:.4,glitch:.8,jump:2,click:0,decode:0,statUp:0,statDown:0,energy:0,card:.3,heal:.3,flat:.4};

function fx(name,o={}){
 if(!ready()||!FX[name])return;
 const t=ctx.currentTime+.02+(o.delay||0);
 try{FX[name].call(o,t)}catch(e){console.warn('sound',name,e)}
 const h=o.hold??HOLD[name]??.7;if(h)duck(t,h+(o.extra||0));
 if(name==='wrong'&&!o.quiet)musicWrong(t);
 if(name==='worked')musicRight(t);
}
/* arriving in a new era: a short chime of that era's music */
function era(name){const id=MAP[name]||name;if(!SEra[id]||fightOn||(piece&&piece.ending))return;if(lastEra===id)return;lastEra=id;
 startPiece(id,{ins:{pad:0,era:0,pluck:0,voice:1},bars:3,out:4,fadeIn:1.5})} /* no drums in gameplay music (Anu, Dec 13) */
/* a boss fight: music until the fight ends */
function fight(name){const id=MAP[name]||name;if(!SEra[id])return;if(fightOn&&piece)return;fightOn=true;
 startPiece(id,{ins:{pad:0,beat:0,voice:1,pluck:1,era:2},boss:true,fadeIn:2})}
/* an ending screen: 'good', 'best' or 'bad'; loops until the player leaves */
function ending(kind){fightOn=false;if(kind==='bad')return startPiece('end',{sad:true,ins:{pad:0,voice:1,beat:2},level:.8,fadeIn:4});startPiece('end',{ending:kind,ins:{pad:0,pluck:1,era:1},fadeIn:4})}
function stop(sec=3){fightOn=false;fadeOutPiece(sec)}
/* the world has ended (opening screen): a faint tease of the boss theme, not wonder (Anu, Dec 14).
   Plays under the story and the choice of how to play; the warp stops it. */
function bossTease(){sadOpening()} // replaced (Anu, Dec 14): the opening should feel sad
function sadOpening(){if(fightOn)return;lastEra=null;startPiece('end',{sad:true,ins:{pad:0,voice:1,beat:2},level:.75,fadeIn:5})}
/* (old) the void at the end of time: one slow phrase */
function voidSting(){if(fightOn)return;lastEra=null;startPiece('end',{ins:{pad:0,era:0,pluck:1},bars:4,out:6,fadeIn:3})}
function setPref(k,v){P[k]=v;save();if(!ctx)return;const t=ctx.currentTime;
 if(k==='on'){master.gain.setTargetAtTime(v?.9:0,t,.08);if(v)unlock();else stop(.3)}
 if(k==='music')musicVol.gain.setTargetAtTime(v,t,.05);
 if(k==='fx')fxVol.gain.setTargetAtTime(v,t,.05);
}
/* the browser only allows sound after the first key press or tap */
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,unlock,{capture:true,passive:true}));
/* background tabs throttle timers, so pause sound there */
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else ctx.resume().catch(()=>{})});

window.AL_SND={fx,era,fight,ending,voidSting,bossTease,sadOpening,stop,resetEra:()=>{lastEra=null},unlock,prefs:P,setPref,get on(){return P.on},get playing(){return piece?piece.id+(piece.sad?" sad":piece.boss?" boss":piece.ending?" ending-"+piece.ending:""):null},get state(){return ctx?ctx.state:"none"}};
})();
