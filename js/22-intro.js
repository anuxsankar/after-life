/* After Life: the title screen and the end of time.
   A seeded Earth fills the screen; a key press destroys it one of four ways; the remains clear to a starry void;
   the story types in; the player chooses how to guide humanity; a star-streak warp carries them to the first life.
   Ported from the locked mock-ups (title v3, end of time v13). Everything here lives inside #intro. */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const IN=$('#intro'),cv=$('#iart'),ctx=cv.getContext('2d');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ENDS=['A ROCK FROM SPACE','THE SUN GROWS','THE LIGHTS GO OUT','IT COMES APART'];
const GL='/\\|_-=#%01<>*+';
const COL={A:'#7fe0d4',t:'#3f7a74',i:'#e8e6df',g:'#8d8b85',d:'#57554f',o:'#3b4148',r:'#ff4b3a',w:'#ffffff',a:'#f1c27a',b:'#7fe0d4',e:'#7a6440',x:'#2e2d2a',s:'#ff4b3a'};
let W=100,H=40,cw=7.2,ch=14,dpr=1,keep=[];
let world,phase='idle',mode=0,parts=[],flat=null,vt=0,vt0=0,speed=1,slowReal=0,remT=0;
let glitchUntil=0,glitchRows=[],nextGlitch=2;
let on=false,resumeOffer=null;
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(a,b,c){let h=(a*374761393+b*668265263+c*2147483647)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function waves(r,n,f0,f1){const w=[];for(let i=0;i<n;i++){const f=f0+(f1-f0)*r();let x=r()*2-1,y=r()*2-1,z=r()*2-1;const l=Math.hypot(x,y,z)||1;w.push([x/l*f,y/l*f,z/l*f,r()*6.283,1/f])}return w}
function noise(w,x,y,z){let s=0,a=0;for(const v of w){s+=Math.sin(v[0]*x+v[1]*y+v[2]*z+v[3])*v[4];a+=v[4]}return s/a}

/* ---------- living text ---------- */
function setLive(el,text){el.innerHTML='';for(const c of text){const s=document.createElement('span');s.textContent=c;s.dataset.c=c;el.appendChild(s)}}
function decode(el,dur=700){if(RM)return;const sp=[...el.children];sp.forEach((s,i)=>{if(s.dataset.c===' ')return;const at=i/sp.length*dur*.7+Math.random()*dur*.3,t0=performance.now();s.classList.remove('gone');s.style.transform='';const tick=()=>{const e=performance.now()-t0;if(e<at){s.textContent=GL[Math.floor(Math.random()*GL.length)];s.classList.add('gl');requestAnimationFrame(tick)}else{s.textContent=s.dataset.c;s.classList.remove('gl')}};tick()})}
function scatter(el,maxDelay=450){[...el.querySelectorAll('span')].forEach(s=>{if(s.dataset.c===' ')return;const d=Math.random()*maxDelay;setTimeout(()=>{s.textContent=GL[Math.floor(Math.random()*GL.length)];s.classList.add('gl');setTimeout(()=>{s.classList.add('gone');s.style.transform=`translate(${(Math.random()-.5)*30}px,${20+Math.random()*50}px)`},90)},RM?0:d)})}
function flicker(){if(RM||!on||phase!=='idle')return;const sp=$$('#iui .lv span:not(.gone)').filter(s=>s.dataset.c!==' ');if(!sp.length)return;const s=sp[Math.floor(Math.random()*sp.length)];s.textContent=GL[Math.floor(Math.random()*GL.length)];s.classList.add('gl');setTimeout(()=>{s.textContent=s.dataset.c;s.classList.remove('gl')},110)}
setInterval(()=>{if(Math.random()<.55)flicker()},220);

function lines(el,rows){el.innerHTML='';for(const [t,cls] of rows){const d=document.createElement('div');d.className='lv '+(cls||'');setLive(d,t||' ');el.appendChild(d)}}
/* corner labels: which world and scene this is, a small living fact about it, and the time this last evening */
function clock(){const m=world.min+Math.floor((performance.now()-world.t0)/9000);return `${String(18+Math.floor(m/60)%6).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`}
function factLine(){const f=cur?cur.fact():['',''];return `${f[0]} ${f[1]}`}
function labels(endName,red){
  lines($('#itl'),[[`WORLD ${String(world.seed%10000).padStart(4,'0')}`,'b'],[`SCENE ${sIdx%SCN.ORDER.length+1} OF ${SCN.ORDER.length}`],[cur?cur.name:' ','nm'],[factLine(),'fact']]);
  lines($('#itr'),[['THE LAST EVENING','b'],[`LOCAL TIME ${clock()}`,'clock'],[' '],['HOW IT ENDS','b q'],[endName||'UNKNOWN',red?'red':'']]);
}
/* the fact and the clock tick now and then: lights go out, animals wander, time passes */
setInterval(()=>{if(!on||phase!=='idle'||!world)return;const f=$('#itl .fact'),c=$('#itr .clock');if(f)setLive(f,factLine());if(c)setLive(c,`LOCAL TIME ${clock()}`)},2600);

/* ---------- the scenes (art in js/22a-scenes.js) ---------- */
const SCN=window.ALSCENES,HOLD=9,TR=.8;
let cur=null,sIdx=0,sT0=0,swapped=false,hz=30,hzS=30,top=12;
/* art never draws under the 'Press any key' line */
const inPress=(x,y)=>{const k=keep[2];return phase==='idle'&&k&&x>=k[0]+1&&x<=k[2]-1&&y>=k[1]+.4&&y<=k[3]-.4};
const SC={P:(x,y,c,k)=>{if(!inPress(x,y))P(x,y,c,k)},clear:(x,y)=>clearOfText(x,y),get:(x,y)=>{x=Math.round(x);y=Math.round(y);return y>=0&&y<H&&x>=0&&x<W?[G[y][x],K[y][x]]:null},W:0,H:0,hz:0,top:12,pan:0,alarm:0,t:0,mode:-1};
function newWorld(seed){
  const r=rng(seed);
  world={seed,end:Math.floor(r()*4),pattern:Math.floor(r()*4),px:r()*2-1,py:r()*2-1,wp:waves(r,8,1,4),min:Math.floor(r()*50),t0:performance.now()};
  sIdx=Math.floor(r()*SCN.ORDER.length);sT0=0;swapped=false;cur=null;
}
function makeScene(){Object.assign(SC,{W,H,hz,top,pan:0,alarm:0,mode:-1});cur=SCN.make(SCN.ORDER[sIdx%SCN.ORDER.length],world.seed+sIdx*977,SC);
  Object.assign(COL,cur.pal);document.documentElement.style.setProperty('--acc',cur.pal.a)}
function drawScene(t,pan=0,alarm=0){SC.t=t;SC.pan=pan;SC.alarm=alarm;SC.mode=alarm?mode:-1;SC.W=W;SC.H=H;SC.hz=hz;SC.top=top;cur.draw(SC)}

function measure(){
  dpr=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.font='12px "Departure Mono", ui-monospace, monospace';ctx.textBaseline='top';
  cw=ctx.measureText('M').width||7.2;ch=14;
  W=Math.ceil(innerWidth/cw)+1;H=Math.ceil(innerHeight/ch)+1;hz=Math.round(H*(innerWidth<760?.6:.6));
  keep=$$('#ititle,#isub,#ipress,#intro .lab').map(e=>{const r=e.getBoundingClientRect();return[(r.left-12)/cw,(r.top-8)/ch,(r.right+12)/cw,(r.bottom+8)/ch]});
  top=Math.ceil(($('#ihead').getBoundingClientRect().bottom+10)/ch);if(top>hz-8)top=hz-8;
  if(world)makeScene();
}
function clearOfText(x,y){for(const k of keep)if(x>=k[0]&&x<=k[2]&&y>=k[1]&&y<=k[3])return false;return true}

let G,K;
function clear(){G=Array.from({length:H},()=>Array(W).fill(' '));K=Array.from({length:H},()=>Array(W).fill(''))}
function P(x,y,c,k){x=Math.round(x);y=Math.round(y);if(x>=0&&x<W&&y>=0&&y<H){G[y][x]=c;K[y][x]=k}}

/* while waiting: hold each scene, then a short glitch carries you to the next one */
function idleScene(t){
  if(!sT0)sT0=t;const e=t-sT0;
  if(RM||e<HOLD){drawScene(t);return}
  const p=(e-HOLD)/TR;
  if(p>=.5&&!swapped){swapped=true;sIdx++;makeScene();labels();$$('#itl .lv').forEach(el=>decode(el,500))}
  drawScene(t);tearing(1-Math.abs(p-.5)*2);
  if(p>=1){sT0=t;swapped=false}
}
/* rows slide sideways and letters scramble: the picture tearing between two places */
function tearing(g){if(g<=0)return;for(let y=0;y<H;y++){if(Math.random()>g*.6)continue;const s=Math.round((Math.random()-.5)*16*g);const row=G[y].slice(),kr=K[y].slice();
  for(let x=0;x<W;x++){const sx=x-s;let c=sx>=0&&sx<W?row[sx]:' ',k=sx>=0&&sx<W?kr[sx]:'';if(c!==' '&&Math.random()<g*.3){c=GL[Math.floor(Math.random()*GL.length)];k='a'}G[y][x]=c;K[y][x]=k}}
  if(g>.6){const y=Math.floor(Math.random()*H);for(let x=0;x<W;x++)if(Math.random()<.5)P(x,y,'-','g')}}

function snap(all){parts=[];const g0=hzS-Math.round(H*.2);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=G[y][x];if(c===' ')continue;const onP=y>=g0;if(!onP&&!all)continue;parts.push({ox:x,oy:y,c,k:K[y][x],dx:x/W*2-1,dy:y/H*2-1,onP,h:hash(x,y,world.seed)})}}
function pattern(p){const w=world,X=p.ox/W*2-1,Y=p.oy/H*2-1;switch(w.pattern){
  case 0:return (noise(w.wp,X*1.6,Y*1.6,.3)+1)/2;
  case 1:{const a=Math.atan2(Y,X),r=Math.hypot(X,Y);return (a/6.283+.5+r*1.1)%1}
  case 2:return Math.min(1,Math.hypot(X-w.px*.8,Y-w.py*.6)/2.2);
  default:{let best=9,id=0;for(let i=0;i<11;i++){const qx=hash(i,1,w.seed)*2-1,qy=hash(i,2,w.seed)*2-1,d=Math.hypot(X-qx,Y-qy);if(d<best){best=d;id=i}}return hash(id,3,w.seed)*.85+best*.15}}}

