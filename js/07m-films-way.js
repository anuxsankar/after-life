/* Moment films for the early moments of each way to play (Anu, Dec 16: every moment is a 2-4 shot film).
   Same rules as js/07l-films.js: set the scene, go closer, then the hook; labels name what you see;
   solid things are cut-outs that catch the light. Shots are 3 per moment. */
(function(){
if(!window.FILM||!window.FILMKIT)return;
const{glow,disc,cut,ridge,stars,sea,person,bubbles,CUT}=FILMKIT,F=Math.floor,R=Math.round;
const ground=(a,g,ch='█')=>{for(let y=g;y<a.H;y++)for(let x=0;x<a.W;x++)cut(a,x,y,y===g?'▄':ch)};
const rows=(a,x,y,L,c=CUT)=>L.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')a.pt(x+i,y+j,r[i],c)});
const ring=(a,cx,cy,r,ch,c)=>{const n=F(r*9);for(let i=0;i<n;i++){const an=i/n*Math.PI*2;a.pt(cx+Math.cos(an)*r*2.1,cy+Math.sin(an)*r,ch,c)}};
const fire=(a,x,g,s=1,t)=>{glow(a,x,g-1,Math.max(1.5,a.H*.28*s),1,2.4,2);for(let i=-1;i<=1;i++)a.pt(x+i,g,Math.sin(t*9+i*2)>0?'▲':'^',i?2:7)};
const night=(a,y1)=>stars(a,F(a.W*.25),y1);
const walker=(a,x,g,t,i=0)=>{a.pt(x,g-2,'▄',CUT);a.pt(x,g-1,'█',CUT);a.pt(x,g,Math.sin(t*6+i)>0?'▌':'▐',CUT)};
const wolf=(a,x,g,dir=1)=>rows(a,x,g-2,dir>0?['   ▄ ','▄██▀ ','▐ ▐  ']:[' ▄   ',' ▀██▄','  ▌ ▌']);
const die=(a,x,y,n,c=6)=>{rows(a,x,y,['┌──┐','│  │','└──┘'],c);a.pt(x+1+(n>3?1:0),y+1,n%2?'∙':':',1)};
const L=(a,ax,ay,lx,ly,full,short,nar)=>a.lab(R(ax),R(ay),R(lx),R(ly),nar?short:full);

Object.assign(FILM,{
 b_cells:[
  ['THE OPEN SEA',(a,t,k,nar)=>{const W=a.W,H=a.H;glow(a,W*.5,-1,H*.5,.7,3);sea(a,1,t);for(let i=0;i<F(W/8);i++){const x=hr(i,1,4)*W+Math.sin(t*.4+i)*2,y=2+hr(i,2,4)*(H-3);a.pt(x,y,'o',4);a.pe(x+1,y,'·',5)}
    L(a,W*.3,H*.5,4,H-1,'SINGLE CELLS · EACH ONE ALONE','SINGLE CELLS',nar)}],
  ['DRIFTING CLOSER',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2;glow(a,cx,cy,H*.35,.5);for(let i=0;i<12;i++){const an=hr(i,1,6)*6.28,d=(1-k*.8)*(W*.35)*hr(i,2,6)+2;a.pt(cx+Math.cos(an)*d,cy+Math.sin(an)*d*.45,'o',4)}
    L(a,cx,cy,W-4,1,'THEY START TO STICK TOGETHER','STICKING TOGETHER',nar)}],
  ['ONE BODY',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2,r=H*.33*(1+Math.sin(t*1.5)*.05);glow(a,cx,cy,r*1.4,.9);for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2.1);x<=cx+r*2.1;x++){const d=Math.hypot((x-cx)/2.1,y-cy)/r;if(d<1&&(x+y)%2===0)a.pt(x,y,d>.75?'O':'o',d>.75?4:6)}
    L(a,cx+r*2,cy-r*.6,W-3,0,'MANY CELLS · ONE BODY · EACH WITH A JOB','ONE BODY',nar)}]],
 b_tools:[
  ['THE RIVERBANK',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3;disc(a,W*.75,g-3,Math.max(1.5,H*.14),1,2);ridge(a,g-1,H*.2,4);sea(a,g,t);for(let y=g;y<H;y++)for(let x=0;x<F(W*.35);x++)cut(a,x,y);a.pt(F(W*.2),g-1,'▄',CUT);a.pt(F(W*.2),g-2,'▗',CUT)
    L(a,W*.2,g-2,4,0,'A RIVERBANK IN EAST AFRICA · 2.6 MILLION YEARS AGO','EAST AFRICA',nar)}],
  ['STONE ON STONE',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H*.55),hit=(t*1.2)%1<.15;rows(a,cx-10,cy-1,['  ▄▄▄▄  ','▄██████▄','▀██████▀']);const s=F(Math.sin(t*1.2*6.28)*3);rows(a,cx+3+Math.max(0,s),cy-2,['▄▄▄ ','███▄','▀▀▀ ']);
    if(hit){glow(a,cx-1,cy,Math.max(1.5,H*.2),1,2.4,2);for(let i=0;i<6;i++)a.pe(cx+(hr(i,F(t),3)-.5)*12,cy+(hr(i,F(t),4)-.5)*5,'∙',7)}
    L(a,cx-6,cy+1,4,H-1,'STRIKE AT THE RIGHT ANGLE · A FLAKE BREAKS OFF','STRIKE AT AN ANGLE',nar)}],
  ['THE EDGE',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),sw=F(((t*.6)%1.4)*20)-3;glow(a,cx+sw-8,cy,H*.25,.6,2.4,6);rows(a,cx-8,cy-2,['    ▄▄▄▄▄▄▄▄    ','  ▄██████████▄▄ ','▄████████████▀▀ ','  ▀▀▀▀▀▀▀▀▀▀    ']);for(let x=-8;x<8;x++)if(x+8<=sw+1&&x+8>=sw-2)a.pt(cx+x,cy-2+(x<-6?1:0),'▀',6)
    L(a,cx+6,cy-2,W-3,0,'A SHARP EDGE · SHARPER THAN ANY TOOTH','A SHARP EDGE',nar)}]],
 b_needle:[
  ['SIBERIAN WINTER',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;ground(a,g+1);fire(a,F(W*.5),g,1,t);for(let i=0;i<3;i++)person(a,F(W*.5)-4+i*4,g);for(let i=0;i<F(W/3);i++){const ph=(t*.15+hr(i,1,2))%1;a.pe(hr(i,2,2)*W+Math.sin(t+i)*2,ph*g,'·',6)}
    L(a,W*.15,g-4,3,0,'A CAVE IN SIBERIA · WINTER KILLS','WINTER KILLS',nar)}],
  ['BIRD BONE',(a,t,k,nar)=>{const W=a.W,H=a.H,cy=F(H/2),x0=F(W*.2),x1=F(W*.7);glow(a,(x0+x1)/2,cy,H*.25,.5);for(let x=x0;x<=x1;x++)a.pt(x,cy,x===x0+2?'o':'━',x===x0+2?6:0);a.pt(x1+1,cy,'╸',0);
    const n=F(k*(W*.25));for(let i=0;i<n;i++)a.pt(x0-i,cy+F(Math.sin(i*.5+t)*1.2),'~',2);L(a,x0+2,cy,x0+2,1,'A HOLE DRILLED THROUGH BIRD BONE','A BONE NEEDLE',nar)}],
  ['FITTED CLOTHES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.45);fire(a,F(W*.75),g-1,.8,t);ground(a,g);rows(a,cx-3,g-7,['  ▄▄▄  ',' █████ ','███████','███████','███████',' ██ ██ ',' ██ ██ ']);for(let y=g-6;y<=g-2;y++)a.pt(cx,y,':',2);
    L(a,cx,g-4,4,1,'SKINS SEWN TO FIT · WARM ENOUGH TO GO NORTH','WARM ENOUGH TO GO NORTH',nar)}]],
 g_land:[
  ['BARE ROCK',(a,t,k,nar)=>{const W=a.W,H=a.H;disc(a,W*.7,F(H*.3),Math.max(1.5,H*.14),1,2);ridge(a,H-2,H*.3,7);sea(a,H-1,t);L(a,W*.3,H-3,4,1,'THE LAND · NOTHING LIVES HERE YET','EMPTY LAND',nar)}],
  ['THE FIRST GREEN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3,n=F(k*W*1.1);glow(a,W*.5,-1,H*.6,.6,3);ground(a,g);for(let x=0;x<Math.min(W,n);x++){a.pt(x,g,'▄',4);if(hr(x,1,8)>.6)a.pt(x,g-1,'▖',4)}
    L(a,Math.min(W-6,n),g,W-3,1,'MOSS CREEPS OUT OF THE WATER','MOSS SPREADS',nar)}],
  ['FASTEST TAKES ALL',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;glow(a,W*.5,-1,H*.6,.8,3);ground(a,g);for(let i=0;i<F(W/4);i++){const x=F(hr(i,1,9)*W),h=1+F(hr(i,2,9)*(H*.6)*(.4+.6*wd('life')));for(let y=g-h;y<g;y++)a.pt(x,y,y===g-h?'▲':'│',y===g-h?4:CUT);a.pe(x-1,g-1,'▖',5)}
    L(a,W*.6,g-3,W-3,0,'TALL ONES TAKE THE LIGHT · SMALL ONES STARVE','TALL ONES TAKE THE LIGHT',nar)}]],
 g_obsidian:[
  ['THE VOLCANO',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W*.6),h=F(H*.6);glow(a,cx,g-h,H*.3,.8,2.4,2);for(let y=0;y<=h;y++)for(let x=-y*2;x<=y*2;x++)cut(a,cx+x,g-h+y,y===0?'▄':'█');ground(a,g);L(a,cx,g-h,4,0,'A VOLCANO · BLACK GLASS IN ITS ROCK','A VOLCANO',nar)}],
  ['HAND TO HAND',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;disc(a,W*.15,F(H*.35),Math.max(1.5,H*.12),.8,2);ridge(a,g-1,H*.15,2);ground(a,g);for(let i=0;i<5;i++){const x=F((i*W/5+t*3)%W);walker(a,x,g-1,t,i);a.pt(x+1,g-2,'■',0)}
    L(a,W*.5,g-3,W-3,0,'PASSED FROM GROUP TO GROUP · 90 KM','TRADED 90 KM',nar)}],
  ['THE SHINE',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H*.55),sx=F(((t*.5)%1.5)*14)-2;glow(a,cx,cy,H*.35,.5,2.4,6);rows(a,cx-6,cy-2,['   ▄▄▄▄▄   ',' ▄███████▄ ','▐█████████▌','  ▀▀▀▀▀▀▀  ']);for(let y=0;y<4;y++){const x=cx-6+sx-y;if(x>=cx-6&&x<cx+5)a.pt(x,cy-2+y,'▒',6)}
    L(a,cx+5,cy-1,W-3,0,'SHARPER THAN ANY STONE NEARBY · SO PEOPLE WANT IT','EVERYONE WANTS IT',nar)}]],
 g_granary:[
  ['THE HARVEST',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;disc(a,W*.8,F(H*.25),Math.max(1.5,H*.12),1,2);for(let y=F(H*.45);y<=g;y++)for(let x=0;x<W;x++)if((x+y)%2===0)a.pt(x+F(Math.sin(t+y)*.6),y,Math.sin(x*.4+t*2)>.3?'╿':'│',y%2?1:5);
    L(a,W*.3,H*.5,4,1,'MORE GRAIN THAN ONE FAMILY CAN EAT','MORE GRAIN THAN NEEDED',nar)}],
  ['THE STORE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-2,H*.4,.7,2.4,2);ground(a,g);rows(a,cx-6,g-6,['   ▄▄▄▄▄▄   ',' ▄████████▄ ','████████████','████▀  ▀████','████    ████','████    ████']);a.pt(cx-1,g-1,'▄',1);a.pt(cx,g-1,'▄',1);
    L(a,cx+6,g-5,W-3,0,'THE FIRST GRAIN STORE','A GRAIN STORE',nar)}],
  ['WHO HOLDS THE DOOR',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.35);glow(a,cx,g-2,H*.3,.6,2.4,2);ground(a,g);rows(a,cx-5,g-5,['  ▄▄▄▄▄▄  ','██████████','███▀  ▀███','███    ███','███    ███']);person(a,cx+7,g-1);for(let i=0;i<5;i++)person(a,F(W*.6)+i*4,g-1);
    L(a,cx+7,g-3,cx+12,0,'WHOEVER HOLDS THE STORE HOLDS THE VILLAGE','HOLDS THE VILLAGE',nar)}]],
 k_mito:[
  ['TWO CELLS',(a,t,k,nar)=>{const W=a.W,H=a.H,cy=H/2,cx=W*.4,sx=W*.8-k*W*.15;glow(a,W*.5,cy,H*.4,.4);ring(a,cx,cy,H*.33,'o',4);ring(a,sx,cy+Math.sin(t)*.5,1.2,'∙',2);
    L(a,cx,cy-H*.33,3,0,'A BIG CELL','A BIG CELL',nar);if(!nar)L(a,sx,cy,W-3,H-1,'A SMALL ONE THAT LIVES ON OXYGEN','',nar)}],
  ['SWALLOWED',(a,t,k,nar)=>{const W=a.W,H=a.H,cy=H/2,cx=W*.5,sx=cx+W*.12*(1-k);ring(a,cx,cy,H*.35,'o',4);glow(a,sx,cy,H*.15,.9,2.2,2);ring(a,sx,cy,1.2,'∙',7);
    L(a,sx,cy,W-3,0,'SWALLOWED · BUT NOT EATEN','NOT EATEN',nar)}],
  ['ENERGY FOR BOTH',(a,t,k,nar)=>{const W=a.W,H=a.H,cy=H/2,cx=W*.5;ring(a,cx,cy,H*.38,'O',4);for(let i=0;i<4;i++){const an=i*1.57+t*.2,x=cx+Math.cos(an)*H*.35,y=cy+Math.sin(an)*H*.15;glow(a,x,y,H*.12*(1+Math.sin(t*3+i)*.3),.8,2.2,2)}
    L(a,cx,cy,W-3,0,'IT STAYS · AND MAKES ENERGY FOR BOTH','ENERGY FOR BOTH',nar)}]],
 k_elder:[
  ['DMANISI',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;night(a,g-3);ridge(a,g,H*.25,3);fire(a,F(W*.5),g-1,.7,t);for(let i=0;i<4;i++)person(a,F(W*.5)-8+i*5+(i>1?3:0),g-1);L(a,W*.2,g-4,3,0,'DMANISI, GEORGIA · 1.8 MILLION YEARS AGO','DMANISI',nar)}],
  ['NO TEETH',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.4);fire(a,F(W*.8),g-1,.9,t);ground(a,g);rows(a,cx-2,g-5,['  ▄▄ ',' ████','█████','█████  ']);rows(a,cx+6,g-6,[' ▄▄ ','████','████','████','█  █']);
    const hx=cx+5-F(Math.max(0,Math.sin(t*1.5))*2);a.pt(hx,g-3,'▀',CUT);a.pt(hx-1,g-3,'∙',4);L(a,cx,g-5,3,0,'AN OLD MAN · ONE TOOTH LEFT','ONE TOOTH LEFT',nar)}],
  ['SOMEONE CARES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-3,H*.45,.9,2.4,2);ground(a,g);rows(a,cx-4,g-5,[' ▄▄    ▄▄ ','████  ████','████▄▄████','████  ████']);
    L(a,cx,g-6,W-3,0,'SOMEONE SOFTENS HIS FOOD · FOR YEARS','SOMEONE FEEDS HIM',nar)}]],
 k_wound:[
  ['SHANIDAR',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let y=0;y<g;y++){const w=F(W*.5*(1-Math.pow((g-y)/g,2)));for(let x=0;x<W;x++)if(Math.abs(x-W/2)>w+2)cut(a,x,y)}fire(a,F(W/2),g-1,.8,t);
    L(a,W/2,F(H*.3),4,1,'SHANIDAR CAVE · A NEANDERTHAL GROUP','SHANIDAR CAVE',nar)}],
  ['HE CANNOT HUNT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.45);fire(a,F(W*.2),g-1,.7,t);ground(a,g);rows(a,cx-4,g-2,['▄▄▄▄▄▄▄▄▄','█████████']);person(a,cx+8,g-1);for(let i=0;i<3;i++)a.pe(cx+10+i*2,g-3-F(Math.sin(t*2+i)),'*',4);
    L(a,cx,g-2,3,0,'A CRUSHED ARM, A BLIND EYE','HURT',nar);if(!nar)L(a,cx+12,g-4,W-3,0,'HEALING PLANTS','',nar)}],
  ['CARRIED ALONG',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2;disc(a,W*.8,F(H*.3),Math.max(1.5,H*.12),.8,2);ground(a,g+1);const x0=F((t*2)%(W+20))-10;for(let i=0;i<4;i++)walker(a,x0+i*4,g,t,i);a.pt(x0+5,g-3,'▄',CUT);a.pt(x0+6,g-3,'▄',CUT);
    L(a,x0+5,g-3,3,0,'THEY CARRY HIM FOR YEARS','THEY CARRY HIM',nar)}]],
 gd_forest:[
  ['BARE HILLS',(a,t,k,nar)=>{const W=a.W,H=a.H;disc(a,W*.25,F(H*.3),Math.max(1.5,H*.13),1,2);ridge(a,H-1,H*.35,5);L(a,W*.6,H*.6,W-3,1,'BARE HILLS · DUST BLOWS','BARE HILLS',nar)}],
  ['THE FIRST TREES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,-1,H*.6,.7,3);ground(a,g);for(let i=0;i<F(W/7);i++){const x=F(hr(i,1,3)*W),h=F(k*(2+hr(i,2,3)*H*.5));for(let y=g-h;y<g;y++)cut(a,x,y,'│');if(h>1)rows(a,x-2,g-h-1,[' ▄▄▄ ','█████'])}
    L(a,W*.5,g-2,W-3,0,'TREES GROW TALL FOR THE FIRST TIME','THE FIRST TREES',nar)}],
  ['SHADE AND SOIL',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,n=F(W/4*(.3+.7*wd('life')));glow(a,W*.5,-1,H*.5,.8,3);ground(a,g);for(let i=0;i<n;i++){const x=F(hr(i,1,5)*W),h=F(H*.3+hr(i,2,5)*H*.4);for(let y=g-h;y<g;y++)cut(a,x,y,'│');rows(a,x-3,g-h-1,['  ▄▄▄  ',' █████ ','███████'])}
    for(let i=0;i<6;i++)a.pe(hr(i,3,5)*W+Math.sin(t+i),H*.3+hr(i,4,5)*H*.5,'·',4);L(a,W*.5,g-1,3,1,'ROOTS MAKE SOIL · LEAVES MAKE RAIN','ROOTS MAKE SOIL',nar)}]],
 gd_flowers:[
  ['ONLY GREEN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,-1,H*.5,.6,3);ground(a,g);for(let x=0;x<W;x+=3)rows(a,x,g-2,[' ╲│╱','  │ '],4);L(a,W*.4,g-3,3,0,'FERNS AND PINES · NO COLOUR ANYWHERE','NO COLOUR YET',nar)}],
  ['THE FIRST BLOOM',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2),o=Math.min(1,k*1.5);ground(a,g);for(let y=g-H*.4;y<g;y++)a.pt(cx,y,'│',4);const fy=F(g-H*.4)-1;glow(a,cx,fy,Math.max(1,H*.25*o),o,2.4,2);
    if(o>.3){a.pt(cx-2,fy,'▐',7);a.pt(cx+2,fy,'▌',7);a.pt(cx,fy-1,'▀',7);a.pt(cx,fy+1,'▄',7)}a.pt(cx,fy,'∙',6);L(a,cx+2,fy,W-3,0,'THE FIRST FLOWER OPENS','THE FIRST FLOWER',nar)}],
  ['COLOUR CALLS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,-1,H*.5,.7,3);ground(a,g);const cs=[2,7,'#e08ad0','#8ab4ff',6];for(let i=0;i<F(W/5);i++){const x=F(hr(i,1,6)*W),h=1+F(hr(i,2,6)*H*.35);for(let y=g-h;y<g;y++)a.pt(x,y,'│',4);a.pt(x,g-h-1,'*',cs[i%5])}
    for(let i=0;i<5;i++)a.pe(W*(.1+.8*((t*.07+hr(i,1,2))%1)),H*.3+Math.sin(t*3+i)*2,'∙',6);L(a,W*.5,H*.3,W-3,0,'COLOUR TO CALL THE INSECTS','INSECTS COME',nar)}]],
 gd_dogs:[
  ['EYES IN THE DARK',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);fire(a,F(W/2),g-1,.8,t);person(a,F(W/2)-3,g-1);for(let i=0;i<4;i++){if(Math.sin(t*.8+i*2)>-.6){const x=F(hr(i,1,4)*W),y=g-2-F(hr(i,2,4)*3);if(Math.abs(x-W/2)>8){a.pt(x,y,'∙',2);a.pt(x+2,y,'∙',2)}}}
    L(a,W*.85,g-3,W-3,0,'WOLVES WATCH THE FIRE','WOLVES WATCH',nar)}],
  ['A SCRAP OF MEAT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W*.35);ground(a,g);fire(a,F(W*.15),g-1,.6,t);person(a,cx,g-1);wolf(a,F(W*.8-k*W*.25),g-1,-1);a.pt(cx+3+F(k*6),g-1,'■',2);
    L(a,cx+3+F(k*6),g-1,W-3,0,'A SCRAP TOSSED · A WOLF COMES CLOSER','A SCRAP TOSSED',nar)}],
  ['THE FIRST DOG',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);disc(a,W*.8,F(H*.3),Math.max(1.5,H*.12),.8,2);ground(a,g);person(a,cx,g-1);wolf(a,cx+2,g-1,1);
    L(a,cx,g-3,3,0,'SIDE BY SIDE · THE FIRST DOG','THE FIRST DOG',nar)}]],
 p_jaws:[
  ['THE OLD REEF',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,-1,H*.5,.7,3);ground(a,g);for(let i=0;i<F(W/10);i++){const x=F((hr(i,1,3)*W+t*2)%W),y=2+F(hr(i,2,3)*(H-5));a.pt(x,y,'▄',CUT);a.pt(x+1,y,'▄',CUT);a.pt(x+2,y,'▸',5)}bubbles(a,4,t,0,W,0,g);
    L(a,W*.5,H*.4,W-3,0,'FISH THAT CAN ONLY SUCK MUD','NO JAWS YET',nar)}],
  ['A NEW MOUTH',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W*.45),cy=F(H/2),o=Math.sin(t*2)>0;glow(a,cx-6,cy,H*.3,.6);rows(a,cx-8,cy-2,['  ▄▄▄▄▄▄▄▄▄  ',o?'▄██████████▀ ':'▄███████████▄','██████████   ',o?'▀██████████▄ ':'▀███████████▀']);a.pt(cx-5,cy-1,'∙',6);
    L(a,cx+3,cy,W-3,0,'A JAW · BONES THAT CAN BITE','A JAW',nar)}],
  ['EVERYONE BITES',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=F(W*.3+k*W*.3),cy=F(H/2);glow(a,W*.5,-1,H*.5,.6,3);rows(a,cx-6,cy-1,['▄██████▀ ','███████  ','▀██████▄ ']);for(let i=0;i<8;i++){const x=cx+8+hr(i,1,7)*W*.4*(.5+k),y=cy+(hr(i,2,7)-.5)*H*.7;a.pt(x,y,'▸',5)}
    L(a,cx,cy-1,3,0,'HUNTERS AND HUNTED · A RACE BEGINS','HUNTERS',nar)}]],
 p_waterhole:[
  ['THE DRY SEASON',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3;disc(a,W*.5,F(H*.25),Math.max(1.5,H*.18),1,2);ground(a,g);for(let x=0;x<W;x+=1)if(hr(x,1,2)>.75)a.pt(x,g+1,'╱',5);L(a,W*.2,g,3,H-1,'NO RAIN FOR MONTHS','NO RAIN',nar)}],
  ['ONE WATERHOLE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W/2);ground(a,g);for(let x=-8;x<=8;x++)a.pt(cx+x,g,Math.sin(x+t*2)>.3?'≈':'~',3);glow(a,cx,g,H*.2,.5,3,3);for(let i=0;i<3;i++){person(a,F(W*.15)+i*3,g-1);person(a,F(W*.85)-i*3,g-1)}
    L(a,cx,g,cx,1,'TWO BANDS · ONE WATERHOLE','ONE WATERHOLE',nar)}],
  ['SHARE OR FIGHT',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-2,cx=F(W/2);ground(a,g);for(let x=-6;x<=6;x++)a.pt(cx+x,g,'≈',3);const d=F(W*.3*(1-k*.6));for(let i=0;i<3;i++){person(a,cx-d-i*3,g-1);person(a,cx+d+i*3,g-1)}glow(a,cx,g-3,H*.2,.5,2.4,6);
    L(a,cx,g-3,W-3,0,'SHARE IT · OR FIGHT FOR IT','SHARE OR FIGHT',nar)}]],
 p_battle:[
  ['BESIDE THE NILE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3;disc(a,W*.3,g-2,Math.max(1.5,H*.14),.8,2);sea(a,g,t);for(let y=g-1;y<H;y++)for(let x=F(W*.7);x<W;x++)cut(a,x,y);L(a,W*.5,g+1,4,H-1,'JEBEL SAHABA · BESIDE THE NILE · 13,400 YEARS AGO','BESIDE THE NILE',nar)}],
  ['ARROWS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);for(let i=0;i<4;i++)person(a,F(W*.1)+i*3,g-1);for(let i=0;i<4;i++)person(a,F(W*.9)-i*3,g-1);for(let i=0;i<6;i++){const ph=(t*.7+hr(i,1,3))%1,x=W*.2+ph*W*.6,y=g-2-Math.sin(ph*3.14)*H*.5;a.pt(x,y,'─',6);a.pt(x+1,y,'▸',6)}
    L(a,W*.5,H*.3,W-3,0,'GROUPS FIGHT AGAIN AND AGAIN','THEY FIGHT',nar)}],
  ['WHAT IS FOUND',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g,H*.4,.4,3,5);ground(a,g);for(let i=0;i<5;i++){const x=F(W*.2+i*W*.14);rows(a,x,g-1,['▄▄▄'])}for(let i=0;i<5;i++)a.pe(W*.25+i*W*.14,g-2,'▴',7);
    L(a,W*.4,g-2,3,0,'ARROWHEADS IN THE BONES · THE OLDEST WAR WE KNOW','THE OLDEST WAR',nar)}]],
 w_moon:[
  ['A HUGE MOON',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=H-3;disc(a,W*.5,F(H*.4),Math.max(2,H*.32),1,6);sea(a,hz,t);L(a,W*.5+H*.7,H*.3,W-3,0,'THE MOON · MUCH CLOSER THAN TODAY','A CLOSE MOON',nar)}],
  ['THE PULL',(a,t,k,nar)=>{const W=a.W,H=a.H,lv=F(H*.55+Math.sin(t*.9)*H*.2);disc(a,W*.8,1,Math.max(1.5,H*.15),.8,6);for(let x=0;x<W;x++){const sh=H-1-F(x/W*H*.6);for(let y=sh;y<H;y++)cut(a,x,y)}sea(a,lv,t);
    L(a,W*.3,lv,3,1,'THE SEA RISES AND FALLS · TWICE A DAY','TIDES',nar)}],
  ['TIDE POOLS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3;disc(a,W*.8,F(H*.25),Math.max(1.5,H*.13),.8,6);ground(a,g);for(let i=0;i<4;i++){const x=F(W*.15+i*W*.2);for(let dx=0;dx<6;dx++)a.pt(x+dx,g,'≈',3);a.pt(x+2,g,'o',4)}
    L(a,W*.35,g,W*.35,H-1,'POOLS LEFT BEHIND · WHERE LIFE PRACTISES THE LAND','TIDE POOLS',nar)}]],
 w_lebombo:[
  ['THE CHANGING MOON',(a,t,k,nar)=>{const W=a.W,H=a.H;night(a,H);for(let i=0;i<5;i++){const x=F(W*(.15+i*.17)),y=F(H*.4);a.pt(x,y,'(',i===2?6:5);a.pt(x+1,y,i===2?'O':i<2?')':'(',i===2?6:5)}glow(a,W*.49,H*.4,H*.18,.5,2.2,6);ridge(a,H-1,H*.2,6);
    L(a,W*.5,H*.4+1,W-3,H-2,'FULL MOON TO FULL MOON · ABOUT 29 DAYS','29 DAYS',nar)}],
  ['THE BONE',(a,t,k,nar)=>{const W=a.W,H=a.H,cy=F(H/2),x0=F(W*.2),n=Math.min(29,F(k*34));glow(a,W*.5,cy,H*.3,.5,2.4,2);rows(a,x0,cy-1,['▄'+'▄'.repeat(30)+'▄','█'+'█'.repeat(30)+'█','▀'+'▀'.repeat(30)+'▀']);for(let i=0;i<n;i++)a.pt(x0+1+i,cy-1,'╻',6);
    L(a,x0+n,cy-1,W-3,0,'NOTCHES CUT INTO A BONE · '+n,String(n),nar)}],
  ['COUNTING',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;ground(a,g);fire(a,F(W*.3),g-1,.8,t);person(a,F(W*.3)+4,g-1);disc(a,W*.75,F(H*.3),Math.max(1.5,H*.13),.9,6);
    L(a,W*.3+4,g-3,W*.5,0,'ONE OF THE OLDEST COUNTING TOOLS EVER FOUND','COUNTING',nar)}]],
 w_calendar:[
  ['THE FIELD',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3;night(a,g-2);ridge(a,g,H*.2,9);ground(a,g+1);L(a,W*.5,g,W*.5,H-1,'SCOTLAND · 10,000 YEARS AGO','SCOTLAND',nar)}],
  ['TWELVE PITS',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3;disc(a,W*.6,F(H*.3),Math.max(1.5,H*.12),.8,6);ground(a,g);for(let i=0;i<12;i++){const x=F(W*.05+i*W*.075),lit=i<=F(k*12);a.pt(x,g+1,'▄',lit?1:5);a.pt(x+1,g+1,'▄',lit?1:5)}
    L(a,W*.05,g+1,3,0,'TWELVE PITS · ONE FOR EACH MOON','TWELVE PITS',nar)}],
  ['MIDWINTER SUNRISE',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-3,sy=g-F(k*H*.35);disc(a,W*.85,sy,Math.max(1.5,H*.14),1,2);ridge(a,g,H*.15,9);for(let i=0;i<12;i++){const x=F(W*.05+i*W*.075);a.pt(x,g,'▄',k>.6?2:5)}for(let x=0;x<W*.85;x+=2)if(k>.5)a.pe(x,g-1,'·',2);
    L(a,W*.85,sy,W*.6,0,'THE LINE POINTS TO THE MIDWINTER SUNRISE','MIDWINTER SUNRISE',nar)}]],
 gb_comet:[
  ['A NEW LIGHT',(a,t,k,nar)=>{const W=a.W,H=a.H;night(a,H);const cx=W*.7,cy=H*.3;glow(a,cx,cy,H*.15,1,2.2,6);for(let i=1;i<W*.4;i++)a.pe(cx+i,cy-i*.2,i<6?'=':i<14?'-':'·',i<10?1:5);ridge(a,H-1,H*.15,2);
    L(a,cx,cy+1,3,H-2,'A NEW LIGHT IN THE SKY','A COMET',nar)}],
  ['TOO CLOSE',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*(.85-k*.5),cy=H*.35;night(a,H);glow(a,cx,cy,H*.3,1,2.2,6);for(let i=1;i<W*.5;i++)for(let d=-1;d<=1;d++)a.pe(cx+i,cy-i*.15+d,i<8?'#':i<18?'=':'-',i<12?1:5);for(let x=0;x<W;x++){const h=H-1-F(H*.25*Math.cos((x/W-.5)*2));for(let y=h;y<H;y++)cut(a,x,y)}
    L(a,cx,cy,3,0,'CLOSER THAN ANY COMET BEFORE','TOO CLOSE',nar)}],
  ['IT MISSES',(a,t,k,nar)=>{const W=a.W,H=a.H,cx=W*(.35-k*.3),cy=H*.25;night(a,H);glow(a,cx,cy,H*.12,.7,2.2,6);for(let i=1;i<W*.25;i++)a.pe(cx+i,cy-i*.1,i<6?'-':'·',5);for(let x=0;x<W;x++){const h=H-1-F(H*.25*Math.cos((x/W-.5)*2));for(let y=h;y<H;y++)cut(a,x,y)}
    L(a,cx,cy+1,W-3,H*.5,'THIS TIME IT MISSES · NEXT TIME?','IT MISSES',nar)}]],
 gb_sea:[
  ['SMOKE ON THE HORIZON',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.45);disc(a,W*.2,hz-2,Math.max(1.5,H*.12),.7,2);sea(a,hz+1,t);for(let x=0;x<W;x++)a.pt(x,hz,'─',5);for(let i=0;i<6;i++)a.pe(W*.75+Math.sin(t+i)*1.5,hz-1-i,i<2?'≈':'~',5);for(let y=hz+2;y<H;y++)for(let x=0;x<W*.2;x++)cut(a,x,y);
    L(a,W*.75,hz-5,W-3,0,'SMOKE FROM FIRES · BEYOND THE SEA','SMOKE FAR AWAY',nar)}],
  ['OPEN SEA',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.35),bx=F(W*.45),by=hz+3+F(Math.sin(t*1.3));night(a,hz);sea(a,hz+1,t);for(let x=-6;x<=6;x++)cut(a,bx+x,by,'▀');for(let i=-1;i<=1;i++)person(a,bx+i*3,by-1);
    L(a,bx,by-3,3,0,'DAYS ON A RAFT · NO LAND IN SIGHT','NO LAND IN SIGHT',nar)}],
  ['A NEW LAND',(a,t,k,nar)=>{const W=a.W,H=a.H,hz=F(H*.45);glow(a,W*.5,hz,H*.4,.6+.4*k,3,2);sea(a,hz+1,t);for(let x=F(W*.3);x<W*.8;x++){const h=F(Math.sin((x-W*.3)/(W*.5)*3.14)*H*.15);for(let y=hz-h;y<=hz;y++)cut(a,x,y,y===hz-h?'▄':'█')}
    L(a,W*.55,hz-2,W-3,0,'AUSTRALIA · NOBODY HAS STOOD HERE','A NEW LAND',nar)}]],
 gb_dice:[
  ['A DESERT TOWN',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1;night(a,g-5);ground(a,g);for(let i=0;i<F(W/9);i++){const x=F(i*9+2),h=3+F(hr(i,1,3)*3);a.rect(x,g-h,x+6,g-1,'█',CUT);if(hr(i,2,3)>.4)a.pt(x+3,g-2,'■',2)}
    L(a,W*.5,g-6,W-3,0,'A TOWN IN THE IRANIAN DESERT · 4,700 YEARS AGO','A DESERT TOWN',nar)}],
  ['THE THROW',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,u=Math.min(1,k*1.6);glow(a,W*.5,g-2,H*.4,.6,2.4,2);ground(a,g);const x1=F(W*.25+u*W*.25),x2=F(W*.3+u*W*.3),y=F(g-3-Math.abs(Math.sin(u*9.4))*H*.4*(1-u));die(a,x1,y,u<1?F(t*9)%6+1:3);die(a,x2,y-1+(u>=1?1:0),u<1?F(t*7)%6+1:5);
    L(a,x2+4,y,W-3,0,'A PAIR OF CARVED DICE','TWO DICE',nar)}],
  ['LUCK HAS RULES',(a,t,k,nar)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-2,H*.4,.8,2.4,2);ground(a,g);for(let x=-8;x<=8;x++)a.pt(cx+x,g-1,(x+8)%3?'▄':'▖',8);for(let i=0;i<3;i++){person(a,cx-11-i*3,g-1);person(a,cx+11+i*3,g-1)}
    L(a,cx,g-2,W-3,0,'WHO MOVES, WHO WINS · LUCK NOW HAS RULES','LUCK HAS RULES',nar)}]]
});
})();
