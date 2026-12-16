/* First life, told as four shots like a short film (art lab round 2, approved Dec 15):
   the young Earth under a big Moon, the dive, the vents, a warm hollow where a chain copies itself.
   Each shot holds ~6.5 s; a glitch tears the old shot out and the new one in. Labels name what you see.
   GA is a small adapter so art written for the art lab's grid draws straight into the game's scene box.
   It also adds two things to the scene box: crisp labels with leader lines (ART.L) and an extra HUD hook (ART.hud2). */
(function(){
const F=Math.floor,R=Math.round;
const GA={get W(){return COLS},get H(){return ROWS},
  pt,tx,at(x,y){x=R(x);y=R(y);return x>=0&&x<COLS&&y>=0&&y<ROWS?G[y][x]:'#'},
  pe(x,y,ch,c=0){x=R(x);y=R(y);if(x>=0&&x<COLS&&y>=0&&y<ROWS&&G[y][x]===' ')pt(x,y,ch,c)},
  rect(x0,y0,x1,y1,ch,c=0){for(let y=R(y0);y<=y1;y++)for(let x=R(x0);x<=x1;x++)pt(x,y,ch,c)},
  halo(cx,cy,r,c=1,k=1){for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2);x<=cx+r*2;x++){const d=Math.hypot((x-cx)/2,y-cy)/r;if(d<1){const v=(1-d)*k;if(v>.15)GA.pe(x,y,v>.75?':':v>.45?'·':'.',v>.5?c:5)}}},
  lab(ax,ay,lx,ly,text,col){ART.L.push([ax,ay,lx,ly,text,col])}};
window.GA=GA;
/* labels: anchor cell -> text cell, a thin leader line and a dark plate so they read over any art */
window.artLabels=function(x){if(!ART.L||!ART.L.length)return;const cw0=cw,lh=ART.lh,ox=ART.ox,oy=ART.oy,w=ART.w,small=w<520;
  x.font=(small?'9px ':'10px ')+(getComputedStyle(pre).fontFamily||'monospace');x.textBaseline='middle';x.textAlign='left';
  for(const[ax,ay,lx,ly,t,col]of ART.L){const px=ox+(ax+.5)*cw0,py=oy+(ay+.5)*lh,qx=ox+lx*cw0,qy=oy+(ly+.5)*lh;
    x.strokeStyle='rgba(232,230,223,.35)';x.lineWidth=1;x.beginPath();x.moveTo(R(px)+.5,R(py)+.5);x.lineTo(R(qx)+.5,R(py)+.5);x.lineTo(R(qx)+.5,R(qy)+.5);x.stroke();
    x.fillStyle='#f4f1ea';x.fillRect(R(px)-1,R(py)-1,3,3);
    const tw=x.measureText(t).width;let left=lx<ax;if(!left&&qx+6+tw>w-6)left=true;if(left&&qx-tw-6<6)left=false;const t0=left?qx-tw-6:qx+6;
    x.fillStyle='rgba(4,5,11,.78)';x.fillRect(t0-3,qy-7,tw+6,14);x.fillStyle=col||'rgba(232,230,223,.8)';x.fillText(t,t0,qy)}};

function glitchGrid(g){const W=COLS,H=ROWS,GLY='▓▒░█▀▄/\\|_-=#<>';if(g>.3)ART.L=[];
  for(let y=0;y<H;y++){if(Math.random()<g*.6){const off=F((Math.random()-.5)*g*W*.25);G[y]=G[y].slice(off).concat(G[y].slice(0,off));C[y]=C[y].slice(off).concat(C[y].slice(0,off))}
   if(Math.random()<g*.25){const x0=F(Math.random()*W),len=2+F(Math.random()*W*.12*g);for(let x=x0;x<Math.min(W,x0+len);x++){G[y][x]=GLY[F(Math.random()*4)];C[y][x]=Math.random()<.7?1:6}}}
  if(g>.5){const by=F(Math.random()*H),bh=1+F(Math.random()*2);for(let y=by;y<Math.min(H,by+bh);y++)for(let x=0;x<W;x++)if(Math.random()<.7){G[y][x]=Math.random()<.5?'▀':'─';C[y][x]=6}}}
window.glitchGrid=glitchGrid;