function idleGlitch(t){
  if(RM)return;
  if(t>nextGlitch){glitchUntil=t+.1;nextGlitch=t+2.5+Math.random()*4;glitchRows=Array.from({length:1+Math.floor(Math.random()*3)},()=>[Math.floor(hz-4+Math.random()*(H-hz+4)),(Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*4))])}
  if(t<glitchUntil)for(const [y,s] of glitchRows){if(y<0||y>=H)continue;const g=G[y].slice(),k=K[y].slice();for(let x=0;x<W;x++){const sx=x-s;if(sx>=0&&sx<W){G[y][x]=g[sx];K[y][x]=k[sx]}}}
}

/* ---------- the endings. First the camera tilts up to the sky while things go wrong below (PAN seconds),
   then the world ends one of four ways, then the remains ---------- */
const PAN=2,SLOW=[PAN+2.1,PAN+3.1,PAN+3.9,PAN+2.2];
const panRows=()=>Math.round(H*(innerWidth<760?.2:.24));
function camera(u){const p=Math.min(1,Math.max(0,u/PAN));return (1-Math.cos(p*Math.PI))/2}
/* the first sign of what is coming, high in the sky */
function omen(t,p){if(mode===0){const x=W*.82-p*W*.05,y=H*.1+p*2,s=p>.6?'@':p>.3?'o':'*';P(x,y,s,'w');for(let k=1;k<3+p*8;k++)P(x+k*1.4,y-k*.5,k<3?'+':'.',k<4?'r':'g')}
  if(mode===3){const n=Math.floor(p*p*W*.5);let x=W*.3,y=H*.08;for(let i=0;i<n;i++){x+=1;y+=hash(i,1,world.seed)<.5?-.6:.7;P(x,y,hash(i,2,world.seed)<.5?'/':'\\',hash(i,Math.floor(t*14),3)<.3?'w':'r')}}}
