/* Find cards, lucky charms, villagers, the Oracle's eye and the reward in glyph light (art bible; Dec 16).
   Each picture is a small story from the approved art lab. Like js/15b-boss-glyph.js, this takes over the old
   text pictures without editing js/15-raid.js or js/08-ui.js: a canvas goes into the old <pre>, and its data attribute
   is renamed so the old ticker leaves it alone. Palette: 0 era grey, 1 kind colour, 2 fire, 3 water, 4 pale, 5 dim,
   6 white, 7 red, 8 dark, 9 deep kind colour, 10 near-black cut-out. */
(function(){
const F=Math.floor,R=Math.round,TAU=Math.PI*2;const hr=(x,y,s)=>GART.hr(x,y,s);
const FIND={
 person:['#f1c27a',(a,t)=>{/* one figure lifts a torch; the light spreads through the crowd */
   const W=a.W,H=a.H,g=H-2,cx=F(W/2),fl=Math.sin(t*9)>0;
   a.rect(cx-3,g-1,cx+3,g,'█',10);a.pt(cx-4,g,'▟',10);a.pt(cx+4,g,'▙',10);
   a.pt(cx,g-5,'▄',0);a.rect(cx-1,g-4,cx+1,g-2,'█',0);a.pt(cx+2,g-4,'▀',0);a.pt(cx+2,g-5,'│',0);a.pt(cx+2,g-6,fl?'▲':'█',2);a.pt(cx+2,g-7,fl?'·':'∙',2);a.halo(cx+2,g-6,3.4,2,.9);
   const wave=(t*.5)%1;for(let i=0;i<F(W/3);i++){const side=i%2?1:-1,d=3+F(i/2)*3;const x=cx+side*(d+3);if(x<1||x>W-2)continue;const lit=wave*W*.55>d;a.pt(x,g,'█',lit?0:10);a.pt(x,g-1,'▄',lit?1:9);if(lit&&hr(i,F(t*2),3)>.5)a.pt(x,g-2,'·',1)}
   for(let x=0;x<W;x++)a.pe(x,g+1,'▀',5);a.lab(cx+2,g-7,W-2,0,'LISTENING '+F(wave*240))}],
 place:['#7fe0d4',(a,t)=>{/* sunrise behind a ring of T-shaped stone pillars, long shadows */
   const W=a.W,H=a.H,g=H-2,cx=F(W/2);const sr=Math.min(1,(t*.05)%1.2),sy=g-R(sr*3);
   for(let y=-2;y<=2;y++)for(let x=-4;x<=4;x++)if((x/2)**2+y*y<=4&&sy+y<g)a.pt(cx+x,sy+y,'█',6);a.halo(cx,sy,4,1,.7);
   for(let y=1;y<g-1;y++)for(let x=0;x<W;x++)if(hr(x,y,4)>.93)a.pe(x,y,'·',5);
   [[-.36,3,5],[-.2,4,0],[.2,4,0],[.36,3,5],[-.06,5,0],[.06,5,0]].forEach(([o,h,c])=>{const x=R(cx+o*W);for(let y=g-h+1;y<=g;y++)a.pt(x,y,'█',c===5?10:0);a.tx(x-1,g-h,'▀█▀',c===5?10:0);
     const sh=R((x-cx)*.6);for(let k=1;k<=Math.abs(sh);k++)a.pt(x+Math.sign(sh)*k,g+1,'▁',5)});
   for(let x=0;x<W;x++)if(a.at(x,g+1)===' ')a.pt(x,g+1,hr(x,1,3)>.5?'▓':'▒',10);a.lab(R(cx-.2*W),g-4,1,0,'11,600 YEARS OLD')}],
 invention:['#e9d24a',(a,t)=>{/* a water wheel turns beside a mill; the window glows */
   const W=a.W,H=a.H,g=H-1,cy=F(H*.5),wx=F(W*.4),R0=Math.min(3.6,(H-3)/2),an=t*1.2;
   for(let k=0;k<6;k++){const q=an+k/6*TAU,c=Math.cos(q),sn=Math.sin(q),ch=Math.abs(c)>.85?'─':Math.abs(sn)>.85?'│':c*sn>0?'╲':'╱';for(let r=1;r<R0;r+=.5)a.pt(wx+c*r*2,cy+sn*r,ch,0)}
   for(let k=0;k<20;k++){const q=an+k/20*TAU;a.pt(wx+Math.cos(q)*R0*2,cy+Math.sin(q)*R0,k%2?'▓':'█',k%2?0:1)}a.pt(wx,cy,'█',6);
   const ch0=wx-F(R0*2)-1;for(let x=0;x<ch0;x++)a.pt(x,cy-F(R0)-1,'▄',10);for(let y=cy-F(R0);y<g;y++)if(((y+F(t*8))%3))a.pe(ch0+(y%2),y,'│',3);
   const mx=wx+F(R0*2)+3,mw=Math.max(5,W-mx-2);for(let y=cy-2;y<g;y++)for(let x=mx;x<mx+mw;x++)a.pt(x,y,'█',10);a.tx(mx-1,cy-3,'▟'+'█'.repeat(mw)+'▙',10);
   a.pt(mx+F(mw/2),cy,Math.sin(t*3)>-.5?'█':'▓',1);a.halo(mx+F(mw/2),cy,2,1,.6);
   for(let x=0;x<W;x++)a.pe(x,g,Math.sin(x*.6-t*4)>0?'~':'─',3);a.lab(wx,cy-F(R0),wx+4,0,'TURNS '+F(an/TAU))}],
 relic:['#cfd8ff',(a,t)=>{/* a carved tablet whose marks light up one by one, as if read */
   const W=a.W,H=a.H,g=H-1,cx=F(W/2),tw=Math.max(4,F(W*.16)),top=1,bot=g-3,cyc=(t*.15)%1;
   for(let i=0;i<14;i++){const x=cx+(hr(i,1,5)-.5)*W*.7,y=((hr(i,2,5)*H-t*.6)%H+H)%H;a.pe(x,y,'·',5)}
   for(let y=top;y<=bot;y++)for(let x=cx-tw;x<=cx+tw;x++){const e=x===cx-tw||x===cx+tw||y===top||y===bot;a.pt(x,y,e?'█':'▓',e?0:10)}
   const tot=(bot-top-1)*F((tw*2-1)/2);let n=0;for(let y=top+1;y<bot;y++)for(let x=cx-tw+1;x<cx+tw;x+=2){const on=n<cyc*1.3*tot;a.pt(x,y,'╦╩╬═║╠╣'[F(hr(x,y,7)*7)],on?6:5);n++}
   a.halo(cx,F((top+bot)/2),tw*1.2,1,.25+cyc*.5);a.rect(cx-tw-2,bot+1,cx+tw+2,bot+1,'▀',10);a.rect(cx-tw-1,bot+2,cx+tw+1,g,'█',10);
   a.lab(cx+tw,top+1,W-2,0,'READ '+F(Math.min(1,cyc*1.3)*100)+'%')}],
 ruin:['#b9a6ff',(a,t)=>{/* broken columns under a big moon; dust drifts in its light */
   const W=a.W,H=a.H,g=H-1,mx=F(W*.68),my=F(H*.32),mr=Math.max(2,H*.24);
   for(let y=F(my-mr);y<=my+mr;y++)for(let x=F(mx-mr*2);x<=mx+mr*2;x++){const dx=(x-mx)/2/mr,dy=(y-my)/mr,d=dx*dx+dy*dy;if(d>1)continue;const v=Math.sqrt(1-d)*.6+.4-(hr(F(x/2),y,3)>.8?.3:0);a.pt(x,y,v>.8?'█':v>.6?'▓':'▒',v>.75?6:1)}a.halo(mx,my,mr*1.8,1,.5);
   [[.12,.7],[.26,.45],[.4,.85],[.54,.3],[.82,.55]].forEach(([vx,h],i)=>{const x=F(W*vx),top=g-F((H-2)*h);for(let y=top;y<g;y++){a.pt(x,y,'█',10);a.pt(x+1,y,'▌',10)}a.pt(x,top-1,hr(i,1,2)>.5?'▟':'▄',10)});
   a.tx(F(W*.26)-1,g-F((H-2)*.45)-1,'▀▀▀▀▀▀▀▀',10);for(let x=0;x<W;x++)a.pt(x,g,hr(x,2,2)>.6?'▄':'▂',10);
   for(let i=0;i<12;i++){const ph=(t*.08+hr(i,1,9))%1;a.pe(mx-mr*2.4+ph*mr*3,my+mr*.4+Math.sin(t+i)*mr*.8,'·',5)}a.lab(F(W*.4),g-F((H-2)*.85),1,0,'STILL STANDING')}],
 prophecy:['#ff7ad9',(a,t)=>{/* a comet crosses the night; someone on a hill points up */
   const W=a.W,H=a.H,g=H-1,ph=(t*.09)%1,cx=W*(1.1-ph*1.3),cy=1+ph*H*.35;
   for(let i=0;i<F(W*.6);i++)a.pe(hr(i,1,4)*W,hr(i,2,4)*(H-3),Math.sin(t*2+i)>.85?'∙':'·',5);
   for(let j=0;j<W*.4;j++){const x=cx+j*1.4,y=cy-j*.22;const v=1-j/(W*.4);a.pe(x,y,v>.7?'═':v>.4?'─':'·',v>.6?1:v>.3?9:5)}a.pt(cx,cy,'█',6);a.halo(cx,cy,2.4,1,.8);
   const hx=F(W*.25);for(let x=0;x<W;x++){const h=Math.max(0,2.4-Math.abs(x-hx)*.16);for(let y=0;y<=h;y++)a.pt(x,g-y,'█',10)}
   a.pt(hx,g-4,'▄',10);a.pt(hx,g-3,'█',10);a.pt(hx+1,g-4,'╱',10);a.pt(hx+2,g-5,'╱',10);a.lab(R(cx),R(cy),W-2,H-3,'A SIGN IN THE SKY')}],
 custom:['#ff8a3d',(a,t)=>{/* people sit in a ring around a fire; they do it every year */
   const W=a.W,H=a.H,g=H-1,cx=F(W/2),fy=g-2;
   for(let i=0;i<14;i++){const ph=(t*.7+hr(i,1,3))%1;a.pe(cx+(hr(i,2,3)-.5)*3+Math.sin(t*3+i)*ph,fy-1-ph*(H-3),ph<.3?'∙':'·',ph<.4?2:5)}
   a.pt(cx,fy,Math.sin(t*11)>0?'▲':'█',6);a.pt(cx-1,fy,'▲',2);a.pt(cx+1,fy,'▲',2);a.tx(cx-1,fy+1,'▀▀▀',10);a.halo(cx,fy,4.5,2,1);
   for(let i=0;i<8;i++){const an=i/8*TAU,x=cx+Math.cos(an)*W*.3,y=fy+Math.sin(an)*1.6;if(y<fy-.5&&Math.abs(Math.cos(an))<.4)continue;a.pt(x,y,'▄',Math.sin(an)>0?10:0);a.pt(x,y+1,'█',10)}
   for(let x=0;x<W;x++)a.pe(x,g,'▁',5);a.lab(cx,fy-2,W-2,0,'EVERY YEAR, SINCE ALWAYS')}],
 charm:['#ffd28a',(a,t)=>{/* a coin spins and catches the light */
   const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2)-.5,r=Math.max(2,H*.36),s=Math.abs(Math.cos(t*2.2)),face=Math.cos(t*2.2)>0;
   for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2*s)-1;x<=cx+r*2*s+1;x++){const dx=(x-cx)/Math.max(.5,r*2*s),dy=(y-cy)/r,d=dx*dx+dy*dy;if(d>1)continue;const e=d>.7;a.pt(x,y,e?'█':face?((x+y)%3?'▓':'▒'):'▒',e?1:face?0:9)}
   const gl=(t*.6)%1;if(gl<.2)a.halo(cx+(gl*10-1)*r,cy-r*.4,2,6,.9);a.halo(cx,cy,r*1.6,1,.35);
   for(let x=0;x<W;x++)a.pe(x,H-1,'▁',5);a.lab(cx,F(cy-r),W-2,0,'LUCK')}],
 filler:['#a9a69c',(a,t)=>{/* villagers who joined in: three figures, one lantern between them */
   const W=a.W,H=a.H,g=H-1,cx=F(W/2);const lx=cx+1,ly=g-3;a.pt(lx,ly,'█',6);a.halo(lx,ly,3,1,.8+Math.sin(t*5)*.1);
   [-4,0,4].forEach((dx,i)=>{const x=cx+dx;a.pt(x,g-4,'▄',10);a.pt(x,g-3,'█',10);a.pt(x,g-2,'█',10);a.pt(x,g-1,i%2?'▌':'▐',10)});
   for(let x=0;x<W;x++)a.pt(x,g,'▀',10)}]};
