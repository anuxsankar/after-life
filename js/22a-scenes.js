/* After Life: the welcome scenes. Six ground-level views of one last evening on Earth: a river valley, a small town,
   mountains over a lake, a herd crossing the grassland, a beach at sunset, a forest at dusk.
   Big masses (sky glow, hills, sea, snow) are shaded with letters of different weight; the things you look at
   (houses, animals, trees, boats) are line drawings cut out of that texture as silhouettes.
   Every scene is laid out from the screen size, so a phone gets its own composition, and seeded, so worlds differ.
   js/22-intro.js shows them, then tilts the camera up to the sky where the world ends.
   ctx: {P(x,y,c,k), clear(x,y), get(x,y), W, H, hz, top, pan, alarm, t, mode}
   hz = horizon row, top = first row below the title, pan = rows the camera has moved up (nearer things move more),
   alarm 0..1 = signs that something is wrong, mode = how it will end (0 rock, 1 sun, 2 dark, 3 apart). */
(function(){
const R=Math.round,TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(a,b,c){let h=(a*374761393+b*668265263+c*2147483647)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function wsum(r,n,f0,f1){const w=[];let tot=0;for(let i=0;i<n;i++){const a=1/Math.pow(i+1,.9);tot+=a;w.push([f0*Math.pow(f1/f0,n>1?i/(n-1):0),r()*TAU,a])}return x=>{let s=0;for(const [f,p,a] of w)s+=Math.sin(x*f+p)*a;return s/tot}}

let S=null;
const D={sky:.3,far:.7,mid:.85,near:1};
function put(x,y,c,k,d=1){S.P(x,y+S.pan*d,c,k)}
function puts(x,y,s,k,d=1,solid=true){x=R(x);y=R(y);for(let i=0;i<s.length;i++){const c=s[i];if(c==='`')continue;if(c===' '){if(solid)put(x+i,y,' ','',d);continue}put(x+i,y,c,k,d)}}
/* rows of text; keys (same shape) colour single letters; '`' = see-through */
function sprite(x,y,rows,k,d=1,keys){x=R(x);y=R(y);rows.forEach((r,i)=>{const kr=keys&&keys[i]||'';for(let j=0;j<r.length;j++){const c=r[j];if(c==='`')continue;if(c===' '){put(x+j,y+i,' ','',d);continue}const kk=kr[j];put(x+j,y+i,c,kk&&kk!==' '?kk:k,d)}})}
const flip=rows=>{const w=Math.max(...rows.map(r=>r.length));return rows.map(r=>r.padEnd(w,'`').split('').reverse().map(c=>({'/':'\\','\\':'/','(':')',')':'(','<':'>','>':'<','[':']',']':'[','{':'}','}':'{',"'":"'"}[c]||c)).join(''))};
function skyPut(x,y,c,k){const sy=y+S.pan*D.sky;if(!S.clear(x,sy))return;S.P(x,sy,c,k)}
const low=d=>Math.ceil(S.H-S.pan*d)+1;
const skyTop=()=>-Math.ceil(S.H*.3);

/* ---------- sky ---------- */
function makeSky(r,o={}){const W=S.W,H=S.H;
  return{stars:Array.from({length:Math.floor(W*H*1.2/(o.dense||30))},()=>[r()*W,skyTop()+r()*(S.hz-skyTop()),r()*TAU,r()]),
    clouds:Array.from({length:o.clouds??3},()=>({x:r()*W,y:S.top+r()*(S.hz-S.top)*.55,len:12+R(r()*W*.22),sp:.25+r()*.5,ph:r()*9})),
    birds:Array.from({length:o.birds??7},()=>({x:r()*W,y:S.top+(S.hz-S.top)*(.15+r()*.45),ph:r()*TAU,dx:(r()-.5)*5,dy:.4+r()*2}))}}
/* the glow of a low sun (or the last light): strata of letters that thicken towards the horizon and the sun */
function glow(L,t,o){const W=S.W,hz=S.hz,a=S.alarm,m=S.mode;const sx=o.sx??W/2,pw=o.power??1,reach=o.reach??.45;
  let red=m===1?a:0,dark=m===2?a:0;
  for(let y=skyTop();y<hz;y++){const up=(hz-y)/(hz-S.top+4);for(let x=0;x<W;x++){
    const near=Math.exp(-(((x-sx)/(W*(o.wide||.35)))**2)),v=pw*Math.exp(-up/reach)*(.45+.55*near)*(1-dark*.9);
    const h=hash(x,y,17),j=v+(h-.5)*.18;let c=' ',k='d';
    if(j>.8)c=y%2?'=':'-';else if(j>.62)c=(x+y)%3?'-':'~';else if(j>.46)c=hash(x,y,3)<.6?'-':'.';else if(j>.3)c=hash(x,y,4)<.45?'.':' ';else if(j>.2)c=hash(x,y,5)<.18?'.':' ';
    if(c!==' '){k=j>.7?(red>.3?'r':'a'):j>.42?'e':'d';skyPut(x,y,c,k)}}}
  /* stars where the sky is dark enough */
  const vis=o.stars??.5;
  for(const [x,y,ph,b] of L.sky.stars){if(b>vis)continue;if(m===2&&hash(R(x),R(y),3)<a*1.15)continue;const up=(hz-y)/(hz-S.top+4);if(pw*Math.exp(-up/reach)>.28)continue;
    const f=Math.sin(t*(.6+b)+ph*3);if(f<-.3)continue;skyPut(x,y,f>.93?'*':f>.6&&b<.12?'+':'.',f>.93?'i':b<.18?'g':'d')}}
function clouds(L,t,lx){for(const c of L.sky.clouds){const span=S.W+c.len*2,x0=((c.x+t*c.sp)%span+span)%span-c.len;
  for(let i=0;i<c.len;i++){const u=i/c.len,th=Math.sin(u*Math.PI),xx=R(x0+i);const lit=lx==null?0:Math.max(0,1-Math.abs(xx-lx)/(S.W*.5));
    if(th>.12)skyPut(xx,c.y,hash(xx,c.y|0,7)<.6?'-':'~',lit>.45?'a':lit>.15?'e':'g');
    if(th>.5&&hash(xx,c.y|0,8)<.7)skyPut(xx+R(Math.sin(c.ph)*2),c.y-1,hash(xx,1,c.ph|0)<.5?'.':'-',lit>.4?'e':'d');
    if(th>.35&&hash(xx,c.y|0,9)<.8)skyPut(xx-2,c.y+1,'_',lit>.25?'a':'d')}}}
/* birds glide in a loose flock; when something is wrong they scatter, fast */
function birds(L,t){const a=S.alarm;for(const b of L.sky.birds){const sp=1.3+a*16,span=S.W+20;let x=((b.x+t*sp+b.dx*a*t*4)%span+span)%span-10,y=b.y+Math.sin(t*.6+b.ph)*1.2-a*a*t*b.dy;
  const fl=Math.floor(t*(3+a*6)+b.ph*3)%4;skyPut(x,y,fl===0?'v':fl===2?'^':'-',a>.3?'i':'g')}}
/* a low sun: a disc of heavy letters, striped below the middle, cut off by the horizon */
function sun(cx,cy,Rc,t,o={}){const rr=Rc*.5,a=S.alarm;const g=S.mode===1?1+a*.3:1,Rg=Rc*g,rg=rr*g,k=o.k||'a';
  for(let y=Math.floor(cy-rg-1);y<=Math.ceil(cy+rg);y++){if(o.cut!=null&&y>=o.cut)break;for(let x=Math.floor(cx-Rg-1);x<=Math.ceil(cx+Rg+1);x++){const dx=(x-cx)/Rg,dy=(y-cy)/rg,q=dx*dx+dy*dy;if(q>1)continue;
    const gap=dy>.1&&(Math.floor(y-cy)%2===1);skyPut(x,y,gap?'-':q>.8?'o':q>.45?'@':'#',S.mode===1&&a>.4?'r':gap?'e':k)}}}
const MOON=[['  .-""-.  ',' /    .:\\ ','|     .::|',' \\    .:/ ',"  '-..-'  "],[' .-"-. ','/   .:\\','\\   .:/'," '---' "]];
function moon(x,y,Rm){const m=MOON[Rm>2?0:1];m.forEach((r,i)=>{for(let j=0;j<r.length;j++){const c=r[j];skyPut(x-5+j,y-2+i,c,c===' '?'':c===':'?'b':c==='.'&&i&&j>2&&j<r.length-2?'e':'b')}})}
function smoke(x,y,t,ph,d=1){const a=S.alarm;for(let i=0;i<7;i++){const u=(t*.35+ph+i/7)%1,yy=y-u*8,xx=x+Math.sin(u*5+ph)*1.3+u*u*(4+a*14);put(xx,yy,u<.35?'(':u<.7?'~':'.',S.mode===1&&a>.5?'r':'d',d)}}
/* a ridge: h[x] rows above base. Steep parts are joined so the outline never breaks. fill(x,y,dd) shades below */
function ridge(h,base,d,ek,fill){const W=S.W,b=low(d);
  for(let x=0;x<W;x++){const top=R(base-h[x]),hl=h[x-1]??h[x],hr=h[x+1]??h[x],s=hr-hl;const c=Math.abs(s)<.6?'_':s>0?'/':'\\';
    for(let y=top+1;y<=b;y++){const f=fill?fill(x,y,y-top,s):null;if(f&&f[0]!==' ')put(x,y,f[0],f[1],d);else put(x,y,' ','',d)}
    const nb=Math.max(R(base-hl),R(base-hr));for(let y=top+1;y<nb;y++)put(x,y,Math.abs(s)>3?'|':c,ek,d);
    put(x,top,c,typeof ek==='function'?ek(x,s):ek,d)}}
function grassTufts(y,x0,x1,t,k='g',k2='e'){const a=S.alarm;for(let x=x0;x<x1;x++){if(hash(x,y,21)>.55)continue;const w=Math.sin(x*.25-t*(1.4+a*5)+y)+a*1.4,n=1+R(hash(x,y,22)*2);for(let i=0;i<n;i++)put(x+(w>.4&&i?1:w<-.4&&i?-1:0),y-i,i===n-1?(w>.4?'/':w<-.4?'\\':'|'):'|',i===n-1&&hash(x,y,23)<.3?k2:k)}}
/* a line through points, each letter chosen by the line's direction */
function stroke(pts,k,d=1){for(let i=0;i<pts.length;i++){const [x,y]=pts[i],[nx,ny]=pts[Math.min(pts.length-1,i+1)],[px,py]=pts[Math.max(0,i-1)];const dx=nx-px,dy=ny-py;const a=Math.abs(dy)/(Math.abs(dx)*.5+1e-6);
  put(x,y,a<.45?(dy>0?'_':'-'):a>2.4?'|':(dx>0)===(dy>0)?'\\':'/',typeof k==='function'?k(i/pts.length):k,d)}}

/* ---------- the scenes ---------- */
const SC={};

/* A RIVER VALLEY: layers of hills fading into the evening haze, a bright river winding to you, a farm on the bank */
SC.valley={name:'A RIVER VALLEY',fact:L=>['FIELDS',L.fields],pal:{a:'#e9d24a',b:'#f4f1ea',e:'#857a3a'},
build(r){const W=S.W,H=S.H,hz=S.hz,av=hz-S.top;const L={sky:makeSky(r,{clouds:3,birds:6})};
  L.layers=[0,1,2,3].map(i=>{const f=wsum(r,4,.02+i*.012,.14+i*.05),amp=av*(.5-i*.1);const base=hz+i*1.2;return{base,d:D.far+i*.07,h:Array.from({length:W},(_,x)=>Math.max(1,amp*(.55+.45*f(x))*(i===0?1:.9)*(.6+.4*Math.abs(Math.sin(x/W*Math.PI*(1+i*.3)+i)))))}});
  L.sun=[W*(.18+r()*.14),hz-av*.32];L.vx=R(W*(.45+r()*.1));L.rph=r()*TAU;L.house=R(W*(.62+r()*.14));L.fields=R(40+r()*80);
  L.trees=Array.from({length:Math.max(3,R(W/34))},()=>[r(),r(),r()]);return L},
draw(L,t){const W=S.W,H=S.H,hz=S.hz,a=S.alarm,av=hz-S.top;
  glow(L,t,{sx:L.sun[0],power:1.05,reach:.42,stars:.25});clouds(L,t,L.sun[0]);
  sun(L.sun[0],L.sun[1],Math.max(4,Math.min(W*.04,av*.5)),t);birds(L,t);
  /* hills: far ones pale and hazy, near ones darker; rims catch the light on the sun's side */
  const ink=[['.','e'],[':','e'],['.','d'],[':','d']];
  L.layers.forEach((ly,i)=>ridge(ly.h,ly.base,ly.d,(x,s)=>Math.abs(x-L.sun[0])<W*.3&&s<.5&&i<3?'a':i<2?'e':'g',(x,y,dd,s)=>{if(dd===1&&i<3&&Math.abs(x-L.sun[0])<W*.25)return['-','e'];const h=hash(x,y,30+i);return h<(i===0?.16:.22)?ink[i]:null}));
  /* the valley floor: furrowed fields in perspective */
  const base=R(hz+5);for(let y=base;y<=low(1);y++){const dep=(y-base)/(H-base),band=Math.floor(Math.log2(2+(y-base)*1.5));
    for(let x=0;x<W;x++){const lane=Math.floor((x-L.vx)/(4+dep*W*.12)),ty=(lane*5+band*3+64)%5,h=hash(x,y,31);
      const c=ty===0?(h<.55?'-':' '):ty===1?(h<.3?',':' '):ty===2?(h<.12?'.':' '):ty===3?((x%4===0&&h<.6)?"'":' '):' ';
      if(c!==' ')put(x,y,c,ty===0&&dep<.5?'e':'d')}}
  /* the river: a ribbon of reflected light */
  const rx=dep=>L.vx+Math.sin(dep*4.5+L.rph)*W*.16*Math.sqrt(dep)+Math.sin(dep*12+L.rph)*1.5;
  for(let y=R(hz+1);y<=low(1);y++){const dep=Math.max(0,(y-hz)/(H-hz)),cx=rx(dep),w=.6+dep*W*.07;
    for(let x=R(cx-w);x<=R(cx+w);x++){const edge=Math.abs(x-cx)>w-.8;const f=hash(x,y,Math.floor(t*2.5+x*.2));
      put(x,y,edge?(x<cx?'(':')'):f<.45?'~':f<.7?'=':'-',edge?'g':f<.5?'a':f<.8?'b':'e')}}
  /* trees along the banks, the farmhouse with its lit windows and smoke */
  for(const [u,v,s] of L.trees){const dep=.08+v*.5,y=R(hz+2+dep*(H-hz)),side=u<.5?-1:1,x=R(rx(dep)+side*(4+dep*W*.08+u*W*.15));if(y>low(1)-1)continue;
    if(s>.55)sprite(x-3,y-3,[' .oOo. ','(oO@Oo)','`(oOo)`','  `|`'],'g',1,['','  e   ','','']);else sprite(x-2,y-2,['.oOo.','(oOo)',' `|`'],'g',1)}
  const hx=L.house,hy=R(hz+3+(H-hz)*.12);
  sprite(hx,hy,['     _||____','    /\\      \\','   /  \\______\\','   |  |  ##  |','   |##| ____ |','___|__|_|__|_|___'],'i',1,['','','','         aa','    aa','']);smoke(hx+7,hy-1,t,.2);
  for(let x=hx-8;x<hx+26;x+=3){if(x<0||x>=W)continue;put(x,hy+6,'+','g');put(x+1,hy+6,'-','d');put(x+2,hy+6,'-','d')}
  grassTufts(low(1),0,R(W*.28),t);grassTufts(low(1),R(W*.75),W,t);}};

/* A SMALL TOWN: rooftops against the last light, a clock tower, warm windows going on and off, lamps, a car */
SC.town={name:'A SMALL TOWN',fact:L=>['WINDOWS LIT',L.lit],pal:{a:'#f1c27a',b:'#cfd8ff',e:'#7a6440'},
build(r){const W=S.W,H=S.H,hz=S.hz,av=hz-S.top;const L={sky:makeSky(r,{clouds:2,birds:5,dense:18})};const f1=wsum(r,3,.04,.2);
  L.hill=Array.from({length:W},(_,x)=>av*(.22+.12*f1(x)));L.moon=[R(W*(.12+r()*.25)),R(S.top+av*.3)];L.glowX=W*(.7+r()*.25);
  const st=R(hz+(H-hz)*.35);L.st=st;L.b=[];let x=-R(r()*4);L.tw=R(W*(.55+r()*.15));
  while(x<W){if(x+12>L.tw&&x<L.tw+9&&!L.twd){x=L.tw+9;L.twd=1;continue}const w=7+R(r()*6),h=3+R(r()*Math.min(6,(st-hz)*.9)),roof=r()<.6?'g':r()<.5?'f':'m';L.b.push({x,w,h,roof,seed:R(r()*1e6),ch:r()<.45?2+R(r()*(w-5)):-1});x+=w+1+(r()<.25?2:0)}
  L.lamps=[];for(let lx=5+R(r()*6);lx<W-2;lx+=18+R(r()*6))L.lamps.push(lx);L.lit=0;L.car=r()*W;return L},
draw(L,t){const W=S.W,H=S.H,hz=S.hz,a=S.alarm,st=L.st,av=hz-S.top;
  glow(L,t,{sx:L.glowX,power:.62,reach:.25,wide:.3,stars:.6});moon(L.moon[0],L.moon[1],W<70?2:3);birds(L,t);
  ridge(L.hill,hz+1,D.far,'e',(x,y)=>hash(x,y,1)<.07?['.','d']:null);
  const out=S.mode===2?a:0;let lit=0;
  /* the clock tower */
  const tx=L.tw,th=Math.min(R(av*.75),R((st-hz)+av*.55)),top=st-th;
  sprite(tx,top,['    /\\','   /  \\','  /____\\','  | __ |','  |/  \\|','  |\\__/|','  |____|'],'i',D.mid,['','','','','   ab','','']);
  const hn=Math.floor(t*.4)%4;put(tx+4,top+4,['|','/','-','\\'][hn],'a',D.mid);put(tx+5,top+5,'.','a',D.mid);
  for(let y=top+7;y<=st;y++){puts(tx+2,y,'|'+(y%3===0&&y<st-1?' [] ':'    ')+'|','g',D.mid);if(y%3===0&&y<st-1&&hash(tx,y,Math.floor(t/6))>out)puts(tx+4,y,'##','a',D.mid)}
  /* houses: outlines with dark insides, windows that light up and go out on their own clocks */
  for(const b of L.b){const y0=st-b.h;let rt=y0;
    if(b.roof==='g'){const n=Math.ceil(b.w/2);rt=y0-n+1;for(let i=0;i<n;i++){const y=y0-n+1+i,l=b.x+n-1-i,rr=b.x+b.w-n+i;for(let x=l;x<=rr;x++)put(x,y,x===l?'/':x===rr?'\\':i===n-1?'_':' ',x===l||x===rr||i===n-1?'g':'',D.mid)}}
    else if(b.roof==='f'){puts(b.x,y0,'.'+'_'.repeat(b.w-2)+'.','g',D.mid)}
    else{puts(b.x+1,y0-1,'_'.repeat(b.w-2),'g',D.mid);puts(b.x,y0,'/'+' '.repeat(b.w-2)+'\\','g',D.mid)}
    if(b.ch>0){puts(b.x+b.ch,rt-1,'[]','g',D.mid);if(b.seed%3===0)smoke(b.x+b.ch+1,rt-2,t,b.seed%7/7,D.mid)}
    for(let y=y0+1;y<=st;y++)for(let x=b.x;x<b.x+b.w;x++){const wall=x===b.x||x===b.x+b.w-1;put(x,y,wall?'|':y===st?'_':' ',wall||y===st?'g':'',D.mid)}
    for(let y=y0+2;y<st;y+=2)for(let x=b.x+2;x<b.x+b.w-3;x+=4){const id=b.seed+x*7+y*13,on=hash(id,1,Math.floor(t/(5+hash(id,2,3)*10)))<.6&&hash(id,3,1)>out*1.05,fl=a>.15&&hash(id,Math.floor(t*12),2)<a*.4;
      if(on&&!fl){lit++;puts(x,y,'##','a',D.mid)}else puts(x,y,'..','d',D.mid)}
    if(b.w>8)puts(b.x+R(b.w/2)-1,st-1,'|"|','g',D.mid)}
  L.lit=lit;
  /* street, lamps with pools of light, the wire between them */
  for(let x=0;x<W;x++){put(x,st+1,'_','g');put(x,st+3,x%8<4?'-':' ','d');put(x,st+5,'_','g')}
  L.lamps.forEach((lx,i)=>{const on=!(S.mode===2&&hash(lx,1,1)<a*1.3)&&!(a>.2&&hash(lx,Math.floor(t*9),4)<.3);puts(lx-1,st-5,'.-.','g');for(let y=st-4;y<=st+1;y++)put(lx,y,'|','g');
    if(on){put(lx,st-4,'"','a');for(let y=st-3;y<=st+2;y++){const w=(y-st+4)*.8;for(let x=R(lx-w);x<=R(lx+w);x++)if(x!==lx&&hash(x,y,Math.floor(t*2))<.3)put(x,y,'.','e')}}
    const nx=L.lamps[i+1];if(nx!=null)for(let x=lx+2;x<nx-1;x++){const u=(x-lx)/(nx-lx);put(x,st-5+R(u*(1-u)*6),'_','d')}});
  /* a car with its lights on; when something is wrong it stops */
  const cs=a>.3?Math.max(0,1-a*1.3)*6:6,span=W+30,cx=((L.car+t*cs)%span+span)%span-15;
  sprite(cx,st+1,['   ____','__/_|__\\__',"'-(o)--(o)'"],'i',1,['','','']);puts(cx+11,st+2,'= - -','a');put(cx,st+2,'*','r');
  for(let y=st+6;y<=low(1);y++)for(let x=0;x<W;x++){const h=hash(x,y,9);if(h<.05)put(x,y,h<.02?',':'.','d')}
  grassTufts(low(1),0,W,t,'d','e');}};

/* MOUNTAINS AND A LAKE: snow peaks lit by the last of the sun, pines on the shore, a cabin, all mirrored in still water */
SC.mountain={name:'MOUNTAINS AND A LAKE',fact:L=>['SNOW LINE',L.snow.toLocaleString('en')+' M'],pal:{a:'#cfd8ff',b:'#f1c27a',e:'#5d6687'},
build(r){const W=S.W,H=S.H,hz=S.hz,av=hz-S.top;const L={sky:makeSky(r,{clouds:2,birds:3,dense:14})};
  const n=W<80?2:3,pk=Array.from({length:n},(_,i)=>[W*((i+.5)/n)+(r()-.5)*W*.15,av*(.62+r()*.3)*(i===1||n===2&&i===0?1:.8)]);const f=wsum(r,5,.06,.4);
  L.h=Array.from({length:W},(_,x)=>{let h=av*.12+f(x)*av*.05;for(const [px,ph] of pk){const w=Math.max(W*.16,ph*2.4);h=Math.max(h,ph*(1-Math.abs(x-px)/w)+f(x*1.7)*av*.04)}return Math.max(2,h)});
  const g=wsum(r,4,.08,.3);L.h2=Array.from({length:W},(_,x)=>av*.14+g(x)*av*.06);
  L.max=Math.max(...L.h);L.lake=R(hz+3);L.moon=[R(W*(.08+r()*.12)),R(S.top+av*.2)];L.cab=R(W*(.12+r()*.55));L.snow=2400+R(r()*900);
  L.pines=Array.from({length:R(W/3.5)},()=>[R(r()*W),2+R(r()*3)]).sort((a,b)=>a[1]-b[1]);return L},
draw(L,t){const W=S.W,H=S.H,hz=S.hz,a=S.alarm;
  glow(L,t,{sx:W*.95,power:.55,reach:.22,wide:.4,stars:.75});moon(L.moon[0],L.moon[1],W<70?2:3);clouds(L,t,W);birds(L,t);
  /* peaks: the faces turned to the setting sun are lit, the others in shadow; snow near the tops; the last sun on the summits */
  ridge(L.h,hz,D.far,(x,s)=>L.h[x]>L.max*.88?'b':'a',(x,y,dd,s)=>{const hh=L.h[x],lit=s<-.15;const snow=dd<2+hh*.35&&hh>L.max*.4,h=hash(x,y,40);
    if(hh>L.max*.85&&dd<3&&lit)return[h<.5?'\\':':','b'];
    if(snow)return lit?[h<.55?'\\':h<.8?':':"'",'a']:[h<.3?'.':' ','e'];
    if(lit)return h<.3?['\\','e']:h<.42?[':','d']:null;return h<.07?['.','d']:null});
  ridge(L.h2,hz+1,D.mid,'g',(x,y)=>hash(x,y,41)<.08?['.','d']:null);
  /* pines on the shore, and the cabin with its warm window */
  for(const [x,h] of L.pines){const y=L.lake-1;for(let i=0;i<=h;i++){const row=y-h+i;if(i===h){put(x,row,'|','g',D.mid);continue}put(x-i,row,'/','g',D.mid);put(x+i,row,i?'\\':'^',i?'g':'i',D.mid);for(let j=x-i+1;j<x+i;j++)put(j,row,' ','',D.mid)}}
  const cx=L.cab,cy=L.lake-4;sprite(cx,cy,['  _/\\___','`/ /\\   \\','|_|##|_[]|'],'i',D.mid,['','','   bb']);smoke(cx+7,cy-1,t,.6,D.mid);
  for(let x=0;x<W;x++)put(x,L.lake-1,'_','g',D.mid);
  /* the lake: a rippling mirror of everything above it */
  const Ls=R(L.lake-1+S.pan*D.mid);const rows=Math.min(R(low(1)-L.lake-2),Ls-2);
  for(let i=0;i<=rows;i++){const y=L.lake+i,sy=Ls+1+i,src=Ls-1-i;const wob=R(Math.sin(i*.9+t*1.2)*(i>1?1:0)+(a>.2?Math.sin(t*9+i)*a*2.5:0));
    for(let x=0;x<W;x++){const g=S.get(x+wob,src);let c=g?g[0]:' ',k=g?g[1]:'';
      if(c==='/')c='\\';else if(c==='\\')c='/';else if(c==='_')c='-';else if(c==="'")c=',';else if(c==='v')c='^';
      if(c!==' '&&hash(x,y,Math.floor(t*1.5+x*.08))<.18+i*.025)c=' ';if(c===' '&&hash(x,y,Math.floor(t))<.03){c='-';k='d'}
      S.P(x,sy,c,c===' '?'':k==='a'||k==='i'?'e':k==='b'?'b':'d')}}
  for(let y=L.lake+rows+1;y<=low(1);y++)for(let x=0;x<W;x++){const h=hash(x,y,6);if(h<.12)put(x,y,h<.04?'o':h<.08?'.':',',h<.04?'g':'d')}
  grassTufts(low(1),0,W,t,'g','a');}};

/* A HERD ON THE GRASSLAND: a huge sun on the horizon, flat-topped trees, elephants walking across its light */
SC.herd={name:'A HERD ON THE GRASSLAND',fact:L=>['ANIMALS',L.count],pal:{a:'#ff8a1f',b:'#e9d24a',e:'#8a4c1e'},
build(r){const W=S.W,H=S.H,hz=S.hz,av=hz-S.top;const L={sky:makeSky(r,{clouds:4,birds:5,dense:50})};
  L.sun=[W*(.42+r()*.16),hz-1];L.sr=Math.max(9,Math.min(W*.13,av*1.2));
  L.trees=[[R(W*(.05+r()*.1)),1],[R(W*(.78+r()*.14)),.55]];if(W>120)L.trees.push([R(W*(.28+r()*.08)),.3]);
  L.far=Array.from({length:R(W/7)},()=>[r()*W,r(),r()]);L.gir=r()*W;L.ele=W<80?3:4;L.ph=r()*99;L.count=L.ele+L.far.length+1;return L},
draw(L,t){const W=S.W,H=S.H,hz=S.hz,a=S.alarm;
  glow(L,t,{sx:L.sun[0],power:1.15,reach:.55,wide:.45,stars:.15});clouds(L,t,L.sun[0]);birds(L,t);
  sun(L.sun[0],L.sun[1],L.sr,t,{cut:hz});
  /* far herds along the horizon, small against the light; they bolt when something is wrong */
  for(const [x0,v,s] of L.far){const x=((x0-t*(.25+a*10))%W+W)%W,y=hz-1-R(v*1.2);if(Math.abs(x-L.sun[0])<L.sr+2)continue;puts(x,y,s<.4?'m':s<.7?'n':'h','g',D.far,false)}
  const gx=((L.gir-t*(.4+a*8))%(W+10)+W+10)%(W+10)-5;sprite(gx,hz-6,['  _','`/\'','`|','`|___','`|   |',' /\\ /\\'],'g',D.far);
  for(let x=0;x<W;x++){const ns=Math.abs(x-L.sun[0])<L.sr;put(x,hz,ns?'=':'_',ns?'a':'e',D.far)}
  /* the grass, long-shadowed, lit on the sun's side */
  for(let y=hz+1;y<=low(1);y++){const dep=(y-hz)/(H-hz);for(let x=0;x<W;x++){const h=hash(x,y,3);if(h>.16+dep*.32)continue;const c=dep<.15?(h<.06?'.':'_'):h<.08?',':h<.15?"'":h<.25?'"':'.';
    const sunny=Math.abs(x-L.sun[0])<W*.22*(1.2-dep);put(x,y,c,sunny&&h<.09?'a':h<.14?'e':'d',D.far+(1-D.far)*dep)}
    const sx=L.sun[0];if(dep<.5)for(let k=0;k<2;k++){const x=R(sx+(hash(y,k,7)-.5)*L.sr*(1+dep*2));if(hash(x,y,Math.floor(t*3))<.4)put(x,y,'-','a',D.far+(1-D.far)*dep)}}
  /* flat-topped trees */
  for(const [tx,sc] of L.trees){const big=sc>.9,y=R(hz+(big?(H-hz)*.3:2));
    const T=big?['     _.-~~~~-._    _.-~~-._','  .-~ ~  ~~ ~  ~~-~  ~~  ~ ~-.',' (___.--~~--.____.--~~--.____)','        \\  \\   |   /','         \\  \\  |  /','          \\  \\ | /','           \\  \\|/','            \\  |','             | |','            /   \\']:sc>.5?['  _.-~~-._','(__.-~~-.__)','    \\ | /','     \\|/','      |']:['.-~~-.','(____)','  ||'];
    const top=y-T.length+1;T.forEach((row,i)=>{const sw=i<3?R(Math.sin(t*.7+i)*(a>.2?a*2:.3)):0;puts(tx+sw,top+i,row,'g',big?1:D.far)});
    if(big)for(let i=0;i<20;i++)if(hash(i,tx,Math.floor(t*1.3))<.35)put(tx+5+i,top+1,'~','e',1)}
  /* elephants walk across the light: a family, the small one last; they hurry when something is wrong */
  const E=[["        .-~~~~~~~~-._","     _.'  .--.       '.","    /    (    )        \\","   ( o    '--'          |","    \\ <\\               |","     ||  \\   .------.  |","     ||   |  |      |  |","    _//   |__|      |__|"],
           ["        .-~~~~~~~~-._","     _.'  .--.       '.","    /    (    )        \\","   ( o    '--'          |","    \\ <\\               |","     ||  \\   .------.  |","     ||   /  /      /  /","    _//  /__/      /__/"]];
  const kid=["    .-~~~-._","  .' .-.    '.",' ( o (   )    |',"  \\ |'-' .--.|",'   ||  |_|  |_|'];
  const sp=1.3+a*8,span=W+60,gap=W<80?24:29;
  for(let i=0;i<L.ele;i++){const small=i===L.ele-1;const x=((W+30-(t*sp+L.ph)+i*gap)%span+span)%span-30;
    if(small)sprite(x+4,hz-3,kid,'i',D.far);else sprite(x,hz-6,E[Math.floor(t*2*(1+a*2)+i)%2],'i',D.far,[,'          aa']);
    if(a>.25)for(let d=0;d<4;d++)put(x+22+d*2+hash(i,d,Math.floor(t*4))*3,hz+1,'.','e',D.far)}
  grassTufts(low(1),0,W,t,'e','a');}};

/* A BEACH AT SUNSET: the sun half in the sea, its path of light on the water, waves coming in, a palm, a boat */
SC.beach={name:'A BEACH AT SUNSET',fact:L=>['WAVES TODAY',L.waves.toLocaleString('en')],pal:{a:'#ff8a1f',b:'#7fe0d4',e:'#8a4c1e'},
build(r){const W=S.W,H=S.H,hz=S.hz,av=hz-S.top;const L={sky:makeSky(r,{clouds:5,birds:6,dense:50})};L.sun=[W*(.42+r()*.2),hz];L.sr=Math.max(7,Math.min(W*.08,av*.75));L.shore=R(hz+(H-hz)*.48);
  L.palm=r()<.5?R(W*.1):R(W*.9);L.pd=L.palm<W/2?1:-1;L.boat=r()*W;L.waves=8000+R(r()*900);return L},
draw(L,t){const W=S.W,H=S.H,hz=S.hz,a=S.alarm;
  glow(L,t,{sx:L.sun[0],power:1.1,reach:.5,wide:.4,stars:.2});clouds(L,t,L.sun[0]);birds(L,t);
  sun(L.sun[0],L.sun[1],L.sr,t,{cut:hz});
  /* the sea: lines of waves, closer together and bigger towards you; the sun's path shimmers across it.
     When something is wrong, the sea pulls back from the shore. */
  const recede=a*(L.shore-hz-2)*.7,shore=L.shore+R(Math.sin(t*.7)*1.1)-R(recede);
  for(let y=hz;y<shore;y++){const dep=(y-hz)/(L.shore-hz),d=D.far+(1-D.far)*dep,sp=(1+dep*3)*(y%2?1:-.5);
    for(let x=0;x<W;x++){const ph=x+t*sp*2,h=hash(Math.floor(ph/(2+dep*4)),y,1);let c=y===hz?'_':h<.14+dep*.22?(dep>.55?(h<.08?'~':'-'):h<.07?'-':'~'):' ',k=dep>.5?'b':'d';
      const dx=Math.abs(x-L.sun[0]),band=L.sr*.8+dep*W*.12;if(dx<band&&hash(x,y,Math.floor(t*4+x*.3))<.6-dx/band*.4){c=dx<band*.35?'=':'-';k=dx<band*.5?'a':'e'}
      put(x,y,c,c===' '?'':k,d)}}
  /* a sailing boat crossing the light */
  const bx=((L.boat+t*.7)%(W+12)+W+12)%(W+12)-6;sprite(bx,hz-5,['   |\\','   | \\','   |  \\',' __|___\\_','`\\______/'],'g',D.far);
  /* foam, the wet sand mirroring the sky, the dry sand */
  for(let x=0;x<W;x++){const f=Math.sin(x*.16+t*1.3)*.8;const y=shore+R(f);put(x,y,hash(x,Math.floor(t*3),2)<.6?'~':'o','i');if(hash(x,3,1)<.6)put(x,y+1,'.','b')}
  for(let y=shore+2;y<=L.shore+3;y++)for(let x=0;x<W;x++){const dx=Math.abs(x-L.sun[0]);if(dx<L.sr*1.2&&hash(x,y,Math.floor(t*2))<.35)put(x,y,'-','e');else if(recede>2&&hash(x,y,8)<.12)put(x,y,hash(x,y,9)<.3?'o':'.','e')}
  for(let y=L.shore+4;y<=low(1);y++)for(let x=0;x<W;x++){const h=hash(x,y,5);if(h<.08)put(x,y,h<.025?':':'.',h<.04?'e':'d')}
  for(let i=0;i<7;i++){const px=R(W*.32+i*3.4),py=low(1)-1-i;if(py>L.shore+4)puts(px,py,i%2?' o':'o ','e',1,false)}
  /* the palm: a leaning trunk with rings, and fronds that droop and sway */
  const px=L.palm,pd=L.pd,base=low(1)+1,ht=Math.min(R((base-hz)*1.15),R(H*.5)),sw=Math.sin(t*.8)*(1+a*3);const tp=[];
  for(let i=0;i<ht;i++){const u=i/ht;tp.push([px+pd*u*u*ht*.8,base-i])}
  stroke(tp,'g');stroke(tp.map(([x,y])=>[x+2,y]),'g');tp.forEach(([x,y],i)=>put(x+1,y,i%2?'-':' ','d'));
  let [tx,ty]=tp[tp.length-1];const sw2=R(sw*.6);
  sprite(tx-9+sw2,ty-3,['     __.-.__ _.--._','  .-~  \  |  /     ~-.',' /  .--`\ | /`--.    \\',"'  /   .-\\|/-.   \\    '","  '   /  /|\\  \\   '",'     \' / | \\ \'','      \'  |  \''],'g',1);
  /* two people walk along the water holding hands; a child flies a kite */
  const wy=L.shore+2,pw=((L.boat*3+t*1.6)%(W+20)+W+20)%(W+20)-10,st=Math.floor(t*3)%2;
  sprite(pw,wy-2,[' o   o','/|\\_/|\\',st?'/ \\ / \\':'| | | |'],'i',1);
  const kx=R(W*.72+Math.sin(t*.3)*3),ky=wy+1,kfx=kx-R(W*.12)+R(Math.sin(t*.7)*2),kfy=R(S.top+(hz-S.top)*.35+Math.sin(t*.9)*1.5);
  sprite(kx,ky-2,[' o','/|\\','/ \\'],'i',1);for(let i=1;i<12;i++){const u=i/12;put(kx+1+(kfx-kx)*u,ky-2+(kfy+2-ky+2)*u+Math.sin(u*Math.PI)*-2,'.','d')}
  sprite(kfx-1,kfy,[' /\\','<  >',' \\/'],'i',1,['',' aa']);for(let i=1;i<4;i++)put(kfx+R(Math.sin(t*2+i)*1),kfy+2+i,i%2?'(':')','e');
  }};

/* A FOREST AT DUSK: layers of pines in the mist, tall trunks framing a clearing, a deer, fireflies, falling leaves */
SC.forest={name:'A FOREST AT DUSK',fact:L=>['FIREFLIES',L.lit],pal:{a:'#7fe0d4',b:'#cfd8ff',e:'#2f5e59'},
build(r){const W=S.W,H=S.H,hz=S.hz,av=hz-S.top;const L={sky:makeSky(r,{clouds:1,birds:4,dense:16})};
  L.rows=[0,1,2].map(i=>{const n=R(W/(3.2+i*1.5)),pts=[];for(let k=0;k<n;k++)pts.push([R(r()*W),R(av*(.18+i*.1)+r()*av*(.12+i*.06))]);return pts.sort((a,b)=>a[1]-b[1])});
  const n=2;L.big=[];for(let i=0;i<n;i++){const left=i%2===0;L.big.push([left?R(W*(.02+r()*.1)+(i>1?W*.12:0)):R(W*(.86+r()*.08)),3+R(r()*(W<80?2:4))])}
  L.flies=Array.from({length:Math.max(14,R(W/4))},()=>[r()*W,hz-3+r()*(H-hz+1),r()*TAU,r()]);L.deer=R(W*(.42+r()*.16));L.moon=[R(W*(.35+r()*.3)),R(S.top+av*.25)];
  L.leaves=Array.from({length:16},()=>[r()*W,r()*9,r()]);L.lit=0;return L},
draw(L,t){const W=S.W,H=S.H,hz=S.hz,a=S.alarm;
  glow(L,t,{sx:W*.5,power:.5,reach:.2,wide:.6,stars:.55});moon(L.moon[0],L.moon[1],W<70?2:3);birds(L,t);
  /* three rows of pines, the far ones pale in the mist; a band of mist sits between each row */
  L.rows.forEach((row,i)=>{const d=D.far+i*.1,base=hz+i*2,ek=i===0?'e':i===1?'d':'g';
    for(const [x,h] of row){for(let j=0;j<=h;j++){const y=base-h+j,w=Math.floor(j*.42)+(j%3===2?1:0);if(j===h){put(x,y,'|',ek,d);continue}put(x-w,y,'/',ek,d);put(x+w,y,w?'\\':'^',ek,d);for(let q=x-w+1;q<x+w;q++)put(q,y,' ','',d)}}
    for(let x=0;x<W;x++)for(let y=base;y<=base+1;y++)if(hash(x,y,50+i)<.35-i*.08)put(x+R(Math.sin(t*.2+y)*2),y,hash(x,y,9)<.5?'-':'.',i?'d':'e',d)});
  /* the clearing floor and a path winding in */
  for(let y=hz+6;y<=low(1);y++)for(let x=0;x<W;x++){const h=hash(x,y,3),dep=(y-hz)/(H-hz);if(h<.05+dep*.08)put(x,y,h<.025?'.':h<.045?',':dep>.4&&h<.08?'v':"'",h<.035?'e':'d')}
  for(let y=hz+6;y<=low(1);y++){const dep=(y-hz)/(H-hz),cx=W*.5+Math.sin(dep*4)*W*.07,w=1+dep*W*.08;put(cx-w,y,dep>.5?'/':'.','d');put(cx+w,y,dep>.5?'\\':'.','d')}
  /* the deer: lifts its head now and then; runs when something is wrong */
  const dy=R(hz+(H-hz)*.32),dx=L.deer+a*a*W*.9,up=Math.floor(t*.35)%3!==0;
  sprite(dx,dy-4,up?['  \\\\//','   \\/','   (o\\','___/ |','\\    |','`|/`|/']:['   \\\\//','    \\/','`    \\__','`___/o)\\','`\\    |','` |/`|/'],'i',1,up?['','','    a']:['','','','     a']);
  /* tall trunks framing the view, with bark, roots and branches of leaves */
  for(const [x,w] of L.big){const left=x<W/2;for(let y=-S.H;y<=low(1);y++){if(y+S.pan<-1)continue;for(let i=0;i<w;i++){const e=i===0||i===w-1;put(x+i,y,e?'|':hash(x+i,y>>1,7)<.07?(i<w/2?'(':')'):hash(x+i,y,8)<.02?'o':' ',e?'g':'d')}}
    const ry=low(1)-1;puts(x-1,ry,'/'+' '.repeat(w)+'\\','g',1,false);puts(x-3,ry+1,"_/'"+' '.repeat(w-2)+"'\\_",'g',1,false);
    for(let j=0;j<4;j++){const by=R(hz-4-j*4-(x%3)),dir=left?1:-1,len=5+(j%3)*3;for(let k=1;k<=len;k++)put(x+(left?w-1:0)+dir*k,by-R(k*.4),dir>0?'/':'\\','g');
      for(let k=0;k<7;k++){const lx=x+(left?w:0)+dir*(len+R(hash(j,k,x)*5)-2),ly=by-R(len*.4)+R(hash(k,j,x)*3)-1;put(lx+R(Math.sin(t*.8+j)*.6),ly,hash(j,k,1)<.5?'&':'*',hash(j,k,Math.floor(t*.5))<.15?'a':'e')}}}
  /* fireflies drift and blink; they go out when something is wrong */
  let lit=0;for(const f of L.flies){if(hash(R(f[0]*9),R(f[3]*99),2)<a*1.2)continue;const x=f[0]+Math.sin(t*.4+f[2])*4,y=f[1]+Math.sin(t*.3+f[2]*2)*2,b=Math.sin(t*(1.4+f[3])+f[2]*5);if(b>0){lit++;put(x,y,b>.75?'*':'.',b>.5?'a':'e')}}L.lit=Math.max(lit,L.flies.length-3);
  for(const [x0,ph,s] of L.leaves){const u=((t*(.05+s*.04)*(1+a*5)+ph/9)%1),x=x0+Math.sin(u*9+ph)*3+a*u*W*.3,y=hz-14+u*(H-hz+16);put(x,y,s<.5?',':"'",s<.3?'b':'e')}}};

const ORDER=['valley','town','mountain','herd','beach','forest'];
function make(id,seed,ctx){const sc=SC[id];S=ctx;const L=sc.build(rng(seed^0x5bd1e995));return{id,name:sc.name,pal:sc.pal,fact:()=>sc.fact(L),sun:()=>L.sun&&L.sun[1]>=S.hz-S.H*.2?L.sun:null,draw(c){S=c;sc.draw(L,c.t)}}}
window.ALSCENES={ORDER,make};
})();