/* heat: the tops of things catch fire first, nearest the growing sun */
function burn(t,h,sx){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=G[y][x];if(c===' ')continue;const near=1-Math.abs(x-sx)/W;if(hash(x,y,5)<h*near*1.4){G[y][x]=hash(x,y,Math.floor(t*10))<.5?'#':'%';K[y][x]='r'}else if(h>.2&&K[y][x]!=='s'&&K[y][x]!=='r')K[y][x]=hash(x,y,6)<h?'e':K[y][x]}}
/* the dark: colour drains, then the lit things go out */
function dim(f){for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(G[y][x]===' ')continue;const k=K[y][x];if(hash(x,y,8)<f)K[y][x]=k==='a'||k==='b'||k==='i'?'g':'d';if(hash(x,y,9)<f*f*.5)G[y][x]=' '}}
function runEnd(t,u){
  const pm=panRows(),pan=camera(u)*pm,v=u-PAN,aspect=cw/ch;hzS=Math.round(hz+pan);
  if(v<0){drawScene(t,pan,Math.min(1,u/PAN*1.2));omen(t,u/PAN);return}
  if(mode===0){ /* a rock from space comes down beyond the horizon */
    const ix=W*.42,iy=hzS-2;
    if(v<1){drawScene(t,pm,1);const p=v,ax=W*.77+(ix-W*.77)*p,ay=H*.12+(iy-H*.12)*p*p,s=Math.max(1,Math.round(1+p*2));for(let k=1;k<26;k++)P(ax+k*1.6,ay-k*.7*(1.1-p),k<5?'*':k<12?'+':'.',k<7?'r':'g');for(let yy=-s;yy<=s;yy++)for(let xx=-s*2;xx<=s*2;xx++)if((xx/2)**2+yy*yy<=s*s)P(ax+xx,ay+yy,'@','i');return}
    if(!flat){drawScene(t,pm,1);snap(true);flat=1;cv.classList.add('shake');for(const p of parts){p.d=Math.hypot((p.ox-ix)*aspect,p.oy-iy);p.a=Math.atan2(p.oy-iy,(p.ox-ix)*aspect);p.edge=Math.abs(((p.a/6.283+.5)*9+p.d*.015)%1-.5)>.44}}
    const w=v-1,maxD=Math.hypot(W*aspect,H);
    if(w<.12){for(let y=0;y<H;y++)for(let x=0;x<W;x++)P(x,y,hash(x,y,Math.floor(t*30))<.5?'#':'%','w');return}
    const wave=(w-.12)*maxD*.7;
    for(const p of parts){let x=p.ox,y=p.oy,c=p.c,k=p.k;
      if(p.d<wave){
        if(!p.onP){if(p.d>wave-6){c='#';k='r'}else continue}
        else if(p.edge){c='#';k='r'}
        else if(p.d>wave-5){c=hash(x,y,Math.floor(t*12))<.5?'#':'%';k='r'}
        else{c=hash(x,y,Math.floor(t*6))<.12?'^':'.';k=hash(x,y,2)<.3?'r':'d'}
        if(w>.5&&p.onP){const m=(w-.5)**2*(10+p.h*14);x+=Math.cos(p.a)*m/aspect*.4;y+=m*(.5+p.h*.8)-m*.3}}
      p.vx=Math.cos(p.a)*(.3+p.h)*1.2;p.vy=Math.sin(p.a)*(.3+p.h)*.5+.15;
      P(x,y,c,k)}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-ix)*aspect,y-iy);if(Math.abs(d-wave)<1.3&&hash(x,y,Math.floor(t*12))<.7)P(x,y,hash(x,y,3)<.5?'#':'%','r')}
    for(let i=0;i<160;i++){const a=-Math.PI*(.08+hash(i,4,1)*.84),sp=(.4+hash(i,5,1))*w*30;P(ix+Math.cos(a)*sp/aspect,iy+Math.sin(a)*sp+w*w*5,hash(i,6,1)<.5?'*':'.',hash(i,7,1)<.6?'r':'g')}
    return}
  if(mode===1){ /* the sun swells over the horizon until it fills the sky */
    /* it grows out of this scene's own setting sun, or rises at the edge of a night scene */
    const own=cur.sun(),sp=Math.min(1,v/4),sr=innerHeight*.08+sp*sp*Math.max(innerWidth,innerHeight)*1.1,sxc=own?own[0]:W*.78,syc=(own?own[1]+pm*.3:hzS-2)-sp*H*.25;
    if(v<1.8){drawScene(t,pm,1);burn(t,Math.max(0,(v-.3)*.45),sxc)}
    else{if(!parts.length){drawScene(t,pm,1);burn(t,.7,sxc);snap(false)}
      const w=v-1.8;
      for(const p of parts){const dl=(1-p.dx)/2*1.4+p.h*.4,a=w-dl;p.vx=-1.4-p.h;p.vy=.2;if(a<0){const hot=p.dx>-.2;P(p.ox,p.oy,hot?(hash(p.ox,p.oy,Math.floor(t*10))<.5?'#':'%'):p.c,hot?'r':p.k);continue}if(a>2)continue;const m=a*a*30;P(p.ox-m,p.oy+m*.25+Math.sin(p.h*20+a*3)*a*2,a<.5?'-':'.',a<.9?'r':'d')}}
    const rc=sr/cw;for(let y=0;y<H;y++)for(let x=Math.max(0,Math.floor(sxc-rc*1.1));x<W;x++){const dx=(x-sxc)*cw/sr,dy=(y-syc)*ch/sr,d=dx*dx+dy*dy;if(d<1&&y<hzS+sp*H){const f=hash(x,y,Math.floor(t*8));P(x,y,d>.9?(f<.5?'*':'.'):f<.33?'#':f<.66?'%':'@','s')}}
    return}
  if(mode===2){ /* the sun goes out: colour drains, the lights fail, then darkness spreads */
    if(v<2.6){drawScene(t,pm,1);dim(Math.min(1,v/2.6));return}
    if(!parts.length){drawScene(t,pm,1);dim(1);snap(true)}
    const w=v-2.6;
    for(const p of parts){p.vx=0;p.vy=0;const a=w-p.h*1.1;if(a<0){P(p.ox,p.oy,p.c,'d');continue}if(a<.3)P(p.ox,p.oy,'.','d')}
    return}
  /* it comes apart along a pattern this world was born with */
  if(!parts.length){drawScene(t,pm,1);snap(true);for(const p of parts)p.td=.2+pattern(p)*2.6}
  for(const p of parts){const a=v-p.td,ang=p.h*6.283;p.vx=Math.cos(ang)*1.2;p.vy=-.8+Math.sin(ang)*.4;
    if(a<-.4){P(p.ox,p.oy,p.c,p.k);continue}
    if(a<0){const f=hash(p.ox,p.oy,Math.floor(t*14));P(p.ox,p.oy,f<.5?GL[Math.floor(f*28)%GL.length]:p.c,f<.4?'r':'i');continue}
    if(a>1.6)continue;
    P(p.ox+Math.cos(ang)*a*a*9,p.oy-a*a*7+Math.sin(ang)*a*2,'.',a<.5?'r':'d')}
}

/* after the slow motion: what is left keeps drifting in the dark */
let rem=[];
function toRemains(){
  rem=[];const vel=new Map();for(const p of parts)vel.set(p.ox+','+p.oy,p);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=G[y][x];if(c===' ')continue;const k=K[y][x];if(k==='s'){const hh=hash(x,y,world.seed+7);rem.push({x,y,c,k,sun:1,vx:(hash(x,y,3)-.5)*14,vy:(hash(x,y,4)-.5)*7,h:hh});continue}
    const h=hash(x,y,world.seed+5),near=vel.get(x+','+y);
    const vx=(near?.vx??(h-.5))*.35,vy=(near?.vy??.1)*.35;
    rem.push({x,y,c:c==='#'||c==='%'?(h<.5?'#':'%'):c,k,ember:k==='r'&&h<.35,vx,vy,h})}
}
/* the void: the whole screen, stars that keep twinkling */
let VS=null;function voidStars(t,a){if(!VS||VS.w!==W||VS.h!==H){const r=rng(world.seed+9);VS={w:W,h:H,s:Array.from({length:Math.floor(W*H/38)},()=>[r()*W,r()*H,r()*6.28,r()])}}
  const er=$('#iend').getBoundingClientRect(),y0=(er.top-6)/ch,y1=(er.bottom+30)/ch,x0=(innerWidth/2-380)/cw,x1=(innerWidth/2+380)/cw;
  for(const [x,y,ph,b] of VS.s){if(b>.25+a*.75)continue;if(y>y0&&y<y1&&x>x0&&x<x1)continue;const f=Math.sin(t*(.8+b)+ph*3);if(f<-.3)continue;P(x,y,f>.9?'*':f>.4?'+':'.',f>.9?'i':f>.4?'g':'d')}}
/* the warp back in time: stars stream out from the middle, fast */
let warpT=0,textGo=true;
function warp(t){const u=t-warpT,cx=W/2,cy=H/2,sp=Math.min(1,u/.9)**2;const asp=ch/cw;
  for(let i=0;i<260;i++){const a=hash(i,1,7)*6.283,z0=hash(i,2,7);let z=(z0-u*(.25+sp*1.6))%1;if(z<=0)z+=1;
    const r=Math.min(1.6,.04/z),len=1+sp*10*(1-z);const ca=Math.cos(a),sa=Math.sin(a);
    const g=Math.abs(ca)>.92?'-':Math.abs(sa)>.92?'|':ca*sa>0?'\\':'/';
    for(let j=0;j<len;j++){const rr=r*W*.5+j;const x=cx+ca*rr,y=cy+sa*rr/asp*.5;if(Math.abs(x-cx)<W*.32&&y>cy-5&&y<cy+5)continue;P(x,y,j===0?'.':sp>.3?g:'.',u>.75&&hash(i,3,7)<(u-.75)*1.6?'x':j<2&&z<.25?'A':z<.5?'i':'g')}}
  if(u<.5)for(let i=0;i<6;i++){const an=i/6*6.283+t*3;P(cx+Math.cos(an)*(2+u*20),cy+Math.sin(an)*(1+u*10),'.','A')}}
function drawRemains(t,dt){
  remT+=dt;const f=Math.min(1,remT/3),van=Math.min(1,Math.max(0,remT/1.1));
  if(warpT){warp(t);return}
  voidStars(t,van);
  if(van>=1&&!textGo){textGo=true;if(!ENDONLY)beginText(flow)}
  for(const p of rem){if(p.h<van||van>=1)continue;if(p.sun){const m=Math.min(1,remT/1.2);p.x+=p.vx*dt*m;p.y+=p.vy*dt*m;const q=van+p.h*.5;P(p.x,p.y,q<.5?p.c:q<.8?'*':'.',q<.55?'s':q<.85?'d':'x');continue}p.x+=p.vx*dt*(1-f*.6);p.y+=p.vy*dt*(1-f*.6);
    let k=p.k;if(p.ember){k=hash(Math.round(p.x),Math.round(p.y),Math.floor(t*3))<.6?'r':'d'}else if(f>.4)k=p.k==='i'||p.k==='a'||p.k==='r'?'g':p.k==='w'?'g':'d';
    if(f>.9&&!p.ember&&p.h<.25)k='x';
    const q=pulled(p,t);if(q===false)continue;if(q){P(q[0],q[1],q[2]>.5?'.':p.c,q[2]>.6?'t':k);continue}
    P(p.x,p.y,p.c,k)}
  drawLight(t);

}