window.FINDG=FIND;
/* solid cut-outs catch the light on their top edge, as in the fight art */
function rim(a){const W=a.W,H=a.H,C=a.C,lit=u=>u===1||u===6||u===2;const E=[];for(let y=1;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(C[i]!==10)continue;const up=C[i-W];if(up!==10)E.push([i,lit(up)?1:9])}for(const[i,c]of E)C[i]=c}

function mountCard(el){const k=el.dataset.cart;const f=FIND[k]||FIND.relic;el.removeAttribute('data-cart');el.dataset.gcart=k;el.classList.add('glyph');el.textContent='';
  const cv=document.createElement('canvas');cv.className='fgl';el.appendChild(cv);const card=el.closest('.pcard')||el;const small=card.classList.contains('sm')||card.closest('.slots');
  const FM=window.FINDMOTIF,nm=(card.querySelector('.pn')||{}).textContent||'',mo=FM&&k!=='charm'&&k!=='filler'?FM.motifOf(nm):null,rr=(card.className.match(/r-(rare|epic|legendary)/)||[])[1],gd=FM&&rr?FM.GROUND[rr]:null;
  GART.mount(cv,{era:f[0],fs:10,pad:3,bloom:rr==='legendary'?.8:.6,labels:a=>!mo&&!small&&a.w>=170,rows:a=>Math.max(4,F(((el.clientHeight||90)-6)/a.lh)),draw:(a,t)=>{if(gd)gd(a,t);if(mo)FM.M[mo](a,t);else f[1](a,t);rim(a)},speed:()=>card.matches(':hover')?1.5:1})}
