/* After Life: restyled scenes, era B (art bible, Dec 15): towns, industry, the bomb, the Cold War, space, the net, the city,
   heat, the sun and the starships. Same engine as js/07-art.js (pt/tx/sp into the glyph grid). Classes: 0 plain, 1 era,
   2 fire, 3 water, 4 life, 5 dim haze, 6 white. Everything is laid out relative to COLS/ROWS.
   Masses are dim (class 5 outlines and sparse fill); only lights are bright. A blank cell drawn over a glow reads as a
   dark silhouette against it. */
(()=>{
const R=Math.round,F=Math.floor,RAMP=' .:-=+*#%@';
/* only draw on empty cells (halos, specks behind things) */
const em=(x,y)=>{x=R(x);y=R(y);return x>=0&&x<COLS&&y>=0&&y<ROWS&&G[y][x]===' '};
const pe=(x,y,ch,c)=>{if(em(x,y))pt(x,y,ch,c)};
const hud=(x,y)=>y<1&&(x<22||x>COLS-23);
/* a star field that keeps the HUD corners clear; dim specks, a few twinkle white */
function sky(t,n,top,bot,seed=7,bright=.92){for(let i=0;i<n;i++){const x=F(hr(i,1,seed)*COLS),y=top+F(hr(i,2,seed)*(bot-top));if(hud(x,y))continue;const f=Math.sin(t*(.6+hr(i,3,seed))+i*1.7)*.5+.5;pe(x,y,f>bright?'+':f>.45?'·':'.',f>bright?6:5)}}
/* soft light: a sparse density-ramp halo around a source (x is stretched 2:1 so it reads round) */
function halo(cx,cy,r,c=5,ys=1){for(let y=F(cy-r*ys);y<=cy+r*ys;y++)for(let x=F(cx-r*2);x<=cx+r*2;x++){const d=Math.hypot((x-cx)/2,(y-cy)/ys)/r;if(d<1&&d>.05){const k=F((1-d)*(1-d)*4);if(k>0&&(k>1||(x+y)%2))pe(x,y,RAMP[k],c)}}}
function hline(x0,x1,y,ch,c){for(let x=R(x0);x<=x1;x++)pt(x,y,ch,c)}
function blank(x0,y0,x1,y1){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)pt(x,y,' ',0)}
/* a lit-window state that changes every few seconds per window, never in sync */
const lit=(id,t,p=.4)=>hr(id,1,F(t/(5+hr(id,2,3)*12)+hr(id,4,5)*9))<p;
/* smoke drifting up and sideways from (x,y), thinning with height */
function smoke(x,y,t,h,dr,n=8,seed=1,c=5){for(let i=0;i<n;i++){const k=(t*.3+hr(i,1,seed))%1,yy=y-k*h,xx=x+dr*k*h*1.6+Math.sin(t*.8+i)*.8;pe(xx,yy,k<.25?'░':k<.55?':':k<.8?'·':'.',c)}}
/* a dim building: box-drawn edges, dotted face, windows that come and go */
function block(x0,ty,w,yb,t,id,o={}){const xr=x0+w-1,ec=o.ec??5,p=o.p??.4;
 for(let y=Math.max(0,ty);y<=yb;y++)for(let x=x0;x<=xr;x++){const e=x===x0||x===xr,roof=y===ty;let c=' ',col=5;
  if(roof){c=x===x0?'┌':x===xr?'┐':'─';col=ec}else if(e){c='│';col=ec}
  else if(o.floors&&(y-ty)%4===3){c='─';col=5}else if((x+y)%2&&!o.plain){c='·';col=5}
  if(!roof&&!e&&(x-x0)%2===1&&(y-ty)%2===0&&(y-ty)%4!==3&&y<yb){const wid=x*31+y*17+id;if(lit(wid,t,p)){const h=hr(wid,6,1);c=hr(wid,5,1)<.55?'▐':'I';col=o.wc??(h<.55?1:h<.82?2:6)}}
  pt(x,y,c,col)}}
/* a strip of low far buildings, dim haze, a few far windows */
function farBand(base,maxH,seed,t){for(let x=0,i=0;x<COLS;i++){const w=2+F(hr(i,1,seed)*5),h=1+F(hr(i,2,seed)*maxH);for(let k=0;k<h;k++)for(let j=0;j<w;j++){const on=k<h-1&&(j+k)%2&&lit(i*41+j*3+k,t,.18);pt(x+j,base-k,k===h-1?'▁':on?'·':'░',on?1:5)}x+=w}}

/* ---------- net layout, cached per grid size ---------- */
let NET=null;
function netLayout(){const key=COLS+'x'+ROWS;if(NET&&NET.key===key)return NET;
 const nodes=[],links=[],cols=Math.max(4,F(COLS/16)),rows=Math.max(2,F((ROWS-5)/3.2));
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=F((i+.5)*COLS/cols+(hr(i,j,61)-.5)*COLS/cols*.5),y=2+F((j+.5)*(ROWS-5)/rows+(hr(i,j,62)-.5)*1.2);nodes.push({x,y,i,j,big:hr(i,j,63)>.82})}
 const at=(i,j)=>nodes[j*cols+i];
 for(const n of nodes){if(n.i<cols-1)links.push([n,at(n.i+1,n.j)]);if(n.j<rows-1&&hr(n.i,n.j,64)>.35)links.push([n,at(n.i,n.j+1)])}
 /* each link is an L-shaped trace: across, down, across; stored as cells */
 for(const L of links){const[a,b]=L,cells=[],mx=b.y===a.y?b.x:F((a.x+b.x)/2)+(hr(a.x,b.x,65)>.5?2:-2);
  for(let x=a.x;x!==mx;x+=Math.sign(mx-a.x)||1)cells.push([x,a.y,'─']);
  if(b.y!==a.y){const s=Math.sign(b.y-a.y);cells.push([mx,a.y,s>0?(mx>=a.x?'┐':'┌'):(mx>=a.x?'┘':'└')]);for(let y=a.y+s;y!==b.y;y+=s)cells.push([mx,y,'│']);cells.push([mx,b.y,s>0?(b.x>=mx?'└':'┘'):(b.x>=mx?'┌':'┐')])}
  for(let x=mx+(Math.sign(b.x-mx)||0);b.x!==mx&&x!==b.x;x+=Math.sign(b.x-mx))cells.push([x,b.y,'─']);L.cells=cells}
 const core=nodes.reduce((m,n)=>Math.abs(n.x-COLS/2)+Math.abs(n.y-ROWS/2)*3<Math.abs(m.x-COLS/2)+Math.abs(m.y-ROWS/2)*3?n:m,nodes[0]);
 NET={key,nodes,links,core};return NET}

