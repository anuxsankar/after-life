/* After Life: restyled moment scenes, part A (art bible, Dec 15). Overrides the Dec 13 doodles in js/19b-scenes.js for
   builder, greedy, kind, gardener and peacekeeper moments of the early game. Solid silhouettes from block and box glyphs,
   shaded with the density ramp; one era colour (class 1) per scene; something always moves gently.
   Everything is laid out from COLS/ROWS (desktop ~118-170 x 14-16, phone ~45 x 9-12). */
(()=>{
const F=Math.floor,R=Math.round;
/* smooth seeded noise, -1..1 */
const nz=(x,s)=>Math.sin(x*.071+s*1.7)*.55+Math.sin(x*.173+s*3.1)*.3+Math.sin(x*.41+s*5.3)*.15;
const E=(x,y)=>{x=R(x);y=R(y);return x>=0&&x<COLS&&y>=0&&y<ROWS&&G[y][x]===' '};
const fill=(x0,y0,x1,y1,ch,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)pt(x,y,ch,c)};
/* straight line, glyph picked from the slope */
const line=(x0,y0,x1,y1,c,chs)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1),s=(y1-y0)/((x1-x0)||.001);
  const ch=chs||(Math.abs(s)<.35?'─':Math.abs(s)>2.5?'│':s>0?'╲':'╱');for(let i=0;i<=n;i++)pt(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,ch,c)};
/* light falloff around a source: : . · in empty cells only (draw it last) */
const halo=(cx,cy,r,c=5,t=0,ax=2.2)=>{const K=Math.ceil(r);for(let y=F(cy-K);y<=cy+K;y++)for(let x=F(cx-K*ax);x<=cx+K*ax;x++){
  const d=Math.hypot((x-cx)/ax,y-cy)/r;if(d>=1||!E(x,y))continue;const v=(1-d)*(.88+.12*Math.sin(t*3+x*.7+y))+(hr(x,y,41)-.5)*.22;
  if(v>.6)pt(x,y,':',c);else if(v>.32)pt(x,y,'.',c);else if(v>.1&&hr(x,y,43)<.4)pt(x,y,'·',c)}};
/* a terrain band: silhouette top at base-(noise)*amp, filled down to the bottom; half blocks smooth the edge */
const band=(base,amp,seed,ch,c,x0=0,x1=COLS-1,top='▄')=>{for(let x=x0;x<=x1;x++){const hf=base-(nz(x,seed)+1)*.5*amp,h=F(hf);
  pt(x,h,hf-h>.5?top:ch,c);for(let y=h+1;y<ROWS;y++)pt(x,y,ch,c)}};
const sky=(t,n,bot,seed=3)=>stars(t,n,1,Math.max(2,bot),seed);
/* small blocky people: standing (feet on row y), seated, kneeling. x is the centre column */
const man=(x,y,c=0,f=0)=>{x=R(x);pt(x,y-2,'▄',c);pt(x,y-1,'█',c);if(f%2){pt(x,y,'▌',c);pt(x+1,y,'▖',c)}else{pt(x-1,y,'▗',c);pt(x,y,'▌',c);pt(x+1,y,'▖',c)}};
const sit=(x,y,c=0,d=1)=>{x=R(x);pt(x,y-2,'▄',c);pt(x,y-1,'█',c);pt(x+d,y-1,d>0?'▖':'▗',c);pt(x,y,'█',c);pt(x+d,y,'▄',c);pt(x+2*d,y,'▄',c)};
/* a stick or spear held upright beside a person */
const spear=(x,y,c=0)=>{pt(x,y-3,'▲',c);for(let k=0;k<3;k++)pt(x,y-k,'│',c)};
/* camp fire standing on row y: block flames, white core, sparks */
const fire=(x,y,t,h=3)=>{x=R(x);const f=F(t*7);pt(x-1,y,'╱',5);pt(x,y,'╳',5);pt(x+1,y,'╲',5);
  for(let k=1;k<=h;k++){const w=h-k;for(let i=-w;i<=w;i++){const r=hr(i+9,k,f);if(r>.92-k*.16&&!(k===1))continue;
    const ch=k===1?(i===0?'█':'▓'):k===2&&Math.abs(i)<1?'▓':r<.4?'▲':'^';pt(x+i+(k===h&&r<.4?(r<.2?-1:1):0),y-k,ch,k<3&&i===0?6:2)}}
  for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;pt(x+Math.sin(t*2+i*2)*1.5,y-h-p*(h+2),p<.5?'·':'∙',2)}};
