/* End-of-run postcards in the glyph-light style (art bible, Dec 16). Takes over the old <pre> postcards of
   js/21b-epilogue.js: same captions, same dots and clicks, the pictures are drawn with GART (js/07i-glyph-cards.js).
   Each postcard has one hero light made of density glyphs, dark cut-outs with lit edges, and plain labels. */
(function(){
if(!window.GART)return;
const F=Math.floor,R=Math.round,TAU=Math.PI*2,RAMP=' .:-=+*#%@',CUT=10;
const hr=(a,b,c)=>{let h=(a*374761393+b*668265263+c*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
function glow(a,cx,cy,r,k=1,asp=2.2,col=1){for(let y=F(cy-r);y<=cy+r+1;y++)for(let x=F(cx-r*asp);x<=cx+r*asp+1;x++){const d=Math.hypot((x-cx)/asp,y-cy)/r;if(d>=1)continue;const v=Math.pow(1-d,1.4)*k;if(v<.1)continue;a.pe(x,y,RAMP[Math.min(9,Math.max(1,F(v*10)))],v>.72?6:v>.3?col:5)}}
function disc(a,cx,cy,r,k=1,col=1){for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2.2);x<=cx+r*2.2;x++){const dx=(x-cx)/2.2/r,dy=(y-cy)/r,d=dx*dx+dy*dy;if(d>1)continue;const v=(.5+Math.sqrt(1-d)*.5)*k;a.pt(x,y,RAMP[Math.min(9,Math.max(3,F(v*10)))],v>.8?6:col)}glow(a,cx,cy,r*1.9,.6*k,2.2,col)}
const stars=(a,n,y1,s=3)=>{for(let i=0;i<n;i++)a.pe(hr(i,1,s)*a.W,hr(i,2,s)*y1,Math.sin(performance.now()/700+i)>.85?'∙':'·',5)};
const ground=(a,g)=>{for(let y=g;y<a.H;y++)for(let x=0;x<a.W;x++)a.pt(x,y,y===g?'▄':'█',CUT)};
const rows=(a,x,y,L,c=CUT)=>L.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')a.pt(x+i,y+j,r[i],c)});
function town(a,g,seed,hmax,lit){for(let x=0;x<a.W;){const w=3+F(hr(x,seed,1)*5),h=2+F(hr(x,seed,2)*hmax);for(let y=g-h;y<g;y++)for(let i=0;i<w;i++){const win=i>0&&i<w-1&&(y-g)%2===0&&hr(x+i,y,seed)<lit;win?a.pt(x+i,y,'■',hr(x+i,y,9)>.5?2:1):a.pt(x+i,y,y===g-h?'▄':'█',CUT)}x+=w+(hr(x,seed,3)>.7?1:0)}}
function trees(a,g,n,seed=5){for(let i=0;i<n;i++){const x=F(hr(i,1,seed)*a.W),h=F(a.H*.2+hr(i,2,seed)*a.H*.3);for(let y=g-h;y<g;y++)a.pt(x,y,'│',5);rows(a,x-2,g-h-1,[' ▄▄▄ ','█████'])}}
function limb(a,depth,lights=0,col=3){const W=a.W,H=a.H,cx=W/2,r=W*.9,cy=H-1-depth+r/2.4;for(let x=0;x<W;x++){const dx=(x-cx)/2.4,top=F(cy-Math.sqrt(Math.max(0,r*r/5.76-dx*dx)));for(let y=Math.max(0,top);y<H;y++){a.pt(x,y,y===top?'▄':'█',CUT);if(lights&&y>top&&hr(x,y,5)>1-lights)a.pt(x,y,'·',2)}if(top-1>=0)a.pe(x,top-1,'▁',col)}}
function swarm(a,cx,cy,r,t,n,c=1){for(let i=0;i<n;i++){const an=i/n*TAU+t*.15;a.pt(cx+Math.cos(an)*r*2.3,cy+Math.sin(an)*r*.55,'■',Math.sin(an)>0?c:5)}}
function galaxy(a,t,n,lit){const cx=a.W/2,cy=a.H/2;for(let i=0;i<n;i++){const r=hr(i,1,3)*a.H*.5,an=hr(i,2,3)*TAU+r*.3+t*.04;a.pe(cx+Math.cos(an)*r*2.4,cy+Math.sin(an)*r,hr(i,4,3)<lit?'∙':'·',hr(i,4,3)<lit?1:5)}glow(a,cx,cy,a.H*.22,1,2.4,6)}
function rim(a){/* cut-outs catch the light on their top edge */for(let y=1;y<a.H;y++)for(let x=0;x<a.W;x++){const i=y*a.W+x;if(a.C[i]===CUT&&a.G[i-a.W]===' ')a.C[i]=9}}
const L=(a,ax,ay,lx,ly,s)=>{if(a.W>=60)a.lab(R(ax),R(ay),R(lx),R(ly),s)};

const P={
 stars:[
  (a,t)=>{galaxy(a,t,320,.35);L(a,a.W/2,a.H/2,a.W-3,1,'EVERY BRIGHT POINT · A WORLD WITH PEOPLE')},
  (a,t)=>{stars(a,40,a.H);limb(a,F(a.H*.5),.2);for(let i=0;i<3;i++){const ph=(t*.15+i/3)%1;a.pt(a.W*(.2+ph*.6),a.H*.35-ph*a.H*.3,'■',6)}L(a,a.W*.5,a.H*.7,a.W-3,1,'CITY LIGHTS ON THE NIGHT SIDE')},
  (a,t)=>{const cx=a.W/2,cy=a.H/2;stars(a,30,a.H);disc(a,cx,cy,Math.max(2,a.H*.22),1,2);swarm(a,cx,cy,a.H*.42,t,46,6);L(a,cx+a.H*.9,cy,a.W-3,1,'THE OLD SUN · WRAPPED IN MIRRORS')}],
 garden:[
  (a,t)=>{const g=a.H-1;glow(a,a.W*.5,-1,a.H*.6,.8,3,4);ground(a,g);trees(a,g,F(a.W/4));town(a,g,7,2,.4);L(a,a.W*.5,a.H*.3,a.W-3,0,'FORESTS BETWEEN SMALL CITIES')},
  (a,t)=>{const cx=a.W/2,cy=a.H/2;stars(a,30,a.H);disc(a,cx,cy,Math.max(2,a.H*.3),1,2);swarm(a,cx,cy,a.H*.45,t,20,4);for(let i=0;i<8;i++){const ph=(t*.2+i/8)%1;a.pe(cx+Math.cos(i)*ph*a.W*.4,cy+Math.sin(i)*ph*a.H*.4,'·',2)}L(a,cx,cy,a.W-3,0,'THE SUN, KEPT YOUNG')},
  (a,t)=>{const g=a.H-1;stars(a,30,g-3);disc(a,a.W*.8,F(a.H*.25),Math.max(1.5,a.H*.12),.9,7);ground(a,g);trees(a,g,F(a.W/12*(1+Math.sin(t*.2))),9);rows(a,F(a.W*.25),g-4,[' ▄▄▄▄▄ ','█▀ ▄ ▀█','▀▄▄▀▄▄▀']);L(a,a.W*.25,g-4,3,0,'EARTH\'S GARDENS ON A NEW WORLD')}],
 machines:[
  (a,t)=>{galaxy(a,t,260,.15);const P=[];for(let i=0;i<10;i++){const r=hr(i,1,7)*a.H*.45,an=hr(i,2,7)*TAU;P.push([a.W/2+Math.cos(an)*r*2.4,a.H/2+Math.sin(an)*r])}for(let i=1;i<P.length;i++){const[x1,y1]=P[i],[x2,y2]=P[i-1];const s=(t*.3+i*.1)%1;a.pe(x1+(x2-x1)*s,y1+(y2-y1)*s,'∙',1)}L(a,a.W/2,a.H/2,a.W-3,0,'EVERY LINE A THOUGHT BETWEEN SUNS')},
  (a,t)=>{const cx=a.W/2,cy=a.H/2;stars(a,30,a.H);disc(a,cx,cy,Math.max(2,a.H*.18),.7,2);for(let k=0;k<3;k++)swarm(a,cx,cy,a.H*(.3+k*.08),t*(1+k*.3),40+k*10,1);L(a,cx,cy-a.H*.45,a.W-3,0,'LAYER AFTER LAYER OF THINKING MACHINES')},
  (a,t)=>{const g=a.H-1;stars(a,30,a.H*.4);glow(a,a.W*.5,a.H*.25,a.H*.3,.9,2.4,1);ground(a,g);town(a,g,5,F(a.H*.4),.5);L(a,a.W*.5,a.H*.25,a.W-3,0,'LIFE GOES ON · THE MACHINES HUM')}],
 after:[
  (a,t)=>{const g=a.H-1;glow(a,a.W*.5,-1,a.H*.5,.7,3,4);ground(a,g);town(a,g,3,F(a.H*.45),0);trees(a,g,F(a.W/6),4);const x=F((t*1.5)%(a.W+8))-4;rows(a,x,g-3,['  ▄ ','▄██▀','▐ ▐ ']);L(a,x,g-3,3,0,'DEER WALK WHERE THE TRAFFIC WAS')},
  (a,t)=>{stars(a,40,a.H);limb(a,F(a.H*.5),0,4);L(a,a.W*.5,a.H*.7,a.W-3,1,'NO LIGHTS AT NIGHT · GREEN AND QUIET')},
  (a,t)=>{const k=(t*.05)%1,cx=a.W*.4,cy=a.H/2;stars(a,30,a.H);disc(a,cx,cy,Math.max(2,a.H*(.25+k*.25)),1,7);a.pt(F(a.W*.82-k*a.W*.2),F(cy),'■',3);L(a,a.W*.82-k*a.W*.2,cy,a.W-3,0,'THE SUN SWELLS · EARTH IS SWALLOWED')}],
 united:[
  (a,t)=>{const g=a.H-1;stars(a,40,g-3);ground(a,g);for(let i=0;i<F(a.W/3);i++){const x=F(i*3+1);a.pt(x,g-1,'█',CUT);a.pt(x,g-2,'▄',CUT);if(Math.sin(t*2+i)>-.2)a.pt(x,g-3,'∙',2)}glow(a,a.W/2,g-3,a.H*.3,.6,3,2);L(a,a.W/2,g-3,a.W-3,0,'LIGHTS HELD UP ON EVERY WORLD')},
  (a,t)=>{stars(a,40,a.H);for(let i=0;i<5;i++)glow(a,a.W*(.15+i*.18),a.H*(.3+(i%2)*.35),Math.max(1.5,a.H*.08),.9,2.2,[1,2,3,4,6][i]);L(a,a.W*.5,a.H*.3,a.W-3,0,'OTHERS ANSWER FROM THE DARK')},
  (a,t)=>{const cx=a.W*.3,cy=a.H/2;stars(a,30,a.H);disc(a,cx,cy,Math.max(2,a.H*.22),1,2);for(let i=0;i<5;i++){const ty=a.H*(.15+i*.17);for(let x=cx+5;x<a.W*.85;x++)if((x+F(t*10)+i)%4===0)a.pe(x,cy+(ty-cy)*(x-cx)/(a.W*.55),'·',1);a.pt(F(a.W*.88),F(ty),'■',[1,2,3,4,6][i])}L(a,a.W*.88,a.H*.15,a.W-3,0,'LIGHT SHARED OUT FAIRLY')}]};

window.epiCardHtml=function(){const C=EPI_CARDS[epiKind()];if(!C)return'';
 return `<div class="epi-card" id="epiCard"><canvas id="epiArt" class="epi-glyph" aria-hidden="true"></canvas><div class="epi-cap"><b id="epiT">${esc(C[0][0])}</b> <span id="epiD">${esc(C[0][1])}</span></div><div class="epi-dots" role="group" aria-label="Pictures of this world">${C.map((c,i)=>`<button class="${i?'':'on'}" data-epi="${i}" aria-label="${esc(c[0])}"></button>`).join('')}</div></div>`};
window.epiMeasure=function(){};
window.epiDraw=function(){};
let FL=0;
window.epiStart=function(){const cv=$('#epiArt');if(!cv||cv.tagName!=='CANVAS')return;EPI.i=0;EPI.hold=false;EPI.flip=performance.now();const kind=epiKind(),set=P[kind]||P.after;
 const col=getComputedStyle(document.getElementById('fin')||document.body).getPropertyValue('--fa').trim()||'#7fe0d4';
 GART.mount(cv,{era:col,fs:12,pad:4,bloom:.7,rows:innerWidth<600?12:17,labels:a=>a.W>=60,draw:(a,t)=>{const k=EPI.i%set.length;if(k!==FL){FL=k}set[k](a,t);rim(a)},speed:()=>1});
 if(RM)return;clearInterval(window.__epiT);window.__epiT=setInterval(()=>{if(!document.body.contains(cv)){clearInterval(window.__epiT);return}if(!EPI.hold&&performance.now()-EPI.flip>7000)epiShow(EPI.i+1)},500)};
/* the full-screen picture behind the ending's words: the first postcard of that future, large and dim */
const _show=window.showFinale;
if(_show){window.showFinale=function(kind,html){_show(kind,html);try{const fin=document.getElementById('fin');const old=document.getElementById('fcv');if(old)old.parentNode.removeChild(old);const cv=document.createElement('canvas');cv.id='fcv';cv.setAttribute('aria-hidden','true');fin.insertBefore(cv,fin.firstChild);
  const k=String(kind).replace('-q',''),set=k==='death'?P.after:(P[k]||P.stars),pic=set[0],col=(typeof FCOL!=='undefined'&&FCOL[k])||'#e8e6df';
  GART.mount(cv,{era:col,fs:13,pad:0,bloom:.6,rows:Math.max(20,Math.floor(innerHeight/15)),labels:()=>false,draw:(a,t)=>{pic(a,t);rim(a)},speed:()=>RM?0:.6})}catch(e){}}}
window.finDraw=function(){};window.finMeasure=function(){};
})();
