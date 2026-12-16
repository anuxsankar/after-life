/* Glyph-light pass (art bible; Dec 16). The 50 era and moment scenes drawn on Dec 15 used the era colour for solid
   shapes, so hills, trees and buildings glowed as brightly as the light. This pass runs after every scene draws and
   brings them into the bible without redrawing each one:
   1. solid block shapes become dark cut-outs, and their top edge catches the light in the era colour;
   2. every bright white body (a sun, a moon, a lamp) becomes a hero light: density glyphs spread around it on empty
      cells, white at the core, the era colour further out, with a soft halo drawn under the glyphs.
   Scenes built for the bible already (first life, Toba) are skipped. */
/* world dials: scenes read the run so the art reacts to your choices. wd('life') is 0..1 from the Life bar (5 = .5);
   k stretches it (k>1 reaches full sooner). Outside a run every dial sits at the middle. */
function wd(stat,k=1){const v=S&&S.st&&S.st[stat]!=null?S.st[stat]:5;return Math.max(0,Math.min(1,v/10*k))}
(function(){
const SOLID=new Set('█▓▒▀▄▌▐▟▙▛▜▖▗▘▝▚▞■▬▂▃▅▆▇'),RAMP=' .:-=+*#%@',CUT='#1a1d26';
const SKIP=new Set(['vents','volcano']);
window.GLYPH_SKIP=SKIP;
function pass(){if(SKIP.has(sceneKey)||(window.FILM_ON&&FILM_ON()))return;const W=COLS,H=ROWS,era=ART.era||[200,200,200];
  /* 1: find white light bodies before the cut-out recolour */
  const seen=new Uint8Array(W*H),bodies=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(seen[i]||C[y][x]!==6||!SOLID.has(G[y][x]))continue;
    const st=[i];seen[i]=1;let n=0,sx=0,sy=0;while(st.length){const j=st.pop(),yy=F2(j/W),xx=j%W;n++;sx+=xx;sy+=yy;
      for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=xx+dx,ny=yy+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const k=ny*W+nx;if(!seen[k]&&C[ny][nx]===6&&SOLID.has(G[ny][nx])){seen[k]=1;st.push(k)}}}
    if(n>=3)bodies.push([sx/n,sy/n,Math.sqrt(n)])}
  /* 2: solid shapes in the scene's own colours become cut-outs. Texture marks inside a shape join it.
     The top edge catches the light: the era colour near a hero light, a deeper tone of it further away. */
  const grp=c=>c===0||c===1||c===4||c===5||c===8||c===3,M=new Uint8Array(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(grp(C[y][x])&&SOLID.has(G[y][x]))M[y*W+x]=1;
  for(let y=1;y<H-1;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!M[i]&&G[y][x]!==' '&&grp(C[y][x])&&M[i+W]&&(M[i-W]||M[i-1]||M[i+1]))M[i]=2}
  /* only ground-standing or wide shapes are cut out; a floating subject (a cell, a fish, a comet) keeps its own light */
  {const L=new Int32Array(W*H).fill(-1);for(let i0=0;i0<W*H;i0++){if(!M[i0]||L[i0]>=0)continue;const st=[i0],cells=[];L[i0]=i0;let x0=W,x1=0,y1=0;
    while(st.length){const j=st.pop(),yy=F2(j/W),xx=j%W;cells.push(j);if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy>y1)y1=yy;for(const k of[j+1,j-1,j+W,j-W]){if(k<0||k>=W*H||L[k]>=0||!M[k])continue;if(Math.abs((k%W)-xx)>1)continue;L[k]=i0;st.push(k)}}
    if(!(y1>=H-3||x1-x0>=W*.35))for(const j of cells)M[j]=0}}
  const deep=rgbS(mixRgb(era,[10,11,16],.5)),near=(x,y)=>bodies.some(([bx,by,bs])=>Math.hypot((x-bx)/2.2,y-by)<3+bs*2);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!M[i])continue;const top=y===0||(!M[i-W]&&(G[y-1][x]===' '||C[y-1][x]===6||C[y-1][x]===2));
    C[y][x]=top?(near(x,y)?1:deep):CUT}
  /* 3: hero lights from the white bodies */
  for(const[cx,cy,s]of bodies.slice(0,3)){const r=Math.min(H*.45,1.2+s*1.25),t=performance.now()/1000;
    for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r*2.2);x<=cx+r*2.2;x++){if(x<0||y<0||x>=W||y>=H||G[y][x]!==' ')continue;const d=Math.hypot((x-cx)/2.2,y-cy)/r;if(d>=1)continue;
      const v=Math.pow(1-d,1.5)+(hr(x,y,Math.floor(t*3))-.5)*.1;if(v<.1)continue;G[y][x]=RAMP[Math.min(9,Math.max(1,Math.floor(v*10)))];C[y][x]=v>.7?6:v>.3?1:5}
    if(typeof GL!=='undefined')GL.halo(cx+.5,cy+.5,Math.max(1.2,s*.7),mixRgb(era,[255,255,255],.35),.28)}}
const F2=Math.floor;
/* hook in after the scene draws and before the frame is flushed */
const _flush=flush;window.flush=flush=function(t){try{if(S&&S.scr!=='start'&&G&&G.length===ROWS)pass()}catch(e){}return _flush(t)};
})();