/* under water: shimmering surface, slanted light, drifting motes */
const deep=t=>{for(let x=0;x<COLS;x++){const v=Math.sin(x*.3+t*1.2)+Math.sin(x*.13-t*.7);if(v>1.1)pt(x,1,'~',3);else if(v>.1)pt(x,1,'-',5)}
  const n=Math.max(2,F(COLS/30));for(let i=0;i<n;i++){const x0=COLS*(i+.3)/n+Math.sin(t*.25+i*2)*3;for(let y=2;y<ROWS-2;y++){const v=1-(y-2)/(ROWS-3);
    for(let w=0;w<3;w++){const x=x0+(y-2)*.8+w;if(hr(F(x),y,i+F(t*1.5))<v*.55)pt(x,y,v>.65?':':'.',5)}}}
  for(let i=0;i<F(COLS/7);i++){const sp=.4+hr(i,2,61);const y=ROWS-2-((t*.5*sp+hr(i,3,61)*ROWS)%(ROWS-3)),x=hr(i,1,61)*COLS+Math.sin(t*.5+i)*1.5;pt(x,y,i%5?'·':'°',i%5?5:3)}};
const seabed=()=>{for(let x=0;x<COLS;x++){const v=nz(x,7);const h=v>.35?ROWS-3:ROWS-2;pt(x,h,v>.35?'▄':hr(x,1,8)>.5?'▄':'▂',5);for(let y=h+1;y<ROWS;y++)pt(x,y,y===ROWS-1?'▓':'▒',5)}};
/* cave: rock mass around an opening, denser away from it */
const cave=(ox=.5,ow=.46)=>{const cx=COLS*ox;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const dx=(x-cx)/(COLS*ow),dy=(ROWS-y)/(ROWS*1.02),d=dx*dx+dy*dy+(hr(x,y,3)-.5)*.08;
  if(d>1)pt(x,y,d>1.7?'█':d>1.35?'▓':d>1.12?'▒':'░',d>1.35?0:5)}};