function seaFloorVents(a,t,fl){const W=a.W,H=a.H,nar=W<70;
  for(let i=0;i<F(W*H/30);i++){const y=1+((hr(i,2,4)*(fl-1)-t*.35*(.4+hr(i,3,4)))%(fl-1)+fl-1)%(fl-1),x=hr(i,1,4)*W+Math.sin(t*.4+i)*1.2;a.pe(x,y,hr(i,5,4)>.85?'∙':'·',5)}
  for(let y=fl;y<H;y++)for(let x=0;x<W;x++){const k=(y-fl)/(H-fl),n=hr(x,y,7);a.pt(x,y,y===fl?(n>.6?'▄':'▂'):k<.5?(n>.75?'▒':'▓'):(n>.5?'█':'▓'),y===fl?0:8)}
  for(let i=0;i<F(W/14);i++){const x0=F(hr(i,1,31)*W);for(let y=fl+1;y<H;y++){const xx=x0+F((hr(i,y,32)-.5)*3);if(Math.sin(t*1.5+i+y)>-.3)a.pt(xx,y,'│',2)}}
  const V=nar?[[.25,.55,2],[.65,.8,3]]:[[.16,.5,2],[.42,.8,3],[.7,.45,2],[.88,.3,1]];const tops=[];
  V.forEach(([vx,hh,hw],i)=>{const cx=R(W*vx),top=R(fl-(fl-3)*hh);tops.push([cx,top]);
   for(let y=top;y<fl;y++){const k=(y-top)/(fl-top),w=hw+F(k*k*3)+(hr(i,y,9)>.7?1:0);
    for(let x=cx-w;x<=cx+w;x++){const e=x===cx-w?'▐':x===cx+w?'▌':'';const ring=(y-top)%3===0;a.pt(x,y,e||(ring?'▓':hr(x,y,11)>.85?'▒':'█'),e?0:8)}
    if(y>top+1&&hr(i,y,13)>.6)a.pt(cx+R((hr(i,y,14)-.5)*w),y,Math.sin(t*2+y)>0?'┃':'│',2)}
   for(let x=cx-hw-1;x<=cx+hw+1;x++)a.pt(x,fl,'▀',8);
   for(let x=cx-hw+1;x<=cx+hw-1;x++)a.pt(x,top-1,Math.sin(t*4+x)>.2?'▀':'▄',2);
   for(let y=top-2;y>=1;y--){const h=(top-2-y)/Math.max(1,top-3),wd=.8+h*hw*2.2,c0=cx+h*h*W*.06+Math.sin(t*.7+y*.5+i)*h*1.5;
    for(let x=F(c0-wd);x<=c0+wd;x++){const edge=Math.abs(x-c0)/wd,n=hr(x,y+F(t*4),i+3),v=(1-edge)*(1-h*.7)+n*.35-.2;if(v>.55)a.pe(x,y,'▓',0);else if(v>.4)a.pe(x,y,'▒',0);else if(v>.27)a.pe(x,y,'░',5);else if(v>.17)a.pe(x,y,':',5)}}
   for(let k=0;k<3;k++){const xx=cx+Math.sin(t*3+k*2)*hw;a.pt(xx,top-2-k,'≈',2)}a.halo(cx,top-1.5,2.4,2,.8)});
  return tops}

