/* Moment films (art bible + Anu, Dec 16): a moment plays as 2-4 shots, like first life: set the scene, go closer,
   then the hook. Glitch cuts between shots, labels that name what you see (at most 3, phone 1-2), a shot ticker
   bottom left. FILM[eventId] = [[shot name, draw(a,t,k,nar)], ...]; k runs 0..1 through the shot.
   Drawn with GA (js/07j-first-life.js). Solid shapes use the cut-out colour and catch light on their edges.
   The films read the world dials (wd) so the art follows the run. */
(function(){
const F=Math.floor,R=Math.round,TAU=Math.PI*2,RAMP=' .:-=+*#%@',CUT='#1a1d26';
const deep=()=>rgbS(mixRgb(ART.era||[200,200,200],[10,11,16],.5));
/* the hero light: density glyphs, white core, era colour around, a soft halo under it; only on empty cells */
function glow(a,cx,cy,r,k=1,asp=2.2,col){for(let y=F(cy-r);y<=cy+r+1;y++)for(let x=F(cx-r*asp);x<=cx+r*asp+1;x++){const d=Math.hypot((x-cx)/asp,y-cy)/r;if(d>=1)continue;
  const v=Math.pow(1-d,1.4)*k+(hr(x,y,F(performance.now()/333))-.5)*.08;if(v<.1)continue;a.pe(x,y,RAMP[Math.min(9,Math.max(1,F(v*10)))],v>.72?6:v>.3?(col??1):5)}
  if(typeof GL!=='undefined')GL.halo(cx+.5,cy+.5,Math.max(1,r*.45),col===2?[255,140,60]:ART.era,.3*k)}
function disc(a,cx,cy,r,k=1,col){for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2.2);x<=cx+r*2.2;x++){const dx=(x-cx)/2.2/r,dy=(y-cy)/r,d=dx*dx+dy*dy;if(d>1)continue;const z=Math.sqrt(1-d),v=(.5+z*.5)*k;a.pt(x,y,RAMP[Math.min(9,Math.max(3,F(v*10)))],v>.8?6:(col??1))}glow(a,cx,cy,r*1.9,.6*k,2.2,col)}
const cut=(a,x,y,ch='█')=>a.pt(x,y,ch,CUT);
function ridge(a,base,amp,seed,t=0,lit=1){const W=a.W,H=a.H;for(let x=0;x<W;x++){const h=base-F(Math.sin(x*.07+seed)*amp*.5+Math.sin(x*.023+seed*2)*amp*.5+amp*.5);for(let y=Math.max(0,h);y<H;y++)cut(a,x,y,y===h?'▄':'█');if(h>=0&&h<H)a.pt(x,h,'▄',lit===1?deep():lit)}}
function stars(a,n,y1,seed=3){for(let i=0;i<n;i++)a.pe(hr(i,1,seed)*a.W,hr(i,2,seed)*y1,Math.sin(performance.now()/700+i)>.85?'∙':'·',5)}
function sea(a,y0,t,c=3){for(let y=y0;y<a.H;y++)for(let x=0;x<a.W;x++){const s=Math.sin(x*.21-t*1.2+y*1.3)+Math.sin(x*.05+t*.4);if(s>1.4)a.pt(x,y,'─',c);else if(s>.8)a.pt(x,y,'-',5)}}
function person(a,x,g,c=CUT){a.pt(x,g-2,'▄',c);a.pt(x,g-1,'█',c);a.pt(x,g,'▌',c)}
function bubbles(a,n,t,x0,x1,y0,y1,c=3){for(let i=0;i<n;i++){const ph=(t*.3+hr(i,1,5))%1;a.pe(x0+hr(i,2,5)*(x1-x0)+Math.sin(t*2+i)*.7,y1-ph*(y1-y0),ph<.5?'o':'°',ph<.3?1:c)}}