const N={
 /* Builder: cells team up. A colony of tiles with jobs: gut core (era colour), beating muscle ring, skin with cilia; loose cells drift in and join */
 b_cells(t){deep(t);seabed();const cx=COLS/2,cy=(ROWS-1)/2,b=1+Math.sin(t*1.4)*.05;const RY=Math.max(2.2,(ROWS-6)/2)*b,RX=Math.min(COLS*.2,RY*4.4)*b;
  for(let y=F(cy-RY);y<=cy+RY+1;y++){const row=y,off=(row%2)*2;for(let x=F(cx-RX);x<=cx+RX;x++){const d=Math.hypot((x-cx)/RX,(y-cy)/RY);if(d>1)continue;
    const lx=((x+off)%4+4)%4;if(lx===3)continue;const tile=F((x+off)/4),job=d<.42?0:d<.78?1:2;
    if(job===0)pt(x,y,lx===1&&hr(tile,row,5)>.3?'•':'▓',lx===1?6:1);
    else if(job===1){const a=Math.atan2(y-cy,(x-cx)/2.2),w=Math.sin(a*3-t*3);pt(x,y,w>.3?'█':'▓',0)}
    else pt(x,y,'▒',5)}}
  for(let a=0;a<6.283;a+=.13){const x=cx+Math.cos(a)*(RX+1.6),y=cy+Math.sin(a)*(RY+.8),bt=Math.sin(t*5+a*6);pt(x,y,bt>.3?'╱':bt<-.3?'╲':'│',5)}
  for(let i=0;i<4;i++){const p=(t*.06+i/4)%1,a=i*1.9+.5,r=1.25+(1-p)*1.4;const x=cx+Math.cos(a)*RX*r,y=cy+Math.sin(a)*RY*Math.min(r,1.3);
    if(p<.92)tx(x-1,y,p>.8?'▒▒▒':'▐▒▌',p>.8?5:0)}
  halo(cx,cy,RY+2.5,5,t,RX/RY)},
 /* Builder: the first stone tool. A hammerstone strikes a core on an anvil rock; flakes fly; finished flakes pile up; a child watches */
 b_tools(t){const g=ROWS-2;sky(t,F(COLS/8),g-4);band(g-2,2,4,'░',5);band(g,1,9,'▒',5);const cx=F(COLS*.5);
  fill(cx-6,g-1,cx+5,g,'█',0);tx(cx-7,g-1,'▗',0);tx(cx+6,g-1,'▖',0);tx(cx-5,g-1,'▓▓',5);
  const st=F(t*.9),ph=(t*.9)%1;tx(cx-2,g-3,'▗▄▄▖',0);tx(cx-2,g-2,'████',0);pt(cx+1,g-2,st%2?'▓':'▒',1);pt(cx+1,g-3,'▟',1);
  const hit=ph>.45&&ph<.55,up=Math.abs(Math.sin(ph*Math.PI*2+.3)),hx=cx+4+R(up*3),hy=g-3-R(up*Math.max(2,ROWS*.35));
  tx(hx,hy-1,'▄▄',0);tx(hx,hy,'▀▀',0);const kx=cx+11;sit(kx,g,0,-1);line(kx-1,g-2,hx+2,hy,0);
  if(ph>.48&&ph<.85){const k=(ph-.48)/.37;for(let i=0;i<5;i++){const a=-2.6+i*.4;pt(cx+Math.cos(a)*k*9,g-3+Math.sin(a)*k*4+k*k*3,k<.3?'*':i%2?'▲':'·',k<.3?2:6)}
    if(k<.3)halo(cx,g-3,3,2,t)}
  const n=Math.min(st%10,9);for(let i=0;i<n;i++)pt(cx-9-i*2,g-1,'▲',1);
  man(F(COLS*.27),g,5,0);sit(F(COLS*.2),g,0,1);
  if(COLS>70){man(F(COLS*.8),g,5,1);man(F(COLS*.84),g,5,0)}},
 /* Builder: the bone needle. Inside a cave, a needle pulls thread through two hides, stitch by stitch; snow falls beyond the mouth */
 b_needle(t){cave();for(let i=0;i<F(COLS/3);i++){const s=.6+hr(i,2,5),y=(t*1.3*s+hr(i,3,5)*ROWS)%(ROWS-3),x=COLS*.25+hr(i,1,5)*COLS*.5+Math.sin(t+i)*1.5+y*.3;if(E(x,y))pt(x,y,s>1.2?'°':'·',s>1.2?6:5)}
  const y0=F(ROWS/2)+(ROWS>11?1:0),L=Math.min(48,F(COLS*.5)),x0=F(COLS/2-L/2),sh=ROWS>11?2:1;
  for(let x=x0-2;x<x0+L+2;x++){for(let k=1;k<=sh;k++){pt(x,y0-k,k===sh&&hr(x,1,6)>.6?'▄':'▒',0);pt(x,y0+k,k===sh&&hr(x,2,6)>.6?'▀':'▒',0)}}
  const ns=F(L/3),cyc=ns+4,s=F(t*2.2)%cyc,k=(t*2.2)%1,done=Math.min(s,ns);for(let i=0;i<done;i++)pt(x0+i*3+1,y0,'╳',1);
  for(let i=0;i<ns;i++)if(i>=done)pt(x0+i*3+1,y0,'·',5);
  const nx=x0+done*3+1+R(k*3),ny=y0-sh-1-(s<ns?R(Math.sin(k*Math.PI)*1):0);if(s<ns){tx(nx,ny,'▐ ▌═════════─',6);line(x0+Math.max(0,done-1)*3+1,y0,nx+1,ny,1)}
  else tx(x0+L+3,y0-sh-1,'▐ ▌═════════─',6)},
 /* Greedy: plants grab the empty land. Green creeps from the sea across bare grey rock, spores blowing ahead of the front */
 g_land(t){const g=ROWS-3,sx=F(COLS*.8);halo(sx,2,4,6,t);tx(sx-1,2,'▄█▄',6);for(let i=0;i<F(COLS/10);i++)pt(hr(i,1,7)*COLS,1+hr(i,2,7)*(g-6),'·',5);
  const shore=F(COLS*.16);band(g-1,3,13,'░',5,shore+6);const span=COLS-shore+25,front=shore+((t*3)%span);
  for(let x=shore;x<COLS;x++){const hf=g-(nz(x,3)+1)*Math.max(1.5,ROWS*.16),h=F(hf);pt(x,h,hf-h>.5?'▄':'█',0);for(let y=h+1;y<ROWS;y++)pt(x,y,(y+F(x/9))%3?'▓':'▒',y>h+2?5:0);
    const lim=front-hr(x,2,3)*7;if(x<lim){pt(x,h,'▓',1);if(hr(x,4,3)>.45)pt(x,h-1,hr(x,5,3)>.7?'╿':hr(x,5,3)>.35?'▖':'▗',1);if(x<lim-12&&hr(x,6,3)>.82)pt(x,h-2,'▲',1)}
    else if(x<lim+8&&hr(x,F(t*4),9)>.85)pt(x,h-1-F(hr(x,F(t*4),2)*3),'•',6)}
  for(let y=g-1;y<ROWS;y++)for(let x=0;x<shore+(y-g+1)*2;x++){const v=Math.sin(x*.35+t*1.3+y*1.7)+Math.sin(x*.12-t*.8);pt(x,y,v>1?'≈':v>0?'~':'-',v>0?3:5)}},
 /* Greedy: obsidian swapped hand to hand. A glowing volcano (the glass source); bands along the rift pass a black-glass shard down the line */
 g_obsidian(t){const g=ROWS-2;sky(t,F(COLS/7),g-5);band(g-3,3,21,'░',5);const vx=F(COLS*.86),top=Math.max(2,g-F(ROWS*.55));
  for(let y=top;y<=g;y++){const w=(y-top)*2.2+2;for(let x=-w;x<=w;x++){const e=Math.abs(x)>w-1.2;pt(vx+x,y,e?(x<0?'╱':'╲'):x<0?'▓':'▒',e?5:0)}}
  for(let i=-1;i<=1;i++)pt(vx+i,top,hr(i,F(t*5),3)>.3?'▲':'▄',2);halo(vx,top,3,2,t);rise(7,vx-2,vx+2,top,t,.9,['░','▒','░'],5,4,.6);
  band(g,1,5,'▒',5);const n=COLS>70?5:3,xs=[];for(let i=0;i<n;i++)xs.push(F(vx-8-(i+.5)*(vx-14)/n));
  for(let x=4;x<vx-6;x+=3)pt(x,g,'·',5);xs.forEach((x,i)=>{man(x-1,g-1,i?0:5,i);man(x+2,g-1,0,i+1)});
  const ph=(t*.35)%1,seg=F(ph*n),k=(ph*n)%1,a=seg===0?vx-6:xs[seg-1]+1,b=xs[seg]+1;if(b!==undefined){const x=a+(b-a)*k,y=g-4-Math.sin(k*Math.PI)*Math.min(3,ROWS*.25);pt(x,y,'♦',Math.sin(t*9)>.6?6:1);halo(x,y,1.6,1,t)}
  for(let i=0;i<seg;i++)pt(xs[i]+1,g-4,'▼',1)},
 /* Greedy: the first grain store. Raised stone stores on stilts amid wild grain; the middle one fills as people carry grain in; mice cannot climb in */
 g_granary(t){const g=ROWS-2,sx=F(COLS*.72);tx(sx-1,2,'▄█▄',6);halo(sx,2,4,6,t);band(g-3,2,6,'░',5);
  for(let x=0;x<COLS;x++){const s=Math.sin(t*1.6+x*.3);pt(x,g-1,s>.35?'╱':s<-.35?'╲':'│',1);if(hr(x,1,2)>.4)pt(x+(s>.35?1:s<-.35?-1:0),g-2,'·',1);pt(x,g,'▀',5)}
  const xs=COLS>70?[.3,.5,.68]:[.28,.62],hh=ROWS>11?4:3;xs.forEach((v,i)=>{const x=F(COLS*v),w=ROWS>11?6:4,main=i===1||xs.length===2&&i===0;
    fill(x-w,g-hh-1,x+w,g-hh-1,'▄',0);for(let y=g-hh;y<g-1;y++)for(let k=-w+1;k<w;k++)pt(x+k,y,(k+y*2)%4?'▓':'▒',main?0:5);tx(x-w+1,g-1,'▀▀'+' '.repeat(2*w-5)+'▀▀',0);pt(x-w+1,g,'▌',0);pt(x+w-1,g,'▐',0);
    if(main){const lvl=(t*.25)%1,rows=hh-2;for(let y=0;y<rows;y++)for(let k=-2;k<=2;k++)pt(x+k,g-2-y,y<lvl*rows+.5?'▒':' ',1);tx(x-3,g-hh,'▐',0);tx(x+3,g-hh,'▌',0)}});
  const span=COLS+8;for(let i=0;i<2;i++){const x=COLS-((t*2.4+i*span/2)%span);man(x,g-1,0,F(t*4));pt(x,g-4,'▄',1)}
  for(let i=0;i<2;i++){const x=F(COLS*xs[0])-4+R(Math.sin(t*.9+i*3)*6)+i*7;pt(x,g,'▗',5);pt(x+1,g,'▖',5)}},
 /* Kind: one cell moves into another. A big cell with its nucleus; a small rod-shaped cell lives inside and gives off energy for both */
 k_mito(t){deep(t);seabed();const cx=COLS/2,cy=(ROWS-1)/2,RY=Math.max(2.4,(ROWS-5)/2),RX=Math.min(COLS*.3,RY*5);
  for(let y=F(cy-RY-1);y<=cy+RY+1;y++)for(let x=F(cx-RX-2);x<=cx+RX+2;x++){const d=Math.hypot((x-cx)/RX,(y-cy)/RY)+Math.sin(Math.atan2(y-cy,x-cx)*5+t*1.5)*.025;
    if(d>1.08)continue;if(d>.94)pt(x,y,d>1.01?'░':'▓',d>1.01?5:0);else if(hr(x,y,F(t*.7)+11)<.06)pt(x,y,'·',5)}
  const nx=cx-RX*.4,nr=Math.max(1.2,RY*.42);for(let y=F(cy-nr);y<=cy+nr;y++)for(let x=F(nx-nr*2.2);x<=nx+nr*2.2;x++){const d=Math.hypot((x-nx)/(nr*2.2),(y-cy)/nr);if(d<1)pt(x,y,d<.45?'█':d<.8?'▓':'▒',0)}
  const a=t*.35,mx=cx+RX*.35+Math.cos(a)*RX*.25,my=cy+Math.sin(a)*RY*.4;const big=ROWS>11;
  if(big)sp(mx-3,my-1,['▗▄▄▄▄▄▖','▐═╪═╪═▌','▝▀▀▀▀▀▘'],1);else tx(mx-3,my,'▐═╪═╪═▌',1);
  for(let i=0;i<9;i++){const p=(t*.5+i/9)%1,b=i*.7+t*.2,r=2+p*RX*.5;const x=mx+Math.cos(b)*r,y=my+Math.sin(b)*r*.35;if(E(x,y))pt(x,y,p<.3?'+':p<.7?'∙':'·',p<.5?2:5)}
  halo(mx,my,2.2,1,t,2.5);const fx=COLS*.9-((t*1.5)%(COLS*.12));if(COLS>70)tx(fx,cy+RY*.6,'▐═▌',5)},
 /* Kind: the toothless elder. By the night fire a carer grinds food soft on a stone and hands the bowl to the old man */
 k_elder(t){const g=ROWS-2;sky(t,F(COLS/5),g-4);band(g-2,3,8,'░',5);band(g,1,2,'▒',5);const fx=F(COLS*.55);fire(fx,g-1,t,ROWS>11?3:2);
  const ex=fx-14;pt(ex,g-3,'▄',0);pt(ex+1,g-2,'▙',0);pt(ex,g-2,'█',0);tx(ex,g-1,'██▄▄',0);pt(ex-1,g-3,'░',5);
  const cx=fx-7,ph=(t*.25)%1,grind=ph<.7;sit(cx,g-1,1,-1);tx(cx-3,g-1,'▄▄',5);
  if(grind){const up=Math.sin(t*6)>0;pt(cx-2,g-2-(up?1:0),'▌',1);pt(cx-1,g-2,'▗',1)}else{const k=(ph-.7)/.3,bx=cx-2-R(k*2);line(cx-1,g-2,bx,g-2,1,'─');tx(bx-1,g-2,'▄▄',1);pt(bx-1,g-3,'·',5)}
  if(COLS>70){sit(fx+9,g-1,5,-1);sit(fx+15,g-1,5,-1)}halo(fx,g-3,ROWS>11?5:3.5,2,t)},
 /* Kind: caring for the wounded. In the cave a hurt man rests on furs with a bound arm; a carer brings a steaming bowl of plants; herbs dry overhead */
 k_wound(t){cave(.5,.48);const g=ROWS-2,cx=F(COLS/2);for(let x=0;x<COLS;x++)if(E(x,g+1))pt(x,g+1,'▀',5);
  const nh=COLS>70?7:4;for(let i=0;i<nh;i++){const x=F(cx-nh*2+i*4+2),sw=R(Math.sin(t*.8+i)*.6);for(let y=0;y<2;y++)if(E(x,y))pt(x,y,'│',5);pt(x+sw,2,'▼',1);if(ROWS>11)pt(x+sw,3,'╿',1)}
  const bx=cx-10;fill(bx-1,g,bx+14,g,'▒',5);tx(bx+1,g-1,'▄',0);const br=Math.sin(t*1.5)>0;tx(bx+3,g-1,br?'▆▆▆▆▄▄▄▄':'▄▄▄▄▄▄▄▄',0);tx(bx+5,g-1,'══',6);
  const kx=bx-4;sit(kx,g,1,1);tx(kx+2,g-1,'▄▄',1);rise(4,kx+1,kx+3,g-2,t,.8,['░','·','░','.'],5,7);
  const fx=cx+16;fire(fx,g,t,2);halo(fx,g-2,ROWS>11?5:3,2,t)},
 /* Gardener: the first forests. Straight-trunked trees rise out of the swamp, far ones dim; leaves draw specks of carbon out of the air */
 gd_forest(t){const g=ROWS-3,grow=.45+.55*Math.min(1,(t%30)/14);sky(t,F(COLS/10),3);
  const tree=(x,h,c,tr)=>{for(let k=0;k<h;k++)pt(x,g-k,tr,c);const top=g-h-1,lay=Math.max(2,F(h*.7));for(let k=0;k<lay;k++){const w=F(k/2)+1;for(let i=-w;i<=w;i++)pt(x+i,top+k,i===-w?'▗':i===w?'▖':k%2?'▓':'█',c)}pt(x,top-1,'▲',c);pt(x,g+1,'┴',c)};
  for(let i=0,x=2;x<COLS-2;i++,x+=4+F(hr(i,0,3)*4))tree(x,Math.max(1,R((2+hr(i,1,3)*(ROWS*.25))*grow)),5,'│');
  for(let i=0,x=4;x<COLS-3;i++,x+=9+F(hr(i,0,4)*7))tree(x,Math.max(1,R((3+hr(i,1,4)*(ROWS*.42))*grow)),1,'║');
  for(let i=0;i<F(COLS/8);i++){const p=(t*.12+hr(i,1,7))%1,x=hr(i,2,7)*COLS+Math.sin(t+i)*2,y=1+p*(g-5);if(E(x,y))pt(x,y,'·',5)}
  for(let y=g+1;y<ROWS;y++)for(let x=0;x<COLS;x++){if(G[y][x]==='┴')continue;const v=Math.sin(x*.3+t*.9+y*1.7)+Math.sin(x*.1-t*.5);pt(x,y,v>1.1?'~':v>.2?'-':'.',v>1.1?3:5)}
  const dx=(t*5)%(COLS+10)-5,dy=2+R(Math.sin(t*2.3)*1.2);tx(dx-1,dy,Math.sin(t*20)>0?'─┼─':'╶┼╴',6)},
 /* Gardener: the first flowers. Flowers open and close by a quiet lake; insects carry pollen from one to the next */
 gd_flowers(t){const g=ROWS-2,hz=F(ROWS*.42);sky(t,F(COLS/10),hz-2);halo(COLS*.18,hz,3.5,6,t,3);tx(F(COLS*.18)-1,hz,'▄▄▄',6);
  for(let y=hz+1;y<=hz+2;y++)for(let x=0;x<COLS;x++){const v=Math.sin(x*.25+t*.8+y*2)+Math.sin(x*.07-t*.4);pt(x,y,v>1?'~':v>-.2?'-':' ',v>1?3:5)}
  band(hz+4,1.5,12,'░',5);for(let x=0;x<COLS;x++){pt(x,g,'▀',0);pt(x,g+1,'▒',5)}const Fl=[];
  for(let i=0,x=3;x<COLS-3;i++,x+=6+F(hr(i,0,9)*5)){const h=Math.max(1,Math.min(ROWS-hz-6,1+F(hr(i,1,9)*4))),top=g-1-h;for(let k=0;k<h;k++)pt(x,g-1-k,'│',0);if(h>1)pt(x+(i%2?1:-1),g-2,i%2?'╱':'╲',0);
    const open=Math.sin(t*.6+i*1.3)>-.25;if(open){tx(x-1,top-1,'╲│╱',1);tx(x-1,top,'─•─',1);pt(x,top,'•',2)}else{pt(x,top,'▲',0)}Fl.push([x,top-1])}
  for(let b=0;b<(COLS>70?3:2);b++){const n=Fl.length-1,k=(t*.07+b/3)%1,i=F(k*n),f=(k*n)%1;if(!Fl[i+1])continue;const[x0,y0]=Fl[i],[x1,y1]=Fl[i+1];
    const x=x0+(x1-x0)*f,y=Math.min(y0,y1)-1-Math.sin(f*Math.PI)*2+Math.sin(t*11+b)*.4;pt(x,y,'•',6);pt(x-1,y-1,Math.sin(t*30)>0?'°':'·',5);for(let j=1;j<4;j++)if(E(x-j*1.3,y+.3*j))pt(x-j*1.3,y+.3*j,'·',2)}},
 /* Gardener: wolves at the fire. People sit by the fire; in the dark at its edge, pairs of eyes; one bold wolf creeps in for a scrap */
 gd_dogs(t){const g=ROWS-2;sky(t,F(COLS/5),g-5);const mx=F(COLS*.62);tx(mx-1,2,'▄█▄',6);tx(mx-1,3,'▀█▀',6);halo(mx,2.5,3,5,t);
  band(g-2,2.5,17,'▓',5,F(COLS*.45));band(g-2,1.5,4,'░',5,0,F(COLS*.45)-1);band(g,1,3,'▒',5);
  const fx=F(COLS*.3);fire(fx,g-1,t,ROWS>11?3:2);sit(fx-6,g-1,0,1);sit(fx-10,g-1,0,1);sit(fx+5,g-1,0,-1);halo(fx,g-3,ROWS>11?6:4,2,t);
  const n=COLS>70?6:3;for(let i=0;i<n;i++){const x=F(COLS*(.58+hr(i,1,23)*.38)),y=g-1-F(hr(i,2,23)*Math.max(1,ROWS*.2));if(Math.sin(t*.7+i*2.3)>-.75&&hr(i,F(t*1.5),5)>.06){const c=y>=g-2?1:5;pt(x,y,'•',c);pt(x+2,y,'•',c)}}
  const ph=(Math.sin(t*.3)+1)/2,wx=F(fx+12+(1-ph)*COLS*.2),k=F(t*3)%2;tx(wx,g-3,'▄▖',0);tx(wx,g-2,'▀██▀▀▀▄',0);pt(wx+6,g-3,'▗',0);pt(wx,g-2,'▀',0);pt(wx+1,g-3,'•',1);
  tx(wx+1,g-1,k?'▌ ▐ ▌':'▐ ▌ ▐',0);if(ph>.7){const s=(t*1.2)%1;pt(fx+6+(wx-fx-6)*s,g-3-Math.sin(s*Math.PI)*2,'■',5)}},
 /* Peacekeeper: jaws. A blocky jawed fish cruises over the reef, snapping its toothed mouth; small fish scatter; armoured feeders hug the reef */
 p_jaws(t){deep(t);const g=ROWS-2;const rh=x=>g-F((nz(x,19)+1)*.5*Math.max(1,ROWS*.22));for(let x=0;x<COLS;x++){const h=rh(x);for(let y=h;y<ROWS;y++)pt(x,y,y===h?(hr(x,y,4)>.5?'▄':'▟'):(x+y)%3?'▓':'▒',y<h+2&&hr(x,2,5)>.7?0:5)}
  for(let i=0;i<(COLS>70?4:2);i++){const x=F(COLS*(.15+i*.22))+R(Math.sin(t*.5+i)*3);tx(x,Math.min(rh(x),rh(x+1),rh(x+2))-1,'▐▓▌',0)}
  const big=ROWS>11,span=COLS+30,x=(t*5)%span-26,y=F(ROWS*.38),o=Math.sin(t*3)>0;
  const S=big?['        ▗▟▙         ','▙   ▗▄▄██████▄▄▄    ','███████████████████▄',(o?'██▀▀████████████ ':'██▄▄█████████████▀'),'▛   ▝▀▀█████████▄▄▄▖']
              :['▙ ▄▄████▄▄▖ ',o?'██████████ ':'███████████▀','▛ ▀▀███████▖'];
  sp(x,y,S,1);if(o){if(big){tx(x+17,y+3,'▼▼▼',6);tx(x+17,y+4,'▲▲',6)}else{tx(x+10,y+1,'▼▲',6)}}pt(x+(big?14:8),y+(big?2:0),'•',6);
  for(let i=0;i<10;i++){const fx=((x+(big?26:16)+i*3+t*7+hr(i,1,3)*5)%span+span)%span-4,fy=y+(i%4)-1+Math.sin(t*3+i)*.5;if(E(fx,fy))pt(fx,fy,'►',i%3?5:3)}},
 /* Peacekeeper: two bands, one waterhole. Low sun over cracked dry ground; two groups with sticks edge toward the last water and back */
 p_waterhole(t){const hz=F(ROWS*.5),cx=F(COLS/2);for(let y=1;y<hz;y++)for(let x=0;x<COLS;x++){const v=(1-(hz-y)/hz)*Math.exp(-(((x-cx)/(COLS*.3))**2))+(hr(x,y,4)-.5)*.2;if(v>.55)pt(x,y,y%2?'-':'=',5);else if(v>.35)pt(x,y,'.',5)}
  const sr=Math.max(2,F(ROWS*.2));for(let y=hz-sr;y<hz;y++){const w=Math.sqrt(sr*sr-(y-hz+.5)**2)*2.2;for(let x=-w;x<=w;x++)pt(cx+x,y,'█',6)}
  for(let y=hz;y<ROWS;y++)for(let x=0;x<COLS;x++){const h=hr(F(x/5),F(y/2)+F(x/11),9);pt(x,y,h>.82?'╱':h>.64?'╲':h>.5?'─':y===hz?'▀':' ',5)}
  const ax=F(COLS*.12);tx(ax-4,hz-3,'▄▄█████▄▄',5);pt(ax-1,hz-2,'╲',5);pt(ax,hz-2,'│',5);pt(ax+1,hz-2,'╱',5);pt(ax,hz-1,'█',5);
  const g=ROWS-2,ww=Math.max(5,F(COLS*.09)),wy=g-F((g-hz)/2);for(let y=wy-1;y<=wy+1;y++){const w=ww*(y===wy?1:.75);for(let x=-w;x<=w;x++){const v=Math.sin(t*2+x*.6+y);pt(cx+x,y,Math.abs(x)<1.5&&y<=wy?'═':v>.5?'≈':'~',Math.abs(x)<1.5&&y<=wy?6:3)}}
  const ph=(Math.sin(t*.5)+1)/2,d=F(ww+4+ph*COLS*.14),n=COLS>70?3:2;for(let i=0;i<n;i++){const o=i*5;man(cx-d-o,g,1,F(t*2)+i);spear(cx-d-o-1,g,1);man(cx+d+o,g,0,F(t*2)+i+1);spear(cx+d+o+1,g,0)}},
};
Object.assign(SC,N);
})();
