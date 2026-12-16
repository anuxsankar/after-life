/* Fight art in glyph light (art bible; Dec 16). All 18 fights, each with the threat as its hero light.
   Draws on the card renderer in js/07i-glyph-cards.js. Takes over the old line-ASCII boss pictures
   ([data-boss] on the boss card, [data-dart] in Danger ahead and the fight brief) without touching js/15-raid.js:
   a canvas goes into the old <pre> and the data attribute is renamed so the old ticker leaves it alone.
   Palette per art: 0 era grey, 1 era, 2 fire, 3 water, 4 pale, 5 dim, 6 white, 7 red, 8 dark cut-out, 9 deep era. */
(function(){
const F=Math.floor,R=Math.round,TAU=Math.PI*2,RAMP=' .:-=+*#%@';
const hr=(x,y,s)=>GART.hr(x,y,s);
/* the hero light: density glyphs in one colour family, white at the core; only on empty cells */
function glow(a,cx,cy,r,k=1,asp=2,pw=1.4){for(let y=F(cy-r);y<=cy+r+1;y++)for(let x=F(cx-r*asp);x<=cx+r*asp+1;x++){const d=Math.hypot((x-cx)/asp,y-cy)/r;if(d>=1)continue;
  const v=Math.pow(1-d,pw)*k+(hr(x,y,F(a.t*3))-.5)*.08;if(v<.08)continue;const ch=RAMP[Math.min(9,Math.max(1,F(v*10)))];a.pe(x,y,ch,v>.72?6:v>.3?1:v>.16?9:5)}}
function disc(a,cx,cy,r,k=1,asp=2){for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*asp);x<=cx+r*asp;x++){const dx=(x-cx)/asp/r,dy=(y-cy)/r,d=dx*dx+dy*dy;if(d>1)continue;
  const z=Math.sqrt(1-d),v=(.45+z*.55)*k+(hr(x,y,F(a.t*4))-.5)*.12;a.pt(x,y,RAMP[Math.min(9,Math.max(2,F(v*10)))],v>.8?6:v>.45?1:9)}glow(a,cx,cy,r*1.9,.55*k,asp)}
function motes(a,cx,cy,r,n,t,sp=.5,up=1){for(let i=0;i<n;i++){const ph=(t*sp*(.4+hr(i,3,7))+hr(i,1,7))%1,an=hr(i,2,7)*TAU,rr=r*(.3+ph*.9);a.pe(cx+Math.cos(an)*rr*2,cy+Math.sin(an)*rr*.6-ph*r*.5*up,ph<.5?'∙':'·',ph<.3?1:5)}}
const cut=(a,x,y,ch='█')=>a.pt(x,y,ch,10);
function cutRect(a,x0,y0,x1,y1,lit){for(let y=R(y0);y<=y1;y++)for(let x=R(x0);x<=x1;x++)cut(a,x,y);if(lit)for(let x=R(x0);x<=x1;x++)a.pt(x,R(y0),'▀',lit)}
function person(a,x,y,c=10){a.pt(x,y-2,'▄',c);a.pt(x,y-1,'█',c);a.pt(x,y,'█',c)}
function floor(a,y,ch='▓',c=10){for(let x=0;x<a.W;x++)a.pt(x,y,ch,c)}

