/* After Life: restyled scenes, part B (art bible, Dec 15): the late "early" moments from js/19b-scenes.js.
   Solid geometric silhouettes (blocks, box lines, density ramp), one era colour (class 1), small blocky people,
   animals only implied (blocky silhouettes, eyes, legs, tracks). Everything is laid out from COLS/ROWS. */
(()=>{
const R_=Math.round,fl=Math.floor;
/* write only into empty cells, so halos and haze never cover a shape */
const soft=(x,y,ch,c)=>{x=R_(x);y=R_(y);if(x>=0&&x<COLS&&y>=0&&y<ROWS&&G[y][x]===' ')pt(x,y,ch,c)};
const row=(x0,x1,y,ch,c)=>{for(let x=R_(x0);x<=R_(x1);x++)pt(x,y,ch,c)};
/* a soft ramp of specks fading out around a light */
const halo=(cx,cy,rx,ry,c)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const d=Math.hypot((x-cx)/rx,(y-cy)/ry);if(d>=1)continue;const v=1-d+(hr(x,y,7)-.5)*.25;if(v>.12)soft(x,y,v>.6?':':v>.33?'.':'·',c)}};
/* a filled disc; fn(x,y,nx,ny) picks each cell (nx,ny in -1..1) */
const disc=(cx,cy,rx,ry,fn)=>{for(let y=Math.ceil(cy-ry);y<=cy+ry;y++)for(let x=Math.ceil(cx-rx);x<=cx+rx;x++){const nx=(x-cx)/rx,ny=(y-cy)/ry;if(nx*nx+ny*ny<=1)fn(x,y,nx,ny)}};
/* a sloped landform with straight sides: flat top from x0 to x1 on row top, widening by s per row down to base */
const mesa=(x0,x1,top,base,c,fill='░',s=1)=>{for(let y=top;y<=base;y++){const k=(y-top)*s,a=R_(x0-k),b=R_(x1+k);for(let x=a+1;x<b;x++)pt(x,y,y===top?'▄':hr(x,y,11)>.35?fill:' ',c);for(let j=0;j<Math.max(1,R_(s));j++){pt(a-j,y,'╱',c);pt(b+j,y,'╲',c)}}};
/* a peak: straight ridges falling from (cx,top) at s cells per row */
const peak=(cx,top,base,c,fill='░',s=2)=>{for(let y=top;y<=base;y++){const k=(y-top)*s;for(let x=R_(cx-k)+1;x<R_(cx+k);x++)if(hr(x,y,13)>.3)pt(x,y,fill,c);for(let j=0;j<s;j++){pt(cx-k-j,y,'╱',c);pt(cx+k+j,y,'╲',c)}}};
/* a small blocky person, 3 rows, feet on row y+2. f toggles the stride */
const man=(x,y,c=0,f=0)=>{x=R_(x);tx(x,y,'▗▖',c);tx(x,y+1,'▐▌',c);tx(x,y+2,f%2?'▐▌':'▌▐',c)};
/* a spruce: stacked straight tiers */
const spruce=(x,top,base,c,fill='▒')=>{x=R_(x);pt(x,top,'▲',c);for(let y=top+1;y<base;y++){const w=1+((y-top)%3)+fl((y-top)/3);pt(x-w,y,'╱',c);pt(x+w,y,'╲',c);for(let k=-w+1;k<w;k++)pt(x+k,y,fill,c)}pt(x,base,'┃',c)};
const twinkle=(t,n,top,bot,seed,drift=0)=>{for(let i=0;i<n;i++){const x=((hr(i,1,seed)*COLS+t*drift)%COLS+COLS)%COLS,y=top+fl(hr(i,2,seed)*(bot-top));if(y===0&&(x<24||x>COLS-24))continue;const f=Math.sin(t*1.3+i*2.1)*.5+.5;pt(x,y,f>.92?'*':f>.55?'·':'.',f>.92?6:5)}};