function draw(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  /* letters of one colour next to each other are drawn as one run of text: far fewer draw calls */
  const by={};for(let y=0;y<H;y++){const g=G[y],k=K[y];let x=0;while(x<W){if(g[x]===' '){x++;continue}const kk=k[x]||'d';let s=g[x],e=x,j=x+1;
    while(j<W){const c=g[j];if(c!==' '&&(k[j]||'d')!==kk)break;s+=c;if(c!==' ')e=j;j++}(by[kk]||(by[kk]=[])).push(x,y,s.slice(0,e-x+1));x=e+1}}
  for(const kk in by){ctx.fillStyle=COL[kk]||COL.d;ctx.shadowColor=COL.A;ctx.shadowBlur=kk==='A'?10:0;const a=by[kk];for(let i=0;i<a.length;i+=3)ctx.fillText(a[i+2],a[i]*cw,a[i+1]*ch)}
}

function lightPos(){const r=$('#ihope').getBoundingClientRect();return[Math.round(W/2),Math.round((r.bottom+16)/ch)]}
function drawLight(t){if(!lightT)return;const [lx,ly]=lightPos(),a=Math.min(1,(t-lightT)/1.5),pul=Math.sin(t*2.2);
  if(pullT){const k=t-pullT;if(k<1.6){P(lx,ly,'@','A');for(let i=0;i<8;i++){const an=i/8*6.283+t;P(lx+Math.cos(an)*6*(1-k/1.6),ly+Math.sin(an)*3*(1-k/1.6),'.','A')}}else{const dy=(k-1.6)*H*1.4;for(let i=0;i<6;i++)P(lx,ly+dy-i,i?'|':'o',i<2?'A':'t')}return}
  if(a>.15){P(lx,ly,pul>.3?'*':'+','A');if(a>.6&&pul>-.2){P(lx-2,ly,'.','t');P(lx+2,ly,'.','t');P(lx,ly-1,"'",'t');P(lx,ly+1,"'",'t')}}}