function mountOracle(el){el.removeAttribute('data-oart');el.dataset.goart='1';el.classList.add('glyph');el.textContent='';const cv=document.createElement('canvas');cv.className='ogl';el.appendChild(cv);
  const col=getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||'#7fe0d4';
  GART.mount(cv,{era:col,rows:7,fs:10,pad:4,bloom:.6,labels:false,draw:(a,t)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2-.5,blink=(t*.25)%1>.96;
   for(let k=0;k<3;k++){const r=((t*.6+k/3)%1)*W*.45;for(let q=0;q<TAU;q+=.05)a.pe(cx+Math.cos(q)*r,cy+Math.sin(q)*r*.42,r<W*.3?':':'·',5)}
   const ew=Math.min(W*.3,H*3.2),eh=blink?.3:H*.42,RP=' .:-=+*#%@';
   for(let x=-ew;x<=ew;x+=.5){const lim=eh*(1-(x/ew)**2);a.pt(cx+x,cy-lim,x*x<ew*ew*.9?'▄':'·',0);a.pt(cx+x,cy+lim,x*x<ew*ew*.9?'▀':'·',0)}
   if(!blink){const lx=Math.sin(t*.7)*ew*.25,ir=Math.max(1.2,H*.3);for(let y=-ir;y<=ir;y++)for(let x=-ir*2.2;x<=ir*2.2;x++){const d=Math.hypot(x/2.2,y)/ir;if(d>1)continue;const lim=eh*(1-((lx+x)/ew)**2);if(Math.abs(y)>=lim-.2)continue;const v=d<.3?.2:1-d*.7;a.pt(cx+lx+x,cy+y,d<.3?'█':RP[Math.max(2,Math.min(9,Math.floor(v*10)))],d<.3?10:v>.6?6:1)}a.halo(cx+lx,cy,ir*1.8,1,.5)}}})}