const FILM={
 oxygen:[
  ['THE SHALLOWS',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.5);disc(a,W*.72,hz-2,Math.max(1.5,H*.16),1,2);stars(a,F(W*.3),hz-3);
    sea(a,hz+1,t);for(let x=0;x<W;x++)a.pt(x,hz,Math.sin(x*.3+t)>.5?'▁':'_',5);
    for(let i=0;i<F(W/9);i++){const x=F(hr(i,1,7)*W),w=2+F(hr(i,2,7)*3),h=1+F(hr(i,3,7)*2);for(let dx=-w;dx<=w;dx++)for(let y=hz+3-F(h*(1-Math.abs(dx)/(w+1)));y<=hz+3;y++)cut(a,x+dx,y,y===hz+3-F(h*(1-Math.abs(dx)/(w+1)))?'▄':'█')}
    a.lab(F(hr(2,1,7)*a.W),hz+2,4,H-1,nar?'STROMATOLITES':'STROMATOLITES · MATS OF TINY LIFE');if(!nar)a.lab(R(W*.72),hz-2,W-3,0,'THE SUN · FOOD FOR THE MATS')}],
  ['BUBBLES',(a,t,k,nar)=>{const W=a.W,H=a.H;glow(a,W*.5,-1,H*.7,.8,3);for(let y=H-3;y<H;y++)for(let x=0;x<W;x++){const top=H-3+F(Math.sin(x*.4)*.8+.8);if(y>=top)cut(a,x,y,y===top?'▄':'█')}
    for(let x=0;x<W;x++)if(Math.sin(x*.9+t)>.6)a.pt(x,H-3,'▄',4);bubbles(a,F(W*.5),t,0,W,0,H-3);
    a.lab(F(W*.3),F(H*.45),F(W*.3)+5,1,nar?'OXYGEN':'OXYGEN · A WASTE GAS, A POISON TO MOST LIFE');if(!nar)a.lab(F(W*.6),H-3,F(W*.6)+6,H-1,'GREEN SLIME · LIVING ON SUNLIGHT')}],
  ['RUST',(a,t,k,nar)=>{const W=a.W,H=a.H,bands=1+F(k*(H-3));for(let b=0;b<bands;b++){const y=H-1-b,top=b===bands-1;for(let x=0;x<W;x++)a.pt(x,y,b%2?'▒':(hr(x,b,3)>.7?'▓':'█'),b%2?'#24150f':top?2:(hr(x,b,3)>.5?'#7a2e14':'#5a2210'))}
    stars(a,F(W*.2),H-bands-2);glow(a,W*.5,H-bands-1,3,.6,3,2);
    a.lab(F(W*.4),H-2,W-3,1,'OXYGEN '+(F(k*21*10)/10)+'%');if(!nar)a.lab(F(W*.15),H-1,3,1,'IRON RUSTS OUT OF THE SEA, LAYER ON LAYER')}]],
 snow:[
  ['WHITE OUT',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5,r=H*.42,ice=.2+k*.8;stars(a,F(W*.5),H);
    for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2.2);x<=cx+r*2.2;x++){const dx=(x-cx)/2.2/r,dy=(y-cy)/r,d=dx*dx+dy*dy;if(d>1)continue;const lat=Math.abs(dy),iced=lat>1-ice-hr(F(x/2),y,3)*.15;const l=Math.max(0,-dx*.6-dy*.3+Math.sqrt(1-d)*.7);
     a.pt(x,y,iced?RAMP[Math.min(9,3+F(l*7))]:(l>.4?'▒':'░'),iced?(l>.6?6:1):3)}
    glow(a,cx,cy,r*1.3,.35,2.2);a.lab(R(cx),R(cy-r*.8),W-3,0,'ICE FROM POLE TO POLE');if(!nar)a.lab(R(cx),R(cy+r*.2),3,H-1,'ICE COVER '+F(ice*100)+'%')}],
  ['THE ICE',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.55);disc(a,W*.8,hz-3,1.2,.6);for(let y=hz;y<H;y++)for(let x=0;x<W;x++)a.pt(x,y,y===hz?'▄':hr(x,y,4)>.92?'░':'█',y===hz?1:'#2a3340');
    for(let i=0;i<F(W*.8);i++){const x=((hr(i,1,6)*W+t*(14+hr(i,2,6)*10))%W),y=hr(i,3,6)*H;a.pe(x,y,hr(i,4,6)>.6?'─':'·',5)}
    a.lab(F(W*.4),hz,F(W*.4)+4,1,'−50 °C AT THE EQUATOR')}],
  ['UNDER IT',(a,t,k,nar)=>{const W=a.W,H=a.H;for(let y=0;y<2;y++)for(let x=0;x<W;x++)a.pt(x,y,y?'▀':'█','#2a3340');for(let x=0;x<W;x++)if(hr(x,1,2)>.8)a.pt(x,2,'╵',5);
    const vx=F(W*.35),fl=H-1;for(let x=0;x<W;x++)cut(a,x,fl,'▀');for(let y=fl-3;y<fl;y++)for(let x=vx-1-(fl-y);x<=vx+1+(fl-y)-2;x++)cut(a,x,y);glow(a,vx,fl-4,3.2+Math.sin(t*2)*.3,1,2.2,2);
    for(let i=0;i<12;i++){const an=hr(i,1,8)*TAU,rr=2+hr(i,2,8)*4+Math.sin(t+i);a.pe(vx+Math.cos(an)*rr*2,fl-4+Math.sin(an)*rr*.6,'∙',4)}
    a.lab(vx,fl-4,W-3,3,nar?'LIFE HOLDS ON':'LIFE HOLDS ON BY WARM VENTS');if(!nar)a.lab(F(W*.7),1,F(W*.7)+4,3,'ICE · A KILOMETRE THICK')}]],
 cambrian:[
  ['THE REEF',(a,t,k,nar)=>{const W=a.W,H=a.H;glow(a,W*.5,-2,H*.75,.7,3.4);const g=H-1;for(let x=0;x<W;x++)cut(a,x,g,'▀');
    for(let i=0;i<F(W/5);i++){const x=F(hr(i,1,4)*W),h=2+F(hr(i,2,4)*(H*.45)),kind=hr(i,3,4);for(let y=g-h;y<g;y++){cut(a,x,y,kind>.5?'█':'▌');if(kind>.7&&(y-g)%2)cut(a,x+1,y,'▖')}a.pt(x,g-h,'▄',deep())}
    for(let i=0;i<F(W/6);i++){const ph=(t*.08+hr(i,1,9))%1;a.pe(ph*W,2+hr(i,2,9)*(H-6)+Math.sin(t*2+i),'>',hr(i,4,9)>.6?1:5)}
    a.lab(F(W*.5),3,W-3,1,nar?'ANIMALS EVERYWHERE':'ANIMALS EVERYWHERE, ALL AT ONCE')}],
  ['EYES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,x0=F(W*.2+k*W*.4);for(let x=0;x<W;x++){cut(a,x,g+1,'▀');if(hr(x,1,3)>.8)a.pt(x,g,'·',5)}
    for(let dx=0;dx<10;dx++){const top=g-2+(dx===0||dx===9?1:0);for(let y=top;y<=g;y++)cut(a,x0+dx,y,y===top?'▄':'█')}for(let dx=1;dx<9;dx+=2)a.pt(x0+dx,g-1,'▓',deep());
    for(let i=0;i<5;i++){const lx=x0+1+i*2;a.pt(lx,g+1,Math.sin(t*12+i)>0?'╱':'╲',CUT)}const ex=x0+8;a.pt(ex,g-2,'█',6);glow(a,ex,g-2,1.6,.8);
    a.lab(ex,g-2,ex+6,1,'ONE OF THE FIRST EYES');if(!nar)a.lab(x0+3,g-1,3,1,'TRILOBITE')}],
  ['HUNTER',(a,t,k,nar)=>{const W=a.W,H=a.H,hx=F(W*(1.1-k*1.3)),hy=F(H*.4);glow(a,W*.5,-2,H*.6,.5,3.4);
    const body=['  ▄▄▄▄▄▄▄▄▄▄   ','▄██████████████▄',' ▀▀█▀█▀█▀█▀█▀▀  ',' ╱╲             '];body.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')cut(a,hx+i,hy+j,r[i])});
    a.pt(hx+1,hy+1,'█',6);for(let i=0;i<F(W/8);i++){const fx=hr(i,1,3)*W,flee=Math.max(0,1-Math.abs(fx-hx)/(W*.25));a.pe(fx-flee*6,hy+3+hr(i,2,3)*(H-hy-4),'>',flee>0?1:5)}
    a.lab(hx+3,hy,hx+3,0,nar?'FIRST HUNTER':'THE FIRST HUNTERS · A METRE LONG')}]],
 dying:[
  ['SIBERIA OPENS',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.4);for(let y=0;y<hz;y++)for(let x=0;x<W;x++){const n=hr(F(x/3+t*.4),y,5);if(n>.7)a.pt(x,y,n>.9?'░':':',5)}
    for(let y=hz;y<H;y++)for(let x=0;x<W;x++)cut(a,x,y,y===hz?'▄':'█');
    for(let f=0;f<4;f++){let x=F(W*(.1+f*.23)),y=hz+1;while(y<H){a.pt(x,y,'█',f%2?2:7);if(Math.sin(t*3+y+f)>0)a.pt(x+1,y,'▓',2);y++;x+=hr(f,y,3)>.5?1:-1}glow(a,F(W*(.1+f*.23)),hz,2.4,.9,2.2,2)}
    a.lab(F(W*.33),hz,W-3,0,nar?'LAVA FOR A MILLION YEARS':'LAVA POURS OUT FOR A MILLION YEARS')}],
  ['THE SEAS SOUR',(a,t,k,nar)=>{const W=a.W,H=a.H;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const s=Math.sin(x*.15-t*.6+y*.9)+Math.sin(x*.04+t*.3);if(s>1.3)a.pt(x,y,'─',k>.5?2:3);else if(s>.6&&hr(x,y,3)>.5)a.pt(x,y,'·',5)}
    for(let i=0;i<F(W/10);i++){const ph=(t*.05+hr(i,1,4))%1;const x=hr(i,2,4)*W,y=ph*(H+2)-1;a.tx(x,y,'<█',CUT);a.pt(x+2,y,'▀',CUT)}
    a.lab(F(W*.5),F(H*.5),W-3,0,'THE SEA TURNS HOT AND SOUR');if(!nar)a.lab(F(W*.2),H-2,3,H-1,'WATER '+(30+F(k*10))+' °C')}],
  ['AFTER',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,sx=W*.7;disc(a,sx,F(H*.3),1.6,.7,2);for(let x=0;x<W;x++){cut(a,x,g+1,'▀');if(hr(x,1,4)>.85)cut(a,x,g,'▂')}
    const lx=F(W*.3+Math.sin(t*.4)*2);['▄██▄▄ ','██████▖','▌ ▌▐ ▐'].forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')cut(a,lx+i,g-2+j,r[i])});a.pt(lx,g-2,'▄',deep());
    a.lab(lx+3,g-2,lx+3,1,nar?'ONE SURVIVOR':'LYSTROSAURUS · ONE OF THE FEW LEFT');a.lab(F(W*.55),g,W-3,H-1,'9 IN 10 SPECIES GONE')}]],
 chicx:[
  ['A NEW STAR',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;stars(a,F(W*.5),g-3);const sx=W*.75-k*W*.1,sy=1+k*2;glow(a,sx,sy,.8+k*3,.6+k*.4);a.pt(sx,sy,'█',6);
    for(let x=0;x<W;x++){cut(a,x,g+1,'█');cut(a,x,g,hr(x,1,2)>.7?'▄':'▂')}
    for(let i=0;i<4;i++){const x=F(W*.15+i*7+Math.sin(t*.5)*2);['   ▄▄','▄████▄▖','▐▘ ▝▌ '].forEach((r,j)=>{for(let q=0;q<r.length;q++)if(r[q]!==' ')cut(a,x+q,g-2+j,r[q])});a.pt(x+3,g-2,'▄',deep())}
    a.lab(R(sx),R(sy),R(sx)-6,H-4,nar?'LOOK UP':'SOMETHING NEW IN THE SKY');if(!nar)a.lab(F(W*.2),g-2,3,1,'THE LAST BIG DINOSAURS')}],
  ['IMPACT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,fx=W*.6,I=Math.max(0,1-k*1.4);glow(a,fx,g,H*(.3+k*.8),1,3.2,2);
    for(let an=0;an<TAU;an+=.02){const r=k*W*.5;a.pe(fx+Math.cos(an)*r,g+Math.sin(an)*r*.25,'─',I>.3?6:1)}for(let x=0;x<W;x++)cut(a,x,g+1,'▀');
    a.lab(R(fx),g,3,0,nar?'IMPACT':'A ROCK 10 KM WIDE · 20 KM A SECOND')}],
  ['THE LONG DARK',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;for(let i=0;i<F(W*.7);i++){const ph=(t*.15+hr(i,1,5))%1;a.pe(hr(i,2,5)*W+Math.sin(t+i),ph*g,ph<.2?'∙':'·',hr(i,3,5)>.7?2:5)}
    for(let x=0;x<W;x++)cut(a,x,g+1,'█');const bx=F(W*.5);for(let x=bx-3;x<=bx+3;x++)cut(a,x,g,'▄');a.pt(bx,g,'▄',6);glow(a,bx,g,1.2,.5);
    a.lab(bx,g,bx+5,1,nar?'SMALL ONES HIDE':'SMALL ANIMALS HIDE UNDERGROUND AND LIVE');if(!nar)a.lab(F(W*.15),2,3,0,'3 IN 4 SPECIES GONE')}]],
 fire:[
  ['THE STRIKE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,tx0=F(W*.62),flash=k<.15;stars(a,F(W*.3),g-4);
    for(let x=0;x<W;x++){cut(a,x,g+1,'█');if(hr(x,1,4)>.4)cut(a,x,g,hr(x,2,4)>.5?'╻':'▁')}
    for(let y=g-5;y<=g;y++)cut(a,tx0,y);for(let x=tx0-5;x<=tx0+5;x++)cut(a,x,g-6,'▀');for(let x=tx0-3;x<=tx0+3;x++)cut(a,x,g-7,'▄');
    if(flash){let x=tx0+2;for(let y=0;y<g-7;y++){x+=hr(y,F(t*20),2)>.5?1:-1;a.pt(x,y,'╲╱│'[F(hr(y,1,F(t*20))*3)],6)}glow(a,tx0,g-7,H*.6,1,3)}else{glow(a,tx0,g-5,2+k*5,1,2.2,2);for(let i=0;i<14;i++){const ph=(t*.8+hr(i,1,3))%1;a.pe(tx0+(hr(i,2,3)-.5)*8,g-6-ph*6,'∙',2)}}
    a.lab(tx0,g-6,3,1,nar?'FIRE FROM THE SKY':'LIGHTNING SETS THE GRASS ALIGHT')}],
  ['WALK TOWARD IT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,fx=F(W*.75);glow(a,fx,g-2,H*.45,1,2.4,2);for(let x=0;x<W;x++)cut(a,x,g+1,'█');
    for(let i=0;i<F(W/10);i++){const ax=F(hr(i,1,3)*W*.4-k*W*.3);a.tx(ax,g,'▄▀',CUT)}
    const px=F(W*.2+k*W*.4);person(a,px,g);a.pt(px+1,g-2,'╱',CUT);a.pt(px+2,g-3,'▲',2);glow(a,px+2,g-3,1.4,.7,2,2);
    a.lab(px,g-2,px-4,1,nar?'ONE APE WALKS IN':'EVERY ANIMAL RUNS. ONE KIND OF APE WALKS IN');if(!nar)a.lab(px+2,g-3,px+8,H-1,'A BURNING BRANCH')}],
  ['THE CIRCLE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W*.5);stars(a,F(W*.4),g-5);glow(a,cx,g-1,H*.42,1,2.6,2);for(let x=0;x<W;x++)cut(a,x,g+1,'█');
    a.pt(cx,g,Math.sin(t*11)>0?'▲':'█',6);[-14,-9,-4,5,10,15].forEach((dx,i)=>person(a,cx+dx,g));for(let i=0;i<10;i++){const ph=(t*.6+hr(i,1,3))%1;a.pe(cx+Math.sin(t*2+i)*ph*2,g-1-ph*(g-2),'∙',2)}
    a.lab(cx,g-1,W-3,1,nar?'WARMTH · STORIES':'WARMTH · SAFE NIGHTS · COOKED FOOD · STORIES')}]],
 neander:[
  ['OUT OF AFRICA',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;disc(a,W*.15,F(H*.35),Math.max(1.4,H*.13),.9,2);ridge(a,g-2,3,1.3);for(let i=0;i<6;i++){const x=F(W*(.05+i*.06+k*.35));person(a,x,g-2+(hr(i,1,2)>.5?0:0))}
    a.lab(F(W*(.2+k*.35)),g-4,W-3,0,nar?'WALKING NORTH':'MODERN HUMANS WALK NORTH')}],
  ['THE OTHERS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W*.7);for(let y=0;y<H;y++)for(let x=cx-10;x<W;x++){const d=Math.hypot((x-cx)/2,y-g)/(H*.7);if(d>1)cut(a,x,y,'█')}glow(a,cx,g-1,H*.4,.9,2.2,2);
    for(let x=0;x<W;x++)cut(a,x,g+1,'█');[[-4,0],[3,0]].forEach(([dx])=>{const x=cx+dx;a.pt(x,g-3,'▄',CUT);a.rect(x-1,g-2,x+1,g,'█',CUT)});
    a.lab(cx,g-3,3,1,nar?'NEANDERTHALS':'NEANDERTHALS · 300,000 YEARS IN THE COLD');if(!nar)a.lab(cx-10,F(H*.3),3,H-1,'THEIR CAVE')}],
  ['FACE TO FACE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W*.5),gap=F(8-k*5);glow(a,cx,g-1,2+k*2,.7,2.2,2);for(let x=0;x<W;x++)cut(a,x,g+1,'█');
    person(a,cx-gap,g);person(a,cx-gap-3,g);a.pt(cx+gap,g-3,'▄',CUT);a.rect(cx+gap-1,g-2,cx+gap+1,g,'█',CUT);
    a.lab(cx-gap,g-2,3,0,'US');a.lab(cx+gap,g-3,W-3,0,'THEM');if(!nar)a.lab(cx,g-1,cx,H-1,'BOTH ARE AFRAID')}]],
 firecult:[
  ['THE CAMP',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;stars(a,F(W*.4),g-5);ridge(a,g,2,2.1);for(let i=0;i<5;i++){const x=F(W*(.12+i*.19));glow(a,x,g-1,2.2,.9,2.2,2);a.pt(x,g,'▲',2);person(a,x+2,g)}
    a.lab(F(W*.5),g-1,W-3,0,nar?'THE FIRE KEEPERS':'THE FIRE KEEPERS · WARM, ORDERLY CAMPS')}],
  ['THE LEADER',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W*.5);glow(a,cx,g-1,H*.5,1,2.4,2);for(let x=0;x<W;x++)cut(a,x,g+1,'█');
    a.pt(cx,g-6,'▄',CUT);a.rect(cx-1,g-5,cx+1,g-3,'█',CUT);a.pt(cx-2,g-6,'▗',CUT);a.pt(cx+2,g-6,'▖',CUT);a.rect(cx-3,g-2,cx+3,g,'█',CUT);
    for(let i=0;i<F(W/5);i++){const x=F(hr(i,1,3)*W);if(Math.abs(x-cx)>6)person(a,x,g)}
    a.lab(cx,g-6,W-3,0,nar?'"FIRE IS HUNGRY"':'"FIRE IS HUNGRY. ONE DAY IT WILL EAT THE WORLD."')}]]
};
window.FILM=FILM;
window.FILMKIT={glow,disc,cut,ridge,stars,sea,person,bubbles,CUT,deep};
/* cut-outs catch the light: every top edge of a solid shape gets a lit rim, sides facing the open sky a fainter one */
function rim(){const lit=rgbS(mixRgb(ART.era||[200,200,200],[10,11,16],.3)),side=rgbS(mixRgb(ART.era||[200,200,200],[10,11,16],.62));const E=[];
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(C[y][x]!==CUT)continue;if(y===0||C[y-1][x]!==CUT&&G[y-1][x]===' ')E.push([x,y,lit]);else if((x>0&&G[y][x-1]===' ')||(x<COLS-1&&G[y][x+1]===' '))E.push([x,y,side])}
  for(const[x,y,c]of E)C[y][x]=c}