function pulled(p,t){if(!pullT)return null;const [lx,ly]=lightPos(),k=Math.min(1,(t-pullT)/1.5),e=k*k*k,x=p.x+(lx-p.x)*e,y=p.y+(ly-p.y)*e;if(k>=1||Math.hypot(x-lx,(y-ly)*2)<1.5)return false;return[x,y,k]}
/* ---------- running it ---------- */
let last=0,lastT=0,looping=false;
function loop(now){
  if(!on){looping=false;return}
  requestAnimationFrame(loop);
  if(now-last<33)return;
  const dt=Math.min(.1,(now-(lastT||now))/1000);lastT=now;last=now;const t=now/1000;
  if(RM&&phase==='idle'&&G&&G._drawn)return;
  clear();
  if(phase==='idle'){idleScene(t);idleGlitch(t)}
  else if(phase==='leaving')drawScene(t);
  else if(phase==='end'){
    const u=vt-vt0;
    if(u>=SLOW[mode]){if(!slowReal)slowReal=t;const s=t-slowReal;speed=Math.max(.3,1.4*Math.exp(-s*4));if(s>.3){runEnd(t,u);phase='rem';remT=0;toRemains();cv.classList.remove('shake');clear();drawRemains(t,0);draw();return}}
    vt+=dt*speed;runEnd(t,vt-vt0);
  }
  else if(phase==='rem'){if(measureLater&&remT>=1.6){measureLater=false;measure()}drawRemains(t,dt)}
  draw();if(G)G._drawn=1;
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function start(e){
  if(phase!=='idle'||resumeOffer)return;
  mode=e??world.end;phase='leaving';
  if(window.AL_SND){AL_SND.fx('destroy',{bang:.9+PAN*.7});setTimeout(()=>{if(on&&!ENDONLY)AL_SND.sadOpening()},2600+PAN*700)} // sound: js/26-sound.js
  labels(ENDS[mode],true);decode($('#itr .red'),500);
  ['#ititle','#isub','#ipress','#itl'].forEach(s=>scatter($(s)));
  $$('#itr .lv:not(.red):not(.q)').forEach(el=>scatter(el,300));
  $('#ipress').style.animation='none';
  await wait(RM?0:350);
  if(RM){phase='rem';clear();hzS=hz;drawScene(0);snap(true);toRemains();remT=3;textGo=false;return}
  phase='end';parts=[];flat=null;vt=0;vt0=0;speed=1.4;slowReal=0;
  textGo=false;
}
function reset(seed){
  $('#ie1').innerHTML='';phase='idle';parts=[];rem=[];flat=null;
  newWorld(seed);
  setLive($('#ititle'),'AFTER LIFE');setLive($('#isub'),'A world, one last quiet evening.');
  setLive($('#ipress'),resumeOffer?' ':'Press any key to start');$('#ipress').style.animation='';
  measure();labels();measure();$$('#iui .lv').forEach(el=>decode(el,900));
}

/* ---------- the end of time: text over the void, then choosing how to play ---------- */
const STORY1=['Nothing survived.','Except you.'],STORY2=['It ended again.','You are still here.'];
let returning=false,sel=-1,typing=false,skipNow=false,flow=0,lightT=0,pullT=0;
/* ---------- the ways to play ---------- */
const WAYTXT={
 kind:{d:'Look after everyone.',vision:'Your humans look after each other. Strangers are welcomed and the sick are cared for.',good:['Once per run, when one of your five things would hit zero, people pull together and save it.','Meeting strangers, moving to new lands and fighting sickness are easier.'],risk:['Inventions come more slowly.','Progress is gentle, so the future arrives later.'],lead:'At best, a world where no one is left behind. At worst, a kind world that was too slow.',first:1},
 gardener:{d:'Protect the living world.',vision:'Your humans live with the planet, not against it. Forests, oceans and animals stay full of life.',good:['Every disaster hurts a little less.','Sickness, famine and natural disasters are easier to handle.'],risk:['You start with less energy, so you can jump through time less often.','You will live through more moments one by one.'],lead:'At best, a green world that lasts. At worst, a gentle world that never reached far.'},
 peace:{d:'Slow and safe.',vision:'Your humans settle their fights. Empires rise and fall gently, and fewer lives are lost to war.',good:['When a choice goes wrong, the damage is small.','Ending wars and dealing with empires is easier.'],risk:['Inventions come more slowly.','A calm world can be caught without the tools to face a disaster.'],lead:'At best, a long, steady peace. At worst, a world that stood still for too long.'},
 builder:{d:'Race ahead with inventions.',vision:'Your humans invent early and build fast. Tools, cities and machines arrive sooner than they did in our history.',good:['Inventions and discoveries work more often.','Each one that works makes your people better at building the next.'],risk:['Wars are harder to stop.','A world that builds fast can also break things fast.'],lead:'At best, humans reach the stars early. At worst, they build weapons faster than they build peace.'},
 greedy:{d:'Get rich, let others pay.',vision:'Your humans chase wealth. Trade, gold and markets grow fast, and so do the gaps between rich and poor.',good:['Every success makes the world richer.','You can spend some of that wealth to make a risky choice more likely to work.'],risk:['Some wins make the world less fair.','If Fairness falls to zero, humanity ends.'],lead:'At best, a rich world that pays for anything. At worst, a few who own everything.'},
 gambler:{d:'Big wins, big risks.',vision:'Your humans take wild chances. When a bet pays off, it pays off big.',good:['When a choice works, its biggest effect gets 1 extra point.','Big swings can carry humanity far, fast.'],risk:['Choices go wrong twice as often.','One bad streak can end everything.'],lead:'At best, a world that leapt ahead. At worst, a world that lost it all on one roll.'},
 watcher:{d:'Plan far ahead.',vision:'Your humans think in centuries. You see more of the road ahead and have more energy to travel it.',good:['You see one extra place to jump to each time.','You start with more energy for jumping through time.'],risk:['Everything starts a little weaker.','Seeing far ahead does not make the next moment easier.'],lead:'At best, a world steered calmly past every trap. At worst, a weak world that saw the end coming.'}};
const ORDER=['kind','gardener','peace','builder','greedy','gambler','watcher'];
function startStats(s){const lvl=PREFS.lvl||0;const v={};STATS.forEach(k=>v[k]=5);if(lvl>=3)STATS.forEach(k=>v[k]=3);if(s.base)STATS.forEach(k=>v[k]=s.base);Object.assign(v,s.st||{});if(gifts().includes('garden')){v.life++;v.health++}return v}
function ways(){const best=bestEver();return ORDER.map(id=>{const s=STRATS.find(x=>x.id===id);const T=WAYTXT[id];const v=startStats(s);const strong=Object.keys(s.st||{})[0];
 return{id,s,n:s.n,...T,lock:s.need&&best<s.need?`Unlocks when humanity reaches ${LADDER[s.need-1].n}.`:null,k:s.stats.map(k=>({k,n:SN[k],v:v[k],strong:k===strong}))}})}
let WAYS=[];
/* card scenes: 22 x 8 character drawings, one per way, animated by time */
const CW=22,CH=8;
function grid(){return{g:Array.from({length:CH},()=>Array(CW).fill(' ')),k:Array.from({length:CH},()=>Array(CW).fill(''))}}
function put(G,x,y,str,k){x=Math.round(x);y=Math.round(y);if(y<0||y>=CH)return;for(let i=0;i<str.length;i++){const xx=x+i;if(xx<0||xx>=CW||str[i]===' ')continue;G.g[y][xx]=str[i];G.k[y][xx]=k||''}}
function html(G){let h='';for(let y=0;y<CH;y++){let rc='';for(let x=0;x<CW;x++){const k=G.k[y][x];if(k!==rc){if(rc)h+='</span>';if(k)h+=`<span class="${k}">`;rc=k}const c=G.g[y][x];h+=c==='<'?'&lt;':c==='>'?'&gt;':c==='&'?'&amp;':c}if(rc)h+='</span>';if(y<CH-1)h+='\n'}return h}
const SCENES={
/* a crane lowers block after block onto a rising tower */
builder(t){const G=grid();put(G,0,7,'_'.repeat(CW),'d');
  put(G,0,5,'.-.','d');put(G,0,6,'| |','d');put(G,19,6,'.-.','d');
  const cyc=3.2,n=Math.floor(t/cyc),p=(t%cyc)/cyc,h=1+n%5;
  for(let i=0;i<h;i++)put(G,12,6-i,i%2?'|::|':'|##|',i===h-1&&p<.15?'w':'a');
  for(let y=1;y<7;y++)put(G,4,y,y%2?'|':'+','g');put(G,4,0,'^','g');put(G,2,1,'='.repeat(14),'g');
  let tx,by;const top=6-h;
  if(p<.4){tx=6+(13-6)*(p/.4);by=3}else if(p<.7){tx=13;by=3+(top-3)*((p-.4)/.3)}else{tx=13-(13-6)*((p-.7)/.3);by=null}
  put(G,tx,2,'T','g');const hookTo=by==null?3:by;for(let y=2;y<hookTo;y++)put(G,tx,y+1,'|','d');
  if(by!=null&&p<.7)put(G,tx-1,Math.max(by,0),'[]','w');
  if(p>.7&&p<.8)put(G,11,top-1,'* *','w');return html(G)},
/* a dove crosses the sky; two people shake hands over a dropped spear */
peace(t){const G=grid();put(G,0,7,'_'.repeat(CW),'d');
  const dx=(t*3.5)%(CW+8)-5,fl=Math.floor(t*5)%3;put(G,dx,1,['\\ /','_ _','   '][fl],'a');put(G,dx-1,2,'--o>','a');if(fl===2)put(G,dx,3,'/ \\','a');
  const meet=(Math.sin(t*1.4)+1)/2;put(G,5,4,'o','g');put(G,15,4,'o','g');put(G,4,5,'/|','g');put(G,15,5,'|\\','g');put(G,4,6,'/ \\','g');put(G,14,6,'/ \\','g');
  const reach=Math.round(meet*3);put(G,6,5,'-'.repeat(reach),'g');put(G,15-reach,5,'-'.repeat(reach),'g');
  if(reach>=3){put(G,9,5,'><','a');put(G,9,3,Math.floor(t*3)%2?'*':'+','w')}
  put(G,7,7,'----->','d');return html(G)},
/* a tree grows from a seed, rain falls, leaves sway */
gardener(t){const G=grid();const cyc=7,p=(t%cyc)/cyc,st=Math.min(5,Math.floor(p*7));
  for(let x=0;x<CW;x++)put(G,x,7,(x+Math.floor(t*2))%4===0?'^':'~','d');
  put(G,1,0,'( )','g');
  if(st<2)for(let i=0;i<6;i++){const x=(i*4+3)%CW,y=Math.floor((t*6+i*1.7)%6);put(G,x,y,"'",'d')}
  if(st===0)put(G,11,6,'.','a');
  const th=Math.min(st,3);for(let i=0;i<th;i++)put(G,11,6-i,'|','g');
  if(st>=2){const r=Math.min(st-1,3),base=6-th,sw=Math.round(Math.sin(t*1.6)*.8);for(let y=-r;y<=0;y++){const w=Math.round(Math.sqrt(Math.max(0,r*r-y*y))*1.8);for(let x=-w;x<=w;x++){const c=(x+y+Math.floor(t*2))%3===0?'&':'*';put(G,11+x+(y<-1?sw:0),base+y,c,'a')}}}
  if(st>=4){put(G,3,6,'\\|/','g');put(G,18,6,'\\|/','g');const lx=13+Math.round(Math.sin(t)*2),ly=(t*1.5)%3+3;put(G,lx,ly,'.','a')}
  if(st===5)put(G,Math.round(2+(t*3)%18),1,'v','g');return html(G)},
/* coins rain onto one tall stack while the others stay small */
greedy(t){const G=grid();put(G,0,7,'_'.repeat(CW),'d');
  const cyc=5,n=Math.floor(t/1.1)%5,p=(t%1.1)/1.1,h=2+n;
  for(let i=0;i<h;i++)put(G,9,6-i,i===h-1?'($)':'(=)',i===h-1?'w':'a');
  put(G,3,6,'(=)','g');put(G,15,6,'(.)','d');put(G,19,6,'.','d');
  const cy=-1+(6-h-(-1))*p;if(p<.95)put(G,9,cy,'(=)','a');
  if(p>.9)put(G,8,6-h,'*   *','w');
  put(G,3,4,'o','d');put(G,3,5,'|','d');put(G,15,4,'o','d');put(G,15,5,'|','d');return html(G)},
/* people hold hands in a line; a wave of raised arms passes; a heart beats */
kind(t){const G=grid();put(G,0,7,'_'.repeat(CW),'d');
  const big=Math.floor(t*2.4)%4<2;if(big){put(G,8,0,'.-. .-.','a');put(G,8,1,'(  v  )','a');put(G,9,2,"'. .'",'a');put(G,10,3,"'",'a')}else{put(G,9,1,'.v.v.','a');put(G,9,2,"'. .'",'a');put(G,10,3,"'",'a')}
  const xs=[2,6,10,14,18];xs.forEach((x,i)=>{const up=Math.sin(t*3-i*.9)>.6;put(G,x,up?4:5,'o',up?'w':'g');put(G,x-1,up?5:6,up?'\\|/':'-|-','g');if(up)put(G,x-1,6,'/ \\','g');else put(G,x-1,7,'/ \\','d')});
  for(let i=0;i<4;i++)put(G,xs[i]+2,6,'-','g');return html(G)},
/* a die tumbles, lands, and the winnings pile up */
gambler(t){const G=grid();put(G,0,7,'_'.repeat(CW),'d');const cyc=3,p=(t%cyc)/cyc,n=Math.floor(t/cyc);
  const F=['.','o','o .','o o','o.o','ooo'];const f=n%6;
  if(p<.5){const x=2+p*2*12,y=1+Math.abs(Math.sin(p*14))*-1+p*6;put(G,x,Math.min(5,y),'['+F[Math.floor(t*9)%6].padEnd(3).slice(0,3)+']','a')}
  else{put(G,14,5,'['+F[f].padEnd(3).slice(0,3)+']','w');if(p>.6)put(G,13,4,'*   *','w')}
  for(let i=0;i<1+n%4;i++)put(G,3,6-i,'(=)','g');return html(G)},
/* an eye looks along the road ahead and blinks */
watcher(t){const G=grid();for(let x=0;x<CW;x++)put(G,x,7,x%3?'_':'.','d');
  const cl=Math.floor(t*10)%40===0;const lk=Math.round(Math.sin(t*.9)*2);
  if(cl)put(G,6,2,'--------','a');else{put(G,6,1,' .----. ','a');put(G,6,2,'(      )','a');put(G,9+lk,2,'()','w');put(G,6,3," '----' ",'a')}
  for(let i=0;i<4;i++){const x=Math.floor((t*4+i*6)%(CW+4))-2;put(G,x,6,'.','g')}
  put(G,17,4,'?','g');return html(G)},
/* a padlock with light passing over it */
lock(t){const G=grid();const L=['  .--.  ','  |  |  ',' [====] ',' [ () ] ',' [____] '];L.forEach((r,i)=>put(G,7,1+i,r,'d'));
  const sx=Math.floor((t*6)%(CW+10))-5;for(let y=0;y<CH;y++){const x=sx+y;if(x>=0&&x<CW&&G.g[y][x]!==' ')G.k[y][x]='g'}return html(G)}
};

const wait2=(ms)=>new Promise(r=>{const s=performance.now();(function f(){if(skipNow||performance.now()-s>=ms)r();else setTimeout(f,30)})()});
async function typeIn(el,s){if(RM||skipNow){el.textContent+=s;return}for(const c of s){if(skipNow){el.textContent+=s.slice(el.dataset.n|0);return}el.textContent+=c;el.dataset.n=(el.dataset.n|0)+1;await wait2(c==='.'?320:c===','?170:30)}}
async function beginText(my){
  typing=true;$('#iskip').classList.add('on');
  setLive($('#ie1'),'The world as we know it has ended.');decode($('#ie1'),RM?0:1400);
  await wait2(1500);if(my!==flow)return;
  const st=$('#istory');st.textContent='';
  const STORY=returning?STORY2:STORY1;for(let i=0;i<STORY.length;i++){const sp=document.createElement('span');st.appendChild(sp);sp.dataset.n=0;if(i)sp.textContent=' ';
    if(i===1&&!lightT)lightT=performance.now()/1000;
    await typeIn(sp,STORY[i]);if(my!==flow)return;await wait2(380)}
  await wait2(500);if(my!==flow)return;
  const hp=$('#ihope');hp.innerHTML='';const s2=document.createElement('b');hp.appendChild(s2);s2.dataset.n=0;await typeIn(s2,'Go back to the first life and give humanity another chance.');if(my!==flow)return;
  typing=false;$('#iskip').classList.remove('on');if(!lightT)lightT=performance.now()/1000;
  await wait2(400);if(my!==flow)return;showChooser()}
function showChooser(){WAYS=ways();fit();renderRow();$('#wrow').scrollLeft=setW()-PEEK;arrows();renderDetail();endLabels();$('#chooser').classList.add('on');$('#imenu').classList.add('on')}
const ROMAN=['I','II','III','IV','V','VI','VII'];
function renderRow(){const one=c=>WAYS.map((w,i)=>`<button class="way${sel===i?' on':''}" data-w="${i}" ${w.lock?'aria-disabled="true"':''} aria-label="${esc(w.n)}${w.lock?', locked':''}"><span class="no">${ROMAN[i]}</span>${w.first&&!returning?'<span class="tag">Easiest first run</span>':w.lock?'<span class="tag lk2">Locked</span>':''}<canvas class="wcv" aria-hidden="true" data-scene="${w.id}"></canvas><b>${esc(w.n)}</b><span class="d">${esc(w.lock||w.d)}</span><span class="st">${w.k.map(k=>`<div class="${k.strong?'s':''}"><span>${esc(k.n)}</span><i>${Array.from({length:10},(_,n)=>`<u class="${n<k.v?'on':''}"></u>`).join('')}</i></div>`).join('')}</span></button>`).join('');$('#wrow').innerHTML=one(0).replace(/<button /g,'<button tabindex="-1" aria-hidden="true" ')+one(1)+one(2).replace(/<button /g,'<button tabindex="-1" aria-hidden="true" ');mountCards();arrows()}
/* glyph-light card art (js/07i-glyph-cards.js); each way keeps its clock across re-renders: slow when idle, full speed when hovered or picked */
const WCLK={};
function mountCards(){if(typeof GART==='undefined')return;document.querySelectorAll('#wrow canvas.wcv').forEach((cv,i)=>{const id=cv.dataset.scene,W=GART.WAYS[id];if(!W)return;const c=cv.closest('.way');
  GART.mount(cv,{era:W[0],rows:8,fs:11,pad:5,bloom:.55,t0:WCLK[id]??(i%7)*1.3,draw:(a,t)=>{WCLK[id]=t;W[1](a,t)},speed:()=>RM?0:(c.matches(':hover')||c.classList.contains('on'))?1:c.getAttribute('aria-disabled')?.2:.45})})}
const STEP=244;
/* show as many whole cards as fit, plus part of the next card on each side, so it is clear there are more */
let PEEK=0;
function fit(){const ph=innerWidth<=760;const avail=innerWidth-(ph?0:140);const minP=ph?44:90;const n=Math.max(1,Math.min(6,Math.floor((avail-2*minP+16)/STEP)));const full=n*STEP-16;PEEK=Math.max(ph?24:40,Math.min(ph?999:120,Math.floor((avail-full)/2)));
 const D=document.documentElement.style;D.setProperty('--rw',(full+2*PEEK)+'px');D.setProperty('--pk',PEEK+'px');D.setProperty('--cards',full+'px');arrows()}
/* the row loops forever: three copies, and the view jumps back to the middle copy without you noticing */
const setW=()=>WAYS.length*STEP;
function loopFix(){const r=$('#wrow');if(!r||!WAYS.length)return;const w=setW();if(r.scrollLeft<w*.5)r.scrollLeft+=w;else if(r.scrollLeft>w*1.5)r.scrollLeft-=w}
let loopT=null;
function arrows(){const r=$('#wrow');if(!r)return;$('#iprev').classList.add('on');$('#inext').classList.add('on');clearTimeout(loopT);loopT=setTimeout(()=>{loopFix();cyl()},140);if(r.scrollLeft<STEP*.6||r.scrollLeft>r.scrollWidth-r.clientWidth-STEP*.6)loopFix();
  cyl()}
/* the row curves like a cylinder: the middle card faces you, cards towards the edges turn away */
function cyl(){/* flat row (Anu dropped the 3D cylinder, Dec 12): only fade the cards at the edges */const r=$('#wrow');if(!r)return;const mid=r.scrollLeft+r.clientWidth/2,half=r.clientWidth/2;[...r.children].forEach(c=>{const k=Math.abs((c.offsetLeft+c.offsetWidth/2-mid)/half);c.style.removeProperty('--cr');c.style.removeProperty('--cz');const l=c.offsetLeft-r.scrollLeft,vis=Math.max(0,Math.min(l+c.offsetWidth,r.clientWidth)-Math.max(l,0))/c.offsetWidth;c.style.opacity=c.classList.contains('on')||vis>.97?1:.38})}
$('#iprev').addEventListener('click',()=>$('#wrow').scrollBy({left:-STEP,behavior:'smooth'}));
$('#inext').addEventListener('click',()=>$('#wrow').scrollBy({left:STEP,behavior:'smooth'}));
/* phones resize while the Earth breaks up (the address bar hides, the screen turns): measuring then would split the
   planet's pieces between the old and new grids, so wait until the remains have cleared; the canvas just stretches meanwhile */
let measureLater=false;
addEventListener('resize',()=>{if(!on)return;if(phase==='leaving'||phase==='end'||(phase==='rem'&&remT<1.6)){measureLater=true;return}measure();if($('#chooser').classList.contains('on'))fit()});$('#wrow').addEventListener('scroll',()=>arrows(),{passive:true});
$('#wrow').addEventListener('pointermove',e=>{return;const c=e.target.closest('.way');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',((x-.5)*16)+'deg');c.style.setProperty('--rx',((.5-y)*12)+'deg');});
$('#wrow').addEventListener('pointerout',e=>{const c=e.target.closest('.way');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}});
/* each card keeps its own clock: slow when idle, full speed when hovered or picked */
let lastS=performance.now();setInterval(()=>{const now=performance.now(),dt=(now-lastS)/1000;lastS=now;if(!on||!$('#chooser').classList.contains('on'))return;
  document.querySelectorAll('.way pre[data-scene]').forEach((p,i)=>{const c=p.closest('.way'),fast=c.matches(':hover')||c.classList.contains('on');p._t=(p._t??i*1.3)+dt*(RM?0:fast?1:.45);p.innerHTML=SCENES[p.dataset.scene](p._t)})},120); /* old text scenes stay as a fallback only */
function renderDetail(){const w=WAYS[sel],d=$('#wdetail');d.classList.toggle('on',!!w);if(!w)return;
  const daily=PREFS.daily?'<small>Today’s timeline is on: everyone gets the same luck today.</small>':'';
  d.innerHTML=`<div class="dv"><h3>Playing as ${esc(w.n)}</h3><p>${esc(w.vision)}</p><p class="lead">${esc(w.lead)}</p></div><div class="dl"><h4>What goes well</h4><ul>${w.good.map(x=>`<li><i>+</i>${esc(x)}</li>`).join('')}</ul></div><div class="dl bad"><h4>What can go wrong</h4><ul>${w.risk.map(x=>`<li><i>−</i>${esc(x)}</li>`).join('')}</ul></div><div class="dgo">${w.lock?`<button class="btn" disabled>Locked</button><small>${esc(w.lock)}</small>`:`<button class="btn warpbtn" id="igo"><span class="wl" aria-hidden="true"></span><span class="wt">Start at the first life</span><span class="wa" aria-hidden="true">&gt;&gt;</span></button><small>The five bars on the card stay at the top of the screen. If one hits <b>zero</b>, humanity ends.</small>${daily}`}</div>`}
const LADN=()=>ladderNames();
function endLabels(){const a=ATLAS[ATLAS.length-1];const LN=LADN();const f=endingsFound().length;
  $('#ibl').innerHTML=a?`<span class="b">YOUR LAST RUN: ${esc((LN[a.m-1]||'NOTHING SURVIVED').toUpperCase())}, ${a.m} OF 10</span><br>${esc((a.sn||a.strat||'').toUpperCase())}${a.year?' · ENDED '+(a.bad?'IN ':'')+esc(String(a.year).toUpperCase()):''}${a.cause?` · <span class="${a.bad?'red':''}">${esc(a.cause.toUpperCase())}</span>`:''}<br>ENDINGS FOUND ${f} OF 4 · BEST STEP ${bestEver()} OF 10${BOOK.length?` · SECRET TRUTHS ${BOOK.length} OF ${TRUTHS.length}`:''}<br><button class="lk" id="iseeall">See all ${ATLAS.length} run${ATLAS.length>1?'s':''}</button>`:`<span class="b">FIRST TIME HERE</span><br>ENDINGS FOUND 0 OF 4`;
  $('#ibl').classList.add('on')}
async function go(){const my=flow;const w=WAYS[sel];if(!w||w.lock)return;$('#imenu').classList.remove('on');$('#ibl').classList.remove('on');
  ['#chooser','#iui'].forEach(q=>{$(q).style.transition='opacity .25s';$(q).style.opacity=0});
  if(window.AL_SND){AL_SND.stop(1.2);AL_SND.fx('warp',{dur:1.75})}
  warpT=performance.now()/1000;const y=$('#iyear');y.style.transition='opacity .2s';y.style.opacity=1;
  const YS=['2026','1066','3,000 BC','10,000 BC','1 MILLION YEARS AGO','66 MILLION YEARS AGO','3.8 BILLION YEARS AGO'];
  for(let i=0;i<YS.length;i++){if(my!==flow)return;y.innerHTML=YS[i]+`<small>${esc(w.n)} · going back to the first life</small>`;await wait(RM?0:i<YS.length-1?170:350)}
  const fl=$('#iflash');fl.classList.remove('fade');fl.classList.add('dark');y.style.transition='opacity .3s';y.style.opacity=0;await wait(RM?0:520);if(my!==flow)return;
  warpT=0;window.__arrive=true;hideIntro();dive(w.id);await wait(120);fl.classList.add('fade');await wait(700);fl.classList.remove('dark','fade')}
function resetMine(){flow++;sel=-1;textGo=true;warpT=0;['#chooser','#iui'].forEach(q=>{$(q).style.transition='';$(q).style.opacity=''});$('#ihope').innerHTML='';document.body.classList.remove('picked');typing=false;skipNow=false;lightT=0;pullT=0;cv.style.opacity=1;$('#istory').textContent='';$('#iskip').classList.remove('on');['#chooser','#imenu','#ibl'].forEach(q=>$(q).classList.remove('on'));$('#iyear').style.opacity=0;$('#iflash').classList.remove('on')}

/* ---------- input ---------- */
IN.addEventListener('click',e=>{if(!on)return;if(ENDONLY){ENDONLY.skip=1;return}const b=e.target.closest('button');
  if(typing){skipNow=true;return}
  if(b){
    if(b.dataset.w!=null){sel=+b.dataset.w;const pos=[...$('#wrow').children].indexOf(b);const sl=$('#wrow').scrollLeft;document.body.classList.add('picked');renderRow();$('#wrow').scrollLeft=sl;const cc=$('#wrow').children[pos];if(cc){cc.scrollIntoView({behavior:RM?'auto':'smooth',inline:'nearest',block:'nearest'});cc.focus({preventScroll:true})}arrows();renderDetail();return}
    if(b.id==='igo'){go();return}
    if(b.id==='imenu'){openMenu();return}
    if(b.id==='iseeall'){openReport();return}
    if(b.id==='iCont'){const r=resumeOffer;resumeOffer=null;$('#iresume').hidden=true;hideIntro();resumeRun(r);return}
    if(b.id==='iOver'){resumeOffer=null;clearRun();$('#iresume').hidden=true;if(phase==='wall'){const f=$('#iwall');try{f&&f.contentWindow.focus()}catch(e){}return}setLive($('#ipress'),'Press any key to start');start();return}
    return}
  if(!e.target.closest('#chooser,#ibl,#iresume'))start()});
addEventListener('keydown',e=>{if(!on||e.metaKey||e.ctrlKey||e.altKey)return;if(ENDONLY){if(e.key===' '||e.key==='Enter'||e.key==='Escape'){ENDONLY.skip=1;e.preventDefault()}return}if(!$('#menu').hidden||!$('#sheet').hidden)return;
  if(typing&&(e.key===' '||e.key==='Enter')){skipNow=true;e.preventDefault();return}
  if(phase==='idle'){if(resumeOffer||e.target.closest('button'))return;e.preventDefault();start();return}
  if($('#chooser').classList.contains('on')){const row=$('#wrow'),cards=[...row.children],a=document.activeElement;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const d=e.key==='ArrowRight'?1:-1;let i=cards.indexOf(a);
    if(i<0){const R=row.getBoundingClientRect();const vis=cards.filter(c=>{const r=c.getBoundingClientRect();return r.left>=R.left-2&&r.right<=R.right+2});const on=vis.find(c=>c.classList.contains('on'));(on||vis[0]||cards[0]).focus({preventScroll:true});return}
    const n=cards[i+d];if(n){n.focus({preventScroll:true});n.scrollIntoView({behavior:RM?'auto':'smooth',inline:'nearest',block:'nearest'})}return}
   if((e.key===' '||e.key==='Enter')&&a&&a.classList&&a.classList.contains('way')&&a.classList.contains('on')){e.preventDefault();$('#igo')?.click();return}
   if((e.key===' '||e.key==='Enter')&&!(a&&a.closest&&a.closest('button'))){e.preventDefault();if($('#igo'))$('#igo').click();else{const R=row.getBoundingClientRect();const v=cards.find(c=>{const r=c.getBoundingClientRect();return r.left>=R.left-2});v&&v.focus({preventScroll:true})}}}});

/* ---------- shown and hidden by the game ---------- */
function showIntro(ret,offer){on=true;IN.hidden=false;document.body.classList.add('introOn');returning=!!ret;resumeOffer=offer||null;resetMine();
  if(resumeOffer){const s=resumeOffer.S,e=byId[s.cur];$('#iresumeT').textContent=`A run is still going: ${(STRATS.find(x=>x.id===s.strat)||{}).n||''}, ${fmtY(e.y)}, ${e.n}.`;$('#iresume').hidden=false}else $('#iresume').hidden=true;
  reset(Math.floor(Math.random()*1e9));if(!RM)mountWall();if(!looping){looping=true;requestAnimationFrame(loop)}}
/* the welcome wallpapers (welcome/index.html, glyph-light art bible): a living scene; one key shows the title and plays
   that place's world-ending; then it hands back here and the void and the story take over */
function mountWall(){unmountWall();phase='wall';IN.classList.add('walling');const f=document.createElement('iframe');f.id='iwall';f.title='After Life';f.src='welcome/index.html?embed=1';
  f.addEventListener('load',()=>{try{f.contentWindow.focus()}catch(e){}});IN.appendChild(f);const rb=$('#iresume');if(rb&&rb.parentNode!==IN)IN.appendChild(rb);
  /* if the wallpaper can't load here (blocked frame, offline), fall back to the old opening instead of a blank screen */
  wallOk=false;clearTimeout(wallT);wallT=setTimeout(()=>{if(on&&phase==='wall'&&!wallOk){unmountWall();phase='idle'}},6000)}
let wallOk=false,wallT=0;
/* the wallpaper hands over to the void with a slow fade, not a cut (Anu, Dec 18) */
function fadeWall(){const f=$('#iwall');if(!f||RM)return unmountWall();f.id='iwallout';f.classList.add('out');IN.classList.remove('walling');setTimeout(()=>{if(f.parentNode)f.parentNode.removeChild(f)},1500)}
function unmountWall(){const f=$('#iwall');if(f)f.parentNode.removeChild(f);IN.classList.remove('walling')}
addEventListener('message',e=>{const d=e.data;if(!on||!d||!d.al)return;
  if(d.al==='ready'){wallOk=true;return}
  if(ENDONLY&&d.al==='ended'){ENDONLY.done=1;return}
  if(ENDONLY&&d.al==='skip'){ENDONLY.skip=1;return}
  /* sound for the opening (Anu, Dec 18): the scene's last quiet seconds, a light that grows, then the blast and silence */
  if(window.AL_SND){if(d.al==='start'){AL_SND.unlock();AL_SND.fx('evening',{scn:d.scn||'city'})}
   if(d.al==='boom')AL_SND.fx('approach',{dur:d.dur||3.5});
   if(d.al==='blast'){AL_SND.fx('destroy',{bang:.02,hold:7});if(!ENDONLY)setTimeout(()=>{if(on&&(phase==='wall'||phase==='rem'))AL_SND.sadOpening()},3200)}}
  if(d.al==='ended'&&phase==='wall'){['#ititle','#isub','#ipress','#itl'].forEach(s=>setLive($(s),' '));$$('#itr .lv').forEach(el=>setLive(el,' '));fadeWall();
    parts=[];rem=[];phase='rem';remT=0;textGo=false;clear();measure()}});
function hideIntro(){unmountWall();on=false;IN.hidden=true;document.body.classList.remove('introOn','picked');measureGame()}
function measureGame(){try{window.measure()}catch(e){}}
window.showIntro=showIntro;window.hideIntro=hideIntro;
/* when humanity ends in a run, the same world-ending plays: the Earth, then one of the four endings, then the void */
let ENDONLY=null;
async function playWorldEnd(m,head,sub){if(RM)return;ENDONLY={};on=true;IN.hidden=false;document.body.classList.add('introOn','endonly');resumeOffer=null;
 /* the new way: the same blast as the welcome wallpapers, with the ending's words over it */
 {wallOk=false;const f=document.createElement('iframe');f.id='iwall';f.title='The end';f.src='welcome/index.html?embed=1&end=1&h='+encodeURIComponent(head||'')+'&s='+encodeURIComponent(sub||'');
  IN.classList.add('walling');IN.appendChild(f);f.addEventListener('load',()=>{try{f.contentWindow.focus()}catch(e){}});
  const t0=performance.now();while(!wallOk&&performance.now()-t0<5000)await wait(50);
  if(wallOk){const t1=performance.now();while(!ENDONLY.skip&&!ENDONLY.done&&performance.now()-t1<20000)await wait(40);
   ENDONLY=null;IN.style.transition='opacity .5s';IN.style.opacity=0;await wait(500);hideIntro();IN.style.opacity='';IN.style.transition='';document.body.classList.remove('endonly');return}
  unmountWall()}resetMine();reset(Math.floor(Math.random()*1e9));
 setLive($('#ititle'),head);setLive($('#isub'),sub);setLive($('#ipress'),' ');decode($('#ititle'),700);decode($('#isub'),900);$('#iresume').hidden=true;
 if(!looping){looping=true;requestAnimationFrame(loop)}
 const t0=performance.now();while(performance.now()-t0<1500&&!ENDONLY.skip)await wait(40);
 if(!ENDONLY.skip){phase='idle';start(m);const t1=performance.now();while(!ENDONLY.skip&&performance.now()-t1<9000&&!(phase==='rem'&&remT>1.5))await wait(40)}
 ENDONLY=null;IN.style.transition='opacity .5s';IN.style.opacity=0;await wait(500);hideIntro();IN.style.opacity='';IN.style.transition='';document.body.classList.remove('endonly')}
window.playWorldEnd=playWorldEnd;
/* for testing: jump to the next scene, or end the world a chosen way */
window.__intro={next(){sT0=-1e6},end(m){start(m)}};
/* the game uses the title's decoding letters for the first moment after the warp */
window.decodeText=(el,text,dur=900)=>{setLive(el,text);el.classList.add('lv');decode(el,dur);
 /* always settle into the real words, even if frames were skipped */
 clearTimeout(el._settle);el._settle=setTimeout(()=>{[...el.children].forEach(s=>{if(s.dataset.c!=null&&s.textContent!==s.dataset.c){s.textContent=s.dataset.c}s.classList.remove('gl')})},dur+250)};
window.renderStart=ret=>{S=fresh();showIntro(ret??ATLAS.length>0)};
if(document.fonts)document.fonts.ready.then(()=>{if(on)measure()});
})();