const SHOTS=['THE YOUNG EARTH','THE DIVE','THE VENTS','THE FIRST COPIES'],SHOT_D=6.5,BEAT=.45;
function shotDraw(a,t,si,u){const W=a.W,H=a.H,nar=W<70;const k=Math.max(0,(u-BEAT)/(SHOT_D-BEAT));
  if(si===0){/* the young Earth: a huge moon over a restless sea, volcanic islands smoking */
   const hz=F(H*.6),mx=W*.68,my=H*.3,mr=H*.26;
   for(let i=0;i<F(W*.6);i++){const x=hr(i,1,2)*W,y=hr(i,2,2)*(hz-1);if(Math.hypot((x-mx)/2,y-my)>mr+1)a.pe(x,y,Math.sin(t*2+i)>.8?'∙':'·',5)}
   for(let y=F(my-mr);y<=my+mr;y++)for(let x=F(mx-mr*2);x<=mx+mr*2;x++){const dx=(x-mx)/2/mr,dy=(y-my)/mr,d=dx*dx+dy*dy;if(d>1)continue;const z=Math.sqrt(1-d),l=Math.max(0,-dx*.7-dy*.3+z*.65),cr=hr(F(x/3),F(y/2),17)>.8?.55:1,v=l*cr;
    a.pt(x,y,v>.75?'█':v>.55?'▓':v>.35?'▒':v>.15?'░':':',v>.6?6:v>.3?0:5)}
   a.halo(mx,my,mr*1.35,6,.35);
   [[.18,.16],[.34,.09]].forEach(([vx,hh],i)=>{const cx=R(W*vx),top=R(hz-H*hh);for(let y=top;y<=hz;y++){const w=1+F((y-top)*1.8);for(let x=cx-w;x<=cx+w;x++)a.pt(x,y,x===cx-w?'▟':x===cx+w?'▙':'█',8)}a.pt(cx,top-1,'▄',2);a.halo(cx,top-1,1.8,2,.8);
    for(let j=0;j<14;j++){const ph=(t*.12+hr(j,i,5))%1;a.pe(cx+ph*W*.08+Math.sin(t+j)*ph,top-2-ph*(top-2),ph<.3?'▒':ph<.6?'░':':',5)}});
   for(let y=hz+1;y<H;y++)for(let x=0;x<W;x++){const s=Math.sin(x*.09-t*.9+y*.8)+Math.sin(x*.023+t*.35)*1.3,dep=(y-hz)/(H-hz);
    if(Math.abs(x-mx)<2+dep*6&&hr(x,y,F(t*6))>.45)a.pt(x,y,'─',6);else if(s>1.75)a.pt(x,y,'─',3);else if(s>1.1)a.pt(x,y,'-',5);else if(s>.2&&hr(x,y,3)>.6)a.pt(x,y,'·',5)}
   for(let x=0;x<W;x++)a.pt(x,hz,Math.sin(x*.3+t)>.6?'▁':'_',5);
   const mt=(t*.23)%1;if(mt<.12){const q=mt/.12,x0=W*.05+q*W*.3,y0=1+q*(hz*.5);for(let j=0;j<6;j++)a.pt(x0-j*2,y0-j*.6,j?'─':'•',j<2?6:5)}
   a.lab(R(mx-mr*2),R(my),R(mx-mr*2)-4,R(my-mr*.4),nar?'THE MOON · MUCH CLOSER':'THE MOON · MUCH CLOSER THAN TODAY');
   if(!nar){a.lab(R(W*.5),hz+2,R(W*.5)+4,H-1.3,'TIDES · FAR HIGHER THAN NOW');a.lab(R(W*.2),3,R(W*.2)+5,1,'AIR · NO OXYGEN YET')}}
  else if(si===1){/* the dive: light fades, specks stream past, warmth below */
   const d=F(Math.min(1,k)*2000),sb=R(-k*H*1.4);
   for(let y=0;y<H;y++){const lit=Math.max(0,1-(y-sb)/(H*.9))*(1-k);for(let x=0;x<W;x++){const n=hr(x,y-sb,3);if(n<lit*.12)a.pt(x,y,n<lit*.03?'░':'·',3)}}
   if(sb>=0)for(let x=0;x<W;x++)a.pt(x,sb,Math.sin(x*.3+t*2)>0?'▀':'▁',3);
   for(let i=0;i<F(W*.7);i++){const x=hr(i,1,9)*W,yy=((hr(i,2,9)*H-t*(6+hr(i,3,9)*8))%H+H)%H;a.pe(x,yy,'│',5);a.pe(x,yy+1,'·',5)}
   if(k>.6){const g=(k-.6)/.4;for(let x=0;x<W;x++)for(let y=H-3;y<H;y++)if(hr(x,y,F(t*4))<g*.2*(y-H+4))a.pe(x,y,y===H-1?':':'·',2)}
   const gx=W-4;for(let y=0;y<H;y++)a.pt(gx,y,(y+F(k*H*3))%3===0?'┤':'│',5);a.pt(gx-1,F(H/2),'─',6);
   a.lab(gx-1,F(H/2),gx-5,F(H/2)-2,'DEPTH '+d.toLocaleString('en-US')+' M','rgba(244,241,234,.9)');
   if(!nar)a.lab(R(W*.3),2,R(W*.3)+4,1,d<1000?'SUNLIGHT · FADING':'SUNLIGHT · GONE');
   if(k>.6)a.lab(R(W*.45),H-2,R(W*.45)-4,H-4,'SOMETHING WARM BELOW')}
  else if(si===2){/* the vents */const fl=H-3-F(H*.08);const tops=seaFloorVents(a,t,fl);const v0=tops[0],v1=tops[1];
   a.lab(v1[0]+3,v1[1]-1,v1[0]+9,Math.max(0,v1[1]-3),'HOT WATER · 400 °C');
   if(!nar){a.lab(v0[0]+R(W*.03),F(v0[1]*.45),v0[0]+R(W*.03)+6,0,'BLACK SMOKE · METALS FROM INSIDE THE EARTH');a.lab(3,fl+1,3,H-1.2,'SEA FLOOR · 2 KM DOWN · PITCH DARK')}}
  else{/* the first copies: a warm hollow in the chimney wall, a chain copying itself */
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){const n=hr(F(x/3),F(y/2),7);a.pt(x,y,n>.8?'░':n>.35?'▒':'▓',8)}
   const cells=[];const hol=(x0,y0,w,h,hero)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){const ex=Math.min(x-x0,x0+w-1-x),ey=Math.min(y-y0,y0+h-1-y);if(ex+ey*2<1&&hr(x,y,5)>.4)continue;a.pt(x,y,' ',0);if(y===y0+h-1&&hr(x,y,F(t*2))>.6)a.pt(x,y,'·',2)}cells.push([x0+2,y0+F(h/2)-1,x0,y0,w,h,hero])};
   const HW=F(W*(nar?.5:.34)),HH=Math.max(5,F(H*.45));hol(F(W/2-HW/2),F(H/2-HH/2),HW,HH,1);
   const sm=nar?3:7;for(let i=0;i<sm;i++){const w=6+F(hr(i,1,12)*8),h=3+F(hr(i,2,12)*2);let x=F(hr(i,3,12)*(W-w)),y=F(hr(i,4,12)*(H-h));if(x+w>W/2-HW/2-1&&x<W/2+HW/2+1)x=hr(i,5,12)>.5?F(hr(i,6,12)*Math.max(1,W/2-HW/2-w-2)):F(W/2+HW/2+2+hr(i,6,12)*Math.max(1,W/2-HW/2-w-3));hol(x,y,w,h,0)}
   cells.forEach(([cx0,cy0,x0,y0,w,h,hero],i)=>{const inw=w-4,cyc=(t*(hero?.22:.3)+hr(i,1,8))%1,yy=y0+F(h/2);
    if(hero){const n=Math.max(2,F(Math.min(1,cyc/.65)*inw));if(cyc<.7){for(let j=0;j<n;j++)a.pt(x0+2+j,yy,j===n-1?'o':j%2?'•':'o',j===n-1?6:1);a.halo(x0+2+n,yy,2,1,.5)}else{const sp=Math.min(F(h/2)-1,F((cyc-.7)/.3*3)+1);for(let j=0;j<inw;j++){a.pt(x0+2+j,yy-sp,j%2?'•':'o',1);a.pt(x0+2+j,yy+sp,j%2?'•':'o',1)}}}
    else{const n=1+F(Math.min(1,cyc*1.3)*inw);for(let j=0;j<n;j++)a.pt(x0+2+j,yy,j===n-1?'o':'•',1)}});
   for(let i=0;i<F(W/10);i++){const x=hr(i,1,6)*W,y=((hr(i,2,6)*H-t*2)%H+H)%H;a.pe(x,y,'°',5)}
   const c=cells[0];a.lab(c[2]+c[4]-2,c[3]+F(c[5]/2),c[2]+c[4]+3,Math.max(0,c[3]-1),'A CHAIN THAT COPIES ITSELF');
   if(!nar){a.lab(c[2]+2,c[3]+c[5]-1,c[2]-4,H-1.3,'ALIVE? · NOT YET');a.lab(c[2],c[3],c[2]-6,0,'THIS HOLE · THINNER THAN A HAIR')}
   FL.copies=F(Math.pow(2,9+((t*.3)%1)*5)+t*7)}}

