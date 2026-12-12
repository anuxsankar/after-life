/* After Life: animated boss art. Each boss draws itself into a 38x16 character grid every tick.
   Colours: 1 era colour (prominent), 2 dim era, 3 bright, 4+ small supporting colours. */
const BA_W=38,BA_H=16,BA_AX=1.6;
const bh=(a,b=0,c=0)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)};
function baSlope(dx,dy){const vx=Math.abs(dx),vy=Math.abs(dy*BA_AX);if(vy<vx*.45)return '-';if(vx<vy*.45)return '|';return (dx>0)===(dy>0)?'\\':'/'}
function baGrid(){const c=[],k=[];for(let y=0;y<BA_H;y++){c.push(Array(BA_W).fill(' '));k.push(Array(BA_W).fill(0))}
const g={c,k,
put(x,y,ch,kk=1){x=Math.round(x);y=Math.round(y);if(x>=0&&x<BA_W&&y>=0&&y<BA_H){c[y][x]=ch;k[y][x]=kk}},
at(x,y){x=Math.round(x);y=Math.round(y);return x>=0&&x<BA_W&&y>=0&&y<BA_H?c[y][x]:''},
txt(x,y,s,kk=1){for(let i=0;i<s.length;i++)if(s[i]!==' ')g.put(x+i,y,s[i],kk)},
/* sprite: spaces between a row's first and last mark are opaque; m = optional colour rows (digits) */
spr(x,y,rows,kk=1,m){rows.forEach((r,j)=>{const a=r.search(/\S/);if(a<0)return;const b=r.length-1-r.split('').reverse().join('').search(/\S/);for(let i=a;i<=b;i++){const q=m&&m[j]&&m[j][i];g.put(x+i,y+j,r[i],q&&q!==' '?+q:kk)}})},
ring(cx,cy,r,f,kk=1,a0=0,a1=6.2832){const n=Math.max(8,Math.ceil(r*BA_AX*7));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;const x=cx+Math.cos(a)*r*BA_AX,y=cy+Math.sin(a)*r;const ch=typeof f=='function'?f(a,i):(f||baSlope(-Math.sin(a)*BA_AX,Math.cos(a)));if(ch)g.put(x,y,ch,typeof kk=='function'?kk(a,i):kk)}},
circ(cx,cy,r,kk=1,dot){const seen=new Set();const P=(x,y,ch)=>{x=Math.round(x);y=Math.round(y);const q=x+','+y;if(seen.has(q))return;seen.add(q);g.put(x,y,dot?(dot===true?'.':dot(x,y)):ch,kk)};for(let y=Math.ceil(cy-r);y<=Math.floor(cy+r);y++){const v=(y-cy)/r,dx=Math.sqrt(Math.max(0,1-v*v))*r*BA_AX;const ch=Math.abs(v)>.92?'_':Math.abs(v)<.4?'|':(v<0?'/':'\\');P(cx-dx,y,Math.abs(v)<.4?'|':v<0?'/':'\\');P(cx+dx,y,Math.abs(v)<.4?'|':v<0?'\\':'/')}for(let x=Math.ceil(cx-r*BA_AX*.75);x<=cx+r*BA_AX*.75;x++){const u=(x-cx)/(r*BA_AX),dy=Math.sqrt(Math.max(0,1-u*u))*r;P(x,cy-dy-.5,'_');P(x,cy+dy,'-')}},
line(x0,y0,x1,y1,ch,kk=1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0)*BA_AX,1)*1.5;const s=ch||baSlope(x1-x0,y1-y0);for(let i=0;i<=n;i++){const u=i/n;g.put(x0+(x1-x0)*u,y0+(y1-y0)*u,typeof s=='function'?s(u,i):s,typeof kk=='function'?kk(u,i):kk)}}};
return g}
function baStars(g,t,n,seed,kd,kb,fade){for(let i=0;i<n;i++){const x=bh(i,seed)*BA_W,y=bh(i,seed,1)*BA_H;if(fade&&fade(x,y))continue;const w=bh(i,Math.floor(t/3+i));g.put(x,y,w>.93?'*':w>.75?'+':'.',w>.75?kb:kd)}}

