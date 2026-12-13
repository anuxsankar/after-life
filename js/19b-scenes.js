/* After Life: animated scenes for the early-game moments added Dec 13 (one per moment, keyed by its id).
   Same engine as js/07-art.js: pt/tx/sp draw characters, colours c1 era, c2 fire, c3 water, c4 life, c5 dim, c6 white. */
(()=>{
const fig=(x,y,c=6)=>sp(x,y,[' o ','/|\\','/ \\'],c);
const walker=(x,y,t,c=6)=>sp(x,y,[' o ',Math.floor(t*4)%2?'/|\\':'-|\\',Math.floor(t*4)%2?'/ \\':' |\\'],c);
const cave=()=>{for(let x=0;x<COLS;x++)for(let y=0;y<ROWS;y++){const dx=(x-COLS/2)/(COLS/2),dy=(ROWS-y)/ROWS;if(dx*dx+dy*dy>1.05)pt(x,y,hr(x,y,3)>.5?'#':'%',5)}};
const fire=(x,y,t)=>{const f=Math.floor(t*6)%2;sp(x,y,f?['  ( ) ',' ( )( ','  )\\/(']:[' ( )  ',' )( ) ',' (\\/) '],2);tx(x,y+3,'_/\\/\\_',2)};
const grass=(y,t,c=1)=>{for(let x=0;x<COLS;x++){const s=Math.sin(t*2+x*.4);pt(x,y,s>0?',':'\'',c)}};
const moonAt=(x,y,c=6)=>sp(x,y,[' .-. ','( o )',' \'-\' '],c);
const seaBed=()=>{ground(ROWS-2,'_',5);for(let x=0;x<COLS;x++)pt(x,ROWS-1,hr(x,1,8)>.7?'o':'.',5)};
const N={
 /* Builder */
 b_cells(t){waves(0,2,t,1,3);seaBed();const cx=COLS/2,cy=ROWS/2;const p=Math.sin(t*2)*.3;
  for(let i=0;i<34;i++){const r=i<6?1:i<16?2.2:3.5,a=i*2.4+t*.15*(i%2?1:-1);pt(cx+Math.cos(a)*(r+p)*2.2,cy+Math.sin(a)*(r+p)*.9,i<6?'@':i<16?'O':'o',i<6?2:i<16?1:6)}
  for(let i=0;i<6;i++){const ph=(t*.15+i/6)%1,a=i*1.05,r=4+(1-ph)*Math.min(COLS/5,14);pt(cx+Math.cos(a)*r*2.2,cy+Math.sin(a)*r*.9,ph>.8?'o':'.',ph>.8?6:5)}},
 b_tools(t){stars(t,15,0,3);const g=ROWS-2;grass(g,t,5);ground(ROWS-1,'.',5);const cx=Math.floor(COLS/2);
  sp(cx-6,g-3,['  ____  ',' /####\\ ','/######\\'],5);const ph=(t*1.1)%1,hy=g-9+Math.round(Math.abs(Math.sin(ph*Math.PI))*5);sp(cx+1,Math.min(hy,g-5),['(@@)'],6);sp(cx+5,Math.min(hy,g-5)-1,['  _','_/ '],6);
  if(ph<.5)for(let i=0;i<6;i++){const k=ph*2,dx=(i-2.5)*3*k,dy=-3*k+5*k*k;pt(cx+2+dx,g-4+dy,i%2?'/':'\\',2)}
  for(let i=0;i<5;i++)pt(cx-12+i*5+hr(i,1,4)*2,g-1,'<>'[i%2],5);fig(Math.floor(COLS*.18),g-3,6);fig(Math.floor(COLS*.78),g-3,6)},
 b_needle(t){cave();const g=ROWS-2;ground(g,'_',5);for(let i=0;i<30;i++){const x=COLS*.3+hr(i,1,5)*COLS*.4,y=(t*1.5+hr(i,2,5)*ROWS)%(ROWS-3);pt(x,y,'*',6)}
  const cx=Math.floor(COLS/2)-10;tx(cx,4,'o==================-',6);for(let x=0;x<22;x++)pt(cx-1-x,4+Math.round(Math.sin(x*.45-t*3)*1.2),'~',1);
  const n=Math.floor(t*2)%14;for(let k=0;k<14;k++)tx(cx+k*2,8,k<=n?'x-':'  ',k<=n?1:5);tx(cx-2,7,'/'+'~'.repeat(30)+'\\',5);tx(cx-2,9,'\\'+'~'.repeat(30)+'/',5)},
 /* Greedy */
 g_land(t){for(let i=0;i<20;i++)pt(hr(i,1,7)*COLS,hr(i,2,7)*3,'.',5);const g=ROWS-3;const front=Math.floor(((t*4)%(COLS+20)));
  for(let x=0;x<COLS;x++){const h=Math.floor(hr(x,0,3)*3);for(let k=0;k<=h;k++)pt(x,g-k,k===h?(hr(x,1,3)>.6?'^':'_'):'#',5);if(x<front-hr(x,2,3)*8){pt(x,g-h-1,hr(x,3,3)>.5?',':'"',1);if(hr(x,4,3)>.85)pt(x,g-h-2,'Y',1)}}
  waves(ROWS-2,ROWS,t,1,3)},
 g_obsidian(t){stars(t,15,0,3);const g=ROWS-3;mountain(Math.floor(COLS*.12),g-6,g,5);rise(6,Math.floor(COLS*.12)-1,Math.floor(COLS*.12)+2,g-6,t,1,['(',')'],5,4);grass(g+1,t,5);ground(ROWS-1,'.',5);
  const xs=[.25,.4,.55,.7,.85].map(v=>Math.floor(COLS*v));xs.forEach((x,i)=>fig(x,g-2,i%2?6:1));const ph=(t*.5)%1,seg=Math.floor(ph*4),k=(ph*4)%1;const ax=xs[seg]+1+(xs[seg+1]-xs[seg])*k;tx(ax,g-3-Math.round(Math.sin(k*Math.PI)*2),'<>',2)},
 g_granary(t){sp(COLS-9,0,['\\ | /','- O -'],6);const g=ROWS-3;grass(g+1,t,1);ground(ROWS-1,'.',5);
  for(let i=0;i<3;i++){const x=Math.floor(COLS*(.2+i*.25));sp(x,g-5,['  ____  ',' /::::\\ ','|::::::|','|______|','  |  |  '],i===1?6:5)}
  const h=1+Math.floor((t*.5)%4);for(let k=0;k<h;k++)tx(Math.floor(COLS*.85)-k,g-k,':'.repeat(1+k*2),2);for(let i=0;i<2;i++){const x=((t*6+i*30)%(COLS+6))-3;tx(x,g+1,'~:>',5)}},
 /* Kind */
 k_mito(t){waves(0,2,t,1,3);seaBed();const cx=COLS/2,cy=ROWS/2-1;const R=Math.max(2,Math.min(ROWS/2-3,9));for(let a=0;a<6.283;a+=.06){const r=R+Math.sin(a*5+t*2)*.4;pt(cx+Math.cos(a)*r*2.2,cy+Math.sin(a)*r*.95,'.',1)}
  tx(cx-1,cy,'(@)',5);const a=t*.6,sx=cx+Math.cos(a)*R*.55*2.2,sy=cy+Math.sin(a)*R*.5;tx(sx-1,sy,'(o)',6);for(let i=0;i<6;i++){const b=i+t*2,r=1.5+(t*2+i)%2.5;pt(sx+Math.cos(b)*r*2,sy+Math.sin(b)*r*.6,'+',2)}},
 k_elder(t){stars(t,30,0,5);const g=ROWS-3;grass(g+1,t,5);ground(ROWS-1,'.',5);const fx=Math.floor(COLS/2);fire(fx-3,g-3,t);
  const ex=fx-14;sp(ex,g-2,[' o_','/|  ','/_\\ '],6);const s=Math.floor(t*2)%2;sp(ex+5,g-2,[s?' o ':'  o','/| \\','/ \\ '],1);tx(ex+4,g,s?'(_)':'(\\)',2);
  fig(fx+10,g-2,6);fig(fx+15,g-2,6)},
 k_wound(t){cave();const g=ROWS-2;ground(g,'_',5);for(let i=0;i<7;i++){const x=Math.floor(COLS*.3)+i*4;tx(x,1,'|',5);tx(x,2,Math.sin(t+i)>0?'v':'Y',1)}
  const cx=Math.floor(COLS/2);tx(cx-8,g-1,'o__/\\__',6);sp(cx+2,g-3,[' o ','/|v','/ \\'],1);tx(cx-1,g-1,'(_)',5);rise(5,cx-1,cx+1,g-1,t,1,['~','.'],5,3)},
 /* Gardener */
 gd_forest(t){stars(t,10,0,2);const g=ROWS-3;const grow=Math.min(1,(t%20)/10);
  for(let i=0,x=1;x<COLS-3;i++,x+=5+Math.floor(hr(i,0,4)*3)){const h=Math.max(1,Math.round((3+hr(i,1,4)*(ROWS-8))*grow));for(let k=0;k<h;k++)pt(x+1,g-1-k,'|',5);sp(x,g-2-h,[' * ','/^\\'],1);sp(x,g,['\\|/'],5)}
  waves(g+1,ROWS,t,.8,3);const dx=((t*5)%(COLS+8))-6,dy=2+Math.round(Math.sin(t*3));tx(dx,dy,'-=+=-',6)},
 gd_flowers(t){stars(t,10,0,2);const g=ROWS-2;ground(g,'_',5);ground(ROWS-1,'.',5);const F=[];for(let i=0,x=3;x<COLS-3;i++,x+=6+Math.floor(hr(i,0,9)*4)){const h=2+Math.floor(hr(i,1,9)*4);for(let k=0;k<h;k++)pt(x,g-1-k,k===1?(i%2?'/':'\\'):'|',1);const open=Math.sin(t*.8+i)>-.3;tx(x-1,g-1-h,open?(i%3?'*@*':'(@)'):' o ',open?(i%2?2:6):5);F.push([x,g-1-h])}
  for(let b=0;b<3;b++){const k=(t*.25+b*.33)%1,n=F.length,i=Math.floor(k*(n-1)),f=(k*(n-1))%1;if(!F[i+1])continue;const[x0,y0]=F[i],[x1,y1]=F[i+1];pt(x0+(x1-x0)*f,y0-2-Math.sin(f*Math.PI)*2+Math.sin(t*12+b)*.4,'8',6)}},
 gd_dogs(t){stars(t,35,0,5);moonAt(COLS-9,0);const g=ROWS-3;grass(g+1,t,5);ground(ROWS-1,'.',5);const fx=Math.floor(COLS*.38);fire(fx-3,g-3,t);fig(fx-12,g-2,6);fig(fx-7,g-2,6);
  const ph=(Math.sin(t*.35)+1)/2,wx=Math.floor(COLS*.62+ph*COLS*.2);sp(wx,g-2,['  /\\_/\\ ','_/ '+(Math.floor(t*3)%5?'o':'-')+'  >__','  || || '],1)},
 /* Peacekeeper */
 p_jaws(t){waves(0,2,t,1,3);seaBed();for(let x=1;x<COLS;x+=6)tx(x,ROWS-3,'(@)',1);const span=COLS+16,x=((t*4)%span+span)%span-14,y=ROWS/2-2,o=Math.floor(t*3)%2;
  sp(x,y,['   __/\\___   ','><(___  o  '+(o?'<':'='),'   \\/   '+(o?'\\/\\/':'====')],6);for(let i=0;i<5;i++){const fx=((x+18+i*4+t*6)%span+span)%span-2;tx(fx,y-2+i%3*2,'<\u00b0)',3)}},
 p_waterhole(t){const cx=Math.floor(COLS/2);sp(cx-2,0,['\\ | /','- O -','/ | \\'],2);const g=ROWS-3;for(let x=0;x<COLS;x++){pt(x,g+1,hr(x,1,4)>.75?'/':hr(x,1,4)>.5?'\\':'_',5);pt(x,ROWS-1,'.',5)}
  const w=Math.floor(COLS*.08);for(let x=-w;x<=w;x++)pt(cx+x,g,Math.sin(t*3+x)>.5?'~':'-',3);const ph=(Math.sin(t*.6)+1)/2,d=Math.floor(4+ph*COLS*.18);
  [0,4,8].forEach(o=>{sp(cx-w-d-o-3,g-2,[' o/','/| ','/ \\'],6);sp(cx+w+d+o,g-2,['\\o ',' |\\','/ \\'],1)})},
 p_battle(t){stars(t,12,0,3);const r0=Math.floor(ROWS/2);waves(r0,r0+3,t,1.2,3);const g1=r0-1,g2=ROWS-2;ground(g1,'_',5);ground(g2,'_',5);ground(ROWS-1,'.',5);
  for(let i=0;i<4;i++){fig(Math.floor(COLS*(.1+i*.08)),g1-3,6);fig(Math.floor(COLS*(.6+i*.08)),g2-3,1)}tx(Math.floor(COLS*.45),g1-4,'_\\|/_',4);tx(Math.floor(COLS*.45)+2,g1-3,'|',5);
  for(let i=0;i<4;i++){const ph=(t*.7+i*.25)%1,x=COLS*(.3+ph*.35),y=g1-2+ph*(g2-g1)-Math.sin(ph*Math.PI)*4;tx(x,y,'-->',2)}},
 /* Watcher */
 w_moon(t){stars(t,20,0,ROWS-6);const cx=Math.floor(COLS*.5),R=4;for(let y=-R;y<=R;y++)for(let x=-R*2;x<=R*2;x++){const q=(x/2)**2+y*y;if(q<=R*R)pt(cx+x,R+y,q>(R-.8)**2?'.':hr(cx+x,y,7)>.86?'o':' ',6)}
  const tide=Math.round(Math.sin(t*.9)*2);waves(ROWS-5-tide,ROWS,t,1.1,3);for(let x=0;x<COLS;x+=3)pt(x,ROWS-1,'_',5)},
 w_lebombo(t){stars(t,25,0,4);const ph=['(',')','D','O','C','(',')','O'];for(let i=0;i<8;i++)pt(Math.floor(COLS*.2)+i*Math.floor(COLS*.08),1,ph[(i+Math.floor(t))%8],6);
  const y=Math.floor(ROWS/2),x0=Math.floor(COLS/2)-22;tx(x0,y-1,' __'+'_'.repeat(38)+'__ ',5);tx(x0,y,'(  '+' '.repeat(38)+'  )',5);tx(x0,y+1,' \u203e\u203e'+'\u203e'.repeat(38)+'\u203e\u203e ',5);
  const n=Math.floor(t*2)%32;for(let k=0;k<Math.min(n,29);k++)pt(x0+6+k,y,'|',k===n-1?2:6);ground(ROWS-1,'_',5)},
 w_calendar(t){stars(t,25,0,4);const g=ROWS-3;grass(g,t,1);ground(ROWS-1,'.',5);const ph=(t*.08)%1,sx=Math.floor(COLS*.1+ph*COLS*.8),sy=g-1-Math.round(Math.sin(ph*Math.PI)*(ROWS-6));sp(sx-2,sy,['\\ | /','- O -'],2);
  for(let i=0;i<12;i++){const x=Math.floor(COLS*.15)+i*Math.floor(COLS*.06);const lit=Math.abs(x-sx)<3;tx(x,g+1,lit?'(*)':'( )',lit?2:5)}},
 /* Gambler */
 gb_comet(t){stars(t,60,0,ROWS);const g=ROWS-3;for(let x=0;x<COLS;x++){const y=g+Math.round(((x-COLS/2)/(COLS/2))**2*2);pt(x,y,'_',3);for(let k=y+1;k<ROWS;k++)pt(x,k,hr(x,k,3)>.6?'~':' ',3)}
  const ph=(t*.12)%1,x=COLS*(1.1-ph*1.3),y=1+ph*(g-5)*Math.sin(ph*Math.PI);tx(x,y,'@',6);for(let j=1;j<16;j++)pt(x+j*1.6,y-j*.35,j<4?'*':j<9?'-':'.',j<4?2:5);for(let i=0;i<14;i++){const k=(t*1.5+i*.13)%1;pt(x+i*3,y+k*(g-y),'.',1)}},
 gb_sea(t){stars(t,30,0,4);const smoke=Math.floor(COLS*.88);rise(8,smoke-1,smoke+2,ROWS-7,t,1,['(',')','~'],5,5);tx(smoke-3,ROWS-7,'_/\\_',5);waves(ROWS-6,ROWS,t,1.1,3);
  for(let i=0;i<3;i++){const x=Math.floor(COLS*(.08+i*.18)+t*1.2)%COLS,y=ROWS-8+Math.round(Math.sin(t*1.5+i)*.6);sp(x,y,[' o o ','=====~'],i?6:1)}},
 gb_dice(t){stars(t,12,0,3);const g=ROWS-3;ground(g,'_',5);ground(ROWS-1,'.',5);const cx=Math.floor(COLS/2);tx(cx-18,g-2,'['+'#. '.repeat(11)+']',5);tx(cx-18,g-1,'|'+' '.repeat(33)+'|',5);
  const ph=(t*.7)%1;const faces=['[.  ]','[ : ]','[.:.]','[: :]','[:.:]','[:::]'];for(let d=0;d<2;d++){const f=ph<.7?Math.floor(t*12+d*3)%6:(Math.floor(t*.7)*(d+2))%6;const x=cx-6+d*8+(ph<.7?Math.round(Math.sin(ph*9+d)*3):0),y=g-4-(ph<.7?Math.round(Math.abs(Math.sin(ph*8))*3):0);tx(x,y,faces[f],6)}
  fig(cx-26,g-3,1);fig(cx+22,g-3,6)},
 /* shared pool */
 s_legs(t){waves(0,5,t,1,3);const g=ROWS-3;for(let x=0;x<COLS;x++){pt(x,g,'_',5);pt(x,g+1,hr(x,1,4)>.6?'~':'.',5);pt(x,ROWS-1,'.',5)}const ph=(Math.sin(t*.5)+1)/2,x=Math.floor(COLS*.2+ph*COLS*.4),k=Math.floor(t*3)%2;
  sp(x,g-3,['    ___   ','><(___ o)>',k?'   /\\ /\\ ':'   |\\ |\\ '],6);for(let i=0;i<4;i++)pt(x+14+Math.sin(t*5+i)*3,g-6+Math.cos(t*4+i),'*',1)},
 s_devonian(t){for(let y=0;y<ROWS-3;y++)for(let x=0;x<COLS;x++)if(hr(x,y,Math.floor(t*.5))<(y/ROWS)*.12+.02)pt(x,y,'%',5);waves(0,2,t,.6,3);
  for(let x=1;x<COLS;x+=4){const dead=hr(x,0,5)<.6;const h=dead?1:2+Math.floor(hr(x,0,5)*3);for(let k=0;k<h;k++)pt(x,ROWS-2-k,dead?'.':(k%2?')':'('),dead?5:1)}ground(ROWS-1,'_',5);rise(5,0,COLS,ROWS-3,t,.6,['o'],3,9)},
 s_mammals(t){stars(t,30,0,4);moonAt(COLS-10,0);const g=ROWS-2;ground(g,'_',5);ground(ROWS-1,'.',5);const st=Math.floor(t*.8)%2,lx=Math.floor(COLS*.25);
  for(let k=0;k<g-1;k++){tx(lx,k,'|  |',5);tx(lx+14,k+(st?1:0),'|  |',5)}tx(lx-1,g-1,'/____\\',5);tx(lx+13,g-1,'/____\\',5);
  for(let x=Math.floor(COLS*.55);x<COLS-4;x+=5)sp(x,g-3,['\\|/','\\|/',' | '],1);const peek=Math.sin(t*.9)>0;tx(Math.floor(COLS*.62),g-1,peek?'(\\_/)o':'  ~~~ ',6);if(peek)tx(Math.floor(COLS*.62),g-2,' o.o ',6)},
 s_upright(t){sp(COLS-9,0,['\\ | /','- O -'],2);const g=ROWS-3;grass(g+1,t,1);ground(ROWS-1,'.',5);
  [.15,.7].forEach(v=>{const x=Math.floor(COLS*v);sp(x,g-4,['_\\__/~~\\__/_','     ||     ','     ||     ','     ||     '],5)});const span=COLS+6,x=((t*2.2)%span)-3;walker(x,g-2,t,6);for(let k=2;k<10;k+=2)pt(x-k*1.5,g+1,'.',5)},
 s_erectus(t){stars(t,15,0,3);const g=ROWS-3;mountain(Math.floor(COLS*.85),g-5,g,5);mountain(Math.floor(COLS*.65),g-3,g,5);grass(g+1,t,5);ground(ROWS-1,'.',5);
  const span=COLS+30;for(let i=0;i<5;i++){const x=((t*2+i*5)%span)-25;walker(x,g-2,t+i*.3,i%2?6:1)}for(let i=0;i<4;i++){const x=((t*2+40+i*6)%span)-25;tx(x,g,'~n~',5)}},
 s_spear(t){stars(t,15,0,3);const g=ROWS-3;grass(g+1,t,1);ground(ROWS-1,'.',5);fig(Math.floor(COLS*.12),g-2,6);fig(Math.floor(COLS*.18),g-2,6);
  const span=COLS;for(let i=0;i<3;i++){const x=Math.floor(COLS*.55)+((t*4+i*12)%(COLS*.4));sp(x,g-2,['  ,~~.','~(  o )>',' /\\  /\\'],5)}const ph=(t*.6)%1,x0=COLS*.22,x1=COLS*.6;tx(x0+(x1-x0)*ph,g-3-Math.sin(ph*Math.PI)*5,'----->',2)},
 s_art(t){cave();const g=ROWS-2;ground(g,'_',5);const cx=Math.floor(COLS/2)-12;const n=Math.floor(t*.7)%5;
  sp(cx,3,['   ,~~~~~~.   ','  (  .   o \\>','   \\_/\\__/\\  ','    ||   ||  '],2);for(let i=0;i<Math.min(n,3);i++)sp(cx+18+i*6,4,['\\\\|//','(   )',' \\_/ '],i%2?2:6);
  sp(cx+30,g-3,[' o ','/|-','/ \\'],6);for(let i=0;i<8;i++)pt(cx+27+Math.sin(t*9+i)*2.5,5+Math.cos(t*7+i),'.',2)}
};
Object.assign(SC,N);window.NEWSCENES=new Set(Object.keys(N));
[...WAYEV,...POOLEV].forEach(e=>{if(N[e.id]){e.sc=e.id;e.v=null}});
})();