/* play the film for the current moment in place of its single scene */
const SHOT_D=6,BEAT=.4,st={id:null,t0:0,last:-9,shot:0,u:0,n:0};
function hud(x,w,h){const small=w<520,e=ART.era||[200,200,200],f=FILM[st.id];if(!f)return;x.font='9px '+(getComputedStyle(pre).fontFamily||'monospace');x.textBaseline='bottom';x.fillStyle='rgba(232,230,223,.4)';
  x.textAlign='right';x.fillText(small?f[st.shot][0]:'SHOT '+(st.shot+1)+'/'+st.n+' · '+f[st.shot][0],w-14,h-3);x.textAlign='left';
  const y=h-6;for(let i=0;i<st.n;i++){x.fillStyle=i<st.shot?'rgba(232,230,223,.5)':i===st.shot?rgbS(e,.9):'rgba(232,230,223,.15)';x.fillRect(14+i*22,y,i===st.shot?R(18*st.u):18,2);if(i===st.shot){x.fillStyle='rgba(232,230,223,.15)';x.fillRect(14+i*22+R(18*st.u),y,18-R(18*st.u),2)}}}
function playing(){return S&&['event','result','trail','duel','oracle'].includes(S.scr)&&FILM[S.cur]&&byId[S.cur]&&sceneKey===byId[S.cur].sc}
window.FILM_ON=()=>playing();
const _draw=draw;window.draw=draw=function(t){if(!playing())return _draw(t);const f=FILM[S.cur];if(st.id!==S.cur||t-st.last>1.5||t<st.last){st.id=S.cur;st.t0=t}st.last=t;st.n=f.length;
  const lt=t-st.t0,tt=lt%(SHOT_D*f.length),si=F(tt/SHOT_D),u=tt-si*SHOT_D;st.shot=si;st.u=u/SHOT_D;clear();ART.hud2=hud;const nar=COLS<70;
  if(u<BEAT&&lt>BEAT&&!RM){const g=1-Math.abs(u/BEAT*2-1),ps=(si+f.length-1)%f.length;if(u<BEAT/2)f[ps][1](GA,t,.999,nar);else f[si][1](GA,t,0,nar);glitchGrid(.25+g*.75)}
  else f[si][1](GA,t,Math.min(1,u/SHOT_D),nar);
  rim();
  if(glitch>0){for(let y=0;y<ROWS;y++)if(Math.random()<glitch*.5){const off=F((Math.random()-.5)*glitch*14);G[y]=G[y].slice(off).concat(G[y].slice(0,off));C[y]=C[y].slice(off).concat(C[y].slice(0,off))}}
  if(warpK>=0)warpArt(t);flush(t)};
})();