const BOSSART={
/* Toba: the eruption column grows into an ash cloud that swallows the sky; ash falls on a small band of people and their fire */
toba:{pal:[,'#ff8a1f','#6b4020','#ffe0a8','#8c877e','#d9d4c7'],draw(g,t){
 const cyc=t%180,sp=Math.min(1,cyc/100);
 for(let i=0;i<70;i++){const x=bh(i,1)*BA_W;if(Math.abs(x-19)>3+sp*17)continue;const y=(bh(i,2)*BA_H+t*(.12+bh(i,3)*.2))%BA_H;if(y<2)continue;g.put(x+Math.sin(t*.1+i)*.8,y,".,'`"[i%4],bh(i,4)>.8?5:4)}
 for(let x=0;x<BA_W;x++)g.put(x,15,bh(x,9)>.8?'.':'_',2);
 for(let y=8;y<=15;y++){const l=16-(y-8)*1.3,r=21+(y-8)*1.3;for(let x=Math.ceil(l)+1;x<r;x++)g.put(x,y,bh(x,y)>.82?'.':' ',2);g.put(l,y,'/',1);g.put(r,y,'\\',1)}
 for(let y=9;y<=15;y++){const f=(y-t*.6)%5;const a=f<0?f+5:f;g.put(17.5-(y-8)*.55,y,a<1.5?'!':a<3?':':'.',a<1.5?3:1);g.put(19.8+(y-8)*.5,y,(a+2)%5<1.5?'!':':',(a+2)%5<1.5?3:1)}
 for(let x=17;x<=20;x++)g.put(x,8,'~^~^'[(x+t)%4],bh(x,t)>.5?3:1);
 for(let y=2;y<=7;y++){const w=1.2+(7-y)*.55+Math.sin(t*.3+y)*.4;for(let x=Math.round(18.5-w);x<=Math.round(18.5+w);x++){const r=bh(x,y,Math.floor(t/2));g.put(x,y,'()@%&*o'[Math.floor(r*7)],y>5?(r>.5?3:1):r>.7?1:4)}}
 const e=4+sp*15;for(let y=0;y<=2;y++){const ew=e*(1-(2-y)*.12)*(y===0?.85:1);for(let x=Math.round(19-ew);x<=Math.round(19+ew);x++){const r=bh(x,y,Math.floor(t/3));g.put(x,y,y===2&&r>.5?'~':'()_o~('[Math.floor(r*6)],r>.93?1:4)}}
 if(bh(Math.floor(t/4),9)<.3){let x=6+Math.floor(bh(Math.floor(t/4),8)*26);for(let y=1;y<5;y++){g.put(x,y,y%2?'/':'\\',3);x+=y%2?-1:1}}
 g.txt(0,13,' o  o',5);g.txt(0,14,'/|\\/|\\',5);const f=Math.floor(t/2)%3;g.put(7,14,'^*^'[f],f===1?3:1);g.put(7,13,bh(t,5)>.5?"'":'.',2);
 g.txt(32,11,'\\|/',4);g.txt(33,12,'|',4);g.txt(33,13,'|',4);g.txt(32,14,'/|\\',4)}},

/* Black Death: a plague doctor's mask; the glass eyes catch the light, fleas hop, rats run, sick air drifts */
plague:{pal:[,'#c9a2ff','#5f4d80','#f4ecff','#b8c46a','#9a8a78'],draw(g,t){
 for(let i=0;i<14;i++){const y=8+(i%7),x=((i*11+t*(.25+.1*(i%3)))%46)-4;if(x>8&&x<31)continue;g.put(x,y,'~',i%3?4:2)}
 g.spr(14,0,['.----------.','|          |','|          |']);g.put(15,2,'_',2);for(let x=16;x<24;x++)g.put(x,2,'_',2);
 g.txt(7,3,'_______|__________|_______');g.txt(6,4,"'"+'-'.repeat(26)+"'");
 for(let y=5;y<=7;y++){g.put(12,y,'|');g.put(27,y,'|');for(let x=13;x<27;x++)g.put(x,y,' ')}
 for(let y=8;y<=14;y++){const l=12-(y-7)*1.1,r=27+(y-7)*1.1;g.put(l,y,'/');g.put(r,y,'\\');for(let x=Math.ceil(l)+1;x<Math.floor(r);x++)g.put(x,y,(x===Math.round(l+3)||x===Math.round(r-3))&&y>9?'|':' ',2)}
 for(let y=8;y<=13;y++){const l=14+(y-8)*.95,r=25-(y-8)*.95;if(y===13){g.put(19,y,'\\');g.put(20,y,'/');break}g.put(l,y,'\\');g.put(r,y,'/');for(let x=Math.ceil(l)+1;x<Math.floor(r);x++)g.put(x,y,' ');if(y>8)g.put(19.5,y,':',2)}
 g.txt(15,5,'.-.    .-.',2);g.txt(15,7,"'-'    '-'",2);g.txt(14,6,'(   )  (   )',1);
 const gl=t%26,bl=t%90>86;const eye=bl?'-':gl<2?'@':gl<4?'0':'O';g.put(16,6,eye,gl<4?3:1);g.put(23,6,eye,gl<4?3:1);
 if(gl<2){g.put(17,5,'*',3);g.put(24,5,'*',3)}
 for(let i=0;i<6;i++){const p=(t*.18+i*1.7)%6,bx=[5,9,30,34,3,36][i],by=[2,1,1,2,6,6][i];const h=Math.sin(p/6*Math.PI)*2.2;g.put(bx+p*.6*(i%2?-1:1),by+1.5-h,p<5?'.':',',4)}
 for(let i=0;i<3;i++){const x=((t*.45+i*15)%50)-6;g.txt(Math.round(x),15,i===1?"~=o'>":"~~o'>",5);g.put(Math.round(x)+3,15,"'",3)}}},

/* Arkhipov: a submarine pinned in the deep; depth charges sink and burst, its lights flicker as the air runs out */
arkhipov:{pal:[,'#8fd0ff','#2c5268','#eaf8ff','#ffb347','#1f3a4c'],draw(g,t){
 for(let x=0;x<BA_W;x++)g.put(x,1,(x+Math.floor(t/2))%5<2?'~':'-',2);
 const sx=Math.round(((t*.12)%(BA_W+12))-10);g.txt(sx,0,'_|^|___',1);g.txt(sx-1,1,'\\_______/',1);
 g.ring(sx+3,1,(t%24)*.55,(a)=>a>0.3&&a<2.8?'.':'',5);
 let shake=0;
 for(let i=0;i<3;i++){const p=(t+i*19)%57,x=10+i*8;if(p<30){g.put(x+Math.sin(p*.5)*.6,2+p*.24,'o',p%4<2?4:2)}else if(p<40){const r=(p-30)*.45;g.ring(x,9.4,r,(a,j)=>j%2?'*':'.',p<34?3:4);if(p<33)shake=1}}
 for(let i=0;i<7;i++){const u=(t*.25+i*5)%10;g.put(7+i*4+Math.sin(t*.2+i),9-u,u<3?'o':'.',u<3?3:2)}
 const o=shake?(t%2?1:-1):0;
 g.txt(15+o,9,'_|=|_',1);g.txt(4+o,10,'.__________/     \\___________.',1);
 g.txt(3+o,11,'(',1);g.txt(34+o,11,')>=',1);for(let x=4;x<34;x++)g.put(x+o,11,(x-6)%4===0?' ':'_',1);
 for(let i=0;i<7;i++){const x=6+i*4+o,on=bh(i,Math.floor(t/3))>(.25+.2*Math.sin(t*.05));g.put(x,11,on?'o':'.',on?4:2)}
 g.txt(5+o,12,"'"+'-'.repeat(28)+"'",2);
 for(let x=0;x<BA_W;x++)g.put(x,15,'_/\\__.__'[(x*3)%8],5);
 for(let i=0;i<5;i++){const x=2+i*8;g.put(x,14,Math.floor(t/4+i)%2?'(':')',2);g.put(x,13,Math.floor(t/4+i+1)%2?'(':')',2)}}},

/* Petrov: the early-warning screen at night; the sweep goes round and five dots appear one by one */
petrov:{pal:[,'#8fd0ff','#2c5268','#eaf8ff','#ffb347','#4f7a90'],draw(g,t){
 const cx=19,cy=7,R=6.6;
 for(let y=0;y<14;y++){g.txt(0,y,String(Math.floor(bh(y,Math.floor(t/2))*9000+1000)).slice(0,4),bh(y,t)>.9?1:2)}
 for(let y=1;y<14;y++){const v=Math.floor(bh(y,Math.floor(t/5),3)*5);g.txt(32,y,('|'.repeat(v)+'.....').slice(0,5),y%3?2:5)}
 g.circ(cx,cy,R,1);g.circ(cx,cy,R*.5,2,true);
 for(let x=cx-10;x<=cx+10;x+=2)g.put(x,cy,'.',2);for(let y=cy-6;y<=cy+6;y++)g.put(cx,y,y===cy?'+':':',2);
 const sweep=t*.22,cyc=Math.floor(sweep/6.2832);
 for(let d=0;d<2;d++){const a=sweep-d*.3;for(let r=1;r<R;r+=.5)g.put(cx+Math.cos(a)*r*BA_AX,cy+Math.sin(a)*r,baSlope(Math.cos(a),Math.sin(a)),d?(d===1?1:2):3)}
 const n=cyc%8;const B=[[-6,-3],[-8,-1.5],[-4,-4.5],[-9,1],[-5.5,-2]];
 for(let i=0;i<5&&i<n;i++){const[x,y]=B[i];const a=Math.atan2(y,x/BA_AX);const hit=Math.abs(((sweep-a)%6.2832+6.2832)%6.2832)<.7;g.put(cx+x,cy+y,hit?'@':'o',hit?3:4)}
 if(n>=5){g.txt(5,15,Math.floor(t/3)%2?'LAUNCH':'',4);g.txt(13,15,'RELIABILITY: HIGHEST',Math.floor(t/3)%2?4:2)}
 else g.txt(5,15,'SCANNING '+'.'.repeat(t%4),2)}},

/* The last day: the prophet raises his arms before a clock at one minute to midnight; the followers bow over the cup */
lastday:{pal:[,'#8fd0ff','#2c5268','#f2fbff','#f1c27a','#b8c46a'],draw(g,t){
 const cx=19,cy=4;
 for(let i=0;i<11;i++){const a=3.4+((i/11*2.7+t*.008)%2.7);if(bh(i,Math.floor(t/5))<.25)continue;for(let r=5.4;r<6.6;r+=.5)g.put(cx+Math.cos(a)*r*BA_AX,cy+Math.sin(a)*r,baSlope(Math.cos(a),Math.sin(a)),4)}
 const s=t%60,mid=s>=56;
 for(let x=cx-7;x<=cx+7;x++)for(let y=0;y<=8;y++){const dx=(x-cx)/BA_AX,dy=y-cy;if(dx*dx+dy*dy<14)g.put(x,y,' ')}g.circ(cx,cy,3.7,mid?3:1);
 g.txt(18,0,'12',mid?3:1);g.txt(13,4,'9',2);g.txt(25,4,'3',2);
 g.put(cx,cy-1,'|',1);g.put(cx,cy-2,'|',1);g.put(cx,cy-3,'|',1);g.put(cx-1,cy-1,'\\',1);
 const a=s/60*6.2832-1.5708;g.line(cx,cy,cx+Math.cos(a)*3*BA_AX,cy+Math.sin(a)*3,null,3);g.put(cx,cy,'o',3);
 g.spr(14,5,['\\   ___   /',' \\ (   ) / ','  \\_\\_/_/  ','   |   |   ','   | ^ |   ','  /  |  \\  ',' /   |   \\ ','/____|____\\'],1);
 const bl=t%40>37;g.put(18,6,bl?'-':'o',3);g.put(20,6,bl?'-':'o',3);if(mid){g.put(18,6,'*',3);g.put(20,6,'*',3)}
 for(let x=0;x<BA_W;x++)g.put(x,15,'_',2);
 for(let i=0;i<10;i++){const x=i<5?1+i*3:23+(i-5)*3;const up=Math.sin(t*.25-i*.7)>0;if(up){g.put(x+1,13,'o',1);g.txt(x,14,'/_\\',2)}else g.txt(x,14,'_o\\',1)}
 g.txt(18,13,'\\'+'~-'[t%2]+'/',5);g.put(19,14,'|',5);g.txt(18,15,'_|_',5);if(t%6<3)g.put(19,12,'.',5)}},

/* The heat years: a huge sun, the crops wilt in a wave, the ground cracks, people walk away along the horizon */
heat:{pal:[,'#5ce0a0','#2c6a4d','#dcffe9','#ffb347','#8a6a4a','#ff8a1f','#d9d4c7','#7a4a24'],draw(g,t){
 const cx=26,cy=3.4,p=Math.sin(t*.15)*.5;
 for(let i=0;i<14;i++){const a=i/14*6.2832+t*.01;for(let r=3.4;r<4.6+p;r+=.5)g.put(cx+Math.cos(a)*r*BA_AX,cy+Math.sin(a)*r,baSlope(Math.cos(a),Math.sin(a)),i%2?6:4)}
 g.ring(cx,cy,2.5,null,4);for(let x=cx-4;x<=cx+4;x++)for(let y=1;y<=6;y++){const dx=(x-cx)/BA_AX,dy=y-cy;if(dx*dx+dy*dy<4.4)g.put(x,y,bh(x,y,Math.floor(t/3))>.6?':':'.',bh(x,y,Math.floor(t/3))>.9?3:4)}
 for(let y=6;y<=8;y++)for(let x=6;x<BA_W;x++)if(bh(x,y,Math.floor(t/2))<.18)g.put(x,y,'~',8);
 for(let y=1;y<=12;y++){g.put(1,y,'|',7);g.put(3,y,'|',7)}g.txt(1,0,'.-.',7);g.txt(1,13,'(@)',6);
 const L=12-((t%150)/150)*11;for(let y=Math.ceil(L);y<=12;y++)g.put(2,y,'#',6);g.txt(5,Math.max(1,Math.round(L)),Math.round(24+(12-L)*2.8)+'C',6);
 for(let i=0;i<6;i++){const x=Math.round(40-((t*.1+i*5)%46));if(x<8)continue;g.put(x,9,'o',7);g.txt(x,10,Math.floor(t/4+i)%2?'/\\':'|',7)}
 for(let x=7;x<BA_W;x+=2){const ph=((t*.08-x*.1)%5+5)%5,s=Math.floor(ph);g.put(x,11,'Yy/,.'[s],s<2?1:s<3?2:5);g.put(x,12,s<3?'|':'.',s<2?1:2)}
 for(let y=13;y<=15;y++)for(let x=5;x<BA_W;x++){const r=bh(x,y,4);g.put(x,y,r>.85?'/':r>.7?'\\':r>.62?'V':r>.5?'.':'_',5)}}},

/* The first mind smarter than us: a huge eye opens, looks around, then stares at you as the city lights go out */
ai:{pal:[,'#ff7ad9','#6e3460','#ffe3f6','#f1c27a','#7a7873'],draw(g,t){
 const cx=19,cy=6,bt=t%80,open=bt<4?[.15,.5,.8,1][bt]:bt>76?[1,.6,.25,.05][bt-76]:1,hh=4.2*open;
 const st=t%150,lx=st<70?Math.round(Math.sin(t*.07)*5):0;
 for(let x=-16;x<=16;x++){const f=1-(x/16)**2;const yt=cy-hh*f,yb=cy+hh*f*.9;g.put(cx+x,yt,baSlope(1,hh*2*x/256),1);g.put(cx+x,yb,baSlope(1,-hh*1.8*x/256),1);if(x%4===0&&Math.abs(x)<14&&open>.5)g.put(cx+x+Math.sign(x),yt-1,x<0?'\\':x>0?'/':'|',2)
  const icx=cx+lx,ri=2.8;for(let y=Math.ceil(yt+.5);y<yb;y++){const X=cx+x,dx=(X-icx)/BA_AX,dy=y-cy,d=Math.sqrt(dx*dx+dy*dy);if(d<ri){const rp=st<70?1.1+.3*Math.sin(t*.2):.55+.15*Math.sin(t*.5);if(d<rp)g.put(X,y,' ');else if(d<rp+.6)g.put(X,y,dx<0?'(':')',3);else{const a=Math.atan2(dy,dx);g.put(X,y,bh(Math.floor(a*5+t*.4),Math.floor(d*2))>.5?'1':'0',d>ri-.7?1:(bh(X,y,t)>.7?3:2))}}else if(d<ri+.5)g.put(X,y,'.',2)}}
 const pw=[4,14,24,34];for(const x of pw){g.txt(x-1,11,'_|_',5);g.txt(x-1,12,'/|\\',5);g.txt(x-1,13,'/ \\',5)}
 for(let x=0;x<BA_W;x++){if(g.at(x,11)===' ')g.put(x,11,((x+t)%9)===0?'*':'-',((x+t)%9)===0?1:2)}
 const lv=(t%220)/220;for(let y=14;y<=15;y++)for(let x=0;x<BA_W;x++){const on=bh(x,y,2)>lv*1.1;g.put(x,y,(x%3===2)?' ':on?(bh(x,y)>.5?':':'.'):'.',on?4:2)}}},

/* Everyone uploaded: a person's mind pours, piece by piece, out of their head and into the servers */
upload:{pal:[,'#ff7ad9','#6e3460','#ffe3f6','#d9d4c7','#f1c27a'],draw(g,t){
 const P=(t%170)/110;
 const H=['    .------.','  .\'        \'.',' /            \\','|              |','|           @  |','|               \\','|               _>',' \\            /','  |         ==\\','  |          _/','   \\_      _|','      |    |','      |    |','   __/      \\__'];
 H.forEach((r,j)=>{const a=r.search(/\S/),b=r.length-1-r.split('').reverse().join('').search(/\S/);for(let i=a;i<=b;i++){const y=j+2,ch=r[i],q=(y-2)/14*.55+bh(i,y,7)*.45;const gone=P<1.25&&q<P;if(gone){if(q>P-.035)g.put(i,y,'#',3);else if(ch!==' ')g.put(i,y,ch==='@'?'.':ch,2)}else if(ch!==' ')g.put(i,y,ch==='@'?(t%40>37?'-':'@'):ch,ch==='@'?3:4);else if(i>a&&i<b&&j<12)g.put(i,y,bh(i,y,Math.floor(t/4))>.7?':':'.',2)}});
 if(P>.05&&P<1.2)for(let i=0;i<16;i++){const u=(i/16+t*.018)%1;const x=(1-u)**2*9+2*(1-u)*u*18+u*u*29,y=(1-u)**2*2+2*(1-u)*u*-4+u*u*3;g.put(x,y+.5,"01:.'"[(i+Math.floor(t/2))%5],i%3?1:3)}
 g.txt(24,3,'.-----------.',1);for(let j=0;j<5;j++){const y=4+j*2;g.txt(24,y,'|[:::]',1);for(let i=0;i<4;i++){const on=bh(j,i,Math.floor(t/2))>.45;g.put(31+i,y,on?'o':'.',on?(i%2?5:1):2)}g.put(36,y,'|',1);g.txt(24,y+1,'|-----------|',2)}
 const f=Math.min(10,Math.max(0,Math.round(P*10)));g.txt(24,14,'|['+'#'.repeat(f)+' '.repeat(10-f)+']',1);g.put(36,14,'|',1);g.txt(24,15,"'-----------'",1)}},

/* Leaving Earth: the ark climbs off the planet into the dark; further out one ship in the fleet breaks apart */
leave:{pal:[,'#cfd8ff','#4a5170','#ffffff','#ff8a1f','#6fb3ff','#ffd28a'],draw(g,t){
 baStars(g,t,34,3,2,1);
 for(let x=0;x<BA_W;x++){const y=15-2.6*(1-((x-19)/24)**2);g.put(x,y,baSlope(1,-2.6*2*(x-19)/576*-1),5);for(let yy=Math.ceil(y+.5);yy<BA_H;yy++)g.put(x,yy,bh(x,yy)>.75?'~':' ',bh(x,yy)>.75?5:2);g.put(x,y-1,g.at(x,y-1)===' '?(bh(x,9)>.6?'.':' '):g.at(x,y-1),2)}
 const c=t%140,ry=Math.round(8-c*.085),x=8;
 for(let y=ry+7;y<13;y++)g.put(x+3+Math.sin(y+t*.3)*.7,y,bh(y,Math.floor(t/3))>.5?'(':')',2);
 g.spr(x,ry,['  /\\  ',' /  \\ ',' |()| ',' |  | ','/|__|\\']);g.put(x+3,ry+2,')',3);g.put(x+2,ry+2,'(',3);
 for(let j=0;j<2;j++)for(let i=1;i<5;i++)g.put(x+i,ry+5+j,j&&(i===1||i===4)?' ':"\\|/VW'"[Math.floor(bh(i,j,t)*6)],bh(i,j,t+1)>.5?6:4);
 for(let i=0;i<4;i++){const u=(i/4+t*.004)%1,sx=21+u*16,sy=11-u*11;if(i===2&&u>.48&&u<.6){const k=(u-.48)/.12;g.ring(sx,sy,k*1.6,(a,j)=>j%2?'*':"'",k<.4?3:4)}else if(!(i===2&&u>=.6))g.put(sx,sy,'^',3),g.put(sx-1,sy+1,'.',2)}}},

/* The last war: a battle station fires on the planet below while two fleets trade fire */
lastwar:{pal:[,'#cfd8ff','#4a5170','#ffffff','#ffb347','#6fb3ff','#ff7a45'],draw(g,t){
 baStars(g,t,24,7,2,1,(x,y)=>y>9);
 const c=t%64,ix=17+(Math.floor(t/64)%4)*4;
 for(let x=0;x<BA_W;x++){const y=15-3.6*(1-((x-22)/22)**2);g.put(x,y,baSlope(1,7.2*(x-22)/484),5);if(y+1<BA_H){const lit=Math.abs(x-ix)>(c>30?4:0)&&bh(x,5)>.35;g.put(x,y+1,lit?':':'.',lit?4:2)}}
 g.spr(0,1,['  .-=-.  ','=(     )=',"  '-=-'  "]);g.put(4,2,c<20?(t%2?'@':'o'):'@',c<20?(t%2?3:4):4);
 if(c>=20&&c<32)g.line(6,3.6,ix,15-3.6*(1-((ix-22)/22)**2)-.5,(u,i)=>bh(i,t)>.3?'\\':'*',(u,i)=>bh(i,t,2)>.5?3:4);
 if(c>=26&&c<44){const r=(c-26)*.22,iy=15-3.6*(1-((ix-22)/22)**2)-.5;g.ring(ix,iy,r,(a,j)=>Math.sin(a)<.2?(j%2?'*':'o'):'',c<34?3:6,3.4,6.0)}
 const o=Math.round(Math.sin(t*.06)*2);
 for(let j=0;j<3;j++){g.txt(12+o-j*2,5+j*2,'=>',1);g.txt(28-o+j*2,5+j*2,'<=',1)}
 for(let j=0;j<3;j++){const y=5+j*2,a=14+o-j*2,b=27-o+j*2;const p=(t*1.5+j*7)%(b-a);if(bh(j,Math.floor(t/6))>.4)g.txt(Math.round(a+p),y,'--',3);if(bh(j,Math.floor(t/5),1)>.85){g.put(b,y-1,'*',6)}}}},

/* The signal: something vast turns at the edge of the sky; waves reach a lonely dish; the noise briefly makes words */
signal:{pal:[,'#b4f06a','#4c6b2c','#f3ffe0','#cfd8ff','#7a7873'],draw(g,t){
 const pulse=t%40<4;
 baStars(g,t,30,11,pulse?2:2,pulse?2:4,(x,y)=>((x-29)/BA_AX)**2+(y-4)**2<22);
 g.line(21,7,7,9,(u,i)=>{const p=(u*12-t*.25)%1;return (p+1)%1<.15?'*':i%3?'':'.'},(u,i)=>{const p=(u*12-t*.25)%1;return (p+1)%1<.15?3:2});
 g.circ(29,4,4.4,2,(x,y)=>(x+y+Math.floor(t/2))%3?'.':':');g.circ(29,4,3.1,1);g.circ(29,4,1.7,3,(x,y)=>(x*7+y+Math.floor(t/3))%4?'.':'o');g.put(29,4,pulse?'@':'O',pulse?3:1);
 
 g.txt(0,11,'\\_      _/',5);g.txt(2,12,'\\____/',5);g.txt(4,13,'||',5);g.txt(4,14,'||',5);g.txt(1,15,'__/__\\__',5);g.put(5,9,'o',pulse?3:1);for(let y=10;y<11;y++)g.put(5,y,'|',5);
 const msg='WE HEARD YOU',m=t%110,N='#%&?<>{}[]/\\=+*~^';const x0=13,len=22;
 g.put(x0-2,13,'>',2);for(let i=0;i<len;i++){const ci=i-5;const res=m>70&&m<104&&ci>=0&&ci<msg.length&&(m-70)>ci*2;g.put(x0+i,13,res?msg[ci]:N[Math.floor(bh(i,t)*N.length)],res?3:(bh(i,t,1)>.8?1:2))}
 for(let x=11;x<BA_W;x++)g.put(x,15,bh(x,2)>.7?',':'_',2)}}
};

