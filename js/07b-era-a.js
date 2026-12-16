/* After Life: restyled scenes, era A (art bible, Dec 15): deep time to the ancient world.
   void, vents, ocean, ice, reef, volcano, asteroid, land, ruins, forest, sea.
   Big masses are terrain bands with block tops (▁▂▃▄▅▆▇█) filled with shade (░▒▓); things are geometric silhouettes;
   lights are white/era cells with a halo of the density ramp. Everything is laid out from COLS/ROWS. */
(()=>{
const R=Math.round,F=Math.floor,TAU=6.2832,BL=' ▁▂▃▄▅▆▇█';
const em=(x,y)=>{x=R(x);y=R(y);return x>=0&&x<COLS&&y>=0&&y<ROWS&&G[y][x]===' '};
const pe=(x,y,ch,c)=>{if(em(x,y))pt(x,y,ch,c)};
const nz=(x,s,f=1)=>(Math.sin(x*.11*f+s)+.55*Math.sin(x*.27*f+s*1.7)+.3*Math.sin(x*.63*f+s*2.9))/1.85;
let sm=false;
/* a light's halo: the density ramp fading out around a source, only into empty cells */
function halo(cx,cy,r,c=1,k=1,t=0){for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2);x<=cx+r*2;x++){const d=Math.hypot((x-cx)/2,y-cy)/r;if(d>=1)continue;
  const v=(1-d)*(1-d)*k+(hr(x,y,F(t*3))-.5)*.1,ch=v>.55?'+':v>.38?'=':v>.24?'-':v>.12?':':v>.05?'.':'';if(ch)pe(x,y,ch,v>.3?c:5)}}
/* a terrain band: top at h(x) drawn with fractional blocks, filled to row bot */
function band(h,bot,fill,c,tc=c){for(let x=0;x<COLS;x++){const y=h(x),yi=F(y);if(yi>bot)continue;pt(x,yi,BL[Math.max(1,R((yi+1-y)*8))],tc);
  for(let yy=yi+1;yy<=bot;yy++)pt(x,yy,typeof fill==='function'?fill(x,yy):fill,c)}}
/* a disc (sun, moon) of solid blocks */
function disc(cx,cy,r,c=6,ch='█'){for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2);x<=cx+r*2;x++)if(Math.hypot((x-cx)/2,y-cy)<=r)pt(x,y,ch,c)}
/* horizon glow: thin strata that thicken towards the horizon row */
function strata(hz,n,c,t,sx=COLS/2){for(let k=1;k<=n;k++){const y=hz-k,p=.55-k/(n+1)*.5;for(let x=0;x<COLS;x++){const near=Math.exp(-(((x-sx)/(COLS*.3))**2));if(hr(x,y,7)<p*(.4+near))pe(x+R(Math.sin(t*.2+y)),y,near>.5&&k<3?'─':'-',near>.4&&k<=2?c:5)}}}
function sky(t,n,bot,seed=3){for(let i=0;i<n;i++){const x=F(hr(i,1,seed)*COLS),y=F(hr(i,2,seed)*bot);if(y===0&&(x<24||x>COLS-24))continue;const f=Math.sin(t*(.5+hr(i,3,seed))+i);pe(x,y,f>.92?'+':f>.3?'·':'.',f>.92?6:5)}}
/* a person, three rows tall, feet on row y */
function man(x,y,c=0){pt(x,y-2,'▄',c);pt(x,y-1,'█',c);pt(x-1,y-1,'▗',c);pt(x+1,y-1,'▖',c);pt(x,y,'▌',c);pt(x+1,y,'▌',c)}
/* a fire: flickering block flames, rising sparks and a warm halo */
function fire(x,y,t,big=1){const f=F(t*7);for(let k=0;k<1+big;k++){const w=big+1-k;for(let i=-w;i<=w;i++)if(hr(i,k,f)>.25+k*.2)pt(x+i,y-k,k?(hr(i,k,f+1)>.5?'▲':'^'):'▄',k?(hr(i,k,f+2)>.6?6:2):2)}
  pt(x,y-1-big,hr(1,1,f)>.5?'▲':'*',6);for(let i=0;i<5*big;i++){const h=(t*2.2+hr(i,1,31)*6)%6;pe(x+Math.sin(t*2+i)*1.5+hr(i,2,31)*2-1,y-2-h,h<3?'·':'.',h<2?2:5)}
  halo(x,y-1,2.5+big*1.2,2,1,t);pt(x-big-1,y,'╱',5);pt(x+big+1,y,'╲',5)}
/* far hills, a horizon with block tops */
const hills=(hz,a,s,fill='░',c=5,tc=5,fr=.6)=>band(x=>hz-a*(.6+.5*nz(x,s,fr)),hz,fill,c,tc);
/* flat-topped acacia: canopy of half blocks on a forked trunk */
function acacia(x,g,w,h,c=5){x=R(x);for(let i=-w;i<=w;i++)pt(x+i,g-h,Math.abs(i)===w?'▄':'█',c);for(let i=-w+1;i<w;i++)if(hr(x+i,g,3)>.4)pt(x+i,g-h+1,'▀',c);
  for(let k=g-h+1;k<=g;k++)pt(x,k,'│',c);pt(x-1,g-h+1,'╲',c);pt(x+1,g-h+1,'╱',c)}
