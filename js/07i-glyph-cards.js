/* Glyph-light card art (art bible, Dec 16): small canvases that draw a character grid in the wallpaper style:
   near-black ground, haze in the card's own colour, quarter-size bloom and crisp HUD labels with leader lines.
   Ported from the approved art lab (art-lab/lab.js). One shared loop at ~14 fps draws only cards that are on screen.
   GART.mount(canvas,{era,rows,fs,pad,draw,speed}) -> art;  GART.WAYS[id] = [colour, draw(a,t)]. */
(function(){
const RMQ=matchMedia('(prefers-reduced-motion: reduce)');
const TAU=Math.PI*2,F=Math.floor,R=Math.round;
function hr(x,y,s=1){let h=(x*374761393+y*668265263+s*1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
const rgb=h=>{h=h.replace('#','');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
const rgba=(c,a=1)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
const mix=(a,b,k)=>a.map((v,i)=>R(v+(b[i]-v)*k));
const ARTS=[];
class Art{
  constructor(cv,o){this.cv=cv;this.x=cv.getContext('2d');this.o=o;this.gl=document.createElement('canvas');this.gx=this.gl.getContext('2d');this.t=o.t0??hr(ARTS.length,1,9)*10;ARTS.push(this);this.size()}
  setEra(h){this.era=rgb(h);const g=[110,108,103];this.pal=[rgba(mix(g,this.era,.55)),rgba(this.era),'#ff8a3d','#6fb3ff','#c9c6bd',rgba(mix(g,this.era,.3),.7),'#f4f1ea','#ff4b3a','#3a3936',rgba(mix([4,5,11],this.era,.6)),'#15171e']}
  size(){const o=this.o,w=Math.max(120,this.cv.clientWidth||this.cv.parentNode.clientWidth),fs=o.fs||13;this.fs=fs;this.lh=o.lh||Math.round(fs*1.15);
    this.x.font=fs+'px "Departure Mono",monospace';this.cw=this.x.measureText('M'.repeat(10)).width/10||fs*.6;
    this.W=Math.max(10,F((w-8)/this.cw));this.H=typeof o.rows==='function'?o.rows(this):o.rows;const pad=o.pad??16;
    const h=this.H*this.lh+pad*2,d=Math.min(2,devicePixelRatio||1);this.w=w;this.h=h;this.d=d;this.pad=pad;
    this.cv.width=R(w*d);this.cv.height=R(h*d);this.cv.style.height=h+'px';this.gl.width=Math.max(1,R(w/4));this.gl.height=Math.max(1,R(h/4));
    this.ox=R((w-this.W*this.cw)/2);this.setEra(o.era);this.G=null}
  clear(){const n=this.W*this.H;if(!this.G||this.G.length!==n){this.G=new Array(n);this.C=new Uint8Array(n)}this.G.fill(' ');this.C.fill(0);this.L=[]}
  pt(x,y,ch,c=0){x=R(x);y=R(y);if(x>=0&&x<this.W&&y>=0&&y<this.H){const i=y*this.W+x;this.G[i]=ch;this.C[i]=c}}
  pe(x,y,ch,c=0){x=R(x);y=R(y);if(x>=0&&x<this.W&&y>=0&&y<this.H&&this.G[y*this.W+x]===' ')this.pt(x,y,ch,c)}
  at(x,y){x=R(x);y=R(y);return x>=0&&x<this.W&&y>=0&&y<this.H?this.G[y*this.W+x]:'#'}
  tx(x,y,s,c=0){for(let i=0;i<s.length;i++)if(s[i]!==' ')this.pt(x+i,y,s[i],c)}
  rect(x0,y0,x1,y1,ch,c=0){for(let y=R(y0);y<=y1;y++)for(let x=R(x0);x<=x1;x++)this.pt(x,y,ch,c)}
  /* a soft halo of density characters around a light, only on empty cells */
  halo(cx,cy,r,c=1,k=1){for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2);x<=cx+r*2;x++){const d=Math.hypot((x-cx)/2,y-cy)/r;if(d<1){const v=(1-d)*k;if(v>.15)this.pe(x,y,v>.75?':':v>.45?'·':'.',v>.5?c:5)}}}
  lab(ax,ay,lx,ly,text,col){this.L.push([ax,ay,lx,ly,text,col])}
  frame(dt){const sp=typeof this.o.speed==='function'?this.o.speed(this):1;if(!RMQ.matches)this.t+=dt*sp;this.clear();this.o.draw(this,this.t);this.render()}
  render(){const x=this.x,d=this.d,w=this.w,h=this.h,cw=this.cw,lh=this.lh,oy=this.pad,ox=this.ox,W=this.W,e=this.era;
    x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#04050b';x.fillRect(0,0,w,h);
    const g=x.createRadialGradient(w*.5,h*1.1,0,w*.5,h*1.1,Math.max(w*.7,h*1.3));g.addColorStop(0,rgba(e,.10));g.addColorStop(.6,rgba(e,.025));g.addColorStop(1,rgba(e,0));x.fillStyle=g;x.fillRect(0,0,w,h);
    x.font=this.fs+'px "Departure Mono",monospace';x.textBaseline='top';
    for(let r=0;r<this.H;r++){let s=0;const b=r*W;for(let c=1;c<=W;c++){if(c===W||this.C[b+c]!==this.C[b+s]){const str=this.G.slice(b+s,b+c).join('');if(str.trim()){x.fillStyle=this.pal[this.C[b+s]];x.fillText(str,ox+s*cw,oy+r*lh)}s=c}}}
    if(!RMQ.matches){const gx=this.gx,gw=this.gl.width,gh=this.gl.height;gx.clearRect(0,0,gw,gh);gx.filter='blur(2px)';gx.drawImage(this.cv,0,0,gw,gh);gx.filter='none';
      x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=this.o.bloom??.5;x.drawImage(this.gl,0,0,this.cv.width,this.cv.height);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.setTransform(d,0,0,d,0,0)}
    const lb=typeof this.o.labels==='function'?this.o.labels(this):this.o.labels;if(lb!==false)this.drawLabels(x)}
  cx(c){return this.ox+c*this.cw}cy(r){return this.pad+r*this.lh}
  drawLabels(x){x.font='9px "Departure Mono",monospace';x.textBaseline='middle';
    for(const[ax,ay,lx,ly,t,col]of this.L){const px=this.cx(ax+.5),py=this.cy(ay+.5),qx=this.cx(lx),qy=this.cy(ly+.5);const c=col||'rgba(232,230,223,.75)';
      x.strokeStyle='rgba(232,230,223,.35)';x.lineWidth=1;x.beginPath();x.moveTo(R(px)+.5,R(py)+.5);x.lineTo(R(qx)+.5,R(py)+.5);x.lineTo(R(qx)+.5,R(qy)+.5);x.stroke();
      x.fillStyle='#f4f1ea';x.fillRect(R(px)-1,R(py)-1,3,3);
      const tw=x.measureText(t).width;let left=lx<ax;if(!left&&qx+6+tw>this.w-6)left=true;if(left&&qx-tw-6<6)left=false;const tx0=left?qx-tw-6:qx+6;x.fillStyle='rgba(4,5,11,.75)';x.fillRect(tx0-3,qy-7,tw+6,14);x.fillStyle=c;x.fillText(t,tx0,qy)}}
}

/* ---------- the seven ways to play, each a tiny story that plays out ---------- */
const WAYS={
 kind:['#7fe0d4',(a,t)=>{/* at dusk someone walks the street lighting the lamps, one by one */
   const W=a.W,H=a.H,g=H-2,cyc=(t*.1)%1,px=cyc*(W+6)-3,step=Math.max(6,F(W/5));
   for(let i=0;i<F(W/2);i++)a.pe(hr(i,1,3)*W,hr(i,2,3)*(g-6),'·',5);
   for(let i=0,x=0;x<W;i++){const w=4+F(hr(i,1,7)*4),h=3+F(hr(i,2,7)*3);for(let xx=x;xx<Math.min(W,x+w);xx++){for(let y=g-h;y<g;y++)a.pt(xx,y,'▒',8)}x+=w+1}
   let lit=0;for(let x=2;x<W-1;x+=step){const on=px>x;if(on)lit++;for(let y=g-4;y<g;y++)a.pt(x,y,'│',5);a.pt(x,g-5,'▄',on?6:8);a.pt(x+1,g-5,'▀',8);if(on){a.halo(x,g-4.5,2.6,1,.9);for(let k=-2;k<=2;k++)a.pe(x+k,g,'▁',1)}}
   const p=R(px);a.pt(p,g-3,'▄',0);a.rect(p,g-2,p,g-1,'█',0);a.pt(p+1,g-3,'╱',5);a.pt(p+2,g-4,'•',6);
   for(let x=0;x<W;x++){a.pe(x,g,'▁',5);a.pt(x,g+1,'▓',8)}a.lab(p+2,g-4,1,0,'LAMPS LIT '+lit)}],
 gardener:['#9fe07f',(a,t)=>{/* terraced hill, rain drifts over, crops rise on every step */
   const W=a.W,H=a.H,g=H-2,steps=3,cyc=(t*.1)%1;const sx=F(W*.15);
   for(let y=-1;y<=1;y++)for(let x=-2;x<=2;x++)if(Math.abs(x)/2+Math.abs(y)<1.6)a.pt(sx+x,2+y,'█',6);a.halo(sx,2,2.6,6,.6);
   for(let s=0;s<steps;s++){const x0=F(W*(.1+s*.25)),y=g-s*2;for(let x=x0;x<W;x++){a.pt(x,y,'▀',8);a.pt(x,y+1,'█',8)}
    for(let x=x0+1;x<x0+F(W*.22);x+=2){const gr=Math.min(1,cyc*2.2-s*.25+hr(x,s,3)*.2);if(gr>.15)a.pt(x,y-1,gr>.8?'▲':gr>.45?'┃':'╻',1)}}
   const cx=R(((t*2.5)%(W+14))-7);a.tx(cx-3,1,'░▒▓▓▒░',5);for(let i=0;i<10;i++){const rx=cx-2+F(hr(i,1,5)*5),ry=2+((t*5+hr(i,2,5)*H)%(H-3));a.pe(rx,ry,'╱',3)}
   a.lab(F(W*.62),g-5,W-2,0,'HARVEST '+F(cyc*100)+'%')}],
 peace:['#cfd8ff',(a,t)=>{/* two castles across a river lower their drawbridges until the two sides meet */
   const W=a.W,H=a.H,g=H-3,cyc=(t*.12)%1,tw=Math.max(3,F(W*.16)),L=tw+1,Rr=W-tw-2,half=(Rr-L+1)/2,lo=Math.min(1,cyc/.55),ang=(1-(1-Math.pow(1-lo,2)))*Math.PI/2;
   [[0,tw],[W-tw-1,W-1]].forEach(([x0,x1])=>{for(let y=2;y<=H-1;y++)for(let x=x0;x<=x1;x++)a.pt(x,y,(y===2&&(x-x0)%2)?' ':'█',8);a.pt(F((x0+x1)/2),4,'▒',1)});
   for(let y=g+1;y<H;y++)for(let x=L;x<=Rr;x++)a.pt(x,y,Math.sin(x*.5-t*3+y)>.3?'~':'─',3);
   [[L,1],[Rr,-1]].forEach(([hx,dir])=>{const c=Math.cos(ang),sn=Math.sin(ang);for(let r=0;r<half;r+=.5){const x=hx+dir*c*r,y=g-sn*r*.55;a.pt(x,y,sn>.8?'║':sn>.3?(dir>0?'╱':'╲'):'═',1)}
     const ex=hx+dir*c*(half-1),ey=g-sn*(half-1)*.55;const top=[hx-dir,3];for(let k=1;k<6;k++){const u=k/6;a.pe(top[0]+(ex-top[0])*u,top[1]+(ey-top[1])*u,'·',5)}});
   if(cyc>.6){const m=F((L+Rr)/2),off=Math.max(0,F((.85-cyc)*24));a.pt(m-1-off,g-1,'█',0);a.pt(m-1-off,g-2,'▄',0);a.pt(m+1+off,g-1,'█',0);a.pt(m+1+off,g-2,'▄',0);if(off===0)a.halo(m,g-2,3,1,.7)}
   a.lab(L+1,g,L+2,0,cyc>.55?'OPEN':'LOWERING')}],
 builder:['#e9d24a',(a,t)=>{/* a tower climbs floor by floor under scaffolding and a working crane */
   const W=a.W,H=a.H,g=H-2,cx=F(W*.42),hw=Math.max(2,F(W*.08)),cyc=(t*.08)%1,fl=1+F(cyc*(H-5));
   for(let i=0;i<F(W/2.5);i++){const x=hr(i,1,4)*W;if(Math.abs(x-cx)>hw+2){const h=1+F(hr(i,2,4)*3);for(let y=0;y<h;y++)a.pt(x,g-y,hr(i,y,5)>.7?'▒':'█',8)}}
   for(let y=0;y<fl;y++)for(let x=cx-hw;x<=cx+hw;x++){const top=y>=fl-2;a.pt(x,g-y,top?'┼':(x-cx)%2===0&&y%2===1?(hr(x,y,F(t))>.4?'▄':'▁'):'█',top?5:(x-cx)%2===0&&y%2===1?1:0)}
   const mx=cx+hw+F(W*.25),ty=Math.max(1,g-fl-3);for(let y=ty;y<=g;y++)a.pt(mx,y,'║',5);for(let x=cx-1;x<=mx+2;x++)a.pt(x,ty,'═',5);
   const hk=F((Math.sin(t*1.3)*.5+.5)*Math.max(1,g-fl-ty-1));for(let y=ty+1;y<ty+1+hk;y++)a.pt(cx,y,'│',5);a.tx(cx-1,ty+1+hk,'▀▀▀',1);
   for(let x=0;x<W;x++)a.pt(x,g+1,'▓',8);a.lab(cx+hw,g-fl+1,W-2,H-3,'FLOOR '+fl)}],
 greedy:['#f1c27a',(a,t)=>{/* one gold tower drinks from every small house around it */
   const W=a.W,H=a.H,g=H-2,tx0=F(W*.62),hw=Math.max(2,F(W*.07)),th=H-4;
   for(let y=g-th;y<=g;y++)for(let x=tx0-hw;x<=tx0+hw;x++)a.pt(x,y,(x-tx0)%2===0&&(y%2)?(hr(x,y,F(t*2))>.3?'█':'▓'):'█',(x-tx0)%2===0&&(y%2)?6:1);a.tx(tx0-1,g-th-1,'▄█▄',1);a.halo(tx0,g-th,3,1,.6);
   const hs=[.08,.2,.32,.88];hs.forEach(v=>{const x=F(W*v);a.tx(x-1,g-1,'▄▄▄',5);a.tx(x-1,g,'█▒█',8)});
   for(let i=0;i<10;i++){const src=F(W*hs[i%4]),ph=(t*.4+i/10)%1,x=src+(tx0-src)*ph;a.pt(x,g+1,'•',1)}
   for(let x=0;x<W;x++)if(a.at(x,g+1)===' ')a.pt(x,g+1,'▁',5);a.lab(tx0-hw,g-th+1,1,0,'ONE HAS 90%')}],
 gambler:['#ff8a3d',(a,t)=>{/* a die tumbles, lands, shows a number */
   const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),cyc=(t*.3)%1,roll=cyc<.55,face=roll?1+F(hr(F(t*10),1,3)*6):1+F(hr(F(t*.3),2,3)*6);
   const PIPS={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
   const ox=roll?R(Math.sin(t*9)*2):0,oy=roll?-R(Math.abs(Math.sin(t*7))):0;
   for(let y=-3;y<=3;y++)for(let x=-6;x<=6;x++){const e=Math.abs(y)===3||Math.abs(x)===6;a.pt(cx+x+ox,cy+y+oy,e?'█':'▒',e?0:5)}
   PIPS[face].forEach(([px,py])=>{a.pt(cx+ox+px*3,cy+oy+py*2,'█',6);a.pt(cx+ox+px*3+1,cy+oy+py*2,'█',6)});if(!roll)a.halo(cx,cy,6,1,.5);
   for(let x=0;x<W;x++)a.pt(x,H-1,'▓',8);a.lab(cx-6,cy-3,1,0,roll?'ROLLING':'ROLLED '+face)}],
 watcher:['#b9a6ff',(a,t)=>{/* someone sits on a hill all night; the stars wheel around the pole */
   const W=a.W,H=a.H,px=W*.55,py=1;
   for(let i=0;i<40;i++){const r=1.5+hr(i,1,9)*H*.95,q0=hr(i,2,9)*TAU+t*.15,len=.35+hr(i,3,9)*.6;for(let q=0;q<len;q+=.06){const x=px+Math.cos(q0-q)*r*2,y=py+Math.abs(Math.sin(q0-q))*r*.85;a.pe(x,y,q===0?'•':'·',q===0?6:q<.2?4:5)}}
   a.pt(px,py,'█',6);a.halo(px,py,1.6,6,.8);
   const hx=F(W*.3),g=H-2;for(let x=0;x<W;x++){const h=Math.max(0,3-Math.abs(x-hx)*.18);for(let y=0;y<=h;y++)a.pt(x,g+1-y,'█',8)}
   const fy=g-2;a.pt(hx,fy-1,'▄',0);a.pt(hx,fy,'█',0);a.pt(hx+1,fy,'▄',0);
   a.lab(F(px),py,W-2,H-4,'NIGHTS '+(1000+F(t*3)))}]};

/* ---------- one loop for every mounted card ---------- */
function onScreen(cv){if(!cv.isConnected)return false;const r=cv.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth}
let last=performance.now(),acc=0,running=false;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.2,(now-last)/1000);acc+=dt;last=now;if(acc<1/14)return;
  for(let i=ARTS.length-1;i>=0;i--){const a=ARTS[i];if(!a.cv.isConnected){ARTS.splice(i,1);continue}if(onScreen(a.cv))a.frame(acc)}acc=0}
function start(){if(running)return;running=true;requestAnimationFrame(loop)}
/* a canvas laid out after mounting (a sheet opening, a phone turning) re-measures, so the art never stretches */
const RO=typeof ResizeObserver!=='undefined'?new ResizeObserver(es=>{for(const e of es){if(!e.target.isConnected){RO.unobserve(e.target);continue}const a=e.target._art;if(a&&Math.abs(e.target.clientWidth-a.w)>2){a.size();a.frame(0)}}}):null;
function mount(cv,o){const a=new Art(cv,o);cv._art=a;if(RO)RO.observe(cv);a.frame(0);start();return a}
addEventListener('resize',()=>ARTS.forEach(a=>{if(a.cv.isConnected)a.size()}));
if(document.fonts)document.fonts.ready.then(()=>ARTS.forEach(a=>{if(a.cv.isConnected){a.size();a.frame(0)}}));
window.GART={Art,mount,WAYS,ARTS,hr,step(s){for(const a of ARTS)if(a.cv.isConnected)a.frame(s)}};
})();
