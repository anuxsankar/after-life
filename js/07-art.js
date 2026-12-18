/* After Life: art */
/* ---------- ASCII engine ---------- */
const pre=$('#scene');let COLS=72,ROWS=17,G,C,cw=7.8;
/* Canvas glyph renderer (art bible, Dec 15): the grid is drawn on a near-black ground with an era-coloured haze,
   a cheap quarter-size bloom, and a thin HUD layer of edge type. Scenes still draw with pt/tx/sp into G and C. */
const ART={cv:document.createElement('canvas'),gl:document.createElement('canvas'),lh:15,fs:13,dpr:1,pal:[],eraHex:'#e8e6df'};
ART.cx=ART.cv.getContext('2d');ART.gx=ART.gl.getContext('2d');pre.textContent='';pre.appendChild(ART.cv);
function hexRgb(h){h=(h||'').trim();if(h.startsWith('rgb')){const m=h.match(/[\d.]+/g)||[0,0,0];return m.slice(0,3).map(Number)}h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16)||0;return[n>>16&255,n>>8&255,n&255]}
const mixRgb=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));
const rgbS=(c,al=1)=>`rgba(${c[0]},${c[1]},${c[2]},${al})`;
/* colour classes: 0 plain, 1 era, 2 fire, 3 water, 4 life, 5 dim, 6 white, 7 loss */
function artPalette(){const cs=getComputedStyle(document.documentElement),g=k=>hexRgb(cs.getPropertyValue(k));const a=g('--a'),grey=[110,108,103];
  ART.era=a;ART.pal=[rgbS(mixRgb(grey,a,.6)),rgbS(a),rgbS(g('--fire')),rgbS(g('--water')),rgbS(g('--ent')),rgbS(mixRgb(grey,a,.35),.75),'#f4f1ea',rgbS(g('--hot')),'#3a3936'];ART.eraHex=cs.getPropertyValue('--a').trim()}

/* scenes fill the full width of their column. Moments use a short scene, so the choice stays on the first screen. */
const SHORT_SCENES=['event','result','trail','oracle','duel'];
function measure(){const x=ART.cx,fam=getComputedStyle(pre).fontFamily||'monospace';ART.font=ART.fs+'px '+fam;x.font=ART.font;cw=x.measureText('M'.repeat(20)).width/20||7.8;
  const short=S&&SHORT_SCENES.includes(S.scr);pre.classList.toggle('short',!!short);const wpx=Math.max(200,pre.clientWidth);COLS=clamp(Math.floor((wpx-4)/cw),30,260);const room=Math.floor((innerHeight-809)/15);ROWS=short?(innerWidth<600?(PREFS.detail?12:9):PREFS.detail?clamp(14+room,14,24):clamp(10+room,10,20)):(innerWidth<600?14:clamp(16+room,16,24));
  const dpr=Math.min(2,devicePixelRatio||1),hpx=ROWS*ART.lh+(short?18:22);ART.dpr=dpr;ART.w=wpx;ART.h=hpx;ART.cv.width=Math.round(wpx*dpr);ART.cv.height=Math.round(hpx*dpr);ART.cv.style.width=wpx+'px';ART.cv.style.height=hpx+'px';
  ART.gl.width=Math.max(1,Math.round(wpx/4));ART.gl.height=Math.max(1,Math.round(hpx/4));ART.ox=Math.round((wpx-COLS*cw)/2);ART.oy=short?14:16;artPalette();if(RM&&sceneKey!=null)requestAnimationFrame(()=>draw(1))} // reduced motion draws once, so redraw after a resize clears the canvas