/* a spruce: tiers of a triangle in solid blocks */
function spruce(x,g,h,c=5,fill='█'){x=R(x);for(let k=0;k<h;k++){const y=g-h+k,w=F(k*.55)+(k%2);if(k===0){pt(x,y,'▲',c);continue}for(let i=-w;i<=w;i++)pt(x+i,y,i===-w?'▟':i===w?'▙':fill,c)}pt(x,g,'█',c)}
/* water rows: drifting dashes, sparser far, denser near */
function water(y0,y1,t,spd,c=3,k=1){for(let y=y0;y<=y1;y++){const d=(y-y0+1)/(y1-y0+1);for(let x=0;x<COLS;x++){const v=Math.sin(x*(.5-d*.3)+t*spd+y*1.9)+Math.sin(x*(.13-d*.05)-t*spd*.7+y*.7);
  if(v>1.55-d*.3*k)pt(x,y,d>.6?'~':'-',c);else if(v>1.05-d*.4*k)pt(x,y,d>.5?'-':'.',5);else if(v>.7&&d>.5&&k>1)pt(x,y,'.',5)}}}
/* a sailing ship: hull of blocks, masts, square sails, a stern lamp */
function ship(x,y,t,small,c=0){x=R(x);y=R(y);if(small){sp(x,y-2,[' │ ','▐█▌',],c);sp(x-1,y,['▄▄█▄▄'],c);sp(x-1,y+1,['▀███▀'],5);return}
  [[3,4],[9,5],[14,3]].forEach(([o,h])=>{for(let k=0;k<h+2;k++)pt(x+o,y-h-1+k,'│',5);for(let k=0;k<h;k++){const w=k===0||k===h-1?1:2;for(let i=-w;i<=w;i++)pt(x+o+i,y-h+k,k===0?'▄':k===h-1?'▀':'█',c)}});
  tx(x,y,'▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄',5);tx(x+1,y+1,'▀██████████████▀',5);pt(x+16,y,'▙',5);pt(x-1,y-1,'╲',5);pt(x-2,y-2,'╲',5);
  if(Math.sin(t*3)>-.6)pt(x+15,y-1,'•',2)}

