/* Moment films for the future (near future to the far future). Same rules as js/07l-films.js:
   3 shots, labels name what you see, solid things are cut-outs that catch the light, the art follows the run
   (windows = People, trees = Life, fires = low Peace). */
(function(){
if(!window.FILM||!window.FILMKIT)return;
const{glow,disc,cut,ridge,stars,sea,person,bubbles,CUT}=FILMKIT,F=Math.floor,R=Math.round,TAU=Math.PI*2;
const ground=(a,g)=>{for(let y=g;y<a.H;y++)for(let x=0;x<a.W;x++)cut(a,x,y,y===g?'▄':'█')};
const rows=(a,x,y,L,c=CUT)=>L.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')a.pt(x+i,y+j,r[i],c)});
const sky=(a,y1=a.H)=>stars(a,F(a.W*.3),y1);
const L=(a,ax,ay,lx,ly,full,short,nar)=>a.lab(R(ax),R(ay),R(lx),R(ly),nar?short:full);
const fire=(a,x,g,s,t)=>{glow(a,x,g-1,Math.max(1.5,a.H*.25*s),1,2.4,2);for(let i=-1;i<=1;i++)a.pt(x+i,g,Math.sin(t*9+i*2)>0?'▲':'^',i?2:7)};
function town(a,g,seed,hmax,lit,x0=0,x1){x1=x1??a.W;for(let x=x0;x<x1;){const w=3+F(hr(x,seed,1)*5),h=2+F(hr(x,seed,2)*hmax);for(let y=g-h;y<g;y++)for(let i=0;i<w&&x+i<x1;i++){const win=i>0&&i<w-1&&(y-g)%2===0&&hr(x+i,y,seed)<lit;win?a.pt(x+i,y,'■',hr(x+i,y,9)>.5?2:1):cut(a,x+i,y,y===g-h?'▄':'█')}x+=w+(hr(x,seed,3)>.7?1:0)}}
const lit=()=>.15+.6*wd('people');
/* the curve of a planet across the bottom, cut out, with a thin lit air line */
function limb(a,depth,col=3,lights=0){const W=a.W,H=a.H,cx=W/2,r=W*.9,cy=H-1-depth+r/2.4;for(let x=0;x<W;x++){const dx=(x-cx)/2.4,top=F(cy-Math.sqrt(Math.max(0,r*r/5.76-dx*dx))*1);for(let y=Math.max(0,top);y<H;y++){cut(a,x,y,y===top?'▄':'█');if(lights&&y>top&&hr(x,y,5)>1-lights)a.pt(x,y,'·',2)}if(top-1>=0&&top-1<H)a.pe(x,top-1,'▁',col)}}
/* a sun with a ring of collectors (the swarm) */
function sun(a,cx,cy,r,k=1){disc(a,cx,cy,r,k,2)}
function swarm(a,cx,cy,r,t,n,c=1,broken=0){for(let i=0;i<n;i++){const an=i/n*TAU+t*.15,x=cx+Math.cos(an)*r*2.3,y=cy+Math.sin(an)*r*.55;if(hr(i,7,3)<broken)continue;a.pt(x,y,Math.sin(an)>0?'■':'■',Math.sin(an)>0?c:5)}}
function ringship(a,x,y){rows(a,x-3,y-1,[' ▄▄▄▄▄ ','█▀ ▄ ▀█','▀▄▄▀▄▄▀'])}
function sail(a,x,y,c=6){rows(a,x-3,y-2,['┌─────┐','│ ∙ ∙ │','└──┬──┘'],c);a.pt(x,y+1,'■',1)}
function nodes(a,n,seed,t,c=1){const P=[];for(let i=0;i<n;i++)P.push([3+hr(i,1,seed)*(a.W-6),1+hr(i,2,seed)*(a.H-2)]);for(let i=1;i<n;i++){const[x1,y1]=P[i],[x2,y2]=P[F(hr(i,3,seed)*i)];for(let s=0;s<1;s+=.07)a.pe(x1+(x2-x1)*s,y1+(y2-y1)*s,(s*10+t*4)%10<1?'∙':'·',(s*10+t*4)%10<1?c:5)}for(const[x,y]of P)a.pt(x,y,'■',c);return P}
function trees(a,g,k=1,seed=5){const n=F(a.W/4*(.25+.75*wd('life'))*k);for(let i=0;i<n;i++){const x=F(hr(i,1,seed)*a.W),h=F(a.H*.25+hr(i,2,seed)*a.H*.35);for(let y=g-h;y<g;y++)a.pt(x,y,'│',5);rows(a,x-2,g-h-1,[' ▄▄▄ ','█████'])}}
function crack(a,g,t){for(let x=0;x<a.W;x++)if(hr(x,1,4)>.7)a.pt(x,g,'╱',5)}
function heatHaze(a,t){for(let i=0;i<F(a.W/3);i++){const ph=(t*.3+hr(i,1,8))%1;a.pe(hr(i,2,8)*a.W+Math.sin(t*2+i),a.H*(1-ph),'~',2)}}
function server(a,g,t){for(let x=2;x<a.W-2;x+=6){a.rect(x,1,x+3,g-1,'█',CUT);for(let y=2;y<g-1;y+=2)a.pt(x+1+(y%4?1:0),y,Math.sin(t*5+x+y)>.3?'■':'·',1)}}
function crowd(a,g,n,x0=0,x1){x1=x1??a.W;for(let i=0;i<n;i++)person(a,F(x0+(i+.5)*(x1-x0)/n),g)}
function dome(a,cx,g,w,h){for(let y=0;y<=h;y++){const hw=F(w*Math.sqrt(1-Math.pow(1-y/h,2)));for(let x=-hw;x<=hw;x++)a.pt(cx+x,g-h+y,y===0||Math.abs(x)===hw?'▓':' ',y===0||Math.abs(x)===hw?5:0)}}

Object.assign(FILM,{
 heat:[
  ['A HOT SUMMER',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;sun(a,W*.5,F(H*.3),Math.max(2,H*.22));ground(a,g);town(a,g,2,4,.1);heatHaze(a,t);L(a,W*.5,F(H*.3),W-3,0,'THE HOTTEST SUMMER EVER · AGAIN','HOTTER EVERY YEAR',nar)}],
  ['DRY FIELDS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=F(H*.5);sun(a,W*.8,g-3,Math.max(1.5,H*.15));ground(a,g);crack(a,g+2,t);crack(a,g+4,t);for(let i=0;i<F(W/6);i++)a.pt(F(hr(i,1,3)*W),g-1,'╻',5);L(a,W*.3,g+2,3,H-1,'CROPS FAIL · RIVERS RUN LOW','CROPS FAIL',nar)}],
  ['FIRE SEASON',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;ground(a,g);trees(a,g,1);for(let i=0;i<4;i++)fire(a,F(W*(.15+i*.23)),g-1,.8,t+i);L(a,W*.5,F(H*.25),W-3,0,'THE FORESTS BURN EVERY YEAR','FORESTS BURN',nar)}]],
 storms:[
  ['WARM SEAS',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.5);sun(a,W*.3,hz-3,Math.max(1.5,H*.12));sea(a,hz+1,t,2);L(a,W*.6,hz+2,W-3,H-1,'THE SEA IS WARMER · STORMS FEED ON IT','A WARMER SEA',nar)}],
  ['THE STORM',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2;for(let i=0;i<120;i++){const r=(i/120)*H*.5,an=i*.5-t*1.2;a.pe(cx+Math.cos(an)*r*2.3,cy+Math.sin(an)*r,i%3?'·':'~',i<20?6:3)}glow(a,cx,cy,1.5,.6,2.2,6);L(a,cx+H,cy-2,W-3,0,'A STORM BIGGER THAN A COUNTRY','A GIANT STORM',nar)}],
  ['THE COAST',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;ground(a,g);town(a,g,3,3,.1,F(W*.4));sea(a,g-1-F(Math.max(0,Math.sin(t))*2),t);for(let i=0;i<F(W/2);i++){const ph=(t*1.5+hr(i,1,4))%1;a.pe(hr(i,2,4)*W+ph*5,ph*H,'╲',5)}L(a,W*.7,g-4,W-3,0,'THE WATER COMES INTO TOWN','FLOODS',nar)}]],
 ai:[
  ['THE DATA CENTRE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);server(a,g,t);L(a,W*.5,H*.5,W-3,0,'BUILDINGS FULL OF MACHINES THAT THINK','MACHINES THAT THINK',nar)}],
  ['IT WAKES',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2;glow(a,cx,cy,H*(.15+k*.3),1,2.4,1);nodes(a,F(6+k*16),4,t);L(a,cx,cy,W-3,0,'IT LEARNS FASTER THAN WE CAN CHECK','IT LEARNS',nar)}],
  ['SMARTER THAN US',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,F(H*.35),H*.4,1,2.4,1);ground(a,g);crowd(a,g-1,F(W/5));L(a,cx,F(H*.35),W-3,0,'THE FIRST MIND SMARTER THAN US · WHAT DOES IT WANT?','WHAT DOES IT WANT?',nar)}]],
 jobs:[
  ['THE FACTORY',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,1,H*.4,.6,3,1);ground(a,g);for(let i=0;i<F(W/8);i++){const x=F(4+i*8),p=F(Math.max(0,Math.sin(t*3+i))*2);a.rect(x,g-4,x,g-1,'█',CUT);a.rect(x,g-4,x+3,g-4,'▀',CUT);a.pt(x+3,g-3+p,'▌',CUT)}L(a,W*.5,g-5,W-3,0,'MACHINES DO THE WORK','MACHINES WORK',nar)}],
  ['THE OFFICE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let i=0;i<F(W/6);i++){const x=F(2+i*6);a.rect(x,g-2,x+3,g-2,'▄',CUT);a.pt(x+1,g-3,'■',1)}L(a,W*.5,g-3,W-3,0,'EMPTY DESKS · SCREENS STILL ON','EMPTY DESKS',nar)}],
  ['NOW WHAT?',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-3);ground(a,g);crowd(a,g-1,F(W/6));L(a,W*.5,g-3,W-3,0,'MILLIONS WITH NO WORK · NOW WHAT?','NOW WHAT?',nar)}]],
 basic:[
  ['THE CITY',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g,H*.6,.6,3,2);ground(a,g);town(a,g,4,F(H*.6),lit());L(a,W*.5,F(H*.2),W-3,0,'EVERYONE GETS A MONTHLY PAYMENT','A PAYMENT FOR ALL',nar)}],
  ['FREE TIME',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sun(a,W*.8,F(H*.25),Math.max(1.5,H*.12));ground(a,g);trees(a,g,.5);for(let i=0;i<6;i++){const x=F(W*(.1+i*.13)),j=F(Math.max(0,Math.sin(t*3+i))*1.5);person(a,x,g-1-j)}L(a,W*.4,g-3,3,0,'TIME TO LEARN, CARE, MAKE THINGS','FREE TIME',nar)}],
  ['PAID TO BE HUMAN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-3);ground(a,g);town(a,g,4,F(H*.5),lit());L(a,W*.5,F(H*.3),W-3,0,'IS A LIFE WITHOUT WORK ENOUGH?','IS IT ENOUGH?',nar)}]],
 vote:[
  ['EVERY COUNTRY',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);disc(a,W*.5,F(H*.5),Math.max(2,H*.32),1,3);for(let i=0;i<30;i++)a.pt(W*.5+(hr(i,1,3)-.5)*H*1.3,H*.5+(hr(i,2,3)-.5)*H*.55,'·',2);L(a,W*.5+H*.7,H*.4,W-3,0,'ONE VOTE FOR THE WHOLE WORLD','ONE WORLD VOTE',nar)}],
  ['QUEUES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sun(a,W*.85,F(H*.25),Math.max(1.5,H*.1));ground(a,g);a.rect(F(W*.75),g-5,F(W*.9),g-1,'█',CUT);for(let i=0;i<12;i++)person(a,F(W*.05+i*W*.055),g-1);L(a,W*.3,g-3,3,0,'BILLIONS QUEUE TO VOTE','BILLIONS VOTE',nar)}],
  ['THE COUNT',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),p=Math.min(1,k*1.4);glow(a,cx,cy,H*.3,.6);for(let x=-20;x<=20;x++)a.pt(cx+x,cy,x<-20+40*p*.55?'█':x<-20+40*p?'▒':'─',x<-20+40*p*.55?1:5);L(a,cx,cy,W-3,0,'THE COUNT COMES IN','THE COUNT',nar)}]],
 army:[
  ['THE COUNCIL',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-3,H*.4,.6,3,1);ground(a,g);for(let i=-3;i<=3;i++)person(a,cx+i*4,g-1);a.rect(cx-14,g-2,cx+14,g-2,'▄',CUT);L(a,cx,g-4,W-3,0,'THE WORLD COUNCIL','THE COUNCIL',nar)}],
  ['THE ASK',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2);for(let i=0;i<60;i++){const an=i/60*TAU;a.pt(cx+Math.cos(an)*H*.42*2.4,cy+Math.sin(an)*H*.42,'·',5)}const sw=t*1.5;for(let s=0;s<H*.42;s+=.5)a.pe(cx+Math.cos(sw)*s*2.4,cy+Math.sin(sw)*s,'─',1);L(a,cx,cy,W-3,0,'IT ASKS FOR AN ARMY OF ITS OWN','AN ARMY?',nar)}],
  ['WHO HOLDS IT?',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-3);ground(a,g);for(let i=0;i<F(W/3);i++){const x=F(i*3+1);a.pt(x,g-1,'█',CUT);a.pt(x,g-2,'▀',CUT)}L(a,W*.5,g-3,W-3,0,'WHO WATCHES THE WATCHERS?','WHO HOLDS IT?',nar)}]],
 water:[
  ['THE RIVER',(a,t,k,nar)=>{const W=a.W,H=a.H,g=F(H*.5);sun(a,W*.8,g-3,Math.max(1.5,H*.14));ground(a,g);for(let y=g;y<H;y++){const x0=F(W*.45+Math.sin(y*.6+t*.5)*2);for(let x=x0;x<x0+3;x++)a.pt(x,y,'≈',3)}L(a,W*.47,g+2,3,H-1,'ONE RIVER · TWO COUNTRIES','ONE RIVER',nar)}],
  ['THE DAM',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);ground(a,g);a.rect(cx-2,F(H*.3),cx+2,g-1,'█',CUT);for(let y=F(H*.35);y<g;y++)for(let x=0;x<cx-2;x++)if((x+y)%3===0)a.pt(x,y,'≈',3);for(let x=cx+3;x<W;x++)if(hr(x,1,3)>.8)a.pt(x,g-1,'╱',5);L(a,cx,F(H*.3),W-3,0,'ONE SIDE KEEPS THE WATER','A DAM',nar)}],
  ['WATER WARS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);sun(a,W*.5,F(H*.25),Math.max(1.5,H*.15));for(let i=0;i<3;i++){person(a,F(W*.15)+i*3,g-1);person(a,F(W*.85)-i*3,g-1)}for(let i=0;i<F(W/14*(1.3-wd('peace')));i++)fire(a,F(W*(.3+hr(i,1,2)*.4)),g-1,.5,t+i);L(a,W*.5,g-3,W-3,0,'WARS OVER WATER','WATER WARS',nar)}]],
 hunger:[
  ['EMPTY BOWLS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);sun(a,W*.8,F(H*.3),Math.max(1.5,H*.12),.7);crowd(a,g-1,F(W/7));L(a,W*.5,g-3,W-3,0,'ONE LAST FAMINE','THE LAST FAMINE',nar)}],
  ['NEW FARMS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,1,H*.4,.8,3,4);ground(a,g);for(let s=0;s<4;s++){const y=g-1-s*2;for(let x=4;x<W-4;x++)a.pt(x,y,x%2?'╿':'▄',x%2?4:CUT)}L(a,W*.5,g-8,W-3,0,'FARMS STACKED INDOORS · LIT ALL YEAR','INDOOR FARMS',nar)}],
  ['ENOUGH',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g-2,H*.4,.7,3,2);ground(a,g);crowd(a,g-1,F(W/7));for(let i=0;i<F(W/14);i++)a.pt(F(W*.1+i*14),g-1,'▄',2);L(a,W*.5,g-3,W-3,0,'FOR THE FIRST TIME · ENOUGH FOR EVERYONE','ENOUGH FOR ALL',nar)}]],
 rewild:[
  ['THE OLD FARMS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=F(H*.55);sun(a,W*.8,g-3,Math.max(1.5,H*.13));ground(a,g);for(let y=g+1;y<H;y++)for(let x=0;x<W;x++)if((x+y*3)%5===0)a.pt(x,y,'─',5);L(a,W*.3,g+2,3,H-1,'HALF THE FARMLAND IS GIVEN BACK','LAND GIVEN BACK',nar)}],
  ['IT GROWS BACK',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,1,H*.5,.7,3,4);ground(a,g);trees(a,g,.3+k*.9);L(a,W*.5,g-2,W-3,0,'FORESTS GROW BACK ON THEIR OWN','FORESTS RETURN',nar)}],
  ['HALF THE EARTH',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);disc(a,W*.5,F(H*.5),Math.max(2,H*.32),1,4);L(a,W*.5+H*.7,H*.4,W-3,0,'HALF THE PLANET LEFT WILD','HALF LEFT WILD',nar)}]],
 wolves:[
  ['THE FOREST',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-5);disc(a,W*.8,F(H*.25),Math.max(1.5,H*.12),.8,6);ground(a,g);trees(a,g,1);L(a,W*.3,F(H*.3),3,0,'THE FORESTS ARE BACK','THE FORESTS',nar)}],
  ['A HOWL',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,x=F(W*.55);sky(a,g-5);disc(a,W*.8,F(H*.25),Math.max(1.5,H*.12),.8,6);ridge(a,g,H*.25,4);rows(a,x,F(g-H*.25)-3,['  ▄ ','▄██▀','▐ ▐ ']);for(let i=0;i<3;i++){const r=((t*.6+i/3)%1)*W*.2;a.pe(x+3+r,F(g-H*.25)-3-r*.2,')',5)}L(a,x,F(g-H*.25)-3,3,0,'WOLVES COME HOME','WOLVES RETURN',nar)}],
  ['THE RIVERS CHANGE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3;glow(a,W*.5,1,H*.4,.6,3,4);ground(a,g);trees(a,g,.8,7);sea(a,g+1,t);L(a,W*.5,g+1,W-3,H-1,'FEWER DEER · MORE TREES · THE RIVERS SETTLE','THE LAND HEALS',nar)}]],
 borders:[
  ['THE FENCE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);sky(a,g-4);ground(a,g);for(let y=g-5;y<g;y++)a.pt(cx,y,'┼',5);for(let i=0;i<3;i++){person(a,cx-6-i*3,g-1);person(a,cx+6+i*3,g-1)}L(a,cx,g-5,W-3,0,'A BORDER','A BORDER',nar)}],
  ['IT COMES DOWN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2),h=F((1-k)*5);sun(a,W*.8,F(H*.3),Math.max(1.5,H*.12),.8);ground(a,g);for(let y=g-h;y<g;y++)a.pt(cx,y,'┼',5);L(a,cx,g-h,W-3,0,'THE FENCES COME DOWN','FENCES DOWN',nar)}],
  ['ANYWHERE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sun(a,W*.8,F(H*.3),Math.max(1.5,H*.12));ground(a,g);for(let i=0;i<8;i++){const x=F((i*W/8+t*(i%2?2:-2)+W*9)%W);person(a,x,g-1)}L(a,W*.5,g-3,W-3,0,'LIVE ANYWHERE ON EARTH','LIVE ANYWHERE',nar)}]],
 split:[
  ['THE CLINIC',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2);glow(a,cx,cy,H*.35,.7,2.4,4);for(let i=0;i<H;i++){const y=i,o=Math.sin(i*.8+t*2)*4;a.pt(cx+o,y,'■',4);a.pt(cx-o,y,'■',1);if(i%2===0)for(let x=Math.min(cx-o,cx+o)+1;x<Math.max(cx-o,cx+o);x++)a.pt(x,y,'─',5)}L(a,cx+5,cy,W-3,0,'GENES THAT CAN BE EDITED','EDITED GENES',nar)}],
  ['TWO KINDS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let i=0;i<4;i++)person(a,F(W*.15)+i*4,g-1);for(let i=0;i<4;i++)rows(a,F(W*.6)+i*5,g-6,[' ▄ ','███','███','███','█ █'],CUT);L(a,W*.65,g-6,W-3,0,'SOME CAN PAY TO BE MORE','SOME PAY TO BE MORE',nar)}],
  ['NEW KINDS OF PEOPLE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-5);ground(a,g);for(let i=0;i<8;i++){const x=F(W*(.08+i*.12)),h=2+F(hr(i,1,3)*4);a.rect(x,g-h,x,g-1,'█',CUT);a.pt(x,g-h-1,'▄',CUT);if(hr(i,2,3)>.5)a.pt(x,g-h,'■',[1,2,4][i%3])}L(a,W*.5,g-5,W-3,0,'STILL HUMAN?','STILL HUMAN?',nar)}]],
 upload:[
  ['THE MACHINE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);server(a,g,t);L(a,W*.5,H*.5,W-3,0,'A MIND COPIED INTO A MACHINE','A COPIED MIND',nar)}],
  ['THE COPY',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.3);glow(a,W*.7,F(H*.45),H*.3,k,2.4,1);ground(a,g);person(a,cx,g-1);for(let s=0;s<1;s+=.05)if(s<k)a.pe(cx+(W*.4)*s,g-3-(H*.2)*s,'·',1);L(a,W*.7,F(H*.45),W-3,0,'IS IT STILL YOU?','STILL YOU?',nar)}],
  ['EVERYONE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);town(a,g,6,F(H*.5),.02);glow(a,W*.5,F(H*.3),H*.4,.9,3,1);L(a,W*.5,F(H*.3),W-3,0,'THE CITIES EMPTY · THE CLOUD FILLS','THE CITIES EMPTY',nar)}]],
 forget:[
  ['THE ARCHIVE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);server(a,g,t);L(a,W*.5,H*.5,W-3,0,'EVERYTHING WE KNOW · STORED IN ONE PLACE','ONE ARCHIVE',nar)}],
  ['IT FAILS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let x=2;x<W-2;x+=6){a.rect(x,1,x+3,g-1,'█',CUT);for(let y=2;y<g-1;y+=2)if(hr(x,y,3)>k)a.pt(x+1,y,'■',hr(x,y,4)>.5?1:7)}L(a,W*.5,H*.5,W-3,0,'THE LIGHTS GO OUT ONE BY ONE','IT FAILS',nar)}],
  ['FORGOTTEN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-3);ground(a,g);for(let i=0;i<F(W/2);i++){const ph=(t*.1+hr(i,1,3))%1;a.pe(hr(i,2,3)*W,g-ph*H,hr(i,3,3)>.5?'1':'0',5)}L(a,W*.5,H*.4,W-3,0,'NOBODY REMEMBERS HOW','NOBODY REMEMBERS',nar)}]],
 grid:[
  ['THE POWER LINES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-5);ground(a,g);for(let x=4;x<W;x+=14){a.rect(x,g-6,x,g-1,'│',CUT);a.pt(x-1,g-6,'┬',CUT);a.pt(x+1,g-6,'┬',CUT)}for(let x=0;x<W;x++)a.pe(x,g-6+F(Math.sin((x%14)/14*Math.PI)*1.5),(x+F(t*8))%9?'─':'∙',(x+F(t*8))%9?5:1);L(a,W*.5,g-6,W-3,0,'ALL THE POWER IN THE WORLD','THE GRID',nar)}],
  ['ONE MIND',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2;glow(a,cx,cy,H*.3,1,2.4,1);const P=nodes(a,14,9,t);for(const[x,y]of P)for(let s=0;s<1;s+=.1)a.pe(x+(cx-x)*s,y+(cy-y)*s,'·',5);L(a,cx,cy,W-3,0,'ONE MIND RUNS IT ALL','ONE MIND',nar)}],
  ['NO BLACKOUTS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,F(H*.3));ground(a,g);town(a,g,7,F(H*.6),.8);L(a,W*.5,F(H*.3),W-3,0,'NO MORE BLACKOUTS · NO MORE SAY','NO MORE SAY',nar)}]],
 worldgrid:[
  ['DAY AND NIGHT',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);disc(a,W*.5,F(H*.5),Math.max(2,H*.34),1,3);for(let x=F(W*.5);x<W*.5+H*.8;x++)for(let y=0;y<H;y++)if(a.at(x,y)!==' '&&a.at(x,y)!=='#')a.pt(x,y,hr(x,y,3)>.85?'·':'▓',hr(x,y,3)>.85?2:CUT);L(a,W*.5,H*.5,W-3,0,'ALWAYS SUNNY SOMEWHERE','SUN SOMEWHERE',nar)}],
  ['CABLES UNDER THE SEA',(a,t,k,nar)=>{const W=a.W,H=a.H;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if((x+y)%6===0)a.pt(x,y,'·',3);for(let x=0;x<W;x++){const y=F(H*.6+Math.sin(x*.05)*2);a.pt(x,y,(x+F(t*10))%8?'━':'∙',(x+F(t*10))%8?CUT:2)}L(a,W*.5,H*.6,W-3,0,'POWER SENT ACROSS OCEANS','POWER ACROSS OCEANS',nar)}],
  ['ONE GRID',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);limb(a,F(H*.5),1,.06+.12*wd('people'));L(a,W*.5,F(H*.6),W-3,0,'ONE POWER GRID FOR THE WORLD','ONE GRID',nar)}]],
 mars:[
  ['THE RED PLANET',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);disc(a,W*.5,F(H*.5),Math.max(2,H*.32),1,2);L(a,W*.5+H*.7,H*.4,W-3,0,'MARS','MARS',nar)}],
  ['THE DOMES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g,H*.3,.4,3,2);for(let y=g;y<H;y++)for(let x=0;x<W;x++)a.pt(x,y,y===g?'▄':'█','#2a1a14');for(let i=0;i<3;i++){const cx=F(W*(.25+i*.25));dome(a,cx,g-1,6,4);for(let j=-1;j<=1;j++)a.pt(cx+j*2,g-2,'■',j?4:2)}L(a,W*.5,g-5,W-3,0,'TOWNS UNDER GLASS','TOWNS ON MARS',nar)}],
  ['A BLUE DOT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-1);a.pt(F(W*.75),F(H*.25),'∙',3);glow(a,W*.75,H*.25,1,.5,2.2,3);for(let y=g;y<H;y++)for(let x=0;x<W;x++)a.pt(x,y,'▄','#2a1a14');person(a,F(W*.4),g-1);L(a,W*.75,F(H*.25),W-3,H*.6,'HOME · A BLUE DOT IN THE SKY','HOME',nar)}]],
 leave:[
  ['THE LAUNCH YARD',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-3);ground(a,g);for(let i=0;i<4;i++){const x=F(W*(.15+i*.23));ringship(a,x,g-3);a.rect(x-4,g-1,x+4,g-1,'▀',CUT)}L(a,W*.5,g-5,W-3,0,'SHIPS BUILT TO CARRY TOWNS','BIG SHIPS',nar)}],
  ['LIFT OFF',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,y=F(g-3-k*H*.6);sky(a,g-3);ground(a,g);ringship(a,F(W/2),y);glow(a,W/2,y+2,H*.2,1,2.4,2);L(a,W/2,y,W-3,0,'LEAVING EARTH','LEAVING EARTH',nar)}],
  ['GOODBYE',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);limb(a,F(H*.4),3,.1);ringship(a,F(W*.6+k*W*.2),F(H*.25));L(a,W*.5,F(H*.7),W-3,0,'HOME GETS SMALLER','HOME GETS SMALLER',nar)}]],
 mining:[
  ['THE ROCKS',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);for(let i=0;i<F(W/12);i++){const x=F(hr(i,1,3)*W+t*(1+i%3)*.5)%W,y=F(hr(i,2,3)*H);rows(a,x,y,['▄█▄','▀█▀'],CUT)}sun(a,W*.9,F(H*.3),Math.max(1.5,H*.1),.6);L(a,W*.4,H*.5,3,0,'ASTEROIDS FULL OF METAL','METAL ROCKS',nar)}],
  ['THE MINE',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2);sky(a,H);for(let y=-4;y<=4;y++)for(let x=-12;x<=12;x++)if(Math.hypot(x/2.6,y)<4.5)cut(a,cx+x,cy+y);ringship(a,cx+16,cy-3);if((t*.8)%1<.3)glow(a,cx+10,cy-1,1.5,1,2.2,2);L(a,cx+16,cy-3,W-3,0,'MACHINES TAKE THEM APART','MINING',nar)}],
  ['RICH',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);limb(a,F(H*.35),3,.12);for(let i=0;i<5;i++){const ph=(t*.2+i/5)%1;a.pt(W*(.1+ph*.8),H*.2+Math.sin(ph*3)*2,'■',2)}L(a,W*.5,H*.2,W-3,0,'MORE METAL THAN EARTH EVER HAD','MORE METAL',nar)}]],
 mercury:[
  ['MERCURY',(a,t,k,nar)=>{const W=a.W,H=a.H;sun(a,W*.85,F(H*.5),Math.max(2,H*.35));disc(a,W*.3,F(H*.5),Math.max(1.5,H*.18),.8,0);L(a,W*.3,H*.5,3,0,'MERCURY · THE PLANET NEAREST THE SUN','MERCURY',nar)}],
  ['TAKEN APART',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.3,cy=H*.5,r=Math.max(1.5,H*.18)*(1-k*.6);sun(a,W*.85,F(H*.5),Math.max(2,H*.35));disc(a,cx,cy,r,.8,0);for(let i=0;i<20;i++){const an=hr(i,1,4)*TAU,d=r*2+k*hr(i,2,4)*W*.3;a.pe(cx+Math.cos(an)*d*1.5,cy+Math.sin(an)*d*.5,'■',5)}L(a,cx,cy,W-3,0,'A WHOLE PLANET TURNED INTO PANELS','A PLANET TAKEN APART',nar)}],
  ['THE FIRST RING',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.25));swarm(a,cx,cy,H*.45,t,40);L(a,cx+H*.9,cy,W-3,0,'THE FIRST RING AROUND THE SUN','THE FIRST RING',nar)}]],
 swarmbreak:[
  ['THE SWARM',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.22));swarm(a,cx,cy,H*.45,t,50);L(a,cx,cy-H*.4,W-3,0,'MILLIONS OF PANELS AROUND THE SUN','THE SWARM',nar)}],
  ['A CRASH',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.22));swarm(a,cx,cy,H*.45,t,50,1,k*.4);if((t*1.3)%1<.2)glow(a,cx+H*.8,cy+1,1.5,1,2.2,7);L(a,cx+H*.8,cy+1,W-3,0,'ONE CRASH MAKES MORE CRASHES','ONE CRASH',nar)}],
  ['DEBRIS',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.22),.6);for(let i=0;i<60;i++){const an=hr(i,1,3)*TAU+t*.1,d=H*.3+hr(i,2,3)*H*.4;a.pe(cx+Math.cos(an)*d*2.3,cy+Math.sin(an)*d*.6,'·',5)}L(a,cx,cy,W-3,0,'A CLOUD OF BROKEN PANELS','BROKEN PANELS',nar)}]],
 sails:[
  ['THE LASERS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-2);ground(a,g);for(let i=0;i<5;i++){const x=F(W*(.1+i*.08));a.rect(x,g-2,x+1,g-1,'█',CUT);for(let y=0;y<g-2;y++)if((y+F(t*10))%3===0)a.pe(x+(g-2-y)*.6,y,'·',1)}L(a,W*.2,g-2,3,0,'LASERS ON THE GROUND','LASERS',nar)}],
  ['THE SAIL',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2);sky(a,H);glow(a,cx,cy,H*.3,.8,2.4,6);sail(a,cx,cy);L(a,cx+4,cy,W-3,0,'A SAIL THINNER THAN A HAIR · PUSHED BY LIGHT','A LIGHT SAIL',nar)}],
  ['A FIFTH OF LIGHT SPEED',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2;for(let i=0;i<40;i++){const an=hr(i,1,5)*TAU,ph=(t*1.5+hr(i,2,5))%1,d=ph*W*.5;for(let s=0;s<3;s++)a.pe(cx+Math.cos(an)*(d-s)*1,cy+Math.sin(an)*(d-s)*.4,'─',ph>.5?6:5)}sail(a,F(cx),F(cy));L(a,cx+4,cy,W-3,0,'20 YEARS TO THE NEAREST STAR','20 YEARS TO A STAR',nar)}]],
 shade:[
  ['TOO HOT',(a,t,k,nar)=>{const W=a.W,H=a.H;sun(a,W*.15,F(H*.5),Math.max(2,H*.3));disc(a,W*.8,F(H*.5),Math.max(1.5,H*.25),.8,3);heatHaze(a,t);L(a,W*.8,H*.5,W-3,0,'THE EARTH IS TOO HOT','TOO HOT',nar)}],
  ['THE SHADE',(a,t,k,nar)=>{const W=a.W,H=a.H,cy=F(H*.5),x=F(W*.5);sun(a,W*.15,cy,Math.max(2,H*.3));for(let y=cy-F(H*.3);y<=cy+F(H*.3);y++)a.pt(x,y,'▐',CUT);disc(a,W*.85,cy,Math.max(1.5,H*.22),.6,3);L(a,x,cy-F(H*.3),W-3,0,'A HUGE SHADE IN SPACE','A SUNSHADE',nar)}],
  ['COOLER',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,1,H*.4,.5,3,3);ground(a,g);trees(a,g,1);L(a,W*.5,F(H*.3),W-3,0,'A LITTLE LESS SUN · A COOLER WORLD','COOLER',nar)}]],
 shadefail:[
  ['THE SHADE',(a,t,k,nar)=>{const W=a.W,H=a.H,cy=F(H*.5),x=F(W*.5);sun(a,W*.15,cy,Math.max(2,H*.3));for(let y=cy-F(H*.3);y<=cy+F(H*.3);y++)a.pt(x,y,'▐',CUT);L(a,x,cy,W-3,0,'THE SHADE THAT KEEPS US COOL','THE SHADE',nar)}],
  ['IT BREAKS',(a,t,k,nar)=>{const W=a.W,H=a.H,cy=F(H*.5),x=F(W*.5);sun(a,W*.15,cy,Math.max(2,H*.3));for(let y=cy-F(H*.3);y<=cy+F(H*.3);y++)if(hr(y,1,3)>k*.8)a.pt(x+F(k*hr(y,2,3)*8),y,'▐',CUT);L(a,x,cy,W-3,0,'IT BREAKS APART','IT BREAKS',nar)}],
  ['THE HEAT RETURNS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;sun(a,W*.5,F(H*.3),Math.max(2,H*.25));ground(a,g);heatHaze(a,t);town(a,g,8,3,.1);L(a,W*.5,F(H*.3),W-3,0,'ALL THE HEAT COMES BACK AT ONCE','THE HEAT RETURNS',nar)}]],
 young:[
  ['AN AGEING SUN',(a,t,k,nar)=>{const W=a.W,H=a.H;sun(a,W*.5,F(H*.5),Math.max(2,H*.38));L(a,W*.5+H,H*.3,W-3,0,'THE SUN GROWS HOTTER AS IT AGES','THE SUN AGES',nar)}],
  ['STIRRING IT',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.32));for(let i=0;i<30;i++){const an=i/30*TAU+t*.5,r=H*.35;a.pe(cx+Math.cos(an)*r*2.3,cy+Math.sin(an)*r,'~',7)}L(a,cx+H,cy-2,W-3,0,'MACHINES STIR ITS CORE','STIRRING THE SUN',nar)}],
  ['BILLIONS MORE YEARS',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);sun(a,W*.3,F(H*.5),Math.max(1.5,H*.22),.9);disc(a,W*.75,F(H*.5),Math.max(1.5,H*.15),.8,3);L(a,W*.75,H*.5,W-3,0,'BILLIONS MORE YEARS OF A KIND SUN','A KIND SUN',nar)}]],
 boil:[
  ['THE OCEANS',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.4);sun(a,W*.5,hz-2,Math.max(2,H*.28));sea(a,hz+1,t,2);L(a,W*.5,hz+2,W-3,H-1,'THE SUN GROWS · THE SEA WARMS','THE SEA WARMS',nar)}],
  ['STEAM',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.55);sun(a,W*.5,F(H*.2),Math.max(2,H*.28));sea(a,hz+1,t,2);bubbles(a,F(W/4),t,0,W,0,hz,6);L(a,W*.5,hz-2,W-3,0,'THE OCEANS START TO BOIL','THE OCEANS BOIL',nar)}],
  ['DRY EARTH',(a,t,k,nar)=>{const W=a.W,H=a.H,g=F(H*.5);sun(a,W*.5,F(H*.2),Math.max(2,H*.3));ground(a,g);crack(a,g+2,t);crack(a,g+4,t);heatHaze(a,t);L(a,W*.5,g+2,W-3,H-1,'NOTHING CAN LIVE HERE NOW','NOTHING LIVES',nar)}]],
 brain:[
  ['THE SUN',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.25));swarm(a,cx,cy,H*.45,t,60,1);L(a,cx+H*.9,cy,W-3,0,'THE SWARM IS COMPLETE','THE SWARM',nar)}],
  ['THINKING',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.25),.7);const P=[];for(let i=0;i<40;i++){const an=i/40*TAU+t*.1;P.push([cx+Math.cos(an)*H*.45*2.3,cy+Math.sin(an)*H*.45*.55])}for(let i=0;i<P.length;i++){const j=(i+7)%P.length;if((t*2+i)%5<1)for(let s=0;s<1;s+=.06)a.pe(P[i][0]+(P[j][0]-P[i][0])*s,P[i][1]+(P[j][1]-P[i][1])*s,'·',1)}for(const[x,y]of P)a.pt(x,y,'■',1);L(a,cx,cy-H*.4,W-3,0,'THE PANELS START TO THINK','IT THINKS',nar)}],
  ['A BRAIN AROUND THE SUN',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;glow(a,cx,cy,H*.5,1,2.4,1);nodes(a,24,11,t);L(a,cx,cy,W-3,0,'A MIND AS BIG AS A STAR','A STAR-SIZED MIND',nar)}]],
 dimming:[
  ['A BRIGHT SUN',(a,t,k,nar)=>{const W=a.W,H=a.H;sun(a,W*.5,F(H*.5),Math.max(2,H*.32));L(a,W*.5+H,H*.3,W-3,0,'THE SUN, AS IT ALWAYS WAS','THE SUN',nar)}],
  ['DIMMING',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.32),1-k*.6);swarm(a,cx,cy,H*.45,t,F(20+k*60),8);L(a,cx+H,cy-2,W-3,0,'MORE AND MORE PANELS BLOCK THE LIGHT','THE LIGHT DIMS',nar)}],
  ['A COLD EARTH',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;sun(a,W*.5,F(H*.25),Math.max(1.5,H*.12),.3);ground(a,g);for(let x=0;x<W;x++)a.pt(x,g,'▄',6);town(a,g,9,3,.05);L(a,W*.5,F(H*.25),W-3,0,'LESS LIGHT REACHES HOME','A COLDER HOME',nar)}]],
 copies:[
  ['THE PROBE',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);ringship(a,F(W*.4),F(H*.5));L(a,W*.4,H*.5,W-3,0,'A PROBE THAT BUILDS COPIES OF ITSELF','A SELF-COPYING PROBE',nar)}],
  ['TWO, FOUR, EIGHT',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);const n=Math.min(32,1<<F(k*6));for(let i=0;i<n;i++)a.pt(F(W*.1+hr(i,1,3)*W*.8),F(1+hr(i,2,3)*(H-2)),'■',1);L(a,W*.5,H*.5,W-3,0,'EACH COPY MAKES MORE: '+n,String(n),nar)}],
  ['MISTAKES',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);for(let i=0;i<40;i++){const x=F(W*.05+hr(i,1,3)*W*.9),y=F(1+hr(i,2,3)*(H-2));a.pt(x,y,'■',hr(i,3,3)<.2?7:1)}L(a,W*.5,H*.5,W-3,0,'EVERY COPY A LITTLE DIFFERENT · SOME GO WRONG','SOME GO WRONG',nar)}]],
 sunshared:[
  ['THE SWARM',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.25));swarm(a,cx,cy,H*.45,t,50);L(a,cx+H*.9,cy,W-3,0,'ALL THE SUN\'S POWER','ALL THE POWER',nar)}],
  ['BEAMS',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.3,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.22));for(let i=0;i<5;i++){const ty=H*(.15+i*.17);for(let x=cx+5;x<W*.85;x++)if((x+F(t*10)+i)%4===0)a.pe(x,cy+(ty-cy)*(x-cx)/(W*.55),'·',1);a.pt(F(W*.88),F(ty),'■',[1,2,3,4,6][i])}L(a,W*.88,H*.15,W-3,0,'SENT TO EVERY WORLD WE LIVE ON','SHARED',nar)}],
  ['ENOUGH FOR ALL',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);limb(a,F(H*.4),1,.1+.2*wd('people'));L(a,W*.5,F(H*.7),W-3,0,'NOBODY GOES WITHOUT','NOBODY GOES WITHOUT',nar)}]],
 mirror:[
  ['THE MIRRORS',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.22));swarm(a,cx,cy,H*.45,t,40,6);L(a,cx+H*.9,cy,W-3,0,'MIRRORS AROUND THE SUN','MIRRORS',nar)}],
  ['THEY TURN',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.3,cy=H*.5;sun(a,cx,cy,Math.max(2,H*.22));for(let x=cx+5;x<W;x++)for(let d=-1;d<=1;d++)a.pe(x,cy+d,k>.3?'═':'·',k>.3?6:5);L(a,W*.7,cy-1,W-3,0,'THEY ALL TURN ONE WAY','THEY TURN',nar)}],
  ['A WEAPON',(a,t,k,nar)=>{const W=a.W,H=a.H;glow(a,W*.5,H*.5,H*.6,1,3,6);limb(a,F(H*.3),7,0);L(a,W*.5,H*.3,W-3,0,'A BEAM THAT CAN BURN A WORLD','A WEAPON',nar)}]],
 seen:[
  ['OUR LIGHT',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.2,cy=H*.5;sky(a,H);sun(a,cx,cy,Math.max(1.5,H*.15));swarm(a,cx,cy,H*.3,t,30);for(let i=0;i<3;i++){const r=((t*.3+i/3)%1)*W*.8;for(let a2=-.5;a2<.5;a2+=.05)a.pe(cx+Math.cos(a2)*r,cy+Math.sin(a2)*r*.4,'·',5)}L(a,cx,cy,W-3,0,'THE SWARM GLOWS WITH WASTE HEAT','WE GLOW',nar)}],
  ['VISIBLE',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);for(let i=0;i<6;i++)a.pt(F(hr(i,1,5)*W),F(hr(i,2,5)*H),'∙',6);a.pt(F(W*.5),F(H*.5),'■',7);glow(a,W*.5,H*.5,1.5,1,2.2,7);L(a,W*.5,H*.5,W-3,0,'ANYONE LOOKING CAN SEE US NOW','WE CAN BE SEEN',nar)}],
  ['SOMETHING LOOKS',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);const cx=W*.8,cy=H*.3;if(Math.sin(t*1.5)>0)glow(a,cx,cy,1.5,1,2.2,7);L(a,cx,cy,W*.4,H-2,'SOMETHING TURNS TOWARD US','SOMETHING LOOKS',nar)}]],
 star:[
  ['A NEW STAR',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);sun(a,W*.7,F(H*.4),Math.max(1.5,H*.18));ringship(a,F(W*.2+k*W*.2),F(H*.6));L(a,W*.7,H*.4,W-3,0,'ANOTHER SUN','ANOTHER SUN',nar)}],
  ['A NEW WORLD',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);sun(a,W*.9,F(H*.2),Math.max(1.5,H*.1),.8);disc(a,W*.45,F(H*.55),Math.max(2,H*.3),1,4);L(a,W*.45,H*.55,3,0,'A WORLD WITH AIR AND WATER','A NEW WORLD',nar)}],
  ['ARRIVAL',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sun(a,W*.8,F(H*.3),Math.max(1.5,H*.14),1);ground(a,g);ringship(a,F(W*.3),g-3);person(a,F(W*.45),g-1);L(a,W*.45,g-3,W-3,0,'THE FIRST STEP ON A WORLD AROUND ANOTHER STAR','ARRIVAL',nar)}]],
 dest:[
  ['THE MAP',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);a.pt(F(W*.1),F(H*.5),'■',3);for(let i=0;i<5;i++){const x=F(W*(.3+i*.14)),y=F(H*(.2+hr(i,1,3)*.6));a.pt(x,y,'■',[2,4,6,1,7][i]);for(let s=0;s<1;s+=.04)a.pe(W*.1+(x-W*.1)*s,H*.5+(y-H*.5)*s,'·',5)}L(a,W*.1,H*.5,3,0,'HOME','HOME',nar)}],
  ['CHOICES',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);for(let i=0;i<3;i++)disc(a,W*(.2+i*.3),F(H*.5),Math.max(1.5,H*.15),.8,[4,2,3][i]);L(a,W*.5,H*.5,W-3,0,'WHERE SHOULD THE STARSHIPS GO?','WHERE TO?',nar)}],
  ['THE FLEET',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);for(let i=0;i<4;i++)ringship(a,F(W*(.15+i*.2)+k*8),F(H*(.3+(i%2)*.4)));L(a,W*.5,H*.3,W-3,0,'THE FLEET SETS OFF','THE FLEET',nar)}]],
 flares:[
  ['A RED DWARF',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);disc(a,W*.3,F(H*.5),Math.max(2,H*.25),1,7);disc(a,W*.75,F(H*.5),Math.max(1.5,H*.14),.7,3);L(a,W*.75,H*.5,W-3,0,'PROXIMA CENTAURI B · A NEW HOME','PROXIMA B',nar)}],
  ['THE FLARE',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);disc(a,W*.3,F(H*.5),Math.max(2,H*.25),1,7);glow(a,W*(.3+k*.45),H*.5,H*(.2+k*.3),1,2.6,7);L(a,W*.5,H*.3,W-3,0,'THE STAR FLARES · WITHOUT WARNING','A FLARE',nar)}],
  ['UNDERGROUND',(a,t,k,nar)=>{const W=a.W,H=a.H,g=F(H*.4);glow(a,W*.5,0,H*.4,.8,3,7);ground(a,g);for(let i=0;i<4;i++){const x=F(W*(.15+i*.22));a.rect(x,g+2,x+6,g+3,' ',0);a.pt(x+3,g+2,'■',2)}L(a,W*.5,g+2,W-3,H-1,'LIFE MOVES UNDERGROUND','UNDERGROUND',nar)}]],
 twilight:[
  ['THE ENDLESS EVENING',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.6);disc(a,W*.5,hz,Math.max(2,H*.2),.8,7);for(let x=0;x<W;x++)for(let y=hz;y<H;y++)cut(a,x,y,y===hz?'▄':'█');L(a,W*.5,hz-2,W-3,0,'ONE SIDE ALWAYS FACES THE STAR','ALWAYS EVENING',nar)}],
  ['THE ICE SIDE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;sky(a,g-2);for(let x=0;x<W;x++)for(let y=g;y<H;y++)a.pt(x,y,y===g?'▄':'█',y===g?6:CUT);for(let i=0;i<F(W/8);i++){const x=F(hr(i,1,3)*W);a.rect(x,g-2,x+1,g-1,'█',CUT)}L(a,W*.5,g,W-3,0,'THE FAR SIDE IS FROZEN FOREVER','FROZEN SIDE',nar)}],
  ['THE STRIP',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;disc(a,W*.15,F(H*.55),Math.max(1.5,H*.15),.7,7);ground(a,g);town(a,g,10,3,lit(),F(W*.3),F(W*.7));L(a,W*.5,g-5,W-3,0,'TOWNS ON THE THIN STRIP BETWEEN','THE STRIP',nar)}]],
 heavy:[
  ['A BIG WORLD',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);disc(a,W*.5,F(H*.55),Math.max(2,H*.38),1,4);L(a,W*.5+H*.9,H*.4,W-3,0,'GRAVITY TWICE AS STRONG','HEAVY GRAVITY',nar)}],
  ['HEAVY STEPS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sun(a,W*.8,F(H*.3),Math.max(1.5,H*.12));ground(a,g);for(let i=0;i<4;i++)rows(a,F(W*.2)+i*6,g-3,['▄█▄','███','▐ ▌']);L(a,W*.3,g-3,3,0,'SHORTER, STRONGER, HEAVIER BONES','HEAVY BONES',nar)}],
  ['THEIR CHILDREN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sun(a,W*.8,F(H*.3),Math.max(1.5,H*.12));ground(a,g);for(let i=0;i<6;i++)rows(a,F(W*.15)+i*5,g-2,['▄█▄','▐ ▌']);L(a,W*.4,g-2,3,0,'THEY COULD NEVER GO BACK TO EARTH','NEVER GO BACK',nar)}]],
 green:[
  ['THE SEED VAULT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g-3,H*.4,.7,3,4);ground(a,g);for(let y=g-5;y<g;y+=2)for(let x=F(W*.3);x<W*.7;x+=3)a.pt(x,y,'■',4);L(a,W*.5,g-6,W-3,0,'SEEDS OF EVERY PLANT ON EARTH','EVERY SEED',nar)}],
  ['THE ARK',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2);sky(a,H);ringship(a,cx,cy);glow(a,cx,cy,1.5,.8,2.2,4);L(a,cx+4,cy,W-3,0,'A SHIP CARRYING A WHOLE FOREST','A FOREST SHIP',nar)}],
  ['A GREEN WORLD',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sun(a,W*.8,F(H*.25),Math.max(1.5,H*.12),.9);ground(a,g);trees(a,g,.2+k,9);L(a,W*.4,F(H*.3),3,0,'EARTH\'S PLANTS ON ANOTHER WORLD','SEEDS FOR OTHER STARS',nar)}]],
 natives:[
  ['ANOTHER WORLD',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sun(a,W*.2,F(H*.3),Math.max(1.5,H*.12),1,7);ground(a,g);for(let i=0;i<F(W/7);i++){const x=F(hr(i,1,4)*W),h=2+F(hr(i,2,4)*H*.3);for(let y=g-h;y<g;y++)a.pt(x,y,'┃',CUT);a.pt(x,g-h-1,'▲',3)}L(a,W*.6,F(H*.3),W-3,0,'A WORLD THAT ALREADY HAS LIFE','IT HAS LIFE',nar)}],
  ['THE LOCALS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let i=0;i<4;i++){const x=F(W*(.55+i*.1)),j=F(Math.sin(t*2+i)*1);rows(a,x,g-3+j,['▗█▖','███','▘ ▝']);a.pt(x+1,g-3+j,'∙',3)}person(a,F(W*.25),g-1);person(a,F(W*.3),g-1);L(a,W*.6,g-3,W-3,0,'THEY WATCH US LAND','THE LOCALS',nar)}],
  ['FIRST CONTACT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-3,H*.3,.8,2.4,3);ground(a,g);person(a,cx-3,g-1);rows(a,cx+2,g-3,['▗█▖','███','▘ ▝']);L(a,cx,g-3,W-3,0,'SHARE THE WORLD · OR TAKE IT?','SHARE OR TAKE?',nar)}]],
 onepeople:[
  ['THE SIGNAL',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);for(let i=0;i<3;i++){const r=((t*.4+i/3)%1)*W*.6;for(let an=0;an<TAU;an+=.08)a.pe(W*.8+Math.cos(an)*r,H*.4+Math.sin(an)*r*.4,'·',3)}L(a,W*.8,H*.4,3,0,'A CALL FROM OTHER MINDS','A CALL',nar)}],
  ['THE OTHERS',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);for(let i=0;i<5;i++){const x=W*(.15+i*.18),y=H*(.3+(i%2)*.3);glow(a,x,y,1.5,.8,2.2,[1,2,3,4,6][i])}L(a,W*.5,H*.3,W-3,0,'MANY KINDS OF MINDS','MANY MINDS',nar)}],
  ['JOINING',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;for(let i=0;i<5;i++){const an=i/5*TAU+t*.3,d=(1-k)*W*.3;glow(a,cx+Math.cos(an)*d,cy+Math.sin(an)*d*.4,1.5,.8,2.2,[1,2,3,4,6][i])}L(a,cx,cy,W-3,0,'HUMANITY JOINS THE OTHERS','JOINING THE OTHERS',nar)}]],
 visitors:[
  ['A SIGNAL',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2);for(let i=0;i<60;i++){const an=i/60*TAU;a.pt(cx+Math.cos(an)*H*.42*2.4,cy+Math.sin(an)*H*.42,'·',5)}const sw=t*1.5;for(let s=0;s<H*.42;s+=.5)a.pe(cx+Math.cos(sw)*s*2.4,cy+Math.sin(sw)*s,'─',1);a.pt(cx+8,cy-2,'■',7);L(a,cx+8,cy-2,W-3,0,'SOMETHING IS COMING','SOMETHING COMES',nar)}],
  ['THEY ARRIVE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,y=F(1+k*H*.3);sky(a,g-3);ground(a,g);town(a,g,11,3,lit());rows(a,F(W/2)-8,y,['  ▄▄▄▄▄▄▄▄▄▄▄  ','▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀']);glow(a,W/2,y+2,H*.2,.6,2.4,6);L(a,W/2,y,W-3,0,'THEY ARRIVE','THEY ARRIVE',nar)}],
  ['NOW WHAT?',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,0,H*.4,.7,3,6);ground(a,g);crowd(a,g-1,F(W/5));L(a,W*.5,g-3,W-3,0,'EVERYONE LOOKS UP','EVERYONE LOOKS UP',nar)}]],
 erupt:[
  ['THE SUPERVOLCANO',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sky(a,g-4);ridge(a,g,H*.25,6);glow(a,W*.5,g-2,H*.2,.6,2.4,2);L(a,W*.5,g-2,W-3,0,'A SLEEPING SUPERVOLCANO','A SUPERVOLCANO',nar)}],
  ['IT WAKES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g-3,H*(.3+k*.5),1,2.6,2);ridge(a,g,H*.25,6);for(let i=0;i<F(W/3);i++){const ph=(t*.5+hr(i,1,3))%1;a.pe(W*.5+(hr(i,2,3)-.5)*W*ph,g-3-ph*H,'▒',5)}L(a,W*.5,g-3,W-3,0,'IT ERUPTS','IT ERUPTS',nar)}],
  ['ASH',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;sun(a,W*.5,F(H*.3),Math.max(1.5,H*.12),.3);ground(a,g);for(let i=0;i<F(W/2);i++){const ph=(t*.1+hr(i,1,3))%1;a.pe(hr(i,2,3)*W,ph*g,'·',5)}L(a,W*.5,F(H*.3),W-3,0,'YEARS WITHOUT A SUMMER','NO SUMMER',nar)}]],
 minds:[
  ['ONE MIND',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);glow(a,W*.3,H*.5,H*.25,1,2.4,1);L(a,W*.3,H*.5,3,0,'A MIND AS BIG AS A WORLD','A WORLD MIND',nar)}],
  ['MESSAGES',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);const P=[[W*.15,H*.5],[W*.5,H*.25],[W*.85,H*.6]];for(let i=0;i<3;i++){glow(a,P[i][0],P[i][1],1.5,.8,2.2,1);const[x1,y1]=P[i],[x2,y2]=P[(i+1)%3];const s=(t*.3+i/3)%1;a.pe(x1+(x2-x1)*s,y1+(y2-y1)*s,'∙',6)}L(a,W*.5,H*.25,W-3,0,'MESSAGES TAKE THOUSANDS OF YEARS','SLOW MESSAGES',nar)}],
  ['ACROSS THE GALAXY',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;for(let i=0;i<200;i++){const r=hr(i,1,3)*H*.5,an=hr(i,2,3)*TAU+r*.3+t*.05;a.pe(cx+Math.cos(an)*r*2.4,cy+Math.sin(an)*r,r<2?'@':'·',hr(i,4,3)<.1?1:5)}glow(a,cx,cy,H*.2,.8,2.4,6);L(a,cx,cy,W-3,0,'MINDS ACROSS THE GALAXY','ACROSS THE GALAXY',nar)}]],
 galaxy:[
  ['THE NEXT STAR',(a,t,k,nar)=>{const W=a.W,H=a.H;sky(a,H);for(let i=0;i<5;i++)a.pt(F(W*(.1+i*.2)),F(H*(.3+(i%2)*.3)),'■',i<=F(k*5)?1:5);L(a,W*.5,H*.3,W-3,0,'STAR BY STAR','STAR BY STAR',nar)}],
  ['A MILLION YEARS',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;for(let i=0;i<200;i++){const r=hr(i,1,3)*H*.5,an=hr(i,2,3)*TAU+r*.3+t*.05;a.pe(cx+Math.cos(an)*r*2.4,cy+Math.sin(an)*r,'·',an%TAU<k*TAU?1:5)}glow(a,cx,cy,H*.2,.8,2.4,6);L(a,cx,cy,W-3,0,'IT TAKES A MILLION YEARS','A MILLION YEARS',nar)}],
  ['EVERYWHERE',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*.5,cy=H*.5;for(let i=0;i<260;i++){const r=hr(i,1,3)*H*.5,an=hr(i,2,3)*TAU+r*.3+t*.05;a.pe(cx+Math.cos(an)*r*2.4,cy+Math.sin(an)*r,hr(i,4,3)<.4?'∙':'·',hr(i,4,3)<.4?1:5)}glow(a,cx,cy,H*.25,1,2.4,6);L(a,cx,cy,W-3,0,'HUMANITY ACROSS THE GALAXY','ACROSS THE GALAXY',nar)}]],
 dark:[
  ['THE LAST STARS',(a,t,k,nar)=>{const W=a.W,H=a.H;for(let i=0;i<F(W*.3*(1-k*.7));i++)a.pe(hr(i,1,3)*W,hr(i,2,3)*H,'·',5);disc(a,W*.7,F(H*.5),Math.max(1.5,H*.12),.4,7);L(a,W*.7,H*.5,W-3,0,'THE LAST STARS BURN OUT','THE LAST STARS',nar)}],
  ['THE LONG DARK',(a,t,k,nar)=>{const W=a.W,H=a.H;for(let i=0;i<6;i++)a.pe(hr(i,1,4)*W,hr(i,2,4)*H,'·',5);L(a,W*.5,H*.5,W-3,0,'TRILLIONS OF YEARS OF DARK','THE LONG DARK',nar)}],
  ['ONE LIGHT',(a,t,k,nar)=>{const W=a.W,H=a.H;glow(a,W*.5,H*.5,H*.15*(1+Math.sin(t)*.2),.9,2.4,1);L(a,W*.5,H*.5,W-3,0,'SOMETHING IS STILL HERE','STILL HERE',nar)}]]
});
})();