const B={
 toba:['#ff8a1f',(a,t)=>{const W=a.W,H=a.H,cx=F(W*.5),g=H-1,top=F(H*.42);
   for(let y=0;y<top-1;y++)for(let x=0;x<W;x++){const n=hr(F(x/2+t*.6),y,3);if(n>.62-y*.02)a.pt(x,y,n>.88?'░':n>.75?':':'·',n>.8&&y>top-4?9:5)}
   glow(a,cx,top-1,H*.45,1.05,2.2);motes(a,cx,top-2,H*.3,26,t,.6);
   for(let y=top;y<=g;y++){const w=F((y-top)*2.4)+2;for(let x=cx-w;x<=cx+w;x++){const e=Math.abs(x-cx)>=w-1;a.pt(x,y,e?(x<cx?'▟':'▙'):'█',e?9:10)}}
   for(let i=0;i<3;i++){let x=cx+(i-1)*2;for(let y=top;y<=g;y++){x+=hr(i,y,9)>.5?1:-1;if(Math.sin(t*2+y+i)>-.5)a.pt(x,y,'│',y<top+3?6:2)}}
   a.lab(cx,top-3,1,0,'ASH CLOUD · YEARS OF WINTER')}],
 bronze:['#ff7a45',(a,t)=>{const W=a.W,H=a.H,sea=H-4;
   for(let i=0;i<4;i++){const cx=F(W*(.12+i*.26)),cy=sea-3;glow(a,cx,cy,2.6+hr(i,1,4)*1.5+Math.sin(t*3+i)*.3,.95,2.2);motes(a,cx,cy-1,2.5,6,t+i,.8)}
   for(let x=0;x<W;x++){const h=hr(F(x/3),1,5)>.4?2+F(hr(F(x/3),2,5)*2):1;for(let y=sea-h;y<sea;y++)cut(a,x,y);if(hr(x,3,5)>.85)a.pt(x,sea-h-1,'▄',10)}
   for(let y=sea;y<H;y++)for(let x=0;x<W;x++){const lit=[0,1,2,3].some(i=>Math.abs(x-W*(.12+i*.26))<2+(y-sea));const s=Math.sin(x*.4-t*1.5+y*1.3);if(lit&&s>-.2)a.pt(x,y,s>.6?'─':'-',y===sea?1:9);else if(s>.8)a.pt(x,y,'─',3)}
   const sx=R((t*1.6)%(W+10))-5;a.tx(sx,sea,'▄█▄',10);a.pt(sx+1,sea-1,'▌',10);
   a.lab(F(W*.38),sea-4,W-2,0,'SEA RAIDERS · CITIES BURN')}],
 rome:['#f1c27a',(a,t)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.68),aw=5,ah=F(H*.5);
   for(let i=0;i<10;i++){const x=F(W*.05+i*W*.05+Math.sin(t+i)*.4),y=g-2-F(hr(i,1,6)*2);glow(a,x,y-1,1.6+Math.sin(t*5+i)*.3,.9,2);person(a,x,y+1+ (y<g-2?1:0))}
   for(let y=g-ah-3;y<=g;y++)for(let x=cx-aw-5;x<=cx+aw+5;x++){const inArch=Math.abs(x-cx)<aw&&(y>g-ah||Math.hypot((x-cx)/aw,(y-(g-ah))/2)<1);if(!inArch)cut(a,x,y)}
   for(let x=cx-aw-5;x<=cx+aw+5;x+=2)a.pt(x,g-ah-4,'▄',10);for(let x=cx-aw+1;x<cx+aw;x++)for(let y=g-ah+1;y<=g;y++)if(hr(x,y,2)>.7)a.pe(x,y,'.',9);
   floor(a,g,'▀',10);a.lab(cx,g-ah-4,W-2,0,'THE GATES OF ROME · 476')}],
 plague:['#c9a2ff',(a,t)=>{const W=a.W,H=a.H,g=H-1,lx=F(W*.5),ly=3+Math.sin(t*.8)*.3,fl=.85+Math.sin(t*7)*.08+Math.sin(t*13)*.05;
   glow(a,lx,ly+1,H*.55,fl,2.3);motes(a,lx,ly+2,4,14,t,.3,-1);
   for(let y=0;y<ly;y++)a.pt(lx,y,'│',5);a.tx(lx-1,ly,'▄█▄',10);a.pt(lx,R(ly)+1,'▒',6);
   let x=0;for(let i=0;x<W;i++){const w=5+F(hr(i,1,4)*5),h=F(H*.45)+F(hr(i,2,4)*4);if(Math.abs(x+w/2-lx)<6){x+=w;continue}for(let xx=x;xx<Math.min(W,x+w);xx++)for(let y=g-h;y<g;y++)cut(a,xx,y);a.pt(x+F(w/2),g-h-1,'▲',10);if(hr(i,3,4)>.5)a.pt(x+2,g-h+3,'▒',9);x+=w+1}
   for(let x=0;x<W;x++)a.pt(x,g,hr(x,1,1)>.5?'▄':'▂',10);a.lab(lx,R(ly)+1,1,0,'EMPTY STREETS · 1 IN 3 DIE')}],
 flu1918:['#9fe0c0',(a,t)=>{const W=a.W,H=a.H,g=H-1;
   for(let i=0;i<3;i++){const x=F(W*(.2+i*.3));a.pt(x,0,'│',5);a.tx(x-1,1,'▄▄▄',10);glow(a,x,3,3.3+Math.sin(t*2+i)*.15,.8,2.4)}
   for(let r=0;r<2;r++){const y=g-1-r*3;for(let b=0;b<6;b++){const x=F(W*(.04+b*.165))+r*2;if(x>W-6)continue;a.tx(x,y,'▄▄▄▄▄',10);a.pt(x,y-1,'▄',10);a.pt(x,y+1,'▌',10);a.pt(x+4,y+1,'▐',10);if(hr(b,r,3)>.3)a.tx(x+1,y-1,'▂▂',0)}}
   floor(a,g+0,'▁',5);a.lab(F(W*.5),3,W-2,H-2,'EVERY BED TAKEN')}],
 arkhipov:['#ff4b3a',(a,t)=>{const W=a.W,H=a.H,g=H-1,lx=F(W*.5),bl=Math.sin(t*3)>-.3?1:.7;
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(y<2||x<2||x>W-3)cut(a,x,y,hr(x,y,2)>.8?'▓':'█')}
   for(let x=4;x<W-4;x+=6)for(let y=2;y<H-2;y++)a.pt(x,y,'║',10);
   a.tx(lx-1,2,'▄█▄',10);glow(a,lx,4,H*.55,bl,2.4);
   [[-6,0],[0,1],[6,0]].forEach(([dx,k],i)=>{const x=lx+dx;person(a,x,g-1);a.pt(x-1,g-2,'▐',10);a.pt(x+1,g-2,'▌',10);a.pt(x,g-3,'▄',k?6:7)});a.tx(lx-8,g,'▀'.repeat(17),10);
   a.lab(lx-6,g-3,1,0,'TWO SAY FIRE');a.lab(lx+6,g-3,W-3,0,'ONE SAYS NO')}],
 petrov:['#8fd0ff',(a,t)=>{const W=a.W,H=a.H,cx=F(W*.5),cy=F(H/2),r=H*.46,sw=(t*1.4)%TAU;
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(x-cx)/2,dy=y-cy,d=Math.hypot(dx,dy)/r;if(d>1.02)continue;
     if(d>.94){a.pt(x,y,'·',1);continue}let an=Math.atan2(dy,dx);let lag=((sw-an)%TAU+TAU)%TAU;if(lag<1.4){const v=1-lag/1.4;a.pt(x,y,RAMP[Math.max(1,F(v*9))],v>.85?6:v>.35?1:9)}
     else if(Math.abs(d-.5)<.03||Math.abs(dx)<.3||Math.abs(dy)<.3)a.pt(x,y,'·',5)}
   for(let i=0;i<5;i++){const an=-1.2+i*.16,d=.62+i*.04,x=cx+Math.cos(an)*d*r*2,y=cy+Math.sin(an)*d*r;const on=Math.sin(t*4+i)>0;a.pt(x,y,'█',on?7:9);if(on)glow(a,x,y,1.3,.6,2)}
   a.lab(R(cx+Math.cos(-1)*.68*r*2),R(cy+Math.sin(-1)*.68*r),W-2,0,'5 MISSILES? OR A FALSE ALARM')}],
 lastday:['#ff8a1f',(a,t)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.5);
   glow(a,cx,g-3,H*.6,.95+Math.sin(t*6)*.05,2.2,1.2);motes(a,cx,g-4,H*.4,30,t,.9);
   for(let y=g-2;y<=g;y++)for(let x=cx-3;x<=cx+3;x++)if(Math.abs(x-cx)<=y-g+4)a.pt(x,y,y===g?'▀':'▲',10);
   person(a,cx,g-5);a.pt(cx-1,g-7,'▗',10);a.pt(cx+1,g-7,'▖',10);a.tx(cx-1,g-4,'▀█▀',10);
   for(let i=0;i<F(W/3);i++){const x=F(hr(i,1,5)*W);if(Math.abs(x-cx)<6)continue;person(a,x,g)}floor(a,g,'▄',10);
   a.lab(cx,g-7,W-2,0,'THE PROPHET SETS THE DATE')}],
 crash:['#ff4b3a',(a,t)=>{const W=a.W,H=a.H,sw=Math.max(8,F((W-4)/3));
   for(let s=0;s<3;s++){const x0=2+s*sw,y0=1,x1=x0+sw-2,y1=H-3;for(let x=x0;x<=x1;x++){a.pt(x,y0,'▄',10);a.pt(x,y1,'▀',10)}for(let y=y0;y<=y1;y++){a.pt(x0,y,'█',10);a.pt(x1,y,'█',10)}
     let v=.2;for(let x=x0+1;x<x1;x++){const k=(x-x0)/(x1-x0);v=.25+k*k*.6+(hr(x,s,F(t*2))-.5)*.15;const y=y0+1+R(v*(y1-y0-2));a.pt(x,y,'▄',k>.5?7:1);for(let yy=y+1;yy<y1;yy++)if(k>.6&&hr(x,yy,F(t*6))>.7)a.pe(x,yy,'░',7)}
     glow(a,(x0+x1)/2,(y0+y1)/2,(y1-y0)*.7,.35,2)}
   for(let x=0;x<W;x++)a.pt(x,H-1,(x+F(t*8))%7?'─':'▼',(x+F(t*8))%7?5:7);a.lab(2+sw*2+3,H-5,1,H-2,'BANKS FAIL · SAVINGS GONE')}],
 heat:['#ffe08a',(a,t)=>{const W=a.W,H=a.H,g=H-3,cx=F(W*.5);disc(a,cx,F(H*.32),H*.26,1.05);
   for(let y=g;y<H;y++)for(let x=0;x<W;x++){const c=hr(F(x/4),F(y/1),11)>.82||(x+y*3)%9===0;a.pt(x,y,c?'▂':'█',c?9:10)}
   for(let x=0;x<W;x++)if(Math.sin(x*.7+t*4)>.85)a.pe(x,g-1,'~',9);
   const tx0=F(W*.18);for(let y=g-5;y<g;y++)cut(a,tx0,y,'█');a.pt(tx0-1,g-5,'╲',10);a.pt(tx0+1,g-4,'╱',10);a.pt(tx0-2,g-6,'╲',10);
   a.lab(cx+F(H*.26*2),F(H*.32),W-2,0,'52 °C · CROPS FAIL')}],
 ai:['#ff7ad9',(a,t)=>{const W=a.W,H=a.H,cx=F(W*.5),cy=F(H*.45);
   for(let i=0;i<2;i++){const x0=i?W-7:1;for(let y=1;y<H-1;y++)for(let x=x0;x<x0+6;x++){cut(a,x,y,(y%2)?'█':'▀');if((y%2)&&x===x0+2&&hr(y,i,F(t*6))>.5)a.pt(x,y,'■',1)}}
   disc(a,cx,cy,H*.2,1);for(let k=0;k<2;k++){const rr=H*(.32+k*.1);for(let an=0;an<TAU;an+=.05){const q=an+t*(k?.5:-.7),x=cx+Math.cos(q)*rr*2.3,y=cy+Math.sin(q)*rr*.35;if(Math.sin(q)>-.2||Math.hypot((x-cx)/2,y-cy)>H*.2)a.pe(x,y,Math.sin(q)>0?'─':'·',Math.sin(q)>0?1:5)}}
   const iq=F(100+((t*12)%400));a.lab(cx,cy,W-9,H-2,'THINKS '+iq+'× FASTER')}],
 upload:['#ff7ad9',(a,t)=>{const W=a.W,H=a.H,cx=F(W*.5),cy=F(H*.42),fill=(t*.06)%1;
   glow(a,cx,cy,H*.32,.9,2.2);
   for(let s=-1;s<=1;s+=2)for(let k=0;k<5;k++){const x=cx+s*(4+k*k*.9+k*2),h=2+k*2;for(let y=cy-h;y<=cy+h;y++){cut(a,x,y,'█');if(hr(k,y,s)<fill*1.4&&(y%2))a.pt(x,y,'■',k<2?6:1)}}
   for(let i=0;i<6;i++){const ph=(t*.15+i/6)%1,x=cx+(i%2?1:-1)*(1-ph)*W*.45;person(a,x,H-1,ph>.85?5:10)}floor(a,H-1,'▁',5);
   a.lab(cx,cy,W-2,0,'MINDS UPLOADED '+F(fill*100)+'%')}],
 leave:['#cfd8ff',(a,t)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.45),lift=Math.max(0,((t*.12)%1-.4)*H*1.6),ry=g-4-lift;
   for(let i=0;i<F(W*.6);i++)a.pe(hr(i,1,2)*W,hr(i,2,2)*(H-4),'·',5);
   glow(a,cx,ry+4,5+Math.sin(t*9)*.4,1.1,1.6,1);for(let y=ry+3;y<g;y++)if(hr(y,1,F(t*10))>.3)a.pe(cx+R((hr(y,2,F(t*10))-.5)*2),y,y<ry+5?'█':'▓',y<ry+5?6:2);
   for(let y=ry-4;y<=ry+2;y++)for(let x=cx-1;x<=cx+1;x++)a.pt(x,y,y===ry-4?'▲':x===cx+1?'▓':'█',x===cx-1?9:0);a.pt(cx-2,ry+2,'▟',10);a.pt(cx+2,ry+2,'▙',10);
   for(let i=0;i<16;i++){const x=cx+(hr(i,1,3)-.5)*W*.7,ph=(t*.3+hr(i,2,3))%1;a.pe(x,g-1-ph*2,'░▒▓'[F(ph*3)],5)}
   const tw=cx+6;for(let y=g-9;y<g;y++)cut(a,tw,y,'╫');floor(a,g,'▀',10);a.lab(cx+1,R(ry)-2,W-2,0,lift>0?'LIFTOFF':'COUNTDOWN')}],
 mirror:['#cfd8ff',(a,t)=>{const W=a.W,H=a.H,ph=(t*.18)%1,fx=F(W*.7),fy=F(H*.3);
   for(let i=0;i<F(W*.5);i++)a.pe(hr(i,1,10)*W,hr(i,2,10)*H*.6,'·',5);
   const f=ph<.15?1-ph/.15*.4:.6*(1-(ph-.15)/.85)+.1;glow(a,fx,fy,H*(.25+f*.35),f+.2,2.2,1.1);for(let k=0;k<4;k++){const an=k*TAU/4+.4;for(let r=2;r<H*f*.9;r++)a.pe(fx+Math.cos(an)*r*2,fy+Math.sin(an)*r,'─│'[k%2],1)}
   const pr=W*.9,py=H+W*.55;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-W*.25)/2,y-py)*2;if(d<pr){cut(a,x,y,'█');if(d>pr-2)a.pt(x,y,'▀',1)}}
   a.lab(fx,fy,1,0,'ONE FLASH · A WHOLE WORLD')}],
 swarmbreak:['#ffd28a',(a,t)=>{const W=a.W,H=a.H,cx=F(W*.5),cy=F(H*.5);disc(a,cx,cy,H*.2,1);
   for(let an=0;an<TAU;an+=.035){const rr=H*.38,x=cx+Math.cos(an)*rr*2.2,y=cy+Math.sin(an)*rr;const seg=F(an*9),broken=hr(seg,1,5)<.25+((t*.05)%.5);if(broken){const dr=((t*.4+hr(seg,2,5))%1)*4;a.pe(x+Math.cos(an)*dr*2,y+Math.sin(an)*dr,'■',5)}else cut(a,x,y,'▬')}
   for(let an=0;an<TAU;an+=.4){const seg=F(an*9);if(hr(seg,1,5)<.25+((t*.05)%.5))for(let r=H*.42;r<H*.8;r+=.7)a.pe(cx+Math.cos(an)*r*2.2,cy+Math.sin(an)*r,'·',1)}
   a.lab(cx+F(H*.38*2.2),cy,W-2,0,'MIRRORS SMASHING INTO MIRRORS')}],
 dimming:['#ff9a6a',(a,t)=>{const W=a.W,H=a.H,cx=F(W*.5),cy=F(H*.38),k=.8+Math.sin(t*.7)*.15;disc(a,cx,cy,H*.2,k);
   for(let i=0;i<F(W*.4);i++)a.pe(hr(i,1,6)*W,hr(i,2,6)*H*.7,'·',5);
   const g=H-3;for(let y=g;y<H;y++)for(let x=0;x<W;x++)cut(a,x,y,y===g?'▀':'█');for(let i=0;i<5;i++){const x=F(W*(.1+i*.2)),h=2+F(hr(i,1,3)*3);for(let y=g-h;y<g;y++)cut(a,x,y);a.pt(x,g-h-1,'▄',hr(i,F(t),2)>.6?9:10)}
   a.lab(cx,cy,W-2,H-1,'THE STAR GROWS DIM')}],
 seen:['#b4f06a',(a,t)=>{const W=a.W,H=a.H,ox=F(W*.15),oy=H-2;
   for(let i=0;i<F(W*.5);i++)a.pe(hr(i,1,7)*W,hr(i,2,7)*H,'·',5);
   for(let k=0;k<4;k++){const r=((t*3+k*W*.3)%(W*1.2));for(let an=-1.6;an<0;an+=.02){const x=ox+Math.cos(an)*r,y=oy+Math.sin(an)*r*.5;a.pe(x,y,r<W*.5?'─':'·',r<W*.4?1:9)}}
   glow(a,ox,oy-1,3,1,2);for(let y=H-3;y<H;y++)for(let x=0;x<F(W*.32);x++){const d=Math.hypot((x-ox)/2.4,(y-H-3)/1)<4.5;if(d)cut(a,x,y)}
   const far=W-5,fy=2;if(Math.sin(t*2.5)>0){a.pt(far,fy,'█',6);glow(a,far,fy,1.5,.7,2)}else a.pt(far,fy,'■',1);
   a.lab(far,fy,far-4,H-2,'WE HEARD YOU')}],
 boil:['#ff8a5a',(a,t)=>{const W=a.W,H=a.H,cx=F(W*.5),sea=F(H*.62);disc(a,cx,sea+1,H*.48,1.05);
   for(let y=sea;y<H;y++)for(let x=0;x<W;x++){a.pt(x,y,' ',0);const s=Math.sin(x*.5-t*3+y*1.7);if(Math.abs(x-cx)<3+(y-sea)*1.5&&s>-.3)a.pt(x,y,'─',y<sea+2?6:1);else a.pt(x,y,s>.4?'≈':'▓',s>.4?9:10)}
   for(let i=0;i<14;i++){const x=F(hr(i,1,4)*W),ph=(t*.5+hr(i,2,4))%1;a.pt(x,sea-1-ph*sea*.8,'░▒'[ph<.4?1:0],5)}
   a.lab(cx+F(H*.48*2)-4,sea-3,W-2,0,'THE SEAS BOIL AWAY')}]};