const N={
 /* the long dark: specks drifting on a slow spiral round a last, faint light */
 void(t){const cx=COLS/2,cy=ROWS/2,rx=COLS*.55,ry=ROWS*.62,n=Math.min(240,F(COLS*1.6));
  for(let i=0;i<n;i++){const r=((hr(i,2,7)-t*.01*(.4+hr(i,3,7)))%1+1)%1,a=hr(i,1,7)*TAU+t*.04+(1-r)*2.6,x=cx+Math.cos(a)*r*rx,y=cy+Math.sin(a)*r*ry,f=Math.sin(t*.9+i*2.1);
   pe(x,y,r<.18?'·':f>.93?'+':f>.1?'·':'.',r<.25?1:f>.93?6:5)}
  for(let a=0;a<TAU;a+=.045){const x=cx+Math.cos(a+t*.08)*COLS*.16,y=cy+Math.sin(a+t*.08)*ROWS*.16,front=Math.sin(a+t*.08)>0;if(hr(F(a*40),1,5)>.35)pe(x,y,front?'─':'·',front?1:5)}
  const p=Math.sin(t*.7)*.5+.5;halo(cx,cy,2+p*1.6,1,.9+p*.3,t);pt(cx,cy,p>.5?'█':'▪',6);pt(cx-1,cy,'▐',p>.3?1:5);pt(cx+1,cy,'▌',p>.3?1:5)},

 /* first life: wide black smokers on the deep floor, warm vent light, smoke drifting sideways, specks of life */
 vents(t){for(let i=0;i<F(COLS*.35);i++){const y=(hr(i,2,4)*ROWS+t*.5*(.5+hr(i,3,4)))%ROWS,x=hr(i,1,4)*COLS+Math.sin(t*.4+i)*1.5;if(y>=1)pe(x,y,hr(i,4,4)>.8?'.':'·',5)}
  const fl=ROWS-2;hills(fl-1,ROWS*.18,2,'░',5,5,.5);
  const V=[[.2,.13,.42],[.52,.19,.62],[.83,.12,.36]];
  V.forEach(([vx,ww,hh],i)=>{const cx=R(COLS*vx),hw=Math.max(5,R(COLS*ww/2)),top=R(fl-ROWS*hh);
   for(let y=top;y<=fl;y++){const k=(y-top)/(fl-top),w=2+(hw-2)*Math.pow(k,.8)+(hr(i,y,9)-.5)*1.6;
    for(let x=F(cx-w);x<=cx+w;x++){const e=Math.min(x-(cx-w),cx+w-x),lit=Math.max(0,1-Math.hypot((x-cx)/2.4,y-top)/5);
     const ch=e<1?(x<cx?'▟':'▙'):lit>.45?'▒':hr(x,y,11)>.82?'▒':'▓';pt(x,y,y===top&&e<1?'▄':ch,lit>.3?0:5)}
    if(hr(i,y,13)>.55&&y>top){const cx2=cx+R((hr(i,y,14)-.5)*w);if(Math.sin(t*2+y+i)>-.2)pt(cx2,y,'│',2)}}
   pt(cx,top-1,'▄',2);pt(cx-1,top-1,'▗',2);pt(cx+1,top-1,'▖',2);halo(cx,top-1,2.2,2,.9,t);
   const dr=i===1?1:-1;for(let j=0;j<(i===1?26:16);j++){const ph=(t*.09*(1+hr(j,1,i)*.6)+hr(j,2,i))%1,yy=top-1-ph*(top-1),xx=cx+dr*ph*ph*COLS*.22+Math.sin(t*.7+j)*1.2*ph;
    pe(xx,yy,ph<.18?'▒':ph<.45?'░':ph<.7?':':'.',ph<.3?0:5)}
   for(let j=0;j<6;j++){const a=hr(j,i,21)*TAU,rr=2+hr(j,i,22)*hw*.6,f=Math.sin(t*1.3+j*1.7+i);if(f>-.2)pe(cx+Math.cos(a)*rr,top+1+Math.abs(Math.sin(a))*(fl-top-1)*.5,f>.8?'•':'∙',1)}});
  for(let x=0;x<COLS;x++){pt(x,fl+1,hr(x,1,6)>.7?'▒':'░',5);if(hr(x,2,6)>.93)pt(x,fl,'▄',5)}
  rise(F(COLS/9),0,COLS,fl-1,t,.55,['°','·','∙'],1,21)},

 /* a young ocean under a low sun: layered stromatolite domes breathing oxygen up through the shallows */
 ocean(t){const hz=F(ROWS*.42),sx=COLS*.76,sy=hz-1.4;sky(t,F(COLS/8),hz-2,5);strata(hz,3,1,t,sx);halo(sx,sy,4.2,1,1,t);disc(sx,sy,1.3,6);
  for(let x=0;x<COLS;x++)pt(x,hz,Math.abs(x-sx)<6?'═':'─',Math.abs(x-sx)<9?1:5);
  water(hz+1,ROWS-1,t,.8,3);
  for(let y=hz+1;y<ROWS;y++){const w=1+(y-hz)*1.3;for(let x=F(sx-w);x<=sx+w;x++)if(hr(x,y,F(t*4))>.55)pt(x,y,hr(x,y,9)>.7?'═':'─',Math.abs(x-sx)<w*.4?6:1)}
  const g=ROWS-1;for(let i=0,x=2;x<COLS-3;i++){const hw=3+F(hr(i,1,8)*5),h=Math.min(ROWS-hz-3,1.5+hr(i,2,8)*2.8);const cx=x+hw;
   for(let dx=-hw;dx<=hw;dx++){if(Math.abs(cx-sx)<4)continue;const top=g+1-h*Math.sqrt(Math.max(0,1-(dx/(hw+.5))**2)),yi=F(top);if(yi>g)continue;
    pt(cx+dx,yi,BL[Math.max(1,R((yi+1-top)*8))],1);for(let y=yi+1;y<=g;y++)pt(cx+dx,y,(y-g)%2?'▒':'▓',1)}
   for(let j=0;j<2;j++){const ph=(t*(.25+hr(i,j,9)*.2)+hr(i,j,10))%1,y=g-h-ph*(g-h-hz-1);if(y>hz)pe(cx+R((hr(i,j,11)-.5)*hw)+Math.sin(t+j)*.6,y,ph>.6?'·':'°',ph>.6?5:1)}
   x+=hw*2+2+F(hr(i,3,8)*4)}},

 /* snowball Earth: a frozen plain to the horizon, a dim sun, one volcano breathing through the ice */
 ice(t){const hz=F(ROWS*.5),sx=COLS*.22;sky(t,F(COLS/10),hz-3,9);halo(sx,hz-3,3.2,1,.7,t);disc(sx,hz-3,1,6,'▓');strata(hz,2,1,t,sx);
  const vx=COLS*.74;
  band(x=>{const p=Math.max(1-Math.abs(x-COLS*.34)/(COLS*.16),1-Math.abs(x-COLS*.9)/(COLS*.12),0);return hz-.4-p*ROWS*.18-Math.abs(nz(x,4,2))*.8},hz,(x,y)=>hr(x,y,4)>.75?'▒':'░',5,1);
  const vt=hz-Math.max(3,R(ROWS*.32));for(let y=vt;y<=hz;y++){const w=1.5+(y-vt)*2.2;for(let x=F(vx-w);x<=vx+w;x++){const e=Math.min(x-(vx-w),vx+w-x);pt(x,y,e<1?(x<vx?'▟':'▙'):hr(x,y,6)>.7?'▒':'▓',e<1&&x<vx?1:5)}}
  pt(vx,vt-1,'▄',2);halo(vx,vt-1,1.8,2,.8,t);rise(F(ROWS*1.4),vx-1,vx+2,vt-1,t,.7,['▒','░','░',':','.'],5,8,.9);
  const vp=COLS*.5;for(let y=hz+1;y<ROWS;y++){const d=(y-hz)/(ROWS-hz);for(let x=0;x<COLS;x++){const u=(x-vp)/(y-hz+.6),k=u*.9,fr=k-Math.round(k);
   if(Math.abs(fr)<.06*(1+d)&&hr(x,y,2)>.25)pt(x,y,Math.abs(u)<.4?'│':u<0?'╱':'╲',5);else if(hr(x,y,3)>.985-d*.02)pt(x,y,'─',5)}
   if(y%2===0)for(let x=0;x<COLS;x++)if(hr(x,y,8)>.9)pe(x,y,'.',5)}
  for(let i=0;i<F(COLS/7);i++){const x=F(hr(i,1,12)*COLS),y=hz+1+F(hr(i,2,12)*(ROWS-hz-1));if(Math.sin(t*1.7+i*3)>.85)pt(x,y,'+',6);else pe(x,y,'·',1)}
  for(let i=0;i<F(COLS*.45);i++){const x=(hr(i,1,6)*COLS+t*1.2+Math.sin(t*.8+i)*2)%COLS,y=(hr(i,2,6)*ROWS+t*1.1*(.6+hr(i,3,6)))%ROWS;pe(x,y,i%5?'·':'•',i%5?5:6)}},

 /* the Cambrian reef: light shafts from the surface, candelabra corals, sponges, schools of small swimmers */
 reef(t){for(let x=0;x<COLS;x++){const v=Math.sin(x*.3+t*1.1)+Math.sin(x*.09-t*.6);if(v>.9&&x>24&&x<COLS-24)pt(x,0,'~',3);if(v>.2)pt(x,1,v>1.2?'~':'-',v>1.2?3:5)}
  for(let i=0;i<5;i++){const x0=COLS*(i+.3)/5+Math.sin(t*.25+i*2)*3;for(let y=2;y<ROWS-2;y++)for(let k=0;k<3;k++){const x=x0+y*.9+k;if(hr(F(x),y,F(t*2)+i)>.55+y/ROWS*.4)pe(x,y,k===1?':':'.',5)}}
  const g=ROWS-1;band(x=>g-.6-Math.abs(nz(x,7,.8))*1.2,g,(x,y)=>hr(x,y,5)>.6?'▓':'▒',5,5);
  for(let i=0,x=3;x<COLS-4;i++){const kind=hr(i,1,17),h=Math.min(ROWS-4,F(2+hr(i,2,17)*ROWS*.35)),b=g-1;
   if(kind<.5){const arms=kind<.25?2:1;for(let a=-arms;a<=arms;a++){const ax=x+a*2,ah=h-Math.abs(a)*(1+F(hr(i,a+3,17)*2));for(let k=1;k<ah;k++)pt(ax,b-k,'│',1);pt(ax,b-ah,Math.sin(t*1.5+i+a)>.4?'•':'°',Math.sin(t*1.5+i+a)>.4?6:1);
     if(a)pt(ax,b,a<0?'└':'┘',1)}for(let a=-arms*2+1;a<arms*2;a++)if(a%2)pt(x+a,b,'─',1);pt(x,b,'┴',1);x+=arms*4+3}
   else if(kind<.75){const hh=Math.max(2,F(h*.6));for(let k=0;k<hh;k++)sp(x,b-k,[k===hh-1?'▗▄▖':'▐█▌'],0);pt(x+1,b-hh,'·',1);x+=5}
   else{tx(x,b,'▄▆█▆▄',5);tx(x+1,b-1,'▂▄▂',5);x+=7}x+=F(hr(i,4,17)*4)}
  const sw=(cx,cy,n,dir,s)=>{for(let j=0;j<n;j++){const ox=(hr(j,1,s)-.5)*10,oy=(hr(j,2,s)-.5)*2.4+Math.sin(t*1.3+j)*.4;pt(cx+ox,cy+oy,dir<0?'<':'>',j%4?0:6)}};
  const span=COLS+30;sw(((t*3)%span+span)%span-15,ROWS*.35,12,1,41);sw(COLS-((t*2.2+40)%span)+15,ROWS*.55,9,-1,43);
  const px=COLS+12-((t*1.6)%(COLS+30)),py=F(ROWS*.25);sp(px,py,['  ▄▄▄▄▄▄▄▖','<▐████████▙▄','  ▀▀▀▀▀▀▀▘'],5);pt(px+3,py+1,'•',6);
  for(let i=0;i<3;i++){const x=((t*.8+i*COLS/3)%(COLS+4))-2;tx(x,g-1,'▗▆▖',0)}},

 /* a volcano erupting: a shaded cone, rivers of lava, a towering plume; v='ash': the sky fills with falling ash */
 volcano(t,v){const ash=v==='ash',cx=R(COLS*(ash?.62:.5)),top=R(ROWS*(ash?.42:.3)),g=ROWS-1;
  if(!ash)sky(t,F(COLS/9),top,13);
  const n=ash?F(COLS*2.4):F(COLS*.9);for(let i=0;i<n;i++){const ph=(t*.07*(.7+hr(i,3,2))+hr(i,1,2))%1,y=top-ph*(top+1)-(ash?0:0),spread=ash?COLS*.75:COLS*.38;
   let x=cx+(hr(i,2,2)-.5)*(3+Math.pow(ph,1.6)*spread*2)+Math.sin(t*.5+i)*ph*2;const f=hr(i,4,2);
   pe(x,y,ph<.15?'▓':ph<.4?(f>.5?'▒':'░'):ph<.7?(f>.6?'░':':'):'.',ph<.25&&f>.7?1:5)}
  if(ash){for(let i=0;i<F(COLS*.9);i++){const x=(hr(i,1,5)*COLS-t*2.2*(.5+hr(i,3,5))%COLS+COLS)%COLS,y=(hr(i,2,5)*ROWS+t*1.6*(.6+hr(i,3,5)))%ROWS;pe(x,y,i%3?':':'.',5)}}
  const sl=(COLS*(ash?.22:.36))/(g-top);
  for(let y=top;y<=g;y++){const k=y-top,w=2+k*sl*(.6+.4*k/(g-top))+(hr(y,1,3)-.5);
   for(let x=F(cx-w);x<=cx+w;x++){const e=Math.min(x-(cx-w),cx+w-x),lt=x<cx;pt(x,y,e<1?(lt?'▟':'▙'):hr(x,y,4)>(lt?.72:.86)?'▒':'▓',e<1&&lt?1:5)}}
  for(let r=0;r<3;r++){const side=r-1,ph=t*1.6+r;let x=cx+side;for(let y=top;y<=g;y++){x+=side*(.5+hr(r,y,6)*sl*.8)+(hr(r,y,7)-.5)*.8;const hot=((y-ph*2)%5+5)%5<1.2;pt(x,y,y===top?'▼':side?(side<0?'╱':'╲'):'│',hot?6:2)}}
  for(let i=-1;i<=1;i++)pt(cx+i,top,'▄',6);halo(cx,top-1,ash?3:4,2,1.1,t);
  if(!ash)for(let i=0;i<18;i++){const ph=(t*.8+hr(i,1,13))%1,vx=(hr(i,2,13)-.5)*16;pe(cx+vx*ph,top-1-7*ph+10*ph*ph,ph<.4?'•':'·',ph<.5?2:5)}
  for(let x=0;x<COLS;x++)if(Math.abs(x-cx)>COLS*(ash?.24:.38))pt(x,g,hr(x,1,8)>.5?'▓':'▒',5);
  if(ash){const gx=R(COLS*.14);[[0,0],[3,0],[6,1]].forEach(([o],i)=>man(gx+o,g-1,0));for(let x=0;x<F(COLS*.35);x++)pt(x,g,'▀',5)}},

 /* the asteroid: a white head with a burning tail falls on a world of cycads and long necks; then light, then dust */
 asteroid(t){const hz=F(ROWS*.62),ph=(t%7)/7,gx=R(COLS*.68);sky(t,F(COLS/5),hz-1,17);
  hills(hz,ROWS*.16,5,'░',5,5,.5);
  const P=[[.12,5],[.24,4],[.45,6],[.58,4],[.86,5],[.95,4]];P.forEach(([px,h],i)=>{const x=R(COLS*px),y=hz+1;h=Math.min(h,hz-1);for(let k=0;k<h;k++)pt(x,y-k,'│',0);sp(x-2,y-h,['╲ ╷ ╱','─╲│╱─'],i%2?0:5)});
  const herd=[[.3,0],[.36,1],[.8,0]];herd.forEach(([px,s],i)=>{const x=R(COLS*px+Math.sin(t*.2+i)*1.5),y=hz+1;sp(x,y-3,s?['   ▄▖','   █ ','▗▄▄█ ','▐███▌',' ▌ ▐']:['    ▄▖','    █ ','▗▄▄▄█ ','▐████▌',' ▌  ▐'],0)});
  for(let x=0;x<COLS;x++){for(let y=hz+2;y<ROWS;y++)pt(x,y,y===hz+2?(hr(x,y,3)>.5?'▀':'▔'):hr(x,y,4)>.7?'▓':'▒',5)}
  if(ph<.8){const k=ph/.8,x=COLS*.02+(gx-COLS*.02)*k,y=-1+(hz+.5)*k,L=6+k*COLS*.12;halo(x,y,1.5+k*3,1,.8+k*.4,t);
   for(let j=1;j<L;j++){const tx2=x-j*2.2,ty=y-j*(hz+1)/(gx-COLS*.02)*2.2;pe(tx2,ty,j<3?'█':j<L*.3?'▓':j<L*.55?'▒':j<L*.8?'░':'·',j<L*.3?2:j<L*.6?1:5)}pt(x,y,'█',6);pt(x+1,y,'▌',6)}
  else{const f=(ph-.8)/.2,r=f*COLS*.9;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const d=Math.hypot((x-gx)/2,(y-hz)*1.2)*2;if(d<r){const e=r-d;pt(x,y,e<2?'█':e<5?'▓':e<10?'▒':hr(x,y,F(t*9))>f*.7?'░':' ',e<2?6:e<6?2:e<12?1:5)}}}},

 /* the land: a long plain at dusk under a low sun; acacias, a waterhole, a small band of people round a fire.
    v: cave (inside a cave, looking out), fields (furrows to a rising sun, a granary, standing stones), raptor (something
    feathered moving in the tall grass), fire (a big fire at night, eyes in the dark), market (a gathering of tents and lamps) */
 land(t,v){if(v==='cave')return caveScene(t);if(v==='fields')return fieldsScene(t);
  const night=v==='fire',hz=F(ROWS*.55),g=ROWS-1,sx=COLS*.8;
  sky(t,F(COLS/(night?4:7)),hz-1,23);
  if(night){halo(COLS*.14,2,2,1,.6,t);disc(COLS*.14,2,.8,6)}else{strata(hz,4,1,t,sx);halo(sx,hz,5,1,1,t);disc(sx,hz,1.8,6)}
  hills(hz,ROWS*.14,3,'░',5,night?5:1);for(let x=0;x<COLS;x++)pt(x,hz,'▀',5);
  for(let y=hz+1;y<=g;y++){const d=(y-hz)/(g-hz);for(let x=0;x<COLS;x++){const s=Math.sin(t*1.5+x*.35-y),h=hr(x,y,19);
   if(h<.12+d*.35)pt(x,y,d>.75?(s>.4?'╱':s<-.4?'╲':'│'):d>.4?(s>0?',':'\''):'.',d>.75&&h<.18?1:5)}}
  if(!night){const wx=R(COLS*.36),wy=hz+1;for(let k=0;k<2;k++){const w=R(COLS*.09)-k*3;for(let x=wx-w;x<=wx+w;x++)pt(x,wy+k,hr(x,k,F(t*3))>.8?'═':'─',hr(x,k,F(t*3))>.9?6:3)}}
  [[.08,5,3],[.55,4,2],[.66,6,3],[.96,4,2]].forEach(([ax,w,h])=>acacia(COLS*ax,hz,R(w*(sm?.7:1)),h,5));
  if(!night&&v!=='market'){for(let i=0;i<4;i++){const x=(COLS*.12+t*.6+i*3.2)%COLS;pt(x,hz-1,'•',0);pt(x,hz,'▌',0)}}
  const fx=R(COLS*(night?.5:.5)),fy=g-1;
  if(v==='market'){for(let i=0;i<6;i++){const x=R(COLS*(.08+i*.165)),y=g-1;sp(x,y-2,[' ▗██▖','▗████▖','▐▌  ▐▌'],i%2?5:0);pt(x+2,y-3,'•',2);halo(x+2,y,1.6,2,.6,t);if(i%2)man(x+7,y,0)}return}
  fire(fx,fy,t,night?2:1);man(fx-5,fy,0);man(fx+5,fy,0);man(fx+9,fy,0);if(!sm)man(fx-9,fy,0);
  if(night){for(let i=0;i<8;i++){const ex=R(hr(i,1,61)*COLS),ey=hz+1+F(hr(i,2,61)*(g-hz-1));if(Math.abs(ex-fx)<COLS*.18)continue;if(Math.sin(t*.9+i*2.3)>-.5){pt(ex,ey,'•',1);pt(ex+2,ey,'•',1)}}}
  if(v==='raptor'){const rx=R(COLS*.7+Math.sin(t*.35)*COLS*.12),ry=g-2;for(let x=rx-6;x<=rx+5;x++){pt(x,ry+1,'│',1);pt(x,ry,' ',0)}
   sp(rx-4,ry-1,['╱╱╱▄▄▄▖','  ▐███▀▘'],0);pt(rx+1,ry,'•',6);for(let i=0;i<3;i++){const h=(t*.7+i*.33)%1;pe(rx-4-h*6,ry-1-h*2,'`',1)}}},

 /* stepped ruins. default: a broken colonnade under a low moon; zig: a ziggurat at night with a clay tablet of wedges;
    burn: the colonnade on fire, smoke rising */
 ruins(t,v){const g=ROWS-2,burn=v==='burn';sky(t,F(COLS/7),R(ROWS*.5),29);
  if(v==='zig'){const cx=R(COLS*.55);halo(COLS*.16,2,2,1,.6,t);disc(COLS*.16,2,.8,6);hills(g,ROWS*.12,9,'░',5,5);
   const tiers=sm?3:4,th=sm?2:Math.max(2,F((ROWS*.62)/tiers));let w=R(COLS*.24);
   for(let k=0;k<tiers;k++){const y0=g-k*th;for(let y=y0-th+1;y<=y0;y++)for(let x=cx-w;x<=cx+w;x++){const e=Math.min(x-(cx-w),cx+w-x);pt(x,y,e<1?(x<cx?'▐':'▌'):y===y0-th+1?'▄':hr(x,y,4)>.8?'▒':'▓',e<1&&x<cx?1:5)}w=R(w*.66)}
   const ty=g-tiers*th;sp(cx-2,ty-1,['▗███▖'],0);pt(cx,ty-2,'▲',2);halo(cx,ty-2,2,2,.9,t);for(let y=ty+1;y<=g;y++){pt(cx-1,y,'│',0);pt(cx,y,'═',0);pt(cx+1,y,'│',0)}
   [-1,1].forEach(s=>{const x=cx+s*R(COLS*.16),y=g-th;pt(x,y,Math.sin(t*6+s)>0?'▲':'^',2);halo(x,y,1.2,2,.5,t)});
   const bx=2,bw=Math.min(R(COLS*.2),24),bh=sm?3:4,by=g-bh+1;for(let y=by;y<=g+1;y++)for(let x=bx;x<bx+bw;x++)pt(x,y,'▓',5);
   for(let y=by;y<=g;y++)for(let x=bx+1;x<bx+bw-2;x+=3){const h=hr(x,y,37);tx(x,y,h>.6?'▼─':h>.3?'▼▼':'─▼',1)}
   for(let x=bx+bw+2;x<COLS;x+=2)if(hr(x,1,40)>.4)pt(x,g+1,Math.sin(t+x)>.3?'╱':'│',5);return}
  const mx=COLS*.74,my=R(ROWS*.25);if(burn){strata(g-2,4,2,t,COLS*.5)}else{halo(mx,my,3.2,1,.9,t);disc(mx,my,1.2,6)}
  hills(g-1,ROWS*.15,11,'░',5,5);
  const cw=sm?7:9,ch=Math.max(3,R(ROWS*.5));
  for(let i=0,x=3;x<COLS-4;i++,x+=cw){const broken=hr(i,0,burn?3:8)>.58,h=broken?F(ch*(.3+hr(i,1,8)*.4)):ch;
   if(!broken){sp(x-1,g-h,['▀███▀'],0);if(hr(i,2,8)>.35&&!broken&&i%2===0){const nb=hr(i+1,0,burn?3:8)>.58;if(!nb)for(let k=-1;k<cw+4;k++)pt(x+k,g-h-1,k===-1||k===cw+3?'▄':'█',0)}}
   else{pt(x,g-h,hr(i,3,8)>.5?'▟':'▄',0);pt(x+1,g-h,'▙',0);pt(x+2,g-h,' ',0)}
   for(let k=g-h+1;k<g;k++){pt(x,k,'▐',0);pt(x+1,k,'▓',0);pt(x+2,k,'▌',1)}sp(x-1,g,['▄███▄'],0);
   if(broken&&!burn){tx(x+3+F(hr(i,4,8)*2),g,'▄▄',5)}
   if(burn&&broken){fire(x+4,g,t+i,1)}}
  ground(g+1,'▀',5);
  if(burn){for(let s=0;s<3;s++){const sx=COLS*(.2+s*.3);rise(F(COLS/10),sx-2,sx+2,g-2,t+s*2,.9,['▒','░','░',':','.'],5,s+50,.6)}rise(F(COLS/6),0,COLS,g,t,2.2,['·','•','.'],2,57,.3)}
  else for(let i=0;i<F(COLS/8);i++){const x=(hr(i,1,71)*COLS+t*.7)%COLS,y=1+hr(i,2,71)*(g-2)+Math.sin(t*.6+i);pe(x,y,'·',i%4?5:1)}},

 /* the forest: three ranks of spruce under a moon, mist drifting between them, motes of light in the dark */
 forest(t){const hz=ROWS-1,mx=COLS*.2,my=R(ROWS*.2);sky(t,F(COLS/8),R(ROWS*.5),33);halo(mx,my,3,1,.9,t);disc(mx,my,1,6);
  const L=[[sm?3:5,1.1,5,'▓',.9],[sm?4:7,.9,5,'█',.7],[sm?6:ROWS-3,.6,0,'█',.55]];
  L.forEach(([h0,dens,c,fill,gap],l)=>{const gy=hz-(2-l)*(sm?1:2);for(let i=0,x=-2;x<COLS+3;i++){const h=Math.max(2,R(h0*(.7+hr(i,l,33)*.5)));if(hr(i,l,77)<.2+.8*wd('life',1.4))spruce(x,gy,h,c,fill);else{pt(x,gy-1,'▂',c);pt(x+1,gy-1,'▁',5)}x+=R((h*.55+1)*(1/dens)+hr(i,l+5,33)*3)}
   if(l<2)for(let x=0;x<COLS;x++){const y=gy-1-(l?0:1),v=Math.sin(x*.07+t*.25*(l?1:-1)+l*3)+Math.sin(x*.19-t*.15);if(v>.9)pt(x,y,'─',5);else if(v>.5&&hr(x,y,F(t))>.5)pe(x,y,'-',5)}});
  for(let i=0;i<F(COLS/6);i++){const x=hr(i,1,91)*COLS+Math.sin(t*.4+i)*3,y=ROWS*.45+hr(i,2,91)*ROWS*.5+Math.sin(t*.6+i*1.3)*1.2,f=Math.sin(t*1.2+i*2.7);if(f>-.2)pt(x,y,f>.75?'•':'·',f>.75?1:5)}
  ground(hz,'▀',5)},

 /* the sea at night: moonlight on the water and a tall ship; v='storm': rain, lightning and a fleet in heavy seas */
 sea(t,v){const storm=v==='storm',hz=F(ROWS*(storm?.38:.42)),mx=COLS*.72;
  if(storm){const fl=Math.sin(t*1.3)>.96||Math.sin(t*2.9+1)>.985;for(let i=0;i<F(COLS*1.1);i++){const x=(hr(i,1,3)*COLS+t*7)%COLS,y=(t*9*(.7+hr(i,3,3))+hr(i,2,3)*ROWS)%ROWS;pe(x,y,'╱',5)}
   for(let y=0;y<hz;y++)for(let x=0;x<COLS;x++)if(hr(x,y,F(t*.6))>(fl?.6:.93)-y*.01)pe(x,y,'░',fl?0:5);
   if(fl){let x=COLS*(.3+hr(F(t),1,3)*.5);for(let y=0;y<=hz;y++){pt(x,y,'█',6);x+=hr(y,F(t),4)>.5?1:-1;pt(x,y,hr(y,1,F(t))>.5?'╲':'╱',6)}}}
  else{sky(t,F(COLS/5),hz-1,37);halo(mx,R(ROWS*.2),3.4,1,1,t);disc(mx,R(ROWS*.2),1.2,6);strata(hz,2,1,t,mx)}
  for(let x=0;x<COLS;x++)pt(x,hz,storm?'▄':'─',storm?5:(Math.abs(x-mx)<8?1:5));
  water(hz+1,ROWS-1,t,storm?2.2:.8,3,storm?2:1);
  if(storm){for(let x=0;x<COLS;x++){const y=hz+2+Math.sin(x*.12-t*1.4)*1.2+Math.sin(x*.31+t*.9)*.6,yi=R(y);pt(x,yi,Math.sin(x*.12-t*1.4)>.7?'≈':'▀',Math.sin(x*.12-t*1.4)>.7?6:5)}}
  else for(let y=hz+1;y<ROWS;y++){const w=1+(y-hz)*.9;for(let x=F(mx-w);x<=mx+w;x++)if(hr(x,y,F(t*4))>.5)pt(x,y,hr(x,y,F(t*3)+1)>.8?'═':'─',Math.abs(x-mx)<w*.4?6:1)}
  if(storm){for(let i=0;i<(sm?2:4);i++){const x=COLS*(.08+i*.24),y=hz+2+Math.sin(t*2+i*1.7)*1.1;ship(x,y,t,true,i?5:0)}}
  else{const x=COLS*.26+Math.sin(t*.3)*3,y=R(hz+(sm?1:2)+Math.sin(t*.9)*.5);ship(x,y,t,sm,0)}}
};
/* inside a cave looking out at the night: lit rock walls, ochre marks, a moon to count, a fire and its people */
function caveScene(t){const cx=COLS/2,rx=COLS*.32,ry=ROWS*.86,fx=R(cx),fy=ROWS-2;sky(t,F(COLS/6),ROWS-3,47);const mx=cx+rx*.35,my=R(ROWS*.3);halo(mx,my,2.2,1,.8,t);disc(mx,my,.8,6);
  hills(ROWS-2,ROWS*.12,13,'░',5,5);
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const d=Math.hypot((x-cx)/rx,(ROWS-y)/ry)+(hr(x>>1,y,3)-.5)*.08;if(d<1)continue;
   const lit=Math.max(0,1-Math.hypot((x-fx)/2,y-fy)/(ROWS*1.1)),h=hr(x,y,5);pt(x,y,d<1.04?(x<cx?'▐':'▌'):lit>.55?(h>.5?'▒':'░'):lit>.25?(h>.3?'▓':'▒'):'█',lit>.35?0:5)}
  const marks=[['▄██▄','▐  ▌'],['╳'],['▲ ▲ ▲'],['▄▄█▄','▌ ▐'],['││││ │']];marks.forEach((m,i)=>{const x=R(i%2?COLS*(.74+i*.04):COLS*(.06+i*.05)),y=R(ROWS*(.25+(i%3)*.18));if(G[y]&&G[y][x]!==' ')sp(x,y,m,2)});
  for(let x=0;x<COLS;x++)pt(x,ROWS-1,hr(x,1,9)>.6?'▓':'▒',5);fire(fx,fy,t,1);man(fx-5,fy,0);man(fx+5,fy,0);if(!sm){man(fx-10,fy,0);man(fx+9,fy,0)}}