function baRender(id,t,glitch){const B=BOSSART[id];const g=baGrid();B.draw(g,t);
 if(glitch){for(let i=0;i<3;i++){const y=Math.floor(bh(t,i,id.length)*BA_H),s=bh(t,i,5)>.5?2:-2;const c=g.c[y].slice(),k=g.k[y].slice();for(let x=0;x<BA_W;x++){g.c[y][x]=c[(x-s+BA_W)%BA_W];g.k[y][x]=k[(x-s+BA_W)%BA_W]}}for(let i=0;i<8;i++)g.put(bh(t,i,1)*BA_W,bh(t,i,2)*BA_H,'#%/\\|=<>'[i],3)}
 const esc=s=>s==='&'?'&amp;':s==='<'?'&lt;':s==='>'?'&gt;':s;let h='';
 for(let y=0;y<BA_H;y++){let cur=-1,run='';for(let x=0;x<BA_W;x++){const k=g.c[y][x]===' '?cur:g.k[y][x];if(k!==cur){if(run)h+=cur>0?`<span style="color:${B.pal[cur]}">${run}</span>`:run;run='';cur=k}run+=esc(g.c[y][x])}if(run)h+=cur>0?`<span style="color:${B.pal[cur]}">${run}</span>`:run;h+='\n'}
 return h}
/* new fights borrow the art closest to them until they get their own */
const BA_ALIAS={mirror:'lastwar',seen:'signal',boil:'heat',dimming:'ai',swarmbreak:'signal'};
const baId=id=>BOSSART[id]?id:BA_ALIAS[id]&&BOSSART[BA_ALIAS[id]]?BA_ALIAS[id]:null;