function scan(){document.querySelectorAll('pre[data-cart]').forEach(mountCard);document.querySelectorAll('pre[data-oart]').forEach(mountOracle)}
new MutationObserver(ms=>{if(ms.some(m=>m.addedNodes.length))scan()}).observe(document.body,{childList:true,subtree:true});scan();

/* the reward overlay draws text art in one colour: two cards fall face down, spin and land on a lit plinth */
if(typeof rewardArt==='function'){const RW=34,RH=10;window.rewardArt=function(t){const g=Array.from({length:RH},()=>Array(RW).fill(' '));
  const pt=(x,y,c)=>{x=R(x);y=R(y);if(x>=0&&x<RW&&y>=0&&y<RH)g[y][x]=c},pe=(x,y,c)=>{x=R(x);y=R(y);if(x>=0&&x<RW&&y>=0&&y<RH&&g[y][x]===' ')g[y][x]=c};
  const cx=RW/2,pl=RH-2,cyc=(t*.28)%1,fall=Math.min(1,t/.9),land=t>.9;
  for(let x=F(cx-RW*.34);x<=cx+RW*.34;x++){pt(x,pl,'▄');pt(x,pl+1,'▀')}
  if(land){const b=Math.min(1,(t-.9)/.5);for(let i=0;i<18;i++){const q=Math.PI+i/17*Math.PI+Math.sin(t*.5)*.05,len=b*RW*.42*(.6+hr(i,F(t*2),5)*.4);for(let r=4;r<len;r+=1.2)pe(cx+Math.cos(q)*r*1.7,pl-.5+Math.sin(q)*r*.5,r>len-2?'·':':')}}
  [-1,1].forEach((s,i)=>{const hx=cx+s*RW*.16,top=R(-6+(pl-6+6)*(1-Math.pow(1-fall,3))),sp=land?Math.cos(t*.9+i*1.3):Math.cos(t*6+i),hw=Math.max(.5,Math.abs(sp)*3.5),face=sp>0;
   const x0=R(hx-hw),x1=R(hx+hw);for(let y=top;y<top+6;y++)for(let x=x0;x<=x1;x++){const L=x===x0,Rt=x===x1,T=y===top,B=y===top+5;pt(x,y,T?(L?'┌':Rt?'┐':'─'):B?(L?'└':Rt?'┘':'─'):(L||Rt)?'│':face?((x+y)%2?' ':'·'):((x-y)%3?' ':'╱'))}
   if(face&&hw>2)pt(R(hx),top+2,'?');if(land)pt(R(hx),top+3,'·')});
  return g.map(r=>r.join('')).join('\n')}}
})();
/* the Oracle's eye as text, for the overlay's opening (it draws text): thin lids and a density-glyph iris,
   the same eye as the glyph Oracle card; shut=2 closed, 1 half open, 0 open */
window.oracleArt=function(t,shut){const W=30,H=7,cx=14.5,cy=3,RAMP=' .:-=+*#%@',g=Array.from({length:H},()=>Array(W).fill(' '));
 const open=shut===2?0:shut===1?.45:1,lid=x=>Math.sqrt(Math.max(0,1-Math.pow((x-cx)/13.5,2)));
 for(let x=1;x<W-1;x++){const h=lid(x)*2.6*open;const yt=Math.round(cy-h),yb=Math.round(cy+h);if(yt>=0)g[yt][x]=open?'▄':'▄';if(yb<H&&open)g[yb][x]='▀'}
 if(open>0){const lx=Math.sin(t*.7)*2.2;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-cx-lx)/2.1,(y-cy))/(2.7*open);if(d<1&&g[y][x]===' '){const v=1-d;g[y][x]=d<.28?'@':RAMP[Math.max(1,Math.min(9,Math.floor(v*10)))]}}}
 return g.map(r=>r.join('')).join('\n')};