/* solid cut-outs catch the light on their top edge */
function rim(a){const W=a.W,H=a.H,C=a.C,G=a.G,lit=u=>u===1||u===6||u===9||u===2||u===7;const E=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(C[i]!==10)continue;const up=y>0?C[i-W]:10,l=x>0?C[i-1]:10,r=x<W-1?C[i+1]:10;
    if(up!==10)E.push([i,lit(up)?1:0]);else if((l!==10&&lit(l))||(r!==10&&lit(r)))E.push([i,9])}
  for(const[i,c]of E)C[i]=c===0?9:c}
/* sizes per place: boss card, Danger ahead box, fight brief */
const SIZE={boss:{rows:14,fs:11,pad:8},dart:{rows:11,fs:10,pad:6},fart:{rows:9,fs:10,pad:4}};
function mountIn(el){const id=el.dataset.boss||el.dataset.dart;if(!id||!B[id])return;const kind=el.dataset.boss?'boss':el.classList.contains('fart')?'fart':'dart';
  el.removeAttribute(el.dataset.boss?'data-boss':'data-dart');el.dataset.gboss=id;el.classList.add('glyph');el.textContent='';
  const cv=document.createElement('canvas');cv.className='bgl';el.appendChild(cv);const[col,draw]=B[id],s=SIZE[kind];
  const host=el.closest('.bcard,.box.danger,.face,.nextfight')||el;
  GART.mount(cv,{era:col,rows:s.rows,fs:s.fs,pad:s.pad,bloom:.6,labels:a=>kind!=='fart'&&a.w>=230,draw:(a,t)=>{a.t=t;draw(a,t);rim(a)},speed:()=>host.matches(':hover')?1.6:1})}
function scan(){document.querySelectorAll('[data-boss],[data-dart]').forEach(mountIn)}
new MutationObserver(ms=>{if(ms.some(m=>m.addedNodes.length))scan()}).observe(document.body,{childList:true,subtree:true});
window.BOSSG=B;scan();
})();
