/* Moment films from the first farms to today (Anu, Dec 16: every moment is a 2-4 shot film; art reacts to the run).
   Same rules as js/07l-films.js. World dials: smoke follows Tech, lit windows follow People, fires grow when Peace is low,
   trees follow Life. */
(function(){
if(!window.FILM||!window.FILMKIT)return;
const{glow,disc,cut,ridge,stars,sea,person,bubbles,CUT}=FILMKIT,F=Math.floor,R=Math.round;
const ground=(a,g)=>{for(let y=g;y<a.H;y++)for(let x=0;x<a.W;x++)cut(a,x,y,y===g?'▄':'█')};
const rows=(a,x,y,L,c=CUT)=>L.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')a.pt(x+i,y+j,r[i],c)});
const night=(a,y1)=>stars(a,F(a.W*.25),y1);
const L=(a,ax,ay,lx,ly,full,short,nar)=>a.lab(R(ax),R(ay),R(lx),R(ly),nar?short:full);
const fire=(a,x,g,s,t)=>{glow(a,x,g-1,Math.max(1.5,a.H*.25*s),1,2.4,2);for(let i=-1;i<=1;i++)a.pt(x+i,g,Math.sin(t*9+i*2)>0?'▲':'^',i?2:7)};
/* a block of buildings with lit windows (People dial) */
function town(a,g,seed,hmax,lit,x0=0,x1){x1=x1??a.W;for(let x=x0;x<x1;){const w=3+F(hr(x,seed,1)*5),h=2+F(hr(x,seed,2)*hmax);for(let y=g-h;y<g;y++)for(let i=0;i<w&&x+i<x1;i++){const win=i>0&&i<w-1&&(y-g)%2===0&&hr(x+i,y,seed)<lit;win?a.pt(x+i,y,'■',hr(x+i,y,9)>.5?2:1):cut(a,x+i,y,y===g-h?'▄':'█')}x+=w+(hr(x,seed,3)>.7?1:0)}}
function smoke(a,x,y,t,n,c=5){for(let i=0;i<n;i++){const ph=(t*.25+i/n)%1;a.pe(x+ph*6+Math.sin(t+i)*1.2,y-ph*(a.H*.5),ph<.3?'▒':ph<.6?'░':'·',c)}}
function chimneys(a,g,t,k=1){const n=F(a.W/14*(.3+.9*wd('tech')));for(let i=0;i<n;i++){const x=F(6+i*a.W/(n+.5)),h=F(a.H*.35);a.rect(x,g-h,x+1,g-1,'█',CUT);smoke(a,x,g-h-1,t+i,F(5*k))}}
function ship(a,x,y,s=1){rows(a,x-4*s,y-3,s>1?['   ▐▌    ','  ▐██▌▐▌ ',' ▐████▌█ ','▄██████████▄','▀████████▀ ']:['  ▐▌  ',' ▐██▌ ','▄█████▄','▀████▀'])}
function fires(a,g,t){const n=F(a.W/12*(1.3-wd('peace')));for(let i=0;i<n;i++)fire(a,F(hr(i,1,7)*a.W),g-1,.5,t+i)}
function col(a,x,g,h){a.rect(x,g-h,x+1,g-1,'█',CUT);a.pt(x-1,g-h,'▄',CUT);a.pt(x+2,g-h,'▄',CUT)}
function lamp(a,x,y,c=2){a.pt(x,y,'■',c);glow(a,x,y,Math.max(1,a.H*.1),.5,2.2,c===2?2:1)}
function graph(a,x0,x1,y0,y1,fn,c=1){let py=null;for(let x=x0;x<=x1;x++){const u=(x-x0)/(x1-x0),y=R(y1-(y1-y0)*fn(u));a.pt(x,y,'─',c);if(py!==null&&py!==y){const s=Math.sign(y-py);for(let yy=py+s;yy!==y;yy+=s)a.pt(x,yy,'│',c)}py=y}}
const bars=(a,x,y,n,t)=>{for(let i=0;i<n;i++)a.pt(x+i,y,Math.sin(t*4+i*1.7)>.2?'■':'·',Math.sin(t*4+i)>.5?1:5)};

Object.assign(FILM,{
 farm:[
  ['THE FIRST FIELDS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=F(H*.45);disc(a,W*.8,g-2,Math.max(1.5,H*.13),1,2);ridge(a,g,H*.15,3);for(let y=g+1;y<H;y++)for(let x=0;x<W;x++)if((x+y*3)%4===0)a.pt(x,y,y%2?'╻':'│',y%2?4:5);L(a,W*.3,g+2,3,0,'THE FERTILE CRESCENT · PEOPLE STAY AND PLANT','PEOPLE PLANT',nar)}],
  ['THE SEED',(a,t,k,nar)=>{const W=a.W,H=a.H,g=F(H*.6),cx=F(W/2),h=F(k*H*.45);glow(a,cx,g-h,H*.25,.6,2.4,4);ground(a,g);a.pt(cx,g+1,'■',2);for(let y=g-h;y<g;y++)a.pt(cx,y,'│',4);if(h>1){a.pt(cx-1,g-h+1,'╲',4);a.pt(cx+1,g-h,'╱',4)}if(h>3)a.pt(cx,g-h-1,'▲',1);L(a,cx,g+1,W-3,H-1,'ONE SEED · A WHOLE STALK OF GRAIN','ONE SEED',nar)}],
  ['A VILLAGE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;glow(a,W*.5,g,H*.5,.4,3,2);ground(a,g);for(let i=0;i<F(W/10);i++){const x=F(4+i*10);rows(a,x,g-3,['  ▄▄  ',' ████ ','██████']);smoke(a,x+3,g-4,t+i,3)}for(let i=0;i<4;i++)person(a,F(W*.2+i*W*.2)+5,g-1);L(a,W*.5,g-4,W-3,0,'HOUSES THAT STAY PUT · THE FIRST VILLAGES','THE FIRST VILLAGES',nar)}]],
 writing:[
  ['URUK',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W/2);disc(a,W*.2,F(H*.3),Math.max(1.5,H*.12),.8,2);ground(a,g);for(let s=0;s<3;s++){const w=12-s*4,y=g-1-s*2;a.rect(cx-w,y-1,cx+w,y,'█',CUT)}town(a,g,3,2,.3*wd('people')+.1,0,cx-14);town(a,g,4,2,.3*wd('people')+.1,cx+14);L(a,cx,g-6,W-3,0,'URUK · THE FIRST BIG CITY','URUK',nar)}],
  ['MARKS IN CLAY',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),w=10,h=F(H*.3);glow(a,cx,cy,H*.4,.5,2.4,2);a.rect(cx-w,cy-h,cx+w,cy+h,'▒',8);const n=F(k*(2*h+1)*5);for(let i=0;i<n;i++){const r=F(i/5),c=i%5;a.pt(cx-w+2+c*4,cy-h+r,'▾',6);a.pt(cx-w+3+c*4,cy-h+r,'▸',1)}L(a,cx+w,cy-h,W-3,0,'MARKS PRESSED INTO CLAY','MARKS IN CLAY',nar)}],
  ['COUNTING SHEEP',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;glow(a,W*.5,-1,H*.5,.6,3);ground(a,g);const n=F(4+k*10);for(let i=0;i<n;i++){const x=F(3+i*W/15);rows(a,x,g-2,['▄██▄','▐  ▌'])}L(a,W*.5,g-3,W-3,0,'FIRST SHEEP AND BARLEY · LATER LAWS AND STORIES','SHEEP, THEN STORIES',nar)}]],
 bronze:[
  ['THE GREAT PORTS',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.55);disc(a,W*.7,hz-2,Math.max(1.5,H*.12),.9,2);sea(a,hz+1,t);town(a,hz+1,5,3,.4,0,F(W*.35));ship(a,F(W*.55+Math.sin(t*.3)*3),hz+2);L(a,W*.2,hz-3,3,0,'RICH PORTS TRADING BRONZE','RICH PORTS',nar)}],
  ['CITIES BURN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;ground(a,g);town(a,g,6,3,.05);for(let i=0;i<5;i++)fire(a,F(W*(.1+i*.2)),g-3,.7,t+i);L(a,W*.5,g-5,W-3,0,'DROUGHT, RAIDERS, EARTHQUAKES · ONE CITY AFTER ANOTHER','CITIES BURN',nar)}],
  ['THE DARK AGE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;night(a,g-3);ground(a,g);for(let i=0;i<F(W/8);i++){const x=F(i*8+2);col(a,x,g,1+F(hr(i,1,4)*3))}lamp(a,F(W*.6),g-1);L(a,W*.6,g-1,W-3,0,'WRITING IS FORGOTTEN IN PLACES','WRITING FORGOTTEN',nar)}]],
 teuto:[
  ['THE FOREST',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let i=0;i<F(W/3*(.4+.6*wd('life')));i++){const x=F(hr(i,1,2)*W),h=F(H*.5+hr(i,2,2)*H*.5);for(let y=g-h;y<g;y++)a.pt(x,y,'│',5);rows(a,x-1,g-h-1,[' ▄ ','███'])}for(let i=0;i<F(W/2);i++){const ph=(t*.8+hr(i,3,2))%1;a.pe(hr(i,4,2)*W,ph*H,'╲',5)}L(a,W*.5,H*.4,W-3,0,'GERMANY · RAIN AND DEEP FOREST','DEEP FOREST',nar)}],
  ['THE MARCH',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;ground(a,g);for(let x=0;x<W;x+=7)a.rect(x,0,x,g-1,'│',5);for(let i=0;i<12;i++){const x=F((i*4+t*2)%(W+8))-4;person(a,x,g-1);a.pt(x,g-2,'▀',1)}L(a,W*.4,g-3,3,0,'THREE ROMAN ARMIES IN A LONG LINE','ROMAN ARMIES',nar)}],
  ['THE TRAP',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;ground(a,g);for(let x=0;x<W;x+=6)a.rect(x,0,x,g-1,'│',5);for(let i=0;i<8;i++){if(Math.sin(t*2+i)>-.3){const x=F(hr(i,1,3)*W),y=F(2+hr(i,2,3)*(g-4));a.pt(x,y,'∙',2);a.pt(x+1,y,'∙',2)}}L(a,W*.5,H*.3,W-3,0,'THE TRIBES WAIT IN THE TREES','A TRAP',nar)}]],
 rome:[
  ['THE ETERNAL CITY',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W/2);glow(a,cx,g-2,H*.5,.6,3,2);ground(a,g);for(let i=-3;i<=3;i++){const x=cx+i*4;a.rect(x-2,g-5,x+1,g-1,'█',CUT);a.pt(x-1,g-1,' ',0);a.pt(x,g-1,' ',0);a.pt(x-1,g-2,'▄',CUT);a.pt(x,g-2,'▄',CUT)}town(a,g,7,2,.3,0,cx-15);town(a,g,8,2,.3,cx+15);L(a,cx,g-5,W-3,0,'ROME · A MILLION PEOPLE','ROME',nar)}],
  ['FIRES ON THE HILLS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;night(a,g-4);ridge(a,g,H*.3,5);fires(a,g-2,t);for(let i=0;i<4;i++)fire(a,F(W*(.15+i*.23)),g-3,.5,t+i);L(a,W*.5,g-4,W-3,0,'ARMIES AT THE GATES','ARMIES AT THE GATES',nar)}],
  ['BROKEN COLUMNS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;disc(a,W*.8,F(H*.35),Math.max(1.5,H*.12),.6,2);ground(a,g);for(let i=0;i<F(W/7);i++)col(a,F(3+i*7),g,1+F(hr(i,1,5)*H*.4));for(let i=0;i<F(W/5);i++)a.pt(F(hr(i,2,5)*W),g-1,'▄',CUT);L(a,W*.3,g-3,3,0,'THE WEST FALLS · THE EAST GOES ON','ROME FALLS',nar)}]],
 latin:[
  ['A CROWN',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2);glow(a,cx,cy,H*.35,.9,2.4,2);rows(a,cx-4,cy-1,['▖ ▗▖ ▗▖ ▗','█▄██▄██▄█','▀▀▀▀▀▀▀▀▀'],1);L(a,cx+5,cy,W-3,0,'A FRANKISH KING · CROWNED IN LATIN','CROWNED IN LATIN',nar)}],
  ['ONE LANGUAGE',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.45,cy=H*.5;glow(a,cx,cy,H*.2,.8);for(let i=0;i<14;i++){const x=hr(i,1,6)*W,y=1+hr(i,2,6)*(H-2),u=Math.min(1,k*2-hr(i,3,6));a.pt(x,y,'■',u>0?1:5);if(u>0)for(let s=0;s<1;s+=.08)if(s<u)a.pe(cx+(x-cx)*s,cy+(y-cy)*s,'·',5)}L(a,cx,cy,3,0,'EVERY COURT CAN SHARE ONE LANGUAGE','ONE LANGUAGE',nar)}],
  ['LISBON TO THE BALTIC',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;night(a,g-3);ground(a,g);town(a,g,9,3,.25+.5*wd('people'));L(a,W*.5,g-5,W-3,0,'FROM LISBON TO THE BALTIC','ONE EUROPE',nar)}]],
 silk:[
  ['THE ROAD',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;disc(a,W*.8,g-3,Math.max(1.5,H*.14),1,2);for(let x=0;x<W;x++){const h=g-F(Math.sin(x*.09)*1.5+1.5);for(let y=h;y<H;y++)cut(a,x,y,y===h?'▄':'█')}for(let i=0;i<4;i++){const x=F((i*8+t*2)%(W+10))-5;rows(a,x,g-5,[' ▄▄ ▄ ','██████','▐▌ ▐▌ '])}L(a,W*.4,g-5,3,0,'CAMELS ON THE SILK ROAD','THE SILK ROAD',nar)}],
  ['SAMARKAND',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;night(a,F(H*.3));ground(a,g);for(let i=0;i<F(W/9);i++){const x=F(i*9+1);rows(a,x,g-4,['▄▄▄▄▄▄▄','█     █','█     █']);lamp(a,x+3,g-3)}L(a,W*.5,g-5,W-3,0,'A MARKET IN SAMARKAND','SAMARKAND',nar)}],
  ['TWO KINDS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-2,H*.4,.6,2.4,2);ground(a,g);rows(a,cx-8,g-5,[' ▄▄ ','████','████',' ██ ',' ██ ']);rows(a,cx+5,g-4,[' ▄▄▄ ','█████','█████',' █ █ ']);const b=F(Math.sin(t*2)*2);a.pt(cx-1+b,g-1,'▄',CUT);a.pt(cx+1-b,g-1,'▄',CUT);L(a,cx,g-1,cx,0,'THEIR CHILDREN PLAY TOGETHER','CHILDREN PLAY',nar)}]],
 kami:[
  ['THE INVASION FLEET',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.4);disc(a,W*.15,hz-2,Math.max(1.5,H*.1),.6,2);sea(a,hz+1,t);for(let i=0;i<F(W/12);i++)ship(a,F(6+i*12),hz+2+(i%2));L(a,W*.5,hz-2,W-3,0,'A HUGE FLEET SAILS FOR JAPAN','A HUGE FLEET',nar)}],
  ['THE STORM',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.4),fl=(t*.7)%1<.06;if(fl)glow(a,W*.6,0,H*.6,1,3,6);for(let y=hz;y<H;y++)for(let x=0;x<W;x++){const s=Math.sin(x*.15-t*2+y)*2+Math.sin(x*.05+t);if(s>1.5)a.pt(x,y-F(Math.sin(x*.15-t*2)*1.5),'▄',CUT)}for(let i=0;i<F(W/2);i++){const ph=(t*1.5+hr(i,1,4))%1;a.pe(hr(i,2,4)*W+ph*4,ph*H,'╲',5)}L(a,W*.5,hz,W-3,0,'A TYPHOON · THE DIVINE WIND','THE DIVINE WIND',nar)}],
  ['WRECKS',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.5);glow(a,W*.5,hz,H*.4,.5,3,6);sea(a,hz+1,t);for(let i=0;i<5;i++){const x=F(W*(.1+i*.2));a.pt(x,hz,'▟',CUT);a.pt(x+1,hz,'▀',CUT)}L(a,W*.5,hz,W-3,0,'THE FLEET IS GONE','THE FLEET IS GONE',nar)}]],
 plague:[
  ['A BUSY TOWN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;disc(a,W*.7,F(H*.3),Math.max(1.5,H*.12),.8,2);ground(a,g);town(a,g,11,4,.5);for(let i=0;i<5;i++)person(a,F((i*W/5+t*2)%W),g+1);L(a,W*.3,g-5,3,0,'EUROPE · 1347','1347',nar)}],
  ['THE SICKNESS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;ground(a,g);town(a,g,11,4,.15);for(let i=0;i<5;i++){const x=F(W*(.1+i*.2));a.pt(x,g-1,'+',7)}for(let i=0;i<F(W/4);i++)a.pe(hr(i,1,3)*W+Math.sin(t+i),hr(i,2,3)*(g-1),'∙',5);L(a,W*.5,g-1,W-3,0,'CROSSES ON THE DOORS · ONE IN THREE DIE','ONE IN THREE DIE',nar)}],
  ['EMPTY STREETS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;night(a,g-5);ground(a,g);town(a,g,11,4,.03);lamp(a,F(W*.5),g-1);L(a,W*.5,g-1,W-3,0,'SILENT STREETS','SILENCE',nar)}]],
 press:[
  ['A WORKSHOP IN MAINZ',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2),p=F(Math.max(0,Math.sin(t*2))*2);glow(a,cx,g-4,H*.4,.6,2.4,2);ground(a,g);a.rect(cx-6,g-7,cx-5,g-1,'█',CUT);a.rect(cx+5,g-7,cx+6,g-1,'█',CUT);a.rect(cx-6,g-8,cx+6,g-8,'█',CUT);a.rect(cx-1,g-7,cx,g-5+p,'█',CUT);a.rect(cx-4,g-4+p,cx+4,g-4+p,'▀',CUT);a.rect(cx-4,g-2,cx+4,g-2,'▄',CUT);L(a,cx+6,g-6,W-3,0,'A PRESS WITH METAL LETTERS','A PRINTING PRESS',nar)}],
  ['PAGE AFTER PAGE',(a,t,k,nar)=>{const W=a.W,H=a.H;glow(a,W*.3,H*.5,H*.3,.6,2.4,2);for(let i=0;i<8;i++){const ph=(t*.2+i/8)%1,x=F(W*.2+ph*W*.7),y=F(H*.6-Math.sin(ph*3.14)*H*.35);rows(a,x,y,['▄▄▄','▒▒▒'],i%2?8:0)}L(a,W*.6,H*.3,W-3,0,'IN 50 YEARS, 20 MILLION BOOKS','MILLIONS OF BOOKS',nar)}],
  ['EVERYONE READS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;night(a,g-4);ground(a,g);town(a,g,12,4,.2+.5*wd('people'));for(let i=0;i<4;i++)lamp(a,F(W*(.15+i*.23)),g-1);L(a,W*.5,g-5,W-3,0,'IDEAS SPREAD FASTER THAN KINGS CAN STOP THEM','IDEAS SPREAD',nar)}]],
 columbus:[
  ['THREE SHIPS',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.45);disc(a,W*.2,hz-2,Math.max(1.5,H*.12),.9,2);sea(a,hz+1,t);for(let i=0;i<3;i++)ship(a,F(W*(.45+i*.15)+Math.sin(t*.4+i)*2),hz+3);L(a,W*.6,hz-3,W-3,0,'THREE SMALL SHIPS SAIL WEST · 1492','SAILING WEST',nar)}],
  ['NO LAND',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.35);night(a,hz);sea(a,hz+1,t);ship(a,F(W*.5),hz+4+F(Math.sin(t)*1));L(a,W*.5,hz+1,W-3,0,'WEEKS WITH NO LAND · THE CREW WANTS TO TURN BACK','NO LAND',nar)}],
  ['A NEW COAST',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.45);glow(a,W*.6,hz,H*.4,.8,3,2);sea(a,hz+1,t);for(let x=F(W*.4);x<W;x++){const h=F(Math.sin((x-W*.4)*.2)*1+2);for(let y=hz-h;y<=hz;y++)cut(a,x,y,y===hz-h?'▄':'█');if(hr(x,1,3)>.8){a.pt(x,hz-h-1,'│',CUT);a.pt(x,hz-h-2,'▀',CUT)}}ship(a,F(W*.2),hz+3);L(a,W*.7,hz-4,W-3,0,'LAND · PEOPLE ALREADY LIVE HERE','LAND',nar)}]],
 steam:[
  ['COAL',(a,t,k,nar)=>{const W=a.W,H=a.H,g=F(H*.4);ground(a,g);for(let i=0;i<4;i++)lamp(a,F(W*(.15+i*.25)),g+2+i%2);L(a,W*.4,g+2,3,H-1,'MINES FLOOD · COAL IS HARD TO REACH','COAL MINES',nar)}],
  ['THE ENGINE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2),p=F((Math.sin(t*3)+1)*2);glow(a,cx-6,g-3,H*.3,.8,2.4,2);ground(a,g);a.rect(cx-10,g-5,cx-3,g-1,'█',CUT);a.rect(cx-1,g-6,cx+1,g-1,'█',CUT);a.rect(cx+2,g-6+p,cx+10,g-6+p,'▀',CUT);a.pt(cx+10,g-5+p,'█',CUT);smoke(a,cx-7,g-6,t,6,6);L(a,cx+10,g-6,W-3,0,'STEAM PUSHES A PISTON · THE ENGINE NEVER TIRES','STEAM ENGINE',nar)}],
  ['FACTORIES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;glow(a,W*.5,g,H*.4,.5,3,2);ground(a,g);town(a,g,14,3,.3);chimneys(a,g,t);L(a,W*.5,g-4,W-3,0,'FACTORIES EVERYWHERE · SMOKE FOLLOWS','FACTORIES',nar)}]],
 haber:[
  ['THE LAB',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W/2);glow(a,cx,g-3,H*.3,.8,2.2,3);ground(a,g);rows(a,cx-3,g-6,['  ▐▌  ','  ▐▌  ',' ▟██▙ ','▟████▙','██████']);bubbles(a,4,t,cx-2,cx+2,g-5,g-2);L(a,cx+3,g-5,W-3,0,'FRITZ HABER · A LAB IN GERMANY','A LAB',nar)}],
  ['FROM THE AIR',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H*.6);glow(a,cx,cy,H*.3,.8,2.2,3);for(let i=0;i<20;i++){const ph=(t*.3+i/20)%1,an=hr(i,1,3)*6.28,d=(1-ph)*W*.4;a.pe(cx+Math.cos(an)*d,cy+Math.sin(an)*d*.4,'N',ph>.7?6:5)}L(a,cx,cy,W-3,0,'NITROGEN PULLED OUT OF THE AIR','NITROGEN FROM AIR',nar)}],
  ['BREAD AND BOMBS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;ground(a,g);glow(a,W*.25,g,H*.4,.7,3,4);for(let x=0;x<W*.45;x+=2)a.pt(x,g-1,'╿',4);const fl=(t*.4)%1<.2;if(fl)glow(a,W*.8,g-2,H*.3,1,2.4,2);ridge(a,g,H*.1,4);L(a,W*.2,g-1,3,0,'FERTILISER · FOOD FOR BILLIONS','FOOD',nar);L(a,W*.8,g-2,W-3,0,'THE SAME CHEMISTRY · EXPLOSIVES','',nar)}]],
 sarajevo:[
  ['THE PARADE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;disc(a,W*.8,F(H*.25),Math.max(1.5,H*.1),.8,2);ground(a,g);town(a,g-1,15,4,.2,0,W);const x=F((t*4)%(W+10))-5;rows(a,x,g-2,['▄███▄▄','▀▀▀▀▀▀']);L(a,x+3,g-2,3,0,'SARAJEVO · 1914 · AN ARCHDUKE\'S CAR','SARAJEVO 1914',nar)}],
  ['A WRONG TURN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,x=F(W*.3+Math.min(k*2,1)*W*.2);ground(a,g);town(a,g-1,16,4,.15);rows(a,x,g-2,['▄███▄▄','▀▀▀▀▀▀']);person(a,F(W*.62),g-1);L(a,x+3,g-2,3,0,'THE DRIVER TURNS THE WRONG WAY · AND STOPS','A WRONG TURN',nar)}],
  ['THE WORLD AT WAR',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;ground(a,g);for(let i=0;i<6;i++){if((t*.8+i*.37)%1<.25)glow(a,W*(.1+i*.16),g-2,H*.25,.9,2.4,2)}for(let x=0;x<W;x+=3)a.pt(x,g-1,'▄',CUT);L(a,W*.5,H*.3,W-3,0,'ONE SHOT · FOUR YEARS OF WAR','WAR',nar)}]],
 fleming:[
  ['A DIRTY DISH',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),r=H*.38;glow(a,cx,cy,r,.4,2.4,6);for(let i=0;i<48;i++){const an=i/48*6.28;a.pt(cx+Math.cos(an)*r*2.4,cy+Math.sin(an)*r,'·',6)}for(let i=0;i<30;i++)a.pe(cx+(hr(i,1,2)-.5)*r*4,cy+(hr(i,2,2)-.5)*r*1.6,'∙',1);L(a,cx+r*2.4,cy,W-3,0,'A DISH LEFT OUT OVER THE HOLIDAY','A DIRTY DISH',nar)}],
  ['THE MOULD',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),r=H*.38,m=1+k*3;glow(a,cx-4,cy,m,1,2.2,4);for(let i=0;i<30;i++){const x=cx+(hr(i,1,2)-.5)*r*4,y=cy+(hr(i,2,2)-.5)*r*1.6,d=Math.hypot((x-cx+4)/2.2,y-cy);if(d>m*1.6)a.pe(x,y,'∙',1)}L(a,cx-4,cy,3,0,'MOULD · AND AROUND IT, NO GERMS','NO GERMS NEAR THE MOULD',nar)}],
  ['PENICILLIN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;glow(a,W*.5,g-2,H*.4,.7,2.4,4);ground(a,g);for(let i=0;i<5;i++){const x=F(W*.3+i*W*.1);rows(a,x,g-4,['▐▌','██','██'],CUT);a.pt(x,g-2,'▄',4);a.pt(x+1,g-2,'▄',4)}L(a,W*.5,g-4,W-3,0,'PENICILLIN · INFECTIONS STOP KILLING','PENICILLIN',nar)}]],
 bomb:[
  ['THE DESERT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;night(a,g-2);ridge(a,g,H*.15,8);a.rect(F(W/2),g-4,F(W/2),g-1,'│',CUT);a.pt(F(W/2),g-5,'■',2);L(a,W*.5,g-5,W-3,0,'NEW MEXICO · 1945 · BEFORE DAWN','NEW MEXICO 1945',nar)}],
  ['THE FLASH',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;glow(a,W*.5,g-1,H*(.3+k*.7),1,2.6,6);ridge(a,g,H*.15,8);L(a,W*.5,g-1,W-3,0,'BRIGHTER THAN A THOUSAND SUNS','A FLASH',nar)}],
  ['THE CLOUD',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W/2),top=F(H*.2);glow(a,cx,top+1,H*.3,.9,2.6,2);for(let y=top+3;y<g;y++){a.pt(cx-1,y,'▒',2);a.pt(cx,y,'▓',2);a.pt(cx+1,y,'▒',2)}ridge(a,g,H*.15,8);L(a,cx+6,top,W-3,0,'NOW WE CAN END OURSELVES','WE CAN END OURSELVES',nar)}]],
 arkhipov:[
  ['UNDER THE SEA',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2+Math.sin(t*.3)*3),cy=F(H*.55);glow(a,W*.5,-2,H*.4,.4,3,3);rows(a,cx-10,cy-2,['        ▄▄▄        ','  ▄▄▄▄▄████▄▄▄▄▄▄  ','▐█████████████████▌','  ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀  ']);bubbles(a,5,t,cx-8,cx+8,0,cy-2);L(a,cx,cy-2,3,0,'A SOVIET SUBMARINE · 1962','A SUBMARINE',nar)}],
  ['DEPTH CHARGES',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H*.6);rows(a,cx-10,cy-1,['  ▄▄▄▄▄████▄▄▄▄▄▄  ','▐█████████████████▌']);for(let i=0;i<3;i++){if((t*.9+i*.33)%1<.2)glow(a,W*(.2+i*.3),H*.25,H*.2,1,2.4,6)}L(a,W*.5,H*.25,W-3,0,'THE NAVY ABOVE DROPS CHARGES · NO RADIO','NO RADIO',nar)}],
  ['ONE VOTE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-4,H*.25,.6,2.4,7);ground(a,g);for(let i=-1;i<=1;i++)rows(a,cx+i*8-1,g-4,[' ▄ ','███','███','█ █']);lamp(a,cx+8,g-6,1);L(a,cx+8,g-6,W-3,0,'TWO SAY FIRE · ARKHIPOV SAYS NO','ARKHIPOV SAYS NO',nar)}]],
 moon:[
  ['EARTH BEHIND',(a,t,k,nar)=>{const W=a.W,H=a.H;night(a,H);disc(a,W*.25,F(H*.4),Math.max(2,H*.22),1,3);L(a,W*.25,H*.4,W-3,0,'THREE PEOPLE · 380,000 KM FROM HOME','FAR FROM HOME',nar)}],
  ['THE LANDER',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W/2),y=F(g-3-(1-k)*H*.4);night(a,g-2);ground(a,g);rows(a,cx-3,y-2,[' ▄▄▄▄ ','▐████▌','╱ ▀▀ ╲']);if(k<.9)glow(a,cx,y+1,1.5,.8,2.2,2);L(a,cx+3,y-2,W-3,0,'THE EAGLE COMES DOWN · 1969','THE EAGLE LANDS',nar)}],
  ['ONE SMALL STEP',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3;night(a,g-3);disc(a,W*.8,F(H*.25),Math.max(1.5,H*.12),.8,3);for(let y=g;y<H;y++)for(let x=0;x<W;x++)a.pt(x,y,y===g?'▄':'█','#2a2c30');for(let i=0;i<3;i++){const x=F(W*.35+i*5);a.pt(x,g+1,'▀',6);a.pt(x+1,g+1,'▀',6)}person(a,F(W*.6),g-1,6);L(a,W*.35,g+1,3,0,'THE FIRST FOOTPRINT ON ANOTHER WORLD','A FOOTPRINT',nar)}]],
 petrov:[
  ['THE BUNKER',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let i=0;i<4;i++){const x=F(W*(.1+i*.22));a.rect(x,g-6,x+8,g-2,'█',CUT);bars(a,x+1,g-4,7,t+i)}person(a,F(W*.5),g-1);L(a,W*.5,g-3,W-3,0,'NEAR MOSCOW · 1983 · STANISLAV PETROV ON DUTY','PETROV ON DUTY',nar)}],
  ['FIVE MISSILES',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),r=H*.42;for(let i=0;i<60;i++){const an=i/60*6.28;a.pt(cx+Math.cos(an)*r*2.4,cy+Math.sin(an)*r,'·',5)}const sw=t*1.5;for(let s=0;s<r;s+=.5)a.pe(cx+Math.cos(sw)*s*2.4,cy+Math.sin(sw)*s,'─',1);for(let i=0;i<Math.min(5,1+F(k*6));i++){a.pt(cx-8+i*4,cy-2+i%2,'▲',7);glow(a,cx-8+i*4,cy-2+i%2,1,.6,2.2,2)}L(a,cx+8,cy-2,W-3,0,'THE SCREEN SAYS: FIVE AMERICAN MISSILES','FIVE MISSILES',nar)}],
  ['HE WAITS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx+6,g-4,H*.3,.7,2.4,7);ground(a,g);rows(a,cx-2,g-4,[' ▄ ','███','███','█ █']);a.rect(cx+4,g-6,cx+10,g-2,'█',CUT);a.pt(cx+7,g-4,(t%1)<.5?'■':' ',7);L(a,cx,g-4,3,0,'HE DECIDES IT IS A MISTAKE · IT IS','HE WAITS',nar)}]],
 web:[
  ['A NOTE',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2);glow(a,cx,cy,H*.4,.5,2.4,6);a.rect(cx-8,cy-F(H*.35),cx+8,cy+F(H*.35),'▒',8);for(let y=cy-F(H*.25);y<cy+F(H*.3);y+=2)for(let x=cx-6;x<cx+6;x++)if(hr(x,y,2)>.3)a.pt(x,y,'─',5);L(a,cx+8,cy-2,W-3,0,'"VAGUE BUT EXCITING" · A BOSS\'S NOTE','"VAGUE BUT EXCITING"',nar)}],
  ['LINKS',(a,t,k,nar)=>{const W=a.W,H=a.H,n=F(4+k*14),P=[];for(let i=0;i<n;i++)P.push([3+hr(i,1,8)*(W-6),1+hr(i,2,8)*(H-2)]);for(let i=1;i<n;i++){const[a1,b1]=P[i],[a2,b2]=P[F(hr(i,3,8)*i)];for(let s=0;s<1;s+=.06)a.pe(a1+(a2-a1)*s,b1+(b2-b1)*s,'·',5)}for(const[x,y]of P){a.pt(x,y,'■',1);glow(a,x,y,1,.3)}L(a,P[0][0],P[0][1],W-3,0,'PAGES THAT LINK TO PAGES','LINKS',nar)}],
  ['EVERYONE ONLINE',(a,t,k,nar)=>{const W=a.W,H=a.H;night(a,H);const cx=W*.5,cy=H*1.3,r=H*1;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-cx)/2.4,y-cy);if(d<r){cut(a,x,y);if(hr(x,y,4)>.92-.1*wd('people'))a.pt(x,y,'·',1)}}L(a,W*.5,H*.6,W-3,0,'A WEB AROUND THE WORLD','THE WEB',nar)}]],
 crash:[
  ['THE TOWERS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;night(a,F(H*.3));ground(a,g);town(a,g,17,F(H*.7),.4+.4*wd('people'));L(a,W*.5,F(H*.3),W-3,0,'BANKS LEND MONEY THEY DO NOT HAVE','BORROWED MONEY',nar)}],
  ['THE LINE FALLS',(a,t,k,nar)=>{const W=a.W,H=a.H;glow(a,W*.8,H*.8,H*.3,.6,2.4,7);graph(a,2,W-3,1,H-2,u=>u<.6?.4+u*.9:Math.max(0,.94-(u-.6)*2.4*Math.min(1,k*2)),7);L(a,W*.8,H*.8,W-3,0,'PRICES FALL · THEN EVERYTHING DOES','PRICES FALL',nar)}],
  ['DARK OFFICES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;night(a,F(H*.3));ground(a,g);town(a,g,17,F(H*.7),.05);L(a,W*.5,F(H*.4),W-3,0,'MILLIONS LOSE THEIR JOBS AND HOMES','JOBS LOST',nar)}]],
 present:[
  ['THE CITY',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g,H*.6,.6,3);ground(a,g);town(a,g,18,F(H*.75),.2+.6*wd('people'));L(a,W*.5,F(H*.2),W-3,0,'TODAY · EIGHT BILLION PEOPLE','TODAY',nar)}],
  ['SCREENS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let i=0;i<F(W/6);i++){const x=F(3+i*6);person(a,x,g-1);a.pt(x+1,g-3,'■',(t*2+i)%3<1?6:1);glow(a,x+1,g-3,1,.4)}L(a,W*.5,g-4,W-3,0,'EVERYONE CONNECTED · EVERYONE ALONE?','CONNECTED',nar)}],
  ['2026',(a,t,k,nar)=>{const W=a.W,H=a.H;night(a,H);disc(a,W*.5,F(H*.5),Math.max(2,H*.3),1,3);for(let i=0;i<40;i++){const x=W*.5+(hr(i,1,7)-.5)*H*1.2,y=H*.5+(hr(i,2,7)-.5)*H*.5;a.pt(x,y,'·',2)}L(a,W*.5,H*.5,W-3,0,'ONE PLANET · SO FAR','ONE PLANET',nar)}]],
 cleanair:[
  ['BLUE SKY',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;glow(a,W*.5,-1,H*.7,.9,3,3);ground(a,g);town(a,g,19,4,.3);chimneys(a,g,t,.2);L(a,W*.5,H*.3,W-3,0,'1900 · THE FACTORIES RUN CLEAN','CLEAN FACTORIES',nar)}],
  ['CHILDREN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;disc(a,W*.8,F(H*.25),Math.max(1.5,H*.12),1,2);ground(a,g);for(let i=0;i<6;i++){const x=F(W*(.1+i*.14)),j=F(Math.max(0,Math.sin(t*4+i))*2);person(a,x,g-1-j)}L(a,W*.4,g-3,3,0,'TALLER CHILDREN · LESS COUGHING','HEALTHIER CHILDREN',nar)}],
  ['CLEAR NIGHTS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;stars(a,F(W*.6),g-3);ground(a,g);town(a,g,19,4,.5);L(a,W*.5,H*.3,W-3,0,'YOU CAN STILL SEE THE STARS FROM THE CITY','STARS OVER THE CITY',nar)}]],
 longpeace:[
  ['THE OLD EMPIRES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W/2);glow(a,cx,g-3,H*.5,.6,3,2);ground(a,g);rows(a,cx-8,g-6,['   ▄▄▄▄▄▄▄▄▄   ',' ▄███████████▄ ','███████████████','██ ██ ██ ██ ███','███████████████']);a.rect(cx,g-9,cx,g-7,'│',CUT);a.pt(cx+1,g-9,'▀',1);L(a,cx+8,g-6,W-3,0,'1950 · NO WORLD WARS · THE EMPIRES STAND','THE EMPIRES STAND',nar)}],
  ['CALM AT HOME',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;night(a,g-4);ground(a,g);town(a,g,20,4,.6);for(let i=0;i<4;i++)lamp(a,F(W*(.1+i*.27)),g-1);L(a,W*.5,g-5,W-3,0,'RICH AND CALM AT HOME','CALM AT HOME',nar)}],
  ['FAR AWAY',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.5);disc(a,W*.8,hz-2,Math.max(1.5,H*.12),1,2);sea(a,hz+1,t);ship(a,F(W*.35),hz+3,2);for(let x=F(W*.65);x<W;x++)for(let y=hz-1;y<=hz;y++)cut(a,x,y);fires(a,hz-1,t);L(a,W*.35,hz,3,0,'STILL RULING FAR AWAY BY FORCE','RULING BY FORCE',nar)}]],
 suncult:[
  ['THE TEMPLE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);disc(a,cx,F(H*.2),Math.max(1.5,H*.14),1,2);ground(a,g);for(let s=0;s<5;s++){const w=14-s*3;a.rect(cx-w,g-1-s,cx+w,g-1-s,'█',CUT)}L(a,cx+14,g-2,W-3,0,'A TEMPLE BUILT TO FACE THE SUN','A SUN TEMPLE',nar)}],
  ['THE SUN KING',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-6,H*.45,1,2.4,2);ground(a,g);rows(a,cx-2,g-6,['▖▗▖▗','████',' ██ ','████','████','█  █']);L(a,cx+3,g-6,W-3,0,'A KING WHO SAYS HE IS THE SUN\'S SON','THE SUN KING',nar)}],
  ['EVERYONE BOWS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,0,H*.5,.8,3,2);ground(a,g);for(let i=0;i<F(W/3);i++){const x=F(i*3+1),b=Math.sin(t*1.5)>0;a.pt(x,g-1,'█',CUT);a.pt(x+(b?1:0),g-2,'▄',CUT)}L(a,W*.5,g-2,W-3,0,'THOUSANDS BUILD FOR HIM','THOUSANDS BOW',nar)}]],
 ordercult:[
  ['THE ABBEY',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);night(a,g-4);ground(a,g);a.rect(cx-10,g-4,cx+10,g-1,'█',CUT);a.rect(cx-2,g-8,cx+2,g-5,'█',CUT);a.pt(cx,g-9,'▲',CUT);lamp(a,cx,g-6);for(let i=-2;i<=2;i++)if(i)lamp(a,cx+i*4,g-2);L(a,cx+2,g-7,W-3,0,'THE ORDER OF THE LAST DAY','THE ORDER',nar)}],
  ['THE BELL',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H*.4),s=F(Math.sin(t*2)*1.5);glow(a,cx,cy,H*.3,.7,2.4,2);rows(a,cx-3+s,cy-2,['  ▄▄  ',' ████ ','██████','▀▀▀▀▀▀']);for(let i=0;i<3;i++){const r=((t*.8+i/3)%1)*W*.3;a.pe(cx-r,cy,'(',5);a.pe(cx+r,cy,')',5)}L(a,cx+4,cy,W-3,0,'THEY SAY THE END IS COMING SOON','THE END IS COMING',nar)}],
  ['WAITING',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;night(a,g-2);ground(a,g);for(let i=0;i<F(W/5);i++)person(a,F(i*5+2),g-1);disc(a,W*.5,F(H*.25),Math.max(1.5,H*.1),.4,7);L(a,W*.5,F(H*.25),W-3,0,'THEY STOP PLANNING FOR TOMORROW','NO TOMORROW',nar)}]],
 machinecult:[
  ['THE SERVER HALL',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let x=2;x<W-2;x+=6){a.rect(x,1,x+3,g-1,'█',CUT);for(let y=2;y<g-1;y+=2)a.pt(x+1+(y%4?1:0),y,Math.sin(t*5+x+y)>.3?'■':'·',1)}L(a,W*.5,H*.5,W-3,0,'MACHINES THAT ANSWER EVERY QUESTION','THE MACHINES',nar)}],
  ['THE GLOW',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,F(H*.35),H*.4,1,2.4,1);ground(a,g);for(let i=0;i<F(W/4);i++){const x=F(i*4+1);if(Math.abs(x-cx)>3)person(a,x,g-1)}L(a,cx,F(H*.35),W-3,0,'PEOPLE PRAY TO IT','THEY PRAY TO IT',nar)}],
  ['IT ANSWERS',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),r=H*.4;glow(a,cx,cy,r,.9);for(let i=0;i<F(k*W*.6);i++)a.pe(cx+(hr(i,1,3)-.5)*W,cy+(hr(i,2,3)-.5)*H,hr(i,3,3)>.5?'1':'0',5);L(a,cx,cy,W-3,0,'"TRUST ME"','"TRUST ME"',nar)}]],
 lastday:[
  ['SIRENS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,b=(t*2)%1<.5;night(a,F(H*.3));ground(a,g);town(a,g,21,F(H*.6),.5);if(b)glow(a,W*.5,g,H*.3,.6,3,7);L(a,W*.5,F(H*.25),W-3,0,'SIRENS IN EVERY CITY','SIRENS',nar)}],
  ['THE FLASH',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g-2,H*(.4+k*.8),1,2.8,6);ground(a,g);town(a,g,21,F(H*.6),0);L(a,W*.5,g-2,W-3,0,'THE MISSILES FLY','THE MISSILES FLY',nar)}],
  ['SILENCE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let i=0;i<F(W/2);i++){const ph=(t*.1+hr(i,1,3))%1;a.pe(hr(i,2,3)*W,ph*g,'·',5)}for(let x=0;x<W;x+=5)a.rect(x,g-1-F(hr(x,1,2)*3),x+2,g-1,'█',CUT);L(a,W*.5,H*.4,W-3,0,'ASH FALLS LIKE SNOW','ASH',nar)}]],
 alexandria:[
  ['THE LIBRARY',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-2,H*.4,.7,3,2);ground(a,g);a.rect(cx-12,g-7,cx+12,g-7,'▄',CUT);for(let i=-5;i<=5;i++)a.rect(cx+i*2,g-6,cx+i*2,g-1,'█',CUT);for(let i=-4;i<=4;i++)a.pt(cx+i*2+1,g-2,'▒',2);L(a,cx+12,g-7,W-3,0,'ALEXANDRIA · HALF A MILLION SCROLLS','THE LIBRARY',nar)}],
  ['FIRE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);ground(a,g);a.rect(cx-12,g-7,cx+12,g-7,'▄',CUT);for(let i=-5;i<=5;i++)a.rect(cx+i*2,g-6,cx+i*2,g-1,'█',CUT);for(let i=0;i<3;i++)fire(a,cx-8+i*8,g-3,.9,t+i);for(let i=0;i<8;i++){const ph=(t*.4+i/8)%1;a.pe(cx-10+hr(i,1,2)*20,g-6-ph*H*.6,'▒',2)}L(a,cx,g-8,W-3,0,'THE LIBRARY BURNS','IT BURNS',nar)}],
  ['ASHES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g,H*.3,.3,3,2);ground(a,g);for(let i=0;i<F(W/5);i++)a.rect(F(hr(i,1,3)*W),g-1,F(hr(i,1,3)*W)+2,g-1,'▄',CUT);for(let i=0;i<F(W/3);i++){const ph=(t*.15+hr(i,2,3))%1;a.pe(hr(i,3,3)*W,g-ph*H,'·',5)}L(a,W*.5,g-2,W-3,0,'BOOKS NOBODY WILL READ AGAIN','LOST BOOKS',nar)}]],
 heron:[
  ['HERON\'S WORKSHOP',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.3,g-2,H*.3,.7,2.4,2);ground(a,g);for(let i=0;i<F(W/8);i++)a.rect(F(W*.55)+i*4,g-4-(i%2),F(W*.55)+i*4+2,g-1,'▒',8);person(a,F(W*.3),g-1);L(a,W*.3,g-3,3,0,'AN ENGINEER READS OLD NOTES','HERON READS',nar)}],
  ['THE SPINNING BALL',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2),cy=F(H*.45);fire(a,cx,g-1,.7,t);ground(a,g);a.rect(cx-4,cy+2,cx+4,g-2,'█',CUT);const an=t*4;for(let i=0;i<10;i++){const u=i/10*6.28;a.pt(cx+Math.cos(u)*4,cy+Math.sin(u)*1.6,'█',CUT)}a.pt(cx+F(Math.cos(an)*5),cy,'≈',6);a.pt(cx-F(Math.cos(an)*5),cy,'≈',6);smoke(a,cx+5,cy,t,3,6);L(a,cx+5,cy,W-3,0,'A BALL THAT SPINS ON ITS OWN STEAM','IT SPINS',nar)}],
  ['A MAGIC TRICK',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-4,H*.4,.8,2.4,2);ground(a,g);for(let i=0;i<5;i++)person(a,F(W*.15)+i*4,g-1);a.rect(cx+4,g-6,cx+14,g-1,'█',CUT);L(a,cx+9,g-6,W-3,0,'PRIESTS USE IT AS A TEMPLE TRICK','A TEMPLE TRICK',nar)}]],
 zhenghe:[
  ['THE TREASURE FLEET',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.5);disc(a,W*.15,hz-3,Math.max(1.5,H*.12),.9,2);sea(a,hz+1,t);ship(a,F(W*.55),hz+2,2);ship(a,F(W*.8),hz+2);ship(a,F(W*.3),hz+3);L(a,W*.55,hz-3,W-3,0,'SHIPS FIVE TIMES BIGGER THAN EUROPE\'S','THE TREASURE FLEET',nar)}],
  ['AFRICA',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.5);glow(a,W*.5,hz,H*.4,.6,3,2);sea(a,hz+1,t);for(let x=0;x<W*.4;x++)for(let y=hz-1;y<=hz;y++)cut(a,x,y);rows(a,F(W*.2),hz-4,['  ▄ ','▄██▄','▐  ▌']);ship(a,F(W*.65),hz+2,2);L(a,W*.2,hz-4,3,0,'A GIRAFFE, SENT HOME AS A GIFT','A GIRAFFE FOR THE EMPEROR',nar)}],
  ['WASTE OF MONEY?',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.5);night(a,hz);sea(a,hz+1,t);ship(a,F(W*.5),hz+2,2);fire(a,F(W*.5),hz-2,.8,t);L(a,W*.5,hz-3,W-3,0,'AT COURT THEY ARGUE TO BURN THE FLEET','BURN THE FLEET?',nar)}]],
 mingworld:[
  ['THE OTHER COAST',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.5);disc(a,W*.2,hz-2,Math.max(1.5,H*.12),1,2);sea(a,hz+1,t);for(let x=F(W*.45);x<W;x++){const h=hz-F(Math.sin((x-W*.45)*.08)*H*.2+H*.1);for(let y=h;y<=hz;y++)cut(a,x,y,y===h?'▄':'█');if(hr(x,1,6)>.85)a.pt(x,h+1,'■',2)}ship(a,F(W*.2),hz+3,2);L(a,W*.6,hz-4,W-3,0,'CHINESE TOWNS IN CALIFORNIA','CALIFORNIA',nar)}],
  ['RICE TERRACES',(a,t,k,nar)=>{const W=a.W,H=a.H;glow(a,W*.5,-1,H*.5,.7,3);for(let s=0;s<F(H*.5);s++){const y=F(H*.4)+s;for(let x=s*2;x<W;x++)a.pt(x,y,x===s*2?'▄':(x+y)%3?((x+s)%4?' ':'~'):'╿',x===s*2?CUT:s%2?3:4)}L(a,W*.5,H*.4,W-3,0,'RICE FIELDS ON THE HILLS','RICE FIELDS',nar)}],
  ['THE TEMPLE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);disc(a,W*.8,F(H*.25),Math.max(1.5,H*.12),.8,2);ground(a,g);for(let s=0;s<3;s++){const w=7-s*2,y=g-2-s*3;a.rect(cx-w+1,y,cx+w-1,y+1,'█',CUT);a.rect(cx-w-1,y-1,cx+w+1,y-1,'▄',CUT)}lamp(a,cx,g-2);L(a,cx+8,g-5,W-3,0,'COLUMBUS IS A FOOTNOTE HERE','A FOOTNOTE',nar)}]],
 flu1918:[
  ['THE WAR ENDS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;disc(a,W*.7,F(H*.3),Math.max(1.5,H*.12),.8,2);ground(a,g);for(let i=0;i<10;i++){const x=F((i*W/10+t*2)%W);person(a,x,g-1)}L(a,W*.5,g-3,W-3,0,'1918 · SOLDIERS COME HOME','SOLDIERS COME HOME',nar)}],
  ['THE WARDS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,1,H*.4,.6,3,6);ground(a,g);for(let i=0;i<F(W/7);i++)rows(a,F(i*7+1),g-2,['▄▄▄▄▄','█   █']);L(a,W*.5,g-3,W-3,0,'A FLU THAT KILLS THE YOUNG AND STRONG','A DEADLY FLU',nar)}],
  ['MASKS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let i=0;i<F(W/6);i++){const x=F(i*6+2);person(a,x,g-1);a.pt(x,g-2,'▀',6)}L(a,W*.5,g-3,W-3,0,'MASKS · CLOSED THEATRES · EMPTY CHURCHES','MASKS',nar)}]],
 keeling:[
  ['THE MOUNTAIN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.5);stars(a,F(W*.5),F(H*.5));for(let x=0;x<W;x++){const h=g-F(Math.max(0,1-Math.abs(x-cx)/(W*.5))*H*.6);for(let y=h;y<H;y++)cut(a,x,y,y===h?'▄':'█')}a.rect(cx-1,g-F(H*.6)-2,cx+1,g-F(H*.6)-1,'█',CUT);lamp(a,cx,g-F(H*.6)-2,1);L(a,cx+2,g-F(H*.6)-2,W-3,0,'MAUNA LOA, HAWAII · 1958','MAUNA LOA 1958',nar)}],
  ['THE LINE GOES UP',(a,t,k,nar)=>{const W=a.W,H=a.H;glow(a,W*.85,H*.2,H*.25,.6,2.4,2);graph(a,2,F(2+(W-5)*Math.min(1,k*1.3)),1,H-2,u=>.1+u*.75+Math.sin(u*40)*.04,2);L(a,W*.85,H*.2,W-3,H-2,'CARBON IN THE AIR · EVERY YEAR HIGHER','IT ONLY GOES UP',nar)}],
  ['THE REPORT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-4,H*.3,.5,2.4,6);ground(a,g);a.rect(cx-6,g-2,cx+6,g-1,'█',CUT);a.rect(cx-3,g-4,cx+3,g-3,'▒',8);L(a,cx,g-4,W-3,0,'A FEW PEOPLE IN GOVERNMENT READ IT','A REPORT',nar)}]],
 oumuamua:[
  ['THE TELESCOPE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.4);stars(a,F(W*.6),g-2);ground(a,g);rows(a,cx-4,g-4,['  ▄▄▄▄  ',' ██████ ','████████','████████']);lamp(a,cx,g-4,1);L(a,cx+4,g-4,W-3,0,'A TELESCOPE IN HAWAII · 2017','HAWAII 2017',nar)}],
  ['A VISITOR',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W*(.2+k*.6)),cy=F(H*.45),ph=Math.sin(t*3);stars(a,F(W*.6),H);glow(a,cx,cy,H*.15,.7,2.4,7);rows(a,cx-3,cy,ph>0?['▄▄▄▄▄▄▄']:['  ▄▄▄  '],'#8a6a54');L(a,cx,cy,W-3,0,'FROM ANOTHER STAR · TUMBLING · ODDLY SHAPED','FROM ANOTHER STAR',nar)}],
  ['GONE',(a,t,k,nar)=>{const W=a.W,H=a.H;stars(a,F(W*.6),H);a.pe(W*.85+k*4,H*.3,'·',7);L(a,W*.85,H*.3,W*.4,H-2,'IT LEAVES FASTER THAN IT SHOULD · NOBODY KNOWS WHY','GONE',nar)}]],
 covid:[
  ['THE CITY',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;disc(a,W*.8,F(H*.25),Math.max(1.5,H*.1),.8,2);ground(a,g);town(a,g,22,F(H*.6),.3);for(let i=0;i<8;i++)person(a,F((i*W/8+t*3)%W),g+1);L(a,W*.5,F(H*.2),W-3,0,'2020 · A NEW VIRUS','A NEW VIRUS',nar)}],
  ['EMPTY STREETS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;disc(a,W*.8,F(H*.25),Math.max(1.5,H*.1),.8,2);ground(a,g);town(a,g,22,F(H*.6),.1);L(a,W*.5,g-1,W-3,0,'THE WORLD STAYS HOME','STAYING HOME',nar)}],
  ['WINDOWS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;night(a,F(H*.3));ground(a,g);town(a,g,22,F(H*.6),.5+.4*wd('people'));L(a,W*.5,F(H*.3),W-3,0,'EVERY WINDOW LIT · EVERYONE APART','EVERYONE APART',nar)}]]
});
})();