const N={
 /* town: a row of old townhouses on a lamplit street. street = a motorcar passes the crowd (1914), plague = shut houses
    and bonfires, default/market = an evening market with stalls and walkers */
 town(t,v){const g=ROWS-3;sky(t,F(COLS/4),0,Math.max(2,g-7),5);
  if(v!=='plague'){const mx=F(COLS*.1);halo(mx,1,2.6,5);tx(mx,1,'▐▌',6)}
  /* far roofs and a clock tower */
  farBand(g-4,2,13,t);const ct=F(COLS*.56),tt=Math.max(1,g-10);pt(ct+1,tt,'▲',5);tx(ct,tt+1,'╱░╲',5);tx(ct,tt+2,'│■│',5);pt(ct+1,tt+2,'■',1);for(let y=tt+3;y<g-3;y++)tx(ct,y,'│░│',5);
  /* near houses: gables and parapets, lit windows, chimneys */
  const pl=v==='plague';
  for(let x=0,i=0;x<COLS+4;i++){const w=7+F(hr(i,1,17)*5),h=Math.min(g-4,3+F(hr(i,2,17)*2.5)),top=g-h,gab=hr(i,3,17)>.4;
   blank(x,top,x+w-1,g-1);
   for(let y=top;y<g;y++){pt(x,y,'│',5);pt(x+w-1,y,'│',5);for(let j=1;j<w-1;j++){if((x+j+y)%2)pt(x+j,y,'·',5);
    if(j%3===2&&(y-top)%2===1&&y<g-1){const on=lit(i*97+j*7+y,t,pl?.1:.15+.6*wd('people'));pt(x+j,y,on?'▪':'▫',on?(hr(i,j,9)<.65?2:1):5)}}}
   const dx=x+F(w/2);pt(dx,g-1,pl&&hr(i,5,17)>.45?'×':'▌',pl&&hr(i,5,17)>.45?2:5);
   if(gab){pt(x,top-1,'╱',5);pt(x+w-1,top-1,'╲',5);hline(x+1,x+w-2,top-1,'░',5);pt(x+1,top-2,'╱',5);pt(x+w-2,top-2,'╲',5);hline(x+2,x+w-3,top-2,'▁',5)}
   else{pt(x,top-1,'┌',5);hline(x+1,x+w-2,top-1,'─',5);pt(x+w-1,top-1,'┐',5)}
   if(hr(i,4,17)>.5){const cx=x+w-3,cy=top-(gab?3:2);pt(cx,cy,'▐',5);smoke(cx,cy-1,t+i,Math.max(1,cy-1),.6,5,i,5)}
   x+=w}
  hline(0,COLS-1,g,'─',5);
  if(pl){
   /* bonfires on the street, smoke, a cart, rats along the gutter */
   for(let i=0;i<3;i++){const x=F(COLS*(.18+i*.32)),f=F(t*5+i)%2;tx(x-1,g+1,f?'╱▲╲':'▲╱▲',2);pt(x,g+1,'▲',6);halo(x,g+1,2.2,2);smoke(x,g,t+i*2,g-1,.35,10,i+40,5)}
   for(let i=0;i<4;i++){const x=COLS-((t*5+i*COLS/4)%(COLS+4));tx(x,ROWS-1,'▪~',5)}
   const cx=((t*1.5)%(COLS+12))-10;tx(cx,g+1,'┌───┐─',5);tx(cx,g+2,' ° ° ',5)}
  else if(v==='street'){
   /* the crowd lines the pavement, gas lamps, a motorcar rolls along with its lamps lit */
   for(let x=1;x<COLS;x+=2)if(hr(x,1,23)>.4)pt(x,g+1,'•',hr(x,2,23)>.85?6:4);
   for(let x=4;x<COLS;x+=F(COLS/6)){pt(x,g-3,'•',6);pt(x,g-2,'│',5);pt(x,g-1,'│',5);halo(x,g-3,1.6,5)}
   const cx=((t*4)%(COLS+16))-12;tx(cx,ROWS-2,' ╓──╖▄▄',0);tx(cx,ROWS-1,'▀°▀▀▀°▀▀',0);pt(cx+8,ROWS-1,'•',6);for(let j=1;j<7;j++)pe(cx+8+j,ROWS-1,j<3?':':'.',5)}
  else{
   /* market stalls with striped awnings, lamps, slow walkers */
   const sw=Math.max(10,F(COLS/7));for(let x=3,i=0;x<COLS-8;x+=sw,i++){blank(x,g-2,x+6,g-1);for(let j=0;j<7;j++)pt(x+j,g-2,'▀',j%2?1:5);pt(x,g-1,'│',5);pt(x+6,g-1,'│',5);for(let j=1;j<6;j++)if(hr(i,j,29)>.4)pt(x+j,g-1,'•',j%2?2:4)}
   for(let x=F(sw/2)+3;x<COLS;x+=sw){pt(x,g-4,'•',6);pt(x,g-3,'│',5);halo(x,g-4,1.6,5)}
   for(let i=0;i<Math.max(6,F(COLS/9));i++){const dir=i%2?1:-1,x=((hr(i,1,31)*COLS+t*dir*(1+hr(i,2,31)))%COLS+COLS)%COLS;pt(x,g+1,'•',i%3?4:6);pt(x,g+2,'╨',5)}}
 },

 /* industry: press = a printing press stamping sheets, letters in the air; lab = flasks bubbling on a bench;
    default/factory = sheds, chimneys and smoke, a train passing (also steam, Heron, Keeling, clean air) */
 industry(t,v){const g=ROWS-2;
  if(v==='press'){
   const ln='ABCDEFGHIJKLMNOPQRSTUVWXYZ';for(let c=0;c<COLS;c+=3)for(let k=0;k<2;k++){const y=F((t*1.2+hr(c,k,4)*ROWS)%(ROWS-3));if(!hud(c,y))pt(c,y,ln[F(hr(c,k+F(t*.5),2)*26)],k||hr(c,7,4)<.8?5:0)}
   const cx=F(COLS*.36),top=Math.max(1,g-10),ph=(Math.sin(t*2.2)+1)/2,py=top+3+R(ph*(g-top-6));
   /* frame, screw, platen, bed */
   blank(cx-9,top,cx+9,g-1);for(let y=top;y<g;y++){pt(cx-8,y,'║',5);pt(cx+8,y,'║',5)}hline(cx-8,cx+8,top,'═',5);pt(cx-8,top,'╔',5);pt(cx+8,top,'╗',5);
   tx(cx-1,top+1,'┌┴┐',0);for(let y=top+2;y<py;y++)pt(cx,y,'│',0);hline(cx-6,cx+6,py,'▀',0);pt(cx-7,py,'╞',5);pt(cx+7,py,'╡',5);
   hline(cx-6,cx+6,g-2,'─',6);hline(cx-7,cx+7,g-1,'▄',5);if(ph<.08)halo(cx,g-2,3.5,1);
   pt(cx-10,top+2,'•',2);halo(cx-10,top+2,2,2);
   /* sheets slide out and stack */
   const sh=(t*.5)%1;tx(cx+9+F(sh*COLS*.25),g-1,'───',6);const st=F(t*.5)%6;for(let k=0;k<=st;k++)tx(F(COLS*.72),g-1-k,'════',k===st?6:4);
   hline(0,COLS-1,g,'─',5)}
  else if(v==='lab'){
   sky(t,F(COLS/6),1,4,9);for(let x=0;x<COLS;x+=F(COLS/4)){tx(x+2,1,'┌────┐',5);tx(x+2,2,'│ ·· │',5);tx(x+2,3,'└────┘',5)}
   hline(0,COLS-1,g-1,'═',5);for(let x=2;x<COLS;x+=7)pt(x,g,'│',5);
   const n=Math.max(4,F(COLS/16));for(let i=0;i<n;i++){const x=F((i+.5)*COLS/n)-3,tall=i%2,c=[1,3,1,2][i%4],y0=g-6-tall;
    tx(x+2,y0,'┌┐',5);for(let y=y0+1;y<g-4;y++)tx(x+2,y,'││',5);tx(x+1,g-4,'╱',5);tx(x+4,g-4,'╲',5);tx(x,g-3,'╱',5);tx(x+5,g-3,'╲',5);tx(x+1,g-3,'░▒▒░',c);tx(x,g-2,'▁▁▁▁▁▁',5);
    rise(4,x+2,x+4,g-3,t*.7+i,1.4,['°','·'],c===2?2:6,i+3)}
   const lx=F(COLS*.5)+2;tx(lx,1,'┬',5);pt(lx,2,'▼',6);halo(lx,3,3,5);ground(ROWS-1,'·',5)}
  else{
   sky(t,F(COLS/7),0,4,3);farBand(g-4,2,19,t);
   /* sheds with saw-tooth roofs and furnace windows, chimneys with smoke */
   for(let x=0,i=0;x<COLS;i++){const w=10+F(hr(i,1,7)*6),h=3;blank(x,g-h,x+w-1,g-1);
    for(let y=g-h;y<g;y++){pt(x,y,'│',5);pt(x+w-1,y,'│',5);for(let j=1;j<w-1;j++){if(y===g-2&&j%3===1){const on=lit(i*13+j,t,.7);pt(x+j,y,on?'▪':'▫',on?2:5)}else if((x+j+y)%2)pt(x+j,y,'·',5)}}
    for(let j=0;j<w;j++)pt(x+j,g-h-1,j%4===0?'│':j%4===1?'╲':'▁',5);
    if(i%2===0){const cx=x+F(w/2),ch=Math.min(g-6,4+F(hr(i,2,7)*4)),ct=g-h-1-ch;for(let y=ct;y<g-h-1;y++)tx(cx,y,'││',5);tx(cx,ct,'▄▄',5);pt(cx,ct+1,'•',lit(i,t,.5)?2:5);smoke(cx+1,ct-1,t+i,Math.max(1,ct-1),.9,12,i+5,5)}x+=w+1}
   /* rails and a little train with lit carriages */
   hline(0,COLS-1,g,'═',5);const t0=((t*5)%(COLS+30))-28;tx(t0,g-1,'▐▀▀█▄',5);pt(t0+5,g-1,'•',6);for(let j=6;j<10;j++)pe(t0+j,g-1,j<8?':':'.',5);
   for(let k=1;k<=4;k++){const cx=t0-6*k;tx(cx,g-1,'▐   ▌',5);tx(cx+1,g-1,'▪▪▪',1)}smoke(t0+2,g-2,t,3,-1.4,6,77,5);ground(ROWS-1,'·',5)}},

 /* flash: a blinding light on the horizon behind a dark city, a ring of light rolling out (the bomb, flares, the mirror weapon) */
 flash(t){const g=ROWS-3,cx=F(COLS*.5),cy=g-1,ph=(t%9)/9,I=Math.pow(Math.max(0,1-ph*1.3),.8);
  const r=4+ph*COLS*.22;
  for(let y=0;y<=g;y++)for(let x=0;x<COLS;x++){if(hud(x,y))continue;const dx=(x-cx)/2.4,dy=(y-cy)*1.2,dd=Math.hypot(dx,dy),core=dd/(1.6+I*2.6);
   if(core<1){pt(x,y,core<.45?'█':core<.75?'▓':'▒',core<.6?6:2);continue}
   const k=Math.max(0,1-dd/(6+I*14));if(k>.04&&hr(x,y,F(t*3))<.35+k)pt(x,y,RAMP[Math.min(8,1+F(k*k*9))],k>.45?2:1);
   if(Math.abs(dd-r)<.5&&ph<.8&&hr(x,y,3)<.6)pt(x,y,dy<0?'·':':',1)}
  /* clouds lit from beneath */
  for(let i=0;i<5;i++){const x=((t*.6+i*COLS/5)%(COLS+14))-14,y=1+i%3;for(let j=0;j<12;j++)pt(x+j,y,j===0||j===11?'─':'═',I>.3&&Math.abs(x+j-cx)<COLS*.3?2:5)}
  /* the city: blank silhouettes against the glow, rooflines lit toward the light */
  for(let x=0,i=0;x<COLS;i++){const w=2+F(hr(i,1,5)*4),h=1+F(hr(i,2,5)*Math.max(2,ROWS*.3)),near=Math.abs(x-cx)<COLS*.35;
   blank(x,g-h+1,x+w-1,g);hline(x,x+w-1,g-h,'▁',near&&I>.15?2:5);if(hr(i,4,5)<.3)pt(x+1,g-1,'▪',5);x+=w+(hr(i,3,5)<.3?1:0)}
  /* the ground: dust blown outward */
  hline(0,COLS-1,g+1,'─',5);for(let i=0;i<F(COLS/4);i++){const s=hr(i,1,3)<.5?-1:1,k=(t*5+hr(i,2,3)*COLS)%(COLS/2);pe(cx+s*k,g+2+(i%2),k<COLS/6?'═':'─',5)}},

 /* sub: a submarine hangs in dark water while depth charges sink and burst (Arkhipov, 1962) */
 sub(t){waves(0,2,t,.8,3);for(let i=0;i<4;i++){const x0=F(COLS*(.1+i*.25)+Math.sin(t*.3+i)*3);for(let y=2;y<ROWS-3;y++)if(y%2)pe(x0+y*.7,y,'╲',5)}
  for(let i=0;i<F(COLS/3);i++){const x=hr(i,1,8)*COLS,y=2+(hr(i,2,8)*(ROWS-4)+t*.3)%(ROWS-4);pe(x,y,'·',5)}
  /* the hull: a long dim body, a sail, lit ports */
  const L=Math.min(48,Math.max(26,F(COLS*.34))),x0=F(COLS*.48-L/2+Math.sin(t*.25)*2),y0=Math.max(4,F(ROWS*.5)),sx=x0+F(L*.38);
  tx(sx,y0-3,' ╷',5);tx(sx,y0-2,'▄▄▄▄',5);tx(sx,y0-1,'█  █',5);
  pt(x0+1,y0-1,'▄',5);hline(x0+2,x0+L-4,y0-1,'▁',5);pt(x0+L-3,y0-1,'▄',5);pt(x0,y0,'▐',5);hline(x0+1,x0+L-2,y0,'░',5);pt(x0+L-1,y0,'▌',5);
  pt(x0+1,y0+1,'▀',5);hline(x0+2,x0+L-4,y0+1,'▔',5);pt(x0+L-3,y0+1,'▀',5);tx(x0+L,y0,'╡═',5);
  for(let j=4;j<L-4;j+=4)pt(x0+j,y0,'•',lit(j,t,.7)?1:5);
  rise(7,x0+L-3,x0+L,y0,t,1.2,['°','·','o'],6,7);
  /* sonar ping from the hull */
  const pr=((t*.4)%1)*COLS*.22;for(let a=0;a<6.283;a+=.1)pe(x0+L/2+Math.cos(a)*pr*2,y0+Math.sin(a)*pr*.5,'·',1);
  /* depth charges sink, then burst */
  for(let i=0;i<5;i++){const ph=(t*.16+i*.21)%1,x=F(COLS*(.1+i*.2)),y=2+ph*(ROWS-6);
   if(ph<.82){pt(x,y,'▪',0);pe(x,y-1,'°',5)}else{const k=(ph-.82)/.18;halo(x,y,1+k*3.5,k<.4?2:5);pt(x,y,k<.4?'✦':'·',k<.4?6:5)}}
  /* the sea floor */
  for(let x=0;x<COLS;x++){const h=F(hr(F(x/4),1,9)*2);pt(x,ROWS-1-h,h?'▁':'_',5);for(let y=ROWS-h;y<ROWS;y++)pt(x,y,'░',5)}},

 /* radar: a scope sweeping in a dark room, blips lighting up, consoles with readouts (Petrov, visitors, being seen) */
 radar(t){const cx=F(COLS/2),cy=F(ROWS/2),r=Math.max(3,Math.min(ROWS/2-1,COLS/4.4)),sw=(t*1.1)%6.283;
  /* consoles to the sides */
  const pw=Math.max(8,F((COLS-r*4.6)/2)-4);
  for(const s of[0,1]){const x0=s?COLS-pw-2:2;for(let y=2;y<ROWS-1;y++){pt(x0,y,'│',5);pt(x0+pw,y,'│',5)}hline(x0,x0+pw,1,'─',5);pt(x0,1,'┌',5);pt(x0+pw,1,'┐',5);hline(x0,x0+pw,ROWS-1,'┴',5);hline(x0+1,x0+pw-1,ROWS-1,'─',5);
   for(let y=2;y<ROWS-4;y+=2)for(let x=x0+2;x<x0+pw-1;x+=2){const on=lit(x*3+y*11+s,t*3,.35);pt(x,y,on?'▪':'·',on?(hr(x,y,4)<.2?2:1):5)}
   for(let y=3;y<ROWS-4;y+=2)for(let x=x0+2;x<x0+pw-1;x++)pt(x,y,hr(x+F(t*2),y,s+5)>.55?'─':'·',5)}
  const lx=COLS-pw;if(F(t*1.5)%2)tx(lx,ROWS-3,'LAUNCH',2);else tx(lx,ROWS-3,'------',5);tx(4,ROWS-3,'SCAN '+String(F(t*7)%1000).padStart(3,'0'),5);
  /* scope: rim, half ring, crosshair, the sweep line and its fading wake */
  for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2);x<=cx+r*2;x++){const dx=(x-cx)/2,dy=y-cy,d=Math.hypot(dx,dy);if(d>r+.4)continue;
   if(Math.abs(d-r)<.5){pt(x,y,'·',1);continue}const a=Math.atan2(dy,dx),age=((sw-a)%6.283+6.283)%6.283,arc=age*Math.max(d,1);
   if(arc<.7)pt(x,y,'•',6);else if(age<.5)pt(x,y,':',1);else if(age<1.2&&(x+y)%2)pt(x,y,'·',1);
   else if(Math.abs(d-r*.5)<.3)pt(x,y,'·',5);else if(x===cx)pt(x,y,'│',5);else if(y===cy)pt(x,y,'─',5)}
  pt(cx,cy,'┼',6);
  for(let i=0;i<6;i++){const a=.6+i*.9+t*.02,rr=r*(.3+hr(i,1,7)*.6),age=((sw-a)%6.283+6.283)%6.283;if(age<3.5){const x=cx+Math.cos(a)*rr*2,y=cy+Math.sin(a)*rr;pt(x,y,age<1.2?'■':'▪',age<1.2?(i<3?2:6):5)}}},

 /* space: a cratered surface under a big planet, a lit base and a rocket on its pad, a comet, a station, deep stars
    (comets, the Moon, Mars towns, destinations, mining, the shade, copies) */
 space(t){const g=ROWS-4;sky(t,F(COLS*ROWS/24),0,g,17,.94);for(let i=0;i<F(COLS/10);i++){let x=(hr(i,1,19)*COLS-t*.3*(1+hr(i,2,19)))%COLS;if(x<0)x+=COLS;const y=F(hr(i,3,19)*(g-1));if(!hud(x,y))pe(x,y,'∙',6)}
  /* the planet: a lit crescent on the right, ramp shading, slow drifting cloud bands */
  const px=COLS*.86,py=ROWS*.05,PR=Math.max(4,ROWS*.6);
  for(let y=0;y<g;y++)for(let x=F(px-PR*2.2);x<COLS;x++){if(hud(x,y))continue;const dx=(x-px)/2.1,dy=y-py,d=Math.hypot(dx,dy)/PR;if(d>1)continue;const z=Math.sqrt(1-d*d),l=Math.max(0,-dx/PR*.8+dy/PR*.25+z*.2-.15);
   const k=Math.min(8,F(l*9));if(k<1){pt(x,y,' ',0);continue}const band=hr(F(dx*1.2+t*.5),F(dy),71)>.65;pt(x,y,RAMP[k],band?3:k>5?6:k>2?1:5)}
  for(let a=Math.PI*.45;a<Math.PI*1.05;a+=.015)pe(px+Math.cos(a)*(PR+.7)*2.1,py+Math.sin(a)*(PR+.7),'·',1);
  /* a comet crossing slowly */
  const cp=(t%26)/26;if(cp<.6){const k=cp/.6,x=COLS*(.08+k*.5),y=1+k*(g*.45);pt(x,y,'✦',6);for(let j=1;j<14;j++)pe(x-j*1.5,y-j*.33,j<3?'═':j<7?'─':'·',j<4?6:5)}
  /* a station drifting */
  const sx=F(COLS*.3+Math.sin(t*.07)*COLS*.08),sy=2;tx(sx,sy,'─┼▪┼─',5);pt(sx+2,sy,'▪',lit(1,t,.8)?1:5);
  /* the surface: rolling crust line, dotted regolith, craters */
  const ht=x=>R(Math.sin(x*.06)*.9+Math.sin(x*.021+1.3)*.8);
  for(let x=0;x<COLS;x++){const y0=g+ht(x),a=ht(x-1),b=ht(x+1);pt(x,y0,b<ht(x)?'╱':a<ht(x)?'╲':'▁',0);blank(x,y0+1,x,ROWS-1);for(let y=y0+1;y<ROWS;y++){const dd=y-y0;if(hr(x,y,25)<.25+dd*.15)pt(x,y,dd>2?'░':hr(x,y,26)>.5?'·':'.',5)}}
  for(let i=0;i<Math.max(3,F(COLS/22));i++){const x=F(hr(i,1,23)*COLS),w=4+F(hr(i,2,23)*4),y=Math.min(ROWS-1,g+ht(x)+1+F(hr(i,3,23)*2));pt(x,y,'╰',5);hline(x+1,x+w-1,y,'─',5);pt(x+w,y,'╯',5);hline(x+1,x+w-1,y-1,' ',0)}
  /* the base: domes joined by tubes, lit windows, a mast with a beacon */
  const bx=F(COLS*.12);for(let k=0;k<3;k++){const x=bx+k*8,y=g+ht(x+2)-1;blank(x,y-1,x+3,y);tx(x,y-1,'╭──╮',5);pt(x,y,'│',5);pt(x+3,y,'│',5);for(let j=1;j<3;j++){const on=lit(k*5+j,t,.75);pt(x+j,y,on?'▪':'·',on?1:5)}if(k<2)tx(x+4,y,'════',5)}
  halo(bx+10,g+ht(bx+10)-1,4,5);const mx=bx+26,my=g+ht(mx)-1;for(let y=my-4;y<=my;y++)pt(mx,y,'│',5);pt(mx-1,my-3,'┤',5);pt(mx+1,my-2,'├',5);const bl=Math.sin(t*2.5)>0;pt(mx,my-5,bl?'•':'·',2);if(bl)halo(mx,my-5,1.5,2);
  /* the rocket on its pad, pad lights */
  const rx=F(COLS*.5),ry=g+ht(rx+1)-1;blank(rx,ry-4,rx+2,ry);pt(rx+1,ry-4,'▲',6);tx(rx,ry-3,'│▪│',5);pt(rx+1,ry-3,'▪',1);tx(rx,ry-2,'│ │',5);tx(rx,ry-1,'│ │',5);tx(rx,ry,'╱▔╲',5);hline(rx-3,rx+5,ry+1,'▔',5);
  for(let j=-3;j<=5;j+=4){const on=lit(j+9,t*2,.6);pt(rx+j,ry,on?'•':'·',on?2:5)}
  /* a shuttle climbs away on a slow loop */
  const s2=(t%18)/18;if(s2<.7){const k=s2/.7,x=rx+10+k*COLS*.25,y=ry-3-k*(g*.6);tx(x,y,'▄▄►',5);pt(x-1,y,'•',6);pe(x-2,y,'·',5);pe(x-3,y,'.',5)}},

 /* net: a circuit of nodes and traces with pulses of data running along them, a bright core chip, racks below
    (the web, the first mind, jobs, uploads, one grid). crash = the network failing, a market line falling (2008, forgetting) */
 net(t,v){const L=netLayout(),crash=v==='crash',g=ROWS-2;
  for(let y=1;y<g;y+=2)for(let x=(y*3)%4;x<COLS;x+=4)if(!hud(x,y))pe(x,y,'·',5);
  /* traces */
  L.links.forEach((k,i)=>{const dead=crash&&hr(i,F(t*1.5),7)<.35;if(dead)return;for(const[x,y,ch]of k.cells)pt(x,y,ch,5)});
  /* pulses: bright heads with a short fading wake */
  L.links.forEach((k,i)=>{const n=k.cells.length;if(!n||(crash&&hr(i,3,9)<.6))return;const sp=.2+hr(i,1,13)*.3,dir=hr(i,2,13)<.5?1:-1;let ph=(t*sp+hr(i,4,13))%1;if(dir<0)ph=1-ph;const p=F(ph*n);
   for(let j=0;j<4;j++){const q=p-j*dir;if(q>=0&&q<n){const[x,y,ch]=k.cells[q];pt(x,y,j?ch:'•',j===0?6:j<2?1:0)}}});
  /* nodes */
  L.nodes.forEach((n,i)=>{const fail=crash&&hr(i,F(t*.7),5)<.4,on=lit(i,t*2,.7);
   if(n.big){tx(n.x-1,n.y-1,'┌─┐',5);tx(n.x-1,n.y+1,'└─┘',5);pt(n.x-1,n.y,'│',5);pt(n.x+1,n.y,'│',5);pt(n.x,n.y,fail?'×':'■',fail?2:(on?1:5))}
   else{pt(n.x-1,n.y,'[',5);pt(n.x+1,n.y,']',5);pt(n.x,n.y,fail?'×':'▪',fail?2:(on?6:1))}});
  /* the core: a big chip that breathes */
  const c=L.core,b=(Math.sin(t*1.2)+1)/2,cc=crash?5:1;blank(c.x-4,c.y-1,c.x+4,c.y+1);if(!crash)halo(c.x,c.y,4.5,1);
  tx(c.x-4,c.y-1,'╔═══════╗',cc);tx(c.x-4,c.y+1,'╚═══════╝',cc);pt(c.x-4,c.y,'║',cc);pt(c.x+4,c.y,'║',cc);
  for(let j=-3;j<=3;j++){const l=1-Math.abs(j)/4+b*.5;pt(c.x+j,c.y,crash?(hr(j,F(t*2),3)<.3?'×':'·'):l>1.1?'█':l>.8?'▓':'▒',crash?2:l>1?6:1)}
  for(let j=-3;j<=3;j+=2){pe(c.x+j,c.y-2,'╥',5);pe(c.x+j,c.y+2,'╨',5)}
  /* racks along the floor */
  for(let x=1;x<COLS-3;x+=5){pt(x,g,'▐',5);pt(x+3,g,'▌',5);for(let j=1;j<3;j++){const on=lit(x*3+j,t*4,crash?.15:.55);pt(x+j,g,on?'▪':'·',on?(hr(x,j,3)<.25?2:1):5)}hline(x,x+3,g+1,'▀',5)}
  if(crash){/* a market line sliding down across the screen, candles, dust falling */
   let prev=null;for(let x=0;x<COLS;x++){const y=R(2+Math.pow(x/COLS,1.3)*(ROWS-6)+Math.sin(x*.45+t*1.2)*1.1);const ch=prev===null||y===prev?'─':y>prev?'╲':'╱';pt(x,y,ch,2);prev=y}
   for(let i=0;i<Math.max(5,F(COLS/14));i++){const x=F(hr(i,1,51)*COLS),y0=3+F(Math.pow(x/COLS,1.3)*(ROWS-7));pt(x,y0,'┬',5);pt(x,y0+1,'▐',hr(i,3,51)<.4?2:5);pt(x,y0+2,'┴',5)}
   for(let i=0;i<F(COLS/5);i++){const x=hr(i,1,53)*COLS,y=(t*1.5+hr(i,2,53)*ROWS)%(ROWS-2);pe(x,y,i%3?'·':'.',5)}}},

 /* city: the present-day city at night, after the welcome wallpaper: far band, a tower, dense lit blocks, car lights.
    reach >= 5 puts a moon in the sky, life >= 6 brings trees to the streets */
 city(t){const d=(S&&S.st)||{},hz=ROWS-3,vx=F(COLS*.5);
  sky(t,F(COLS*ROWS/22),0,hz-3,11);
  if(d.reach>=5){const mx=F(COLS*.82),my=Math.max(1,F(ROWS*.15));halo(mx,my,3,5);tx(mx,my,'▐█',6);pt(mx+2,my,'▌',5)}
  /* far band: low haze blocks with a few warm specks */
  farBand(hz-F(ROWS*.32),Math.max(2,F(ROWS*.14)),21,t);
  /* the tower, rising out of the middle with a blinking light */
  const tw=F(COLS*.62),top=1,bl=Math.sin(t*2.4)>0;pt(tw,top,bl?'■':'·',2);if(bl)halo(tw,top,1.5,2);pt(tw,top+1,'│',6);tx(tw-1,top+2,'┌┴┐',5);tx(tw-1,top+3,'▓█▓',5);pt(tw,top+3,'█',6);hline(tw-2,tw+2,top+4,'═',5);tx(tw-1,top+5,'▐I▐',1);hline(tw-2,tw+2,top+6,'═',5);
  for(let y=top+7;y<hz;y++){pt(tw-1,y,'║',5);pt(tw,y,(y-top)%3?' ':'─',5);pt(tw+1,y,'║',5)}
  /* mid band then near blocks, each a dim box with lit windows; near blocks are taller and brighter */
  for(const[L,seed,hmin,hmax,ec,p]of[[0,31,.25,.5,5,.3],[1,37,.15,.62,5,.42]]){
   for(let x=-2+L*3,i=0;x<COLS;i++){const w=4+F(hr(i,1,seed)*(L?7:5)),h=R(ROWS*(hmin+hr(i,2,seed)*(hmax-hmin))*(hr(i,3,seed)<.12?1.35:1)),yb=hz-(L?0:1);
    if(L&&Math.abs(x+w/2-tw)<3&&h>ROWS*.4){x+=w;continue}
    block(x,Math.max(2,yb-h),w,yb,t,i*7+L*999,{floors:L&&w>6,p,ec});
    if(L&&hr(i,4,seed)<.2){const ax=x+F(w/2),ay=Math.max(1,yb-h-1);pt(ax,ay,'╷',5);if(Math.sin(t*2+i)>.6)pt(ax,ay-1,'·',2)}
    x+=w+(hr(i,5,seed)<.35?1:0)}}
  /* the street: two lanes of car lights, white one way and red-orange the other; trees when life is strong */
  hline(0,COLS-1,hz+1,'─',5);
  const nc=Math.max(10,F(COLS/7));for(let i=0;i<nc;i++){const dir=i%2?1:-1,sp=2+hr(i,2,41)*3;let x=(hr(i,3,41)*COLS+t*sp*dir)%(COLS+4);if(x<0)x+=COLS+4;x-=2;const y=hz+(dir>0?2:1);
   pt(x,y,'•',dir>0?6:2);pe(x-dir,y,'·',5);pe(x-2*dir,y,'.',5)}
  if(d.life>=6)for(let x=3;x<COLS;x+=7)pt(x,hz+1,'♣',1);
  ground(ROWS-1,' ',0);for(let x=0;x<COLS;x+=3)pe(x+(F(t)%3),ROWS-1,'·',5)},

 /* heat: a white sun over baked, cracked ground, heat shimmer, a shrinking reservoir, mesas and pylons
    (heat years, water wars, the shade failing, boiling oceans) */
 heat(t){const g=ROWS-4,cx=F(COLS*.5),cy=Math.max(2,F(ROWS*.22));
  for(let y=0;y<g;y++)for(let x=0;x<COLS;x++){if(hud(x,y))continue;const d=Math.hypot((x-cx)/2.2,(y-cy)*1.1);if(d<1.5)pt(x,y,'█',6);else if(d<2.3)pt(x,y,'▓',6);else if(d<3)pt(x,y,'▒',2);else{const k=Math.max(0,1-d/(ROWS*.8+COLS*.06));if(k>.05&&hr(x,y,F(t*2))<k*.9)pt(x,y,RAMP[Math.min(5,1+F(k*6))],k>.55?2:1)}}
  for(let a=0;a<6.283;a+=.524){const rr=4.4+Math.sin(t*1.5+a*3)*.5;pe(cx+Math.cos(a+t*.05)*rr*2.2,cy+Math.sin(a+t*.05)*rr*.9,'+',2)}
  /* shimmer low over the land */
  for(let y=g-4;y<g;y++)for(let x=0;x<COLS;x++)if(Math.sin(x*.4-t*2.5+y*1.3)+Math.sin(x*.13+t)>1.7)pt(x,y,'≈',2);
  /* mesas: dark silhouettes with a lit top edge */
  [[.12,8,3],[.3,11,2],[.74,9,4],[.92,12,2]].forEach(([u,w,h])=>{const x0=F(COLS*u-w/2);for(let k=0;k<h;k++){const y=g-h+k,a=x0-k,b=x0+w+k-1;blank(a,y,b,y);pt(a,y,'╱',5);pt(b,y,'╲',5)}hline(x0+1,x0+w-2,g-h-1,'▁',1)});
  /* pylons standing in the heat */
  for(let x=F(COLS*.06);x<COLS;x+=F(COLS/4)){tx(x,g-5,'╤═╤',5);for(let y=g-4;y<g-1;y++)tx(x,y,'│ │',5);tx(x,g-1,'╱ ╲',5)}for(let x=0;x<COLS;x++)if(hr(x,1,3)<.4)pe(x,g-5+Math.round(Math.abs(Math.sin(x*3.14159/F(COLS/4)))*1),'·',5);
  /* cracked earth: polygons of dry mud, denser near */
  hline(0,COLS-1,g,'▁',1);for(let y=g+1;y<ROWS;y++){const cs=Math.max(4,9-(y-g)*2);for(let x=0;x<COLS;x++){const cxl=F((x+y*3)/cs);if((x+y*3)%cs===0)pt(x,y,hr(cxl,y,37)>.5?'╱':'╲',5);else if(hr(cxl,y,38)>.7&&(x+y)%cs===2)pt(x,y,'─',5);else if(hr(x,y,39)<.18)pt(x,y,'·',5)}}
  /* the reservoir, low and slowly shrinking */
  const rw=F(COLS*.14+Math.sin(t*.1)*3),rx=F(COLS*.6);blank(rx-2,g+1,rx+rw+1,g+1);for(let j=0;j<rw;j++)pt(rx+j,g+1,Math.sin(t*2+j)>.4?'~':'─',3);tx(rx-2,g+1,'╲▁',5);tx(rx+rw,g+1,'▁╱',5)},

 /* sun: the sun close up, boiling surface and corona; the Dyson swarm of mirrors fills in with S.swarm
    (Mercury taken apart, the swarm, keeping the sun young, a brain around it, the dimming, the shared sun) */
 sun(t){sky(t,F(COLS/2),0,ROWS,29);const cx=F(COLS/2),cy=F(ROWS/2),Rr=Math.max(2.5,Math.min(ROWS/2-1.5,6)),fill=clamp((S&&S.swarm)||0,0,1);
  halo(cx,cy,Rr*2.2,1);
  for(let y=F(cy-Rr);y<=cy+Rr;y++)for(let x=F(cx-Rr*2);x<=cx+Rr*2;x++){const d=Math.hypot((x-cx)/2,y-cy)/Rr;if(d>1)continue;const f=hr(x,y,F(t*3)),gr=(Math.sin(x*1.1+t*.8)+Math.sin(y*2.3-t*.6))*.12;const l=1-d*d*.7+gr+f*.12;
   pt(x,y,l>1.02?'▓':l>.88?'@':l>.72?'%':l>.55?'#':'*',l>.95?6:2)}
  /* prominences: small loops of fire off the limb */
  for(let i=0;i<4;i++){const a=hr(i,1,5)*6.283+t*.03,k=(Math.sin(t*.6+i*2)+1)/2;for(let j=0;j<3;j++){const rr=Rr+.7+j*.6*k;pe(cx+Math.cos(a)*rr*2,cy+Math.sin(a)*rr,j?'·':'+',2)}}
  /* a small rocky world being taken apart, debris trailing off it */
  const mx=F(COLS*.14),my=F(ROWS*.62);tx(mx,my-1,'▄▄',5);tx(mx-1,my,'▐  ▌',5);tx(mx,my+1,'▀▀',5);pt(mx+1,my,'·',1);for(let i=0;i<5;i++){const k=(t*.15+i/5)%1;pe(mx+3+k*COLS*.12,my-k*2,'·',k<.5?1:5)}
  /* the swarm: always a sparse ring, filling in as S.swarm grows; mirrors in front of the disc are dark specks */
  const n=F(40+fill*260),rmax=Math.min(COLS/5,Rr*3.2);for(let i=0;i<n;i++){const tilt=[.38,.55,.7][i%3],a=hr(i,1,41)*6.283+t*(.05+hr(i,2,41)*.1),r=Rr+1.4+hr(i,3,41)*rmax;
   const x=cx+Math.cos(a)*r*2,y=cy+Math.sin(a)*r*tilt,front=Math.sin(a)>0,over=Math.hypot((x-cx)/2,y-cy)<Rr+.3;
   if(over&&!front)continue;if(i<40){if(over)pt(x,y,' ',0);else pe(x,y,'·',5);continue}
   if(over)pt(x,y,'▪',5);else pt(x,y,Math.sin(t*2+i)>.8?'═':'─',i%9?1:6)}},

 /* ships: a fleet of long starships with engine glow crossing streaking stars, a light sail, a far galaxy
    (leaving Earth, the first starship, across the galaxy, the locals, sails) */
 ships(t){for(let i=0;i<F(COLS*.8);i++){const s=.4+hr(i,3,5)*2.6,x=COLS-((t*s*3+hr(i,1,5)*COLS)%COLS),y=F(hr(i,2,5)*ROWS);if(hud(x,y))continue;
   if(s>2.4){pt(x,y,'─',6);pe(x+1,y,'─',5);pe(x+2,y,'·',5)}else pe(x,y,s>1.2?'·':'.',5)}
  /* a far spiral galaxy */
  const gx=F(COLS*.84),gy=F(ROWS*.3);for(let i=0;i<60;i++){const a=i*.35+t*.02,r=.6+i*.075;for(const s of[0,Math.PI])pe(gx+Math.cos(a+s)*r*2.4,gy+Math.sin(a+s)*r*.6,i<8?':':'·',i<8?6:5)}pt(gx,gy,'•',6);halo(gx,gy,1.6,5);
  /* a light sail on its rigging, catching light */
  const sx=F(COLS*.6+Math.sin(t*.2)*2),sy=Math.max(1,F(ROWS*.58)),sh=F(t*2)%4;tx(sx,sy,'┌─────┐',5);for(let k=1;k<4;k++){tx(sx,sy+k,'│',5);tx(sx+6,sy+k,'│',5);for(let j=1;j<6;j++)pt(sx+j,sy+k,(j+k+sh)%4===0?'░':' ',1)}tx(sx,sy+4,'└─────┘',5);
  for(let k=1;k<5;k++){pe(sx+6+k,sy+1+k*.5,'·',5);pe(sx+6+k,sy+3-k*.5,'·',5)}pt(sx+11,sy+2,'▪',6);
  /* the fleet: long hulls, lit ports, engine glow and exhaust */
  const sh2=[{L:Math.max(20,F(COLS*.22)),y:Math.max(3,F(ROWS*.35)),x:.3},{L:11,y:Math.max(2,F(ROWS*.15)),x:.12},{L:14,y:Math.max(6,F(ROWS*.75)),x:.2}];
  sh2.forEach((s,k)=>{const x0=F(COLS*s.x+Math.sin(t*.3+k*2)*3),y=s.y,Lh=s.L;
   blank(x0,y-1,x0+Lh,y+1);hline(x0+2,x0+Lh-3,y-1,'▁',5);hline(x0+2,x0+Lh-3,y+1,'▔',5);pt(x0+1,y,'╞',5);hline(x0+2,x0+Lh-2,y,'═',5);pt(x0+Lh-1,y,'►',5);pt(x0+Lh,y,'·',5);
   for(let j=3;j<Lh-3;j+=3){const on=lit(k*40+j,t,.7);pt(x0+j,y,on?'▪':'·',on?1:5)}
   if(k===0){const rm=x0+F(Lh*.3);tx(rm-1,y-2,'╔═╗',5);tx(rm-1,y+2,'╚═╝',5);pt(x0+F(Lh*.7),y-2,'╷',5)}
   const f=Math.sin(t*6+k)>0;pt(x0,y,'▓',6);pt(x0-1,y,f?'▒':'░',1);for(let j=2;j<9+k*2;j++)pe(x0-j,y,j<4?'═':j<7?'─':'·',j<5?1:5);halo(x0,y,2,1)})},
};
Object.assign(SC,N);
})();