const clear=()=>{ART.L=[];ART.hud2=null;G=Array.from({length:ROWS},()=>Array(COLS).fill(' '));C=Array.from({length:ROWS},()=>Array(COLS).fill(0))};
function pt(x,y,ch,c=0){x=Math.round(x);y=Math.round(y);if(x>=0&&x<COLS&&y>=0&&y<ROWS){G[y][x]=ch;C[y][x]=c}}
function tx(x,y,s,c=0){for(let i=0;i<s.length;i++)if(s[i]!==' ')pt(x+i,y,s[i],c)}
function sp(x,y,L,c=0){L.forEach((l,i)=>tx(x,y+i,l,c))}
function hr(x,y,s=1){let h=(x*374761393+y*668265263+s*1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function flush(t=0){const x=ART.cx,d=ART.dpr,w=ART.w,h=ART.h,ox=ART.ox,oy=ART.oy,lh=ART.lh;if(!w)return;
  const av=document.documentElement.style.getPropertyValue('--a');if(av!==ART.av){ART.av=av;artPalette()}
  x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;
  /* ground: near-black, lifted by a soft haze of the era colour low in the frame */
  x.fillStyle='#04050b';x.fillRect(0,0,w,h);const e=ART.era||[232,230,223];
  let gr=x.createRadialGradient(w*.5,h*1.05,0,w*.5,h*1.05,Math.max(w*.6,h*1.4));gr.addColorStop(0,rgbS(e,.09));gr.addColorStop(.55,rgbS(e,.025));gr.addColorStop(1,rgbS(e,0));x.fillStyle=gr;x.fillRect(0,0,w,h);
  if(typeof GL!=='undefined')GL.drawHalos(x);
  /* glyphs: runs of one colour drawn together */
  x.font=ART.font;x.textBaseline='top';const P=ART.pal;
  for(let r=0;r<ROWS;r++){const row=G[r],cr=C[r],yy=oy+r*lh;let s0=0;
    for(let c=1;c<=COLS;c++){if(c===COLS||cr[c]!==cr[s0]){let str=row.slice(s0,c).join('');if(str.trim()){x.fillStyle=typeof cr[s0]==='string'?cr[s0]:(P[cr[s0]]||P[0]);x.fillText(str,ox+s0*cw,yy)}s0=c}}}
  if(warpK>=0)warpLight(x,w,h);
  /* bloom: quarter-size blurred copy added back with 'lighter' */
  if(!RM){const g=ART.gx,gw=ART.gl.width,gh=ART.gl.height;g.globalCompositeOperation='source-over';g.filter='none';g.clearRect(0,0,gw,gh);g.filter='blur(2px)';g.drawImage(ART.cv,0,0,gw,gh);g.filter='none';
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=.5;x.drawImage(ART.gl,0,0,ART.cv.width,ART.cv.height);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.setTransform(d,0,0,d,0,0)}
  artHud(x,w,h,t);
  /* edge vignette so the art sinks into the page */
  gr=x.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(4,5,11,.9)');gr.addColorStop(.06,'rgba(4,5,11,0)');gr.addColorStop(.94,'rgba(4,5,11,0)');gr.addColorStop(1,'rgba(4,5,11,.9)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  if(typeof artLabels==='function')artLabels(x);if(ART.hud2)ART.hud2(x,w,h)}
/* HUD layer: small edge type in the corners, like the welcome wallpapers. Never over the middle of the art. */
function artHud(x,w,h,t){if(!S||!S.cur||!byId[S.cur]||S.scr==='start')return;const e=byId[S.cur],small=w<520;
  x.font='9px '+(getComputedStyle(pre).fontFamily||'monospace');x.textBaseline='top';x.fillStyle='rgba(232,230,223,.38)';
  const n=String((S.path||[]).length).padStart(3,'0'),era=String(e.era||'').toUpperCase();
  x.textAlign='left';x.fillText('N\u00b0 '+n+(small?'':'  \u00b7  '+era),14,4);
  x.textAlign='right';x.fillText(fmtY(e.y).toUpperCase(),w-14,4);
  if(!small){x.textAlign='center';const tk=Math.floor(t*2)%2?'\u2022':'\u00b7';x.fillStyle=rgbS(ART.era||[232,230,223],.55);x.fillText(tk+' LIVE',w/2,4)}
  /* crop marks */
  x.strokeStyle='rgba(232,230,223,.22)';x.lineWidth=1;const m=3,k=7;[[m,m,1,1],[w-m,m,-1,1],[m,h-m,1,-1],[w-m,h-m,-1,-1]].forEach(([a,b,sx,sy])=>{x.beginPath();x.moveTo(a+.5,b+sy*k+.5);x.lineTo(a+.5,b+.5);x.lineTo(a+sx*k+.5,b+.5);x.stroke()});x.textAlign='left'}
/* a pale light at the heart of the warp tunnel */
function warpLight(x,w,h){const I=Math.sin(Math.PI*warpK);if(I<=0)return;const r=Math.max(w,h)*(.15+I*.5);const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,r);g.addColorStop(0,`rgba(235,240,255,${.55*I})`);g.addColorStop(.25,rgbS(ART.era||[200,210,255],.18*I));g.addColorStop(1,'rgba(0,0,0,0)');x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over'}
function stars(t,n,top,bot,seed=3){for(let i=0;i<n;i++){const x=Math.floor(hr(i,1,seed)*COLS),y=top+Math.floor(hr(i,2,seed)*(bot-top));const f=Math.sin(t*1.5+i)*.5+.5;pt(x,y,f>.85?'*':f>.4?'.':'\u00b7',f>.85?6:5)}}
function waves(y0,y1,t,sp,c=3,dense=1){for(let y=y0;y<y1;y++)for(let x=0;x<COLS;x++){const v=Math.sin(x*.32+t*sp+y*1.7)+Math.sin(x*.11-t*sp*.6+y);if(v>1.3*dense)pt(x,y,'~',c);else if(v>.7*dense)pt(x,y,'-',5)}}
function ground(y,ch,c=5){for(let x=0;x<COLS;x++)pt(x,y,ch,c)}
function rise(n,x0,x1,yb,t,spd,chars,c,seed=5,dr=0){for(let i=0;i<n;i++){const h=(t*spd+hr(i,3,seed)*yb)%yb;const x=x0+hr(i,4,seed)*(x1-x0)+Math.sin(t+i)*1.5+dr*h*(.8+hr(i,6,seed)*1.4);pt(x,yb-h,chars[i%chars.length],c)}}
function mountain(cx,top,base,c=5){for(let y=top;y<=base;y++){const w=(y-top)*1.6+1;for(let x=-w;x<=w;x++){const ch=x<=-w+.9?'/':x>=w-.9?'\\':hr(cx+x|0,y,9)>.8?'^':' ';pt(cx+x,y,ch,c)}}}
const W=()=>COLS,H=()=>ROWS;
const SC={
 void(t){stars(0,0,0,0);const cx=COLS/2,cy=ROWS/2,mr=Math.min(COLS/2,ROWS);for(let i=0;i<110;i++){const r=Math.pow(hr(i,2,7),.7)*mr,a=hr(i,1,7)*6.283+t*.03*(1.4-r/mr);const f=Math.sin(t*.8+i*2.1)*.5+.5;pt(cx+Math.cos(a)*r*2,cy+Math.sin(a)*r*.9,f>.92?'*':f>.5?'.':'\u00b7',f>.92?6:5)}const p=Math.sin(t*.7);pt(cx,cy,p>.3?'O':p>-.3?'o':'\u00b7',2);if(p>.3){pt(cx-1,cy,'(',2);pt(cx+1,cy,')',2)}},
 vents(t){waves(0,2,t,1.2,3);for(let y=2;y<ROWS-3;y++)for(let x=0;x<COLS;x++)if(hr(x,y,2)>.985)pt(x,y,'.',5);
  /* black smokers: wide, craggy mounds on the sea floor with smoke drifting off sideways (Anu: tall pillars read wrong) */
  const M=[['   ,_  _,   ','  /:.\\/.:\\  ',' /.:.::.:.\\_','/:.:.:.:.:.:\\'],['     ,_ _,      ','   _/:.V.:\\_    ','  /.:.:.:.:.\\_  ',' /:.:.:.:.:.:.:\\','/.:.:.:.:.:.:.:.\\'],['  _,_   ',' /.:.\\_ ','/:.:.:.\\']];
  const vs=[.18,.5,.8];vs.forEach((v,i)=>{const m=M[i],w=m[0].length,x0=Math.floor(COLS*v-w/2),top=ROWS-2-m.length;m.forEach((r,k)=>tx(x0,top+k,r,5));
   const cx=x0+Math.floor(w/2),dr=i%2?.9:-.9;rise(i===1?16:11,cx-1,cx+2,top,t+i*3,1.1,['~','(',')','`','~','.'],i===1?2:5,i+11,dr)});
  ground(ROWS-2,'=',5);ground(ROWS-1,'#',5);rise(10,0,COLS,ROWS-3,t,.7,['o','·'],1,21)},
 ocean(t){const sx=COLS-9;sp(sx,0,['\\ | /','- O -','/ | \\'],6);waves(4,ROWS-3,t,1,3);for(let x=2;x<COLS;x+=7)tx(x,ROWS-3,'(@)',1);ground(ROWS-2,'%',1);ground(ROWS-1,'#',5);rise(14,0,COLS,ROWS-3,t,1.3,['o','\u00b0'],1,4)},
 ice(t){for(let i=0;i<60;i++){const x=(hr(i,1,6)*COLS+Math.sin(t+i)*2)%COLS,y=(t*2+hr(i,2,6)*ROWS)%(ROWS-5);pt(x,y,i%3?'.':'*',6)}for(let y=ROWS-5;y<ROWS;y++)for(let x=0;x<COLS;x++)pt(x,y,hr(x,y,4)>.9?'#':y===ROWS-5?'_':'=',y===ROWS-5?6:5);const vx=Math.floor(COLS*.75);mountain(vx,ROWS-8,ROWS-5,5);rise(6,vx-1,vx+2,ROWS-8,t,2,['^','*'],2,8)},
 reef(t){waves(0,2,t,1,3);for(let x=1;x<COLS;x+=4){const h=2+Math.floor(hr(x,0,5)*4);for(let k=0;k<h;k++)pt(x+(Math.sin(t*1.5+x+k*.6)>0?1:0),ROWS-2-k,k%2?')':'(',1)}ground(ROWS-1,'_',5);const fish=[['><(((\u00b0>',1,.9,4],['{ooooo}',4,.5,7],['(=|=)',6,.35,ROWS-3],['<\u00b0)))><',3,-.7,9],['>=>',1,1.4,11]];fish.forEach(([s,c,v,y],i)=>{const span=COLS+s.length;let x=((t*v*6+i*17)%span+span)%span-s.length;tx(x,y,s,c)})},
 volcano(t,v){const ash=v==='ash';for(let i=0;i<(ash?80:30);i++){const x=(hr(i,1,2)*COLS+t*(ash?3:1))%COLS,y=hr(i,2,2)*(ROWS-6);pt(x,y,ash?':':'.',5)}const cx=Math.floor(COLS/2);mountain(cx,5,ROWS-2,5);ground(ROWS-1,'_',5);for(let i=0;i<22;i++){const ph=(t*.9+hr(i,1,13))%1,vx=(hr(i,2,13)-.5)*14;pt(cx+vx*ph,5-6*ph+9*ph*ph,ph<.5?'*':'.',2)}for(let i=0;i<5;i++){const y=6+((t*1.5+i*3)%(ROWS-8));pt(cx-2-(y-5)*1.55+Math.sin(t+i),y,'~',2);pt(cx+2+(y-5)*1.55-Math.sin(t+i),y,'~',2)}rise(10,cx-3,cx+3,5,t,1.5,['(',')','O'],5,3)},
 asteroid(t){stars(t,40,0,ROWS-4);const ph=(t%7)/7;const gx=COLS*.62;if(ph<.82){const k=ph/.82,x=COLS*.05+(gx-COLS*.05)*k,y=(ROWS-4)*k;for(let j=1;j<10;j++)pt(x-j*1.6,y-j*.6,j<3?'*':'\\',2);tx(x,y,'@',6)}else{const f=1-(ph-.82)/.18;for(let y=0;y<ROWS-3;y++)for(let x=0;x<COLS;x++)if(hr(x,y,Math.floor(t*10))<f*.5)pt(x,y,f>.6?'#':'+',2)}ground(ROWS-3,'_',5);const dino=['    __ ','___/ o)','/  __/ ',' || || '];if(ph<.82)sp(Math.floor(COLS*.2),ROWS-7,dino,1);ground(ROWS-2,'.',5);ground(ROWS-1,'#',5)},
 land(t,v){if(v==='cave'){for(let x=0;x<COLS;x++)for(let y=0;y<ROWS;y++){const dx=(x-COLS/2)/(COLS/2),dy=(ROWS-y)/ROWS;if(dx*dx+dy*dy>1.05)pt(x,y,hr(x,y,3)>.5?'#':'%',5)}for(let i=0;i<4;i++)tx(4+i*5,4+i%2*2,'\\|/',2)}else{stars(t,25,0,5);if(v==='fields')sp(COLS-9,0,['\\ | /','- O -'],6)}const g=ROWS-4;for(let x=0;x<COLS;x++){const s=Math.sin(t*2+x*.4);pt(x,g,v==='fields'?(s>.3?'/':s<-.3?'\\':'|'):(s>0?',':'\''),1);if(v==='fields'&&x%3===0)pt(x,g+1,'|',1)}ground(ROWS-2,'_',5);ground(ROWS-1,'.',5);const fx=Math.floor(COLS/2);if(v==='fields'){sp(Math.floor(COLS*.2),g-3,[' /\\ ','/__\\','|[]|'],6)}else{const f=Math.floor(t*6)%2;sp(fx-3,g-3,f?['  ( ) ',' ( )( ','  )\\/('] :[' ( )  ',' )( ) ',' (\\/) '],2);tx(fx-3,g,'_/\\/\\_',2);[-9,8,13].forEach((o,i)=>sp(fx+o,g-2,[' o ','/|\\','/ \\'],i===2&&S.fp.length>0?4:6))}if(v==='raptor'){const x=Math.floor(COLS*.78+Math.sin(t)*3);sp(x,g-2,[' ,_','(\u00b0 \\_','  \\/\\'],1)}},
 ruins(t,v){stars(t,20,0,4);const g=ROWS-2;if(v==='zig'){const cx=Math.floor(COLS/2);for(let k=0;k<5;k++){const w=14-k*3;for(let x=-w;x<=w;x++)pt(cx+x,g-k*2,'=',5);for(let x=-w;x<=w;x++)pt(cx+x,g-k*2-1,x===-w||x===w?'|':' ',5)}for(let i=0;i<5;i++)tx(4+i*3,g-1,hr(i,Math.floor(t*2),4)>.5?'Y':'T',1)}else{for(let i=0,x=3;x<COLS-6;i++,x+=9){const br=hr(i,0,v==='burn'?3:8)>.6,h=br?3:6;for(let k=0;k<h;k++)tx(x,g-1-k,'|  |',5);if(!br)tx(x-1,g-1-h,'====',5);else tx(x,g-1-h,' ,\\.',5)}if(v==='burn')rise(26,0,COLS,g-1,t,2,['^','*','(',')'],2,6)}ground(g,'_',5);ground(ROWS-1,'.',5)},
 forest(t){stars(t,15,0,3);for(let L=0;L<2;L++)for(let x=L*2;x<COLS;x+=4+L){const y=ROWS-7+L*2+Math.floor(hr(x,L,2)*2);sp(x,y,[' ^ ','/^\\','/^\\',' | '],L?1:5)}for(let i=0;i<14;i++){const x=((t*2+i*3)%(COLS+10))-10;pt(x,ROWS-2,i%3?'\u00b7':'+',2)}ground(ROWS-1,'_',5)},
 sea(t,v){const storm=v==='storm';if(storm){for(let i=0;i<70;i++){const x=(hr(i,1,3)*COLS+t*8)%COLS,y=(t*6+hr(i,2,3)*ROWS)%(ROWS-5);pt(x,y,'/',5)}if(Math.sin(t*1.7)>.97)for(let y=0;y<6;y++)pt(COLS*.7+(y%2),y,y%2?'/':'\\',4)}else stars(t,30,0,5);waves(ROWS-6,ROWS,t,storm?2.4:1,3,storm?.8:1);const x=Math.floor(COLS*.35+Math.sin(t*.4)*4),y=ROWS-10+Math.round(Math.sin(t*(storm?2:1))*.6);sp(x,y,['    |\\','    | \\','    |__\\','\\________/'],6);if(storm)for(let i=1;i<4;i++)sp(x+i*14,y+1,['  |\\',' _|_\\','\\___/'],5)},
 town(t,v){if(v==='street')stars(t,0,0,0);else stars(t,20,0,4);const g=ROWS-3;for(let i=0,x=1;x<COLS-5;i++,x+=7){const h=3+Math.floor(hr(i,0,6)*3);tx(x,g-h-1,'/\\/\\',5);for(let k=0;k<h;k++)tx(x,g-1-k,k%2?'|[]|':'|  |',5);if(v==='plague'&&hr(i,Math.floor(t/2),5)>.55)pt(x+1,g-2,'\u2022',2)}ground(g,'_',5);if(v==='plague'){for(let i=0;i<5;i++){const x=((t*4+i*13)%(COLS+4))-2;tx(x,g+1,'~:>',2)}}else if(v==='street'){const x=((t*5)%(COLS+8))-8;tx(x,g+1,'[o==o]',6);tx(Math.floor(COLS*.6),g-1,'o',2)}else{for(let i=0;i<10;i++){const x=(COLS*.1+i*COLS*.08+Math.sin(t+i)*2);tx(x,g+1,i%2?'o':'O',i%2?6:4)}}ground(ROWS-1,'.',5)},
 industry(t,v){if(v==='press'){for(let c=0;c<COLS;c+=2){const ln='abcdefghijklmnopqrstuvwxyz';for(let k=0;k<4;k++){const y=(t*3+hr(c,k,4)*ROWS)%(ROWS-3);pt(c,y,ln[Math.floor(hr(c,k+Math.floor(t),2)*26)],k?5:6)}}sp(Math.floor(COLS/2)-6,ROWS-6,['  _________ ',' |=========|',' |  |   |  |','_|__|___|__|_'],6)}else if(v==='lab'){stars(t,10,0,3);for(let i=0;i<4;i++){const x=6+i*Math.floor((COLS-12)/4);sp(x,ROWS-7,['  | |  ','  | |  ',' /   \\ ','/_____\\'],5);rise(5,x+2,x+5,ROWS-6,t+i,1.2,['o','\u00b0'],i%2?1:2,i+3)}}else{for(let i=0;i<4;i++){const x=5+i*Math.floor((COLS-10)/4);for(let k=0;k<7;k++)tx(x,ROWS-3-k,'||',5);rise(10,x-1,x+5,ROWS-10,t+i,1.2,['(',')','O','o'],5,i+2)}for(let x=0;x<COLS;x+=6)tx(x,ROWS-3,'[##]',2)}ground(ROWS-2,'_',5);ground(ROWS-1,'.',5)},
 flash(t){for(let i=0;i<6;i++){const x=((t*1.2+i*17)%(COLS+12))-12;tx(x,2+i%3*2,'.--~~--.',5)}const g=ROWS-2;for(let x=0;x<COLS;x+=3){const h=1+Math.floor(hr(x,0,2)*4);for(let k=0;k<h;k++)pt(x,g-1-k,'|',5)}ground(g,'_',5);ground(ROWS-1,'.',5)},
 sub(t){waves(0,2,t,1.2,3);for(let i=0;i<5;i++){const ph=(t*.6+i*.2)%1;const x=COLS*(.15+i*.18),y=2+ph*(ROWS-6);if(ph<.85)pt(x,y,'o',5);else tx(x-1,y,'*#*',2)}const x=Math.floor(COLS/2)-8;sp(x,ROWS-6,['       _|_     ','  ____/   \\____','<_____________/'],6);rise(6,x+14,x+16,ROWS-6,t,1.5,['o','\u00b0'],3,7);ground(ROWS-1,'_',5)},
 radar(t){const cx=Math.floor(COLS/2),cy=Math.floor(ROWS/2)-1,r=Math.min(ROWS/2-1.5,COLS/4.4);for(let a=0;a<6.283;a+=.08)pt(cx+Math.cos(a)*r*2,cy+Math.sin(a)*r,'.',1);const sw=t*1.4;for(let k=0;k<r;k+=.5)pt(cx+Math.cos(sw)*k*2,cy+Math.sin(sw)*k,'*',1);for(let i=0;i<5;i++){const a=.9+i*.12,rr=r*.7-i*.6;const age=((sw-a)%6.283+6.283)%6.283;if(age<3)pt(cx+Math.cos(a)*rr*2,cy+Math.sin(a)*rr,age<1?'X':'x',2)}if(Math.floor(t*2)%2)tx(cx-3,ROWS-2,'LAUNCH',2);else tx(cx-3,ROWS-2,'------',5)},
 space(t){stars(t,70,0,ROWS);sp(COLS-10,1,[' .-. ','( o )',' \'-\' '],3);const g=ROWS-3;for(let x=0;x<COLS;x++){pt(x,g,'_',6);pt(x,g+1,hr(x,1,2)>.85?'o':'.',5);pt(x,g+2,hr(x,2,2)>.9?'O':'.',5)}tx(Math.floor(COLS*.3),g-2,' /\\ ',6);tx(Math.floor(COLS*.3),g-1,'/__\\',6);tx(Math.floor(COLS*.3)+6,g-1,'o',6)},
 net(t,v){if(v==='crash'){for(let x=0;x<COLS;x++){const y=Math.floor(3+x/COLS*(ROWS-6)+Math.sin(x*.5+t*2)*1.2);pt(x,y,'\\',2);for(let k=y+1;k<ROWS-1;k++)if((x+k)%3===0)pt(x,k,'.',5)}ground(ROWS-1,'_',5);return}const N=[];for(let i=0;i<9;i++)N.push([3+hr(i,1,9)*(COLS-6),1+hr(i,2,9)*(ROWS-3)]);for(let i=0;i<9;i++){const[a,b]=N[i],[c,d]=N[(i+1)%9];for(let k=0;k<=1;k+=.04)pt(a+(c-a)*k,b+(d-b)*k,'.',5);const ph=(t*.5+i*.13)%1;pt(a+(c-a)*ph,b+(d-b)*ph,'\u2022',1)}N.forEach(([a,b],i)=>tx(a-1,b,'(o)',i%3?6:3))},
 city(t){stars(t,25,0,4);const d=S.st,g=ROWS-3;if(d.reach>=5)tx(COLS-8,1,'( o.:)',3);for(let i=0,x=0;x<COLS;i++){const w=3+Math.floor(hr(i,0,5)*4),h=3+Math.floor(hr(i,1,5)*(ROWS-8));for(let k=0;k<h;k++)for(let j=0;j<w;j++){const edge=j===0||j===w-1;pt(x+j,g-1-k,edge?'|':(hr(x+j,k,Math.floor(t))>.6?':':' '),edge?5:(hr(x+j,k,7)>.5?1:6))}x+=w+1}if(d.life>=6)for(let x=1;x<COLS;x+=5)tx(x,g,'^',1);ground(g+1,'=',5);const cx=((t*6)%(COLS+5))-5;tx(cx,g+1,'-o-',6);ground(ROWS-1,'.',5)},
 heat(t){const cx=Math.floor(COLS/2);for(let a=0;a<6.283;a+=.35){const r=4+Math.sin(t*2+a*3)*.6;pt(cx+Math.cos(a)*r*2,4+Math.sin(a)*r*.8,a%1<.5?'\\':'/',2)}sp(cx-2,3,['/**\\','\\**/'],2);for(let y=8;y<ROWS-3;y++)for(let x=0;x<COLS;x++){const v=Math.sin(x*.5+y+t*4);if(v>.93)pt(x,y,'~',2)}const g=ROWS-3;for(let x=0;x<COLS;x++){pt(x,g,hr(x,0,4)>.8?'v':'_',5);pt(x,g+1,hr(x,1,4)>.7?'/':hr(x,1,4)>.4?'\\':'_',5);pt(x,g+2,'.',5)}for(let x=3;x<COLS;x+=9)sp(x,g-2,['  ,','\\|/'],5)},
 sun(t){stars(t,30,0,ROWS);const cx=Math.floor(COLS/2),cy=Math.floor(ROWS/2),R=Math.max(2,Math.min(ROWS/2-1,6));for(let y=-R;y<=R;y++)for(let x=-R*2;x<=R*2;x++){const q=(x/2)**2+y*y;if(q<=R*R){const f=hr(cx+x,cy+y,Math.floor(t*6));pt(cx+x,cy+y,q>(R-1)**2?(f<.5?'*':'+'):f<.3?'#':f<.6?'%':'@',2)}}const fill=clamp((S&&S.swarm)||0,0,1);const n=Math.floor(40+fill*260);for(let i=0;i<n;i++){const a=hr(i,1,41)*6.283+t*(.15+hr(i,2,41)*.3),r=R+2+hr(i,3,41)*Math.min(COLS/5,R*3);const x=cx+Math.cos(a)*r*2,y=cy+Math.sin(a)*r*.55;pt(x,y,i<40?'.':(Math.sin(t*3+i)>.6?'=':'-'),i<40?5:(i%7?1:6))}},
 ships(t){for(let i=0;i<90;i++){const sp=.5+hr(i,3,5)*3,x=COLS-((t*sp*4+hr(i,1,5)*COLS)%COLS),y=Math.floor(hr(i,2,5)*ROWS);pt(x,y,sp>2.5?'-':sp>1.5?'.':'\u00b7',sp>2.5?6:5)}const L=[['  __/\\__','=<|_O__|>','  \\/  \\/'],[' _/\\_','<|__|>']];for(let k=0;k<3;k++){const x=Math.floor(COLS*(.2+k*.25)+Math.sin(t*.5+k)*2),y=3+k*4;sp(x,y,L[k%2],k?6:1);for(let j=1;j<4;j++)pt(x-j,y+1,j<2?'=':'-',3)}},
};
let sceneKey='void',sceneVar=null,glitch=0,t0=performance.now(),lastF=0;
function frame(now){requestAnimationFrame(frame);if(now-lastF<80)return;lastF=now;draw((now-t0)/1000);if(typeof drawMini==='function'&&now-lastMini>400){lastMini=now;drawMini((now-t0)/1000)}}
function draw(t){clear();(SC[sceneKey]||SC.void)(t,sceneVar);if(S&&S.strat&&['event','result','trail','duel','oracle'].includes(S.scr))worldMarks(t);if(S&&S.mood&&['result','trail'].includes(S.scr))moodMarks(t);let amb=S&&S.scr!=='start'?Math.max(0,3-S.st.peace)*.004:0;if(glitch>0||Math.random()<amb){const g=glitch>0?glitch:.25;for(let y=0;y<ROWS;y++){if(Math.random()<g*.5){const off=Math.floor((Math.random()-.5)*g*14);G[y]=G[y].slice(off).concat(G[y].slice(0,off));C[y]=C[y].slice(off).concat(C[y].slice(0,off))}for(let x=0;x<COLS;x++)if(Math.random()<g*.35){G[y][x]='#%&@$!?/\\|<>=+'[Math.floor(Math.random()*14)];C[y][x]=[2,3,4,6][Math.floor(Math.random()*4)]}}}if(warpK>=0)warpArt(t);flush(t)}

/* the scene reacts to your world */
function worldMarks(t){const L=S.st,y0=curY(),R=ROWS-1,tf=Math.floor(t*4);
if(L.life>=6&&y0>-4.5e8)for(let x=1;x<COLS;x+=5+(x%3))pt(x,R-1,Math.sin(t*1.5+x)>0?'"':',',1);
if(L.life<=2)for(let x=0;x<COLS;x+=3)if(hr(x,1,13)<.5)pt(x,R-1,'.',5);
if(L.peace<=2&&y0>-2e6)for(let i=0;i<4;i++){const x=Math.floor(hr(i,1,17)*COLS);pt(x,R-1,hr(i,tf,3)>.4?'^':'*',2);pt(x,R-2-Math.floor(hr(i,tf,5)*3),'(',5)}
if(L.tech>=6&&y0>-1e4)for(let i=0;i<6;i++){const x=Math.floor(hr(i,2,19)*COLS);if(Math.sin(t*3+i)>.3)pt(x,1,'*',6)}
if(L.tech>=8&&y0>1800)for(let x=0;x<COLS;x+=2)pt(x,0,(x+tf)%8?'-':'=',1);
if(L.peace>=7&&y0>-1e4){const x=Math.floor((t*5)%(COLS+6))-3;pt(x,3,'~',6);pt(x+1,3,'v',6)}
if(S.fp.includes('Dinosaurs survived')&&y0>-6.6e7){const x=Math.floor((t*3)%(COLS+8))-6;['  __ ','_/o )','  ||'].forEach((r,k)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')pt(x+i,R-3+k,r[i],1)})}
/* five-eyed swimmers: only in the early seas, a creature with five eyes on stalks */
if(S.fp.includes('Five-eyed animals')&&y0<-2.5e8){const x=Math.floor(COLS-((t*2)%(COLS+10)));['o o o o o',' \\|||/ ','=<(___)> '].forEach((r,k)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')pt(x+i,R-3+k,r[i],4)})}
if((S.fp.includes('Neanderthals survived')||S.fp.includes('Denisovans survived'))&&y0>-1e5){const x=Math.floor(COLS*.85);['O','|\\','/\\'].forEach((r,k)=>{for(let i=0;i<r.length;i++)pt(x+i,R-3+k,r[i],6)})}
if(S.scars)for(let i=0;i<S.scars;i++)pt(2+i*2,R,'x',2)}
/* after a roll the scene shows how it went: more life and light when it worked, red cracks and fading when it went wrong */
function moodMarks(t){const good=S.mood==='good',tf=Math.floor(t*3);if(good){for(let i=0;i<Math.floor(COLS/3);i++){const x=Math.floor(hr(i,1,77)*COLS),y=Math.floor(hr(i,2,77)*ROWS);if(G[y][x]===' '&&Math.sin(t*2+i)>.2)pt(x,y,hr(i,tf,5)>.6?'*':'+',1)}for(let x=0;x<COLS;x+=2)if(hr(x,3,79)>.55)pt(x,ROWS-1,Math.sin(t*2+x)>0?'"':',',1)}else{for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(G[y][x]!==' '&&hr(x,y,81)<.22){C[y][x]=5}}for(let i=0;i<Math.floor(COLS/6);i++){const x=Math.floor(hr(i,1,83)*COLS),y=ROWS-1-Math.floor(hr(i,2,83)*3);pt(x,y,hr(i,tf,7)>.5?'x':'/',7)}}}
function setScene(k,v){sceneKey=k;sceneVar=v||null;measure();if(RM)draw(1)}
window.addEventListener('resize',()=>{measure();if(RM)draw(1)});if(document.fonts)document.fonts.ready.then(()=>measure());
function flashScene(){if(RM)return;pre.classList.remove('flash');void pre.offsetWidth;pre.classList.add('flash')}
/* a time jump: the art becomes a tunnel of streaking stars; the old moment falls away, the new one forms out of it.
   Meanwhile the rest of the screen picks up interference (body.interf in css/style.css). Anu, Dec 15. */
let warpK=-1;
function warpArt(t){const k=warpK,I=Math.sin(Math.PI*k),cx=COLS/2,cy=ROWS/2;
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(hr(x,y,Math.floor(t*20))<I*1.1){G[y][x]=' ';C[y][x]=0}
  const sp=k<.5?k*2:2-k*2;
  for(let i=0;i<Math.round(COLS*1.6);i++){const a=hr(i,1,13)*6.283;let z=(hr(i,2,13)-t*(.4+sp*2.2))%1;if(z<=0)z+=1;const r=.06/z,len=1+sp*sp*9*(1-z),ca=Math.cos(a),sa=Math.sin(a);
    const g=Math.abs(ca)>.92?'─':Math.abs(sa)>.8?'│':ca*sa>0?'╲':'╱';for(let j=0;j<len;j++){const rr=r*COLS*.5+j;const x=cx+ca*rr,y=cy+sa*rr*.45;if(x<0||x>=COLS||y<0||y>=ROWS)break;pt(x,y,j===0?'·':g,z<.3?6:z<.6?1:5)}}}
function doWarp(ms=1150){return new Promise(r=>{if(RM){r();return}document.body.classList.add('interf');const st=performance.now();const iv=setInterval(()=>{const k=(performance.now()-st)/ms;warpK=Math.min(1,k);if(k>=1){clearInterval(iv);warpK=-1;document.body.classList.remove('interf');r()}},30)})}
function doGlitch(ms=900){return new Promise(r=>{if(RM){r();return}pre.classList.remove('tear');void pre.offsetWidth;pre.classList.add('tear');const st=performance.now();const iv=setInterval(()=>{const k=(performance.now()-st)/ms;glitch=k<.5?.2+k*1.4:Math.max(0,.9-(k-.5)*1.8);if(k>=1){clearInterval(iv);glitch=0;r()}},40)})}