/* farmland: furrows running to a rising sun, crops swaying, a granary, standing stones that mark the sun's road */
function fieldsScene(t){const hz=F(ROWS*.42),sx=COLS*.62;sky(t,F(COLS/10),hz-2,51);strata(hz,4,1,t,sx);halo(sx,hz,5,1,1.1,t);disc(sx,hz,1.6,6);
  band(x=>hz-.5-Math.abs(nz(x,5,1.6))*1.2,hz,'▓',5,5);
  for(let y=hz+1;y<ROWS;y++){const d=(y-hz)/(ROWS-hz);for(let x=0;x<COLS;x++){const u=(x-sx)/(y-hz+.4),k=u*1.1,fr=k-Math.round(k);
   if(Math.abs(fr)<.09+d*.05)pt(x,y,Math.abs(u)<.5?'│':u<0?'╱':'╲',5);else{const s=Math.sin(t*1.4+x*.3-y*.7);pt(x,y,d>.6?(s>.35?'╱':s<-.35?'╲':'¦'):d>.3?(s>0?',':'.'):'.',d>.3?1:5)}}}
  const gx=R(COLS*.14),gy=hz;sp(gx-3,gy-4,['  ▄██▄  ',' ▟████▙ ','▐██████▌','▐██▀▀██▌'],0);pt(gx,gy-1,'▌',5);
  const st=[.74,.8,.86,.92];st.forEach((p,i)=>{const x=R(COLS*p),h=i%2?2:3;for(let k=0;k<h;k++)pt(x,hz-k,'█',0);pt(x,hz-h,'▄',0)});
  man(R(COLS*.3),hz+1,0);man(R(COLS*.36),hz+1,0)}
for(const k in N){const f=N[k];N[k]=(t,v)=>{sm=ROWS<12;return f(t,v)}}
Object.assign(SC,N)})();