const N={
 /* Jebel Sahaba: two bands shoot arrows across the Nile under a hard low sun and bare mesas */
 p_battle(t){const W=COLS,g=ROWS-3,hz=g-1,rx0=fl(W*.43),rx1=fl(W*.57);
  twinkle(t,fl(W/14),1,hz-3,21);
  const sx=fl(W*.74),sy=hz-2,sr=Math.max(2,fl(ROWS*.25));halo(sx,sy,sr*4.2,sr*1.7,1);disc(sx,sy,sr*2.1,sr,(x,y,nx,ny)=>pt(x,y,ny>.35?'▓':'█',1));
  mesa(W*.06,W*.2,hz-2,hz,5);mesa(W*.62,W*.7,hz-3,hz,5);mesa(W*.82,W*.95,hz-1,hz,5);mesa(W*.3,W*.36,hz-1,hz,5);
  for(let i=0;i<3;i++){const y=hz-1-i,o=fl(t*3+i*7)%9;for(let x=o;x<W;x+=9+i*4)if(G[y][x]===' ')tx(x,y,'──',5)}
  for(let x=0;x<W;x++){const inR=x>rx0&&x<rx1;pt(x,g,inR?' ':x===rx0?'╲':x===rx1?'╱':'▀',inR?3:0);
   for(let y=g+1;y<ROWS;y++){if(inR||(y>g&&x>=rx0-(y-g)&&x<=rx1+(y-g)&&false))continue;if(hr(x,y,4)>.55)pt(x,y,'░',5)}}
  for(let y=g+1;y<ROWS;y++)for(let x=rx0+1-(y-g-1);x<rx1+(y-g);x++){const v=Math.sin(x*.5+t*1.6+y*2)+Math.sin(x*.17-t*.9);pt(x,y,v>1?'≈':v>.1?'~':'─',v>1?3:5)}
  for(let x=rx0+1;x<rx1;x++)if(G[g][x]===' '&&Math.sin(x*.7+t*2)>.4)pt(x,g,'─',3);
  [rx0-2,rx0-4,rx1+2,rx1+4].forEach((x,i)=>{const sw=Math.sin(t*1.4+i)>.2;pt(x,g-1,'│',1);pt(x+(sw?1:0),g-2,sw?'╱':'│',1)});
  const L=[.1,.16,.22,.29],Rr=[.66,.73,.8,.88];
  L.forEach((v,i)=>{const x=fl(W*v);man(x,g-3,6,i===1&&Math.sin(t*2)>0);pt(x+2,g-2,')',0)});
  Rr.forEach((v,i)=>{const x=fl(W*v);man(x,g-3,1,i===2&&Math.sin(t*2+1)>0);pt(x-1,g-2,'(',0)});
  for(let i=0;i<4;i++){const ph=(t*.45+i*.25)%1,dir=i%2?-1:1,xa=dir>0?W*.31:W*.65,xb=dir>0?W*.65:W*.31,arc=Math.min(5,g-2);
   const P=q=>[xa+(xb-xa)*q,g-2-Math.sin(q*Math.PI)*arc],[x,y]=P(ph),[x2,y2]=P(ph+.02),dy=(y2-y)/Math.abs(x2-x||1);
   const sh=Math.abs(dy)<.15?'─':(dy<0)===(dir>0)?'╱':'╲';pt(x-dir*2,y,sh,0);pt(x-dir,y,sh,0);pt(x,y,dir>0?'>':'<',2)}},

 /* The Moon, huge and close, drags a fast tide over the stromatolite shore; the stars wheel by (an 18-hour day) */
 w_moon(t){const W=COLS,ry=Math.max(3,(ROWS-3)*.42),rx=ry*2.15,cx=W*.5,cy=1+ry;
  twinkle(t,fl(W/5),1,ROWS-4,7,-1.2);
  halo(cx,cy,rx*1.6,ry*1.5,5);
  disc(cx,cy,rx,ry,(x,y,nx,ny)=>{const nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny)),l=-nx*.55-ny*.25+nz*.8,cr=hr(fl(x/3),fl(y/2),9)>.75?.22:0,v=l-cr+(hr(x,y,5)-.5)*.12;
   pt(x,y,v>.75?'█':v>.55?'▓':v>.35?'▒':v>.15?'░':v>0?':':'·',v>.55?6:v>.15?0:5)});
  const tide=Math.sin(t*.55),lvl=ROWS-4-R_(tide*1.4);
  [.07,.15,.22,.68,.77,.86,.93].forEach((v,i)=>{const x=fl(W*v),w=2+fl(hr(i,3,2)*3),h=1+(i%3);for(let k=0;k<h;k++){const ww=w-k;tx(x-ww,ROWS-1-k,(k===h-1?'▄':'█').repeat(ww*2+1),i%2?0:1)}});
  for(let y=lvl;y<ROWS;y++)for(let x=0;x<W;x++){const v=Math.sin(x*.33+t*1.4+y*1.9)+Math.sin(x*.12-t*.8+y);if(y===lvl)pt(x,y,v>.4?'≈':'─',v>.4?3:5);else if(v>1.1)pt(x,y,'≈',3);else if(v>.3)pt(x,y,'~',5);else if(G[y][x]!==' '&&y>lvl)pt(x,y,'░',5)}
  for(let y=lvl;y<ROWS;y++){const w=2+(y-lvl);for(let x=-w;x<=w;x++)if(hr(x,y,fl(t*4))>.55)pt(cx+x*2,y,'─',6)}},

 /* Lebombo bone: in a cave mouth someone cuts 29 notches, one a day, while the Moon goes through its phases */
 w_lebombo(t){const W=COLS,Rw=ROWS,n=Math.min(29,fl((t*1.4)%34)),ph=n/29;
  twinkle(t,fl(W/9),1,Rw-3,17);
  const mx=W*.5,my=Math.max(2,Rw*.24),mry=Math.max(1.6,Rw*.15),mrx=mry*2.2,c0=Math.cos(ph*Math.PI*2);
  halo(mx,my,mrx*1.9,mry*1.8,5);disc(mx,my,mrx,mry,(x,y,nx)=>{const lit=ph<.5?nx>c0:nx<-c0;pt(x,y,lit?'█':'·',lit?6:5)});
  for(let y=0;y<Rw;y++)for(let x=0;x<W;x++){const dx=(x-W/2)/(W*.44),dy=(y-Rw)/(Rw*.98),e=Math.hypot(dx,dy)-1;if(e<0)continue;
   const v=e+(hr(x,y,3)-.5)*.08;pt(x,y,v<.04?'░':v<.1?'▒':v<.2?'▓':'█',v<.1?0:5)}
  const fx=fl(W*.2),fy=Rw-2,f=fl(t*7)%3;halo(fx+1,fy,9,3.5,2);tx(fx,fy,['▐█▌','▗█▖','▐▓▌'][f],2);pt(fx+1,fy-1,f===1?'•':'·',2);row(fx-1,fx+3,fy+1,'▀',5);
  const sp=W>=110?2:1,L=29*sp+3,x0=fl(W/2-L/2),by=Rw-3;
  tx(x0-2,by-1,'▗▄',0);tx(x0+L,by-1,'▄▖',0);tx(x0-2,by+1,'▝▀',0);tx(x0+L,by+1,'▀▘',0);
  for(let x=x0-2;x<x0+L+2;x++)pt(x,by,'▓',0);
  for(let k=0;k<n;k++){const x=x0+2+k*sp;pt(x,by,k===n-1?'┃':'│',k===n-1?2:6)}
  if(n<29){const x=x0+2+n*sp,up=fl(t*5)%2;pt(x,by-1-up,'▲',6);man(x+2,by-3,0);if(!up)pt(x,by-1,'*',2)}
  else{tx(x0+L+4,by,'29',1);halo(mx,my,mrx*2.4,mry*2.2,1)}},

 /* Warren Field: twelve pits in a long line; the Moon walks along them month by month, then midwinter sun rises in the notch */
 w_calendar(t){const W=COLS,hz=fl(ROWS*.42),cyc=(t/22)%1,m=Math.min(11,fl(cyc*13)),wint=cyc>12/13;
  twinkle(t,fl(W/9),1,hz-1,31);
  const nx=fl(W*.86),sunY=hz-.4-(wint?((cyc-12/13)*13)*2.2:-2);
  if(wint){halo(nx,sunY,13,4,1);disc(nx,sunY,3.2,1.5,(x,y)=>pt(x,y,'█',1))}
  peak(fl(W*.72),hz-3,hz,5,'░',3);peak(fl(W*.99),hz-3,hz,5,'░',3);mesa(W*.48,W*.58,hz-1,hz,5);mesa(W*.02,W*.12,hz-2,hz,5);
  for(let x=nx-2;x<=nx+2;x++)for(let y=hz-1;y<=hz;y++)if(G[y][x]==='░'||G[y][x]==='╱'||G[y][x]==='╲')pt(x,y,' ',0);
  if(wint)disc(nx,sunY,3.2,1.5,(x,y)=>{if(y<=hz)pt(x,y,'█',1)});
  row(0,W-1,hz+1,'─',5);for(let y=hz+2;y<ROWS;y++)for(let x=0;x<W;x++)if(hr(x,y,8)>.82)pt(x,y,(y+x)%3?',':'·',5);
  const P=i=>[fl(W*.06+i*(W*.66/11)),ROWS-3-R_(Math.sin(i/11*Math.PI)*Math.max(1,ROWS-hz-5))];
  if(!wint){const [px]=P(m),my=Math.max(1,hz-3-R_(Math.sin(m/11*Math.PI)*(hz-3)*.6)),ph=((t*.9)%1);disc(px+1.5,my,2.2,1,(x,y,ex)=>pt(x,y,ex>Math.cos(ph*6.28)?'█':'·',6));halo(px+1.5,my,6,2.4,5)}
  for(let i=0;i<12;i++){const [x,y]=P(i),lit=wint?Math.sin(t*3-i*.5)>-.2:i===m;tx(x,y,'▗▄▄▖',lit?1:0);tx(x,y+1,'▝▀▀▘',lit?1:5);if(lit)halo(x+1.5,y+.5,5,1.6,1);if(wint&&i===11)for(let k=1;k<12;k++)soft(x+4+(nx-x-4)*k/12,y-(y-hz)*k/12,'·',1)}
  man(fl(W*.03),ROWS-4,0)},

 /* A comet sweeps past the young Earth; its long tail sheds dust that falls toward the planet's limb */
 gb_comet(t){const W=COLS,Rw=ROWS;twinkle(t,fl(W/3),1,Rw,41);
  const ecx=W*.5,ecy=Rw*2.6,erx=W*.95,ery=Rw*2.6-Rw*.68;
  for(let y=fl(Rw*.5);y<Rw;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-ecx)/erx,(y-ecy)/ery);if(d>1.04)continue;
   if(d>1){soft(x,y,d>1.025?'·':'.',3);continue}const e=1-d;
   pt(x,y,e<.012?'▄':e<.03?'▓':hr(x,y,6)>.6+(e*3)?(Math.sin(x*.3+t*.3+y)>.3?'~':'░'):' ',e<.012?3:e<.03?3:5)}
  const ph=(t*.05)%1,hx=W*(1.08-ph*1.25),hy=1.5+ph*Rw*.22,Lt=Math.min(W*.5,80);
  for(let j=Lt;j>0;j--){const w=fl(j/18),y0=hy-j*.14;for(let k=-w;k<=w;k++){const x=hx+j,y=R_(y0+k),q=j/Lt+Math.abs(k)/(w+1)*.5,v=1-q+(hr(R_(x),y,fl(t*3))-.5)*.25;
   if(v>.15)pt(x,y,v>.85?'▓':v>.7?'▒':v>.5?'░':v>.32?':':'·',v>.7?6:v>.32?1:5)}}
  for(let j=4;j<Lt*.8;j+=3)soft(hx+j*1.1,hy-j*.3,'─',3);
  halo(hx,hy,7,2.4,1);pt(hx,hy,'█',6);pt(hx-1,hy,'▐',6);pt(hx+1,hy,'▌',6);
  for(let i=0;i<22;i++){const k=(t*.35+hr(i,2,4))%1,x0=hx+4+hr(i,1,4)*Lt*.8;pt(x0-k*8,hy+k*(Rw*.75)-(x0-hx)*.14*(1-k),k<.5?'·':'.',1)}},

 /* Rafts paddle over open sea at night toward a far shore where the smoke of strangers' fires rises */
 gb_sea(t){const W=COLS,hz=fl(ROWS*.44);twinkle(t,fl(W/6),1,hz-1,53);
  const ix0=fl(W*.66),ix1=fl(W*.97);
  for(let s=0;s<2;s++){const sx=ix0+fl((ix1-ix0)*(.3+s*.4));rise(10,sx-1,sx+1,hz-1,t+s*4,.8,['░','▒',':','░','·'],5,61+s,.55)}
  row(ix0+2,ix1-2,hz-1,'▄',0);row(ix0,ix1,hz,'█',0);pt(ix0+1,hz-1,'▗',0);pt(ix1-1,hz-1,'▖',0);
  [ix0+fl((ix1-ix0)*.3),ix0+fl((ix1-ix0)*.7)].forEach((x,i)=>{const f=Math.sin(t*6+i*2)>0;pt(x,hz-1,f?'•':'*',2);halo(x,hz-1,4,1.4,2)});
  for(let y=hz+1;y<ROWS;y++){const d=(y-hz)/(ROWS-hz);for(let x=0;x<W;x++){const v=Math.sin(x*(.5-d*.3)+t*1.1+y*2.3)+Math.sin(x*.13-t*.6+y);if(v>1.5-d*.6)pt(x,y,'≈',3);else if(v>.9-d*.4)pt(x,y,d<.4?'─':'~',5)}
   const rx=ix0+fl((ix1-ix0)*.5);for(let k=-1;k<=1;k++)if(hr(rx+k,y,fl(t*5))>.5)pt(rx+k*3+fl(Math.sin(t+y)*2),y,'─',2)}
  row(0,ix0-1,hz,'─',5);
  const rafts=[[.36,hz+1,3,0],[.12,hz+3,4,1],[.44,ROWS-3,5,2]];
  rafts.forEach(([v,y,n,i])=>{if(y>=ROWS-1)y=ROWS-2;const x=fl(W*v+((t*.9+i*7)%8)),b=Math.sin(t*1.3+i)>.6?1:0,len=n*3+2;
   row(x,x+len,y+b,'▀',1);for(let k=0;k<n;k++){const px=x+1+k*3,pf=fl(t*2+k)%2;pt(px,y-2+b,'▗',0);pt(px,y-1+b,'█',0);pt(px+1,y-1+b,pf?'╲':'─',0);if(i===2)pt(px+2,y+b,pf?'╲':'│',0)}
   for(let k=1;k<5;k++)soft(x-k*2,y+b,'·',5)})},

 /* Burnt City: two players at a board game by lamplight, a pair of dice tumbling, flat mud-brick roofs behind */
 gb_dice(t){const W=COLS,Rw=ROWS,g=Rw-2;twinkle(t,fl(W/9),1,fl(Rw*.4),71);
  let x=0,i=0;while(x<W){const w=8+fl(hr(i,1,8)*14),h=2+fl(hr(i,2,8)*Math.max(2,Rw*.3)),top=fl(Rw*.55)-h;row(x,x+w-1,top,'▄',5);
   for(let y=top+1;y<=g-3;y++)for(let k=x;k<x+w;k++)pt(k,y,hr(k,y,9)>.4?'░':' ',5);if(hr(i,3,8)>.45){const wx=x+2+fl(hr(i,4,8)*(w-4));pt(wx,top+1,'▐',Math.sin(t*.7+i)>-.6?2:5)}x+=w+1+fl(hr(i,5,8)*3);i++}
  row(0,W-1,g-2,'─',5);for(let y=g-1;y<Rw;y++)for(let k=0;k<W;k++)if(hr(k,y,12)>.7)pt(k,y,'░',5);
  const cx=fl(W/2),cells=10,bw=cells*2+1,bx=cx-fl(bw/2),by=g-2,ph=(t*.4)%1,rolling=ph<.45,st=fl(t*.4);
  tx(bx,by,'┌'+'─┬'.repeat(cells-1)+'─┐',1);tx(bx,by+1,'│'+' │'.repeat(cells),1);tx(bx,by+2,'└'+'─┴'.repeat(cells-1)+'─┘',1);
  const pa=(st*3)%cells,pb=(st*2+5)%cells;pt(bx+1+pa*2,by+1,'▲',6);pt(bx+1+pb*2,by+1,'▼',0);
  man(bx-6,by-1,0);tx(bx-5,by+1,'▄▄',0);man(bx+bw+4,by-1,1);tx(bx+bw+3,by+1,'▄▄',1);
  const lx=bx+bw+1;halo(cx,by-2,W*.22,3,2);pt(cx,by-1,Math.sin(t*9)>0?'•':'·',2);
  const F=[' • ','• •','•••',': :',':•:',':::'];
  for(let d=0;d<2;d++){const f=rolling?fl(t*10+d*3)%6:(st*(d+2)+d)%6,dx=rolling?R_((ph/.45-1)*W*.08*(d?1:-1)):0,dy=rolling?R_(Math.abs(Math.sin(ph*14+d))*2):0,x0=cx-7+d*9+dx,y0=by-4-dy;
   tx(x0,y0,'┌───┐',6);tx(x0,y0+1,'│'+F[f]+'│',6);tx(x0,y0+2,'└───┘',6)}},

 /* Tiktaalik: a flat, blocky fish at the edge of a muddy stream pushes up on its fins and snaps at insects */
 s_legs(t){const W=COLS,Rw=ROWS,g=Rw-3,wx=fl(W*.48);twinkle(t,fl(W/12),1,fl(Rw*.35),81);
  const sx=fl(W*.18),sy=fl(Rw*.3);halo(sx,sy,16,4.5,1);disc(sx,sy,3.3,1.5,(x,y)=>pt(x,y,'█',1));
  peak(fl(W*.84),g-4,g-1,5,'░',3);mesa(W*.55,W*.68,g-2,g-1,5);
  for(let x=0;x<W;x++){const shore=x>=wx;pt(x,g,shore?'▀':' ',0);for(let y=g+1;y<Rw;y++){if(shore)pt(x,y,hr(x,y,4)>.5?'░':'·',5);else{const v=Math.sin(x*.4+t*1.3+y*2)+Math.sin(x*.15-t*.7);pt(x,y,v>1?'≈':v>.2?'~':'─',v>1?3:5)}}
   if(!shore){const v=Math.sin(x*.5+t*1.7);if(v>.5)pt(x,g,'─',3)}}
  for(let i=0;i<9;i++){const x=wx+4+fl(hr(i,1,9)*(W-wx-8)),h=1+fl(hr(i,2,9)*3);for(let k=1;k<=h;k++)pt(x,g-k,'│',1);pt(x,g-h-1,hr(i,3,9)>.5?'┬':'╵',1);if(h>1)pt(x+1,g-h,'┐',1)}
  const up=Math.sin(t*1.1)>.3?1:0,step=fl(t*1.1/Math.PI)%2,fx=wx-9;
  tx(fx,g-1-up,'▗▄▄▄▄▄▄',0);tx(fx+7,g-1-up,'▄▄▖',0);pt(fx+8,g-1-up,'•',6);
  tx(fx-3,g,'▀▀▀█████████▀',0);if(up){tx(fx,g-1,'██████████',0);pt(fx+9,g-1,'▘',0)}
  pt(fx+6+step,g+1,'╱',0);pt(fx+1,g+1,'╲',0);for(let k=0;k<5;k++)if(hr(k,fl(t*3),2)>.3)pt(fx+12+k*2+(k%2),g+1,'·',5);
  for(let i=0;i<6;i++){const a=t*(1.6+i*.3)+i*2,x=fx+12+Math.cos(a)*(3+i)+i,y=g-3-up-Math.abs(Math.sin(a*1.3))*2-(i%3);pt(x,y,Math.sin(a*7)>0?'°':'·',6)}
  if(up)pt(fx+11,g-2,'*',1)},

 /* Late Devonian: a slime bloom chokes the sea; dead grey reefs, a few still alive in the era colour, bubbles that give out */
 s_devonian(t){const W=COLS,Rw=ROWS;
  for(let y=0;y<3;y++)for(let x=0;x<W;x++){const v=Math.sin(x*.21+t*.35+y*1.3)+Math.sin(x*.07-t*.2)+(hr(x,y,2)-.5);if(y===0&&(x<24||x>W-24)&&v<1.2)continue;if(v>1.1-y*.5)pt(x,y,y?'░':'▒',y?5:4);else if(v>.2)pt(x,y,'·',5)}
  for(let i=0;i<fl(W/3);i++){const y=3+((t*.5+hr(i,2,3)*(Rw))%(Rw-5)),x=hr(i,1,3)*W+Math.sin(t*.5+i)*1.5;pt(x,y,hr(i,4,3)>.7?'∙':'·',5)}
  for(let y=fl(Rw*.5);y<Rw-1;y++)for(let x=0;x<W;x++)if(hr(x,y,fl(t*.6))>.97-(y/Rw)*.06)soft(x,y,'░',5);
  let x=1,i=0;while(x<W-2){const w=3+fl(hr(i,1,5)*5),h=2+fl(hr(i,2,5)*(Rw*.4)),alive=hr(i,3,5)>.72,top=Rw-1-h;
   for(let y=top;y<Rw-1;y++){const k=y-top,ww=Math.min(w,1+k);for(let j=0;j<ww;j++){const xx=x+j+fl((w-ww)/2);pt(xx,y,alive?(k===0?'▄':(j+y)%3?'▓':'▒'):(k===0?(hr(xx,y,6)>.5?'▖':'▗'):hr(xx,y,7)>.35?'░':' '),alive?1:5)}}
   if(alive){for(let j=0;j<w;j++)if(Math.sin(t*2+j*1.7+i)>.6)pt(x+j,top-1,'·',6);const by=((t*1.2+i)%(Rw*.6));if(by<Rw*.45)pt(x+fl(w/2)+fl(Math.sin(t*3+i)),top-1-by,by<Rw*.3?'°':'·',by<Rw*.3?6:5)}
   x+=w+1+fl(hr(i,4,5)*4);i++}
  row(0,W-1,Rw-1,'▀',5)},

 /* First mammals: a dinosaur's pillar legs tramp through a night forest while small bright eyes watch from a burrow */
 s_mammals(t){const W=COLS,Rw=ROWS,g=Rw-2;twinkle(t,fl(W/9),1,fl(Rw*.45),91);
  const mx=W-30,my=2;halo(mx,my,9,2.6,5);tx(mx-1,my-1,'▗▄▖',6);tx(mx-2,my,'▐███▌',6);tx(mx-1,my+1,'▝▀▘',6);
  for(let i=0;i<fl(W/9);i++){const x=fl(hr(i,1,13)*W),top=fl(Rw*.25+hr(i,2,13)*Rw*.25);spruce(x,top,g-1,5,'░')}
  for(let i=0;i<fl(W/22);i++){const x=fl(hr(i,1,19)*W),top=fl(Rw*.15+hr(i,2,19)*Rw*.2);spruce(x,top,g-1,0,'▒')}
  row(0,W-1,g,'▀',0);for(let x=0;x<W;x++)if(hr(x,g+1,5)>.55)pt(x,g+1,'░',5);
  const span=W+40,bx=((t*1.6)%span)-20,stride=(t*1.6/7)%2,lifted=stride<1?0:1;
  for(let L=0;L<2;L++){const lift=L===lifted?R_(Math.sin(((t*1.6/7)%1)*Math.PI)*2):0,lx=R_(bx+L*14-(L===lifted?3:0));
   for(let y=0;y<g-lift;y++)tx(lx,y,'█████',5);tx(lx-1,g-lift,'▀█▀█▀█▀',5)}
  row(R_(bx)-4,R_(bx)+22,0,'▀',5);
  for(let k=0;k<5;k++){const px=R_(bx)-14-k*14;if(px>0)tx(px,g+1,'╲│╱',0)}
  const hx=fl(W*.62),near=Math.abs(bx-hx)<16;tx(hx-3,g-1,'▗▄▄▄▄▄▖',0);tx(hx-1,g,'   ',0);
  if(!near&&Math.sin(t*1.3)>-.7){pt(hx-1,g,'•',1);pt(hx+1,g,'•',1);halo(hx,g,5,1.4,1)}
  const ex=fl(W*.2),blink=Math.sin(t*.9+2)>-.4;if(blink&&Math.abs(bx-ex)>12){pt(ex,g-1,'•',1);pt(ex+1,g-1,'•',1)}
  for(let i=0;i<5;i++){const x=hr(i,1,23)*W+Math.sin(t*.7+i)*3,y=g-2-hr(i,2,23)*Rw*.4;if(Math.sin(t*2+i*3)>.4)pt(x,y,'·',6)}},

 /* Lucy: a small upright walker crosses the open grass, hands free, leaving the trees behind */
 s_upright(t){const W=COLS,Rw=ROWS,g=Rw-2;twinkle(t,fl(W/14),1,fl(Rw*.3),101);
  const sx=W-30,sy=2;halo(sx,sy,14,3.6,1);disc(sx,sy,3,1.3,(x,y)=>pt(x,y,'█',1));
  mesa(W*.3,W*.42,g-3,g-2,5);mesa(W*.75,W*.8,g-4,g-2,5,'░',1.5);
  const tree=(x,top,c,big)=>{const w=big?9:5;row(x-w+2,x+w-2,top,'▄',c);row(x-w,x+w,top+1,'█',c);row(x-w+1,x+w-1,top+2,'▀',c);pt(x-1,top+3,'╲',c);pt(x+1,top+3,'╱',c);for(let y=top+3;y<g;y++)pt(x,y,'┃',c)};
  tree(fl(W*.08),g-Math.max(5,fl(Rw*.55)),0,1);tree(fl(W*.55),g-4,5,0);tree(fl(W*.92),g-5,5,0);
  if(Math.sin(t*.6)>-.3)tx(fl(W*.08)+3,g-Math.max(5,fl(Rw*.55))+2,'▗▖',0);
  for(let x=0;x<W;x++){const s=Math.sin(t*1.5+x*.35),h=hr(x,1,4);pt(x,g,'▀',5);if(h>.45)pt(x+(s>.3?1:0),g-1,h>.85?'│':s>.3?'╱':'╵',h>.8?1:5);pt(x,g+1,hr(x,2,4)>.6?'░':' ',5)}
  const span=W+10,x=((t*2.4)%span)-4;man(x,g-3,6,fl(t*4));pt(x+2,g-2,'▄',0);
  for(let k=1;k<12;k++){const px=fl(x)-k*3;if(px>0)pt(px+(k%2),g+1,'▄',0)}},

 /* Leaving Africa: a line of tall walkers heads east toward far mountains at dawn, following a herd */
 s_erectus(t){const W=COLS,Rw=ROWS,g=Rw-2,hz=g-2;twinkle(t,fl(W/10),1,fl(Rw*.35),111);
  const sx=fl(W*.84),sy=hz-4;halo(sx,sy,22,5,1);disc(sx,sy,4.2,1.9,(x,y)=>pt(x,y,'█',1));
  peak(fl(W*.72),hz-5,hz,5,'░',2);peak(fl(W*.9),hz-6,hz,5,'░',2);peak(fl(W*.98),hz-3,hz,5,'░',2);mesa(W*.5,W*.58,hz-2,hz,0,'▒',2);mesa(W*.08,W*.14,hz-1,hz,5);
  row(0,W-1,hz+1,'─',5);for(let y=hz+2;y<Rw;y++)for(let x=0;x<W;x++)if(hr(x,y,14)>.72)pt(x,y,y===g+1?'░':'·',5);
  for(let x=0;x<W;x+=2)pt(x,g+1,'─',0);
  for(let i=0;i<6;i++){const hx=((t*1.1+i*3+W*.62)%(W*.5))+W*.45,hy=hz+1;tx(hx,hy-1,'▄▄▖',5);tx(hx,hy,fl(t*3+i)%2?'▌▐':'▐▌',5)}
  const span=W+40;for(let i=0;i<6;i++){const x=((t*1.6+i*7)%span)-30;if(x>W*.62)continue;man(x,g-2,i===0?6:i%2?0:1,fl(t*3+i));pt(R_(x)+2,g-2,'│',0);pt(R_(x)+2,g-3,'╵',0)}},

 /* Schoeningen: hunters throw long spruce spears across a lakeshore at a running herd of horses */
 s_spear(t){const W=COLS,Rw=ROWS,g=Rw-2;twinkle(t,fl(W/12),1,fl(Rw*.35),121);
  for(let i=0;i<5;i++){const x=fl(W*(.02+i*.05)+hr(i,1,3)*4);spruce(x,fl(Rw*.15+hr(i,2,3)*3),g-1,i%2?5:0,i%2?'░':'▒')}
  const lx=fl(W*.62);for(let y=g-1;y<Rw;y++)for(let x=lx+(g-y)*2;x<W;x++){const v=Math.sin(x*.4+t*1.1+y*2);pt(x,y,v>.75?'≈':v>0?'─':' ',v>.75?3:5)}
  peak(fl(W*.88),g-5,g-2,5,'░',2);
  row(0,lx-1,g,'▀',0);for(let x=0;x<lx;x++)if(hr(x,g+1,6)>.5)pt(x,g+1,'░',5);
  const ph=(t*.35)%1,hx0=fl(W*.28);
  for(let i=0;i<3;i++){const x=hx0+i*5;man(x,g-3,i?0:6,0);if(!(i===0&&ph<.55)){pt(x+2,g-3,'╱',1);pt(x+3,g-4,'╱',1);pt(x+4,g-5,'╱',1)}}
  if(ph<.55){const q=ph/.55,x0=hx0+3,x1=W*.56,X=x0+(x1-x0)*q,Y=g-4-Math.sin(q*Math.PI)*Math.min(5,g-3),dy=Math.cos(q*Math.PI);const sh=dy>.35?'╱':dy<-.35?'╲':'─';for(let k=1;k<6;k++)pt(X-k,Y+(sh==='╱'?k*.25:sh==='╲'?-k*.25:0),sh,1);pt(X,Y,'>',6)}
  const span=W*.4;for(let i=0;i<4;i++){const x=W*.5+((t*3+i*9)%span),y=g-2-(i%2),f=fl(t*6+i)%2;if(x>lx-2+(i%2)*2&&i>1)continue;tx(x,y,'▄▄▄▖▄',0);tx(x,y+1,f?'▌▐ ▌▐':'▐▌ ▐▌',0)}},

 /* Sulawesi cave: by torchlight a painter has put a blocky ochre pig on the wall and blows paint around a hand */
 s_art(t){const W=COLS,Rw=ROWS,tf=fl(t*6),fx=fl(W*.86),fy=Rw-3,r=W*.3+Math.sin(t*5)*1.5;
  for(let y=0;y<Rw;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-fx)/r,(y-fy)/(Rw*.9)),h=hr(x,y,3);if(y===0&&(x<24||x>W-24))continue;
   if(d<1){if(h>.55+d*.3)pt(x,y,d<.45?'▒':'░',d<.6?0:5)}else if(h>.86)pt(x,y,'░',5)}
  for(let i=0;i<4;i++){const x0=fl(hr(i,1,31)*W);for(let k=0;k<4;k++)pt(x0+k,1+i*3+k,'╲',5)}
  const px=fl(W*.24),py=fl(Rw*.28);
  const pig=['   ▗▄▄▄▄▄▄▄▄▖','▗▄████████████▙▄','▝▀████████████▛▀','  ▐▌▐▌     ▐▌▐▌'];
  pig.forEach((l,k)=>tx(px+3,py+k,l,2));pt(px+17,py+1,'·',0);tx(px+6,py,'• •',2);
  const hand=['▐ ▌▐ ▌','▐ ▌▐ ▌',' ▐   ▌ ','  ▐  ▌ '];
  const hs=[[fl(W*.5),py-1],[fl(W*.6),py+1]];hs.forEach(([hx,hy],j)=>{const full=j===0?1:Math.min(1,((t*.12)%1.3)),k=fl(full*14);
   for(let y=hy-2;y<hy+6;y++)for(let x=hx-4;x<hx+12;x++){const d=Math.hypot((x-hx-4)/8,(y-hy-1.5)/4);if(d<1&&hr(x,y,40+j)<(1-d)*1.3*full&&!(x>=hx&&x<hx+8&&y>=hy&&y<hy+4))pt(x,y,d<.6?':':'·',2)}
   for(let y=hy;y<hy+4;y++)for(let x=hx;x<hx+8;x++)pt(x,y,' ',0)});
  const [hx,hy]=hs[1],mx=hx+11;man(mx,Rw-4,0);for(let i=0;i<5;i++){const q=(t*1.5+i*.2)%1;soft(mx-q*6,Rw-4-q*(Rw-4-hy-2),'·',2)}
  halo(fx,fy-1,14,4,2);tx(fx,fy,'▐▌',0);pt(fx,fy+1,'┃',0);pt(fx,fy-1,['█','▓','▄'][tf%3],2);pt(fx+(tf%2),fy-2,'·',2);
  row(0,W-1,Rw-1,'▀',5)}
};
Object.assign(SC,N);
})();