/* the film restarts whenever the scene comes back after a pause */
const FL={t0:0,last:-9,shot:0,u:0,copies:0};
function hud(x,w,h){const small=w<520,e=ART.era||[127,224,212];x.font='9px '+(getComputedStyle(pre).fontFamily||'monospace');x.textBaseline='bottom';x.fillStyle='rgba(232,230,223,.4)';
  x.textAlign='right';x.fillText(small?SHOTS[FL.shot]:'SHOT '+(FL.shot+1)+'/4 · '+SHOTS[FL.shot],w-14,h-3);x.textAlign='left';
  const y=h-6;for(let i=0;i<4;i++){x.fillStyle=i<FL.shot?'rgba(232,230,223,.5)':i===FL.shot?rgbS(e,.9):'rgba(232,230,223,.15)';x.fillRect(14+i*22,y,i===FL.shot?R(18*FL.u):18,2);if(i===FL.shot){x.fillStyle='rgba(232,230,223,.15)';x.fillRect(14+i*22+R(18*FL.u),y,18-R(18*FL.u),2)}}
  if(FL.shot===3&&FL.copies){x.font='10px '+(getComputedStyle(pre).fontFamily||'monospace');x.textAlign='right';x.textBaseline='top';x.fillStyle=rgbS(e,.95);x.fillText('COPIES '+FL.copies.toLocaleString('en-US'),w-14,16);x.textAlign='left'}}
Object.assign(SC,{vents(t){if(t-FL.last>1.5)FL.t0=t;FL.last=t;const lt=t-FL.t0,tt=lt%(SHOT_D*4),si=F(tt/SHOT_D),u=tt-si*SHOT_D;FL.shot=si;FL.u=u/SHOT_D;ART.hud2=hud;
  if(u<BEAT&&lt>BEAT&&!RM){const g=1-Math.abs(u/BEAT*2-1);if(u<BEAT/2)shotDraw(GA,t,(si+3)%4,SHOT_D-.01);else shotDraw(GA,t,si,BEAT);glitchGrid(.25+g*.75);return}
  shotDraw(GA,t,si,u)}});
})();
