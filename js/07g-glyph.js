/* Glyph light: the shared recipe from the art bible (https://claude.ai/artifact/ECmd4v7YBfiZX9z6ojijuK).
   One hero light built from density glyphs in one colour family, a halo behind it, solid things as dark
   cut-outs whose edges catch the light, motes only near the light, near-black ground.
   Works on the scene grid from js/07-art.js (G, C, COLS, ROWS, pt). Colours here are CSS strings, which
   flush() draws as they are; the old palette indexes 0-7 still work. Halos are drawn under the glyphs. */
const GL={
  RAMP:' .:-=+*#%@',
  /* a three-stop family from one colour: deep, pure, near-white */
  fam(base){const a=Array.isArray(base)?base:hexRgb(base||ART.eraHex),deep=a.map(v=>Math.round(v*.28+6)),hi=a.map(v=>Math.round(v+(250-v)*.85));
    return v=>{v=Math.max(0,Math.min(1,v));const c=v<.5?mixRgb(deep,a,v*2):mixRgb(a,hi,(v-.5)*2);return `rgb(${c[0]},${c[1]},${c[2]})`}},
  era(){return GL.fam(ART.era||[232,230,223])},
  ch(v){return GL.RAMP[Math.min(9,Math.max(1,Math.floor(v*10)))]},
  /* paint a light field: f(x,y) -> brightness 0..1; cells under lo stay empty */
  field(f,col=GL.era(),lo=.07,y0=0,y1=ROWS,x0=0,x1=COLS){for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const v=f(x,y);if(v>=lo)pt(x,y,GL.ch(v),col(Math.min(1,v)))}},
  /* brightness of a shaded disc of radius r (in rows) at cx,cy: darker rim, brighter core, a lit side, shimmer */
  disc(x,y,cx,cy,r,t=0,o={}){const asp=ART.lh/cw,d=Math.hypot((x-cx)/asp,y-cy)/r;
    if(d<1){let v=.42+.55*Math.pow(1-d*d,.7)+((o.lx||0)*(x-cx)/asp+(o.ly||0)*(y-cy))/r*.12;if(o.tex)v-=o.tex(x,y)?.15:0;return Math.min(1,v+(hr(x,y,Math.floor(t*6))-.5)*.08)}
    return (o.glow??.4)*Math.exp(-(d-1)*(o.fall??1.5))},
  /* halos drawn on the canvas under the glyphs: [col,row,radius in rows,rgb,alpha] */
  halos:[],
  halo(cx,cy,r,rgb=ART.era,a=.35){GL.halos.push([cx,cy,r,rgb||[232,230,223],a])},
  drawHalos(x){for(const [cx,cy,r,c,a] of GL.halos){const X=ART.ox+cx*cw,Y=ART.oy+cy*ART.lh,R=r*ART.lh,g=x.createRadialGradient(X,Y,R*.2,X,Y,R*2.6);g.addColorStop(0,rgbS(c,a));g.addColorStop(.45,rgbS(c,a*.35));g.addColorStop(1,rgbS(c,0));x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(X-R*2.6,Y-R*2.6,R*5.2,R*5.2);x.globalCompositeOperation='source-over'}GL.halos.length=0},
  /* cut-outs: mask is a Uint8Array COLS*ROWS (1 top half, 3 bottom half, 2 full); edges glow with light(x,y) */
  mask(){return new Uint8Array(COLS*ROWS)},
  cut(M,light,col=GL.era(),dark='#07060c'){for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const m=M[y*COLS+x];if(!m)continue;const v=Math.min(1,light(x,y)*1.3);
    if(m!==2){pt(x,y,m===1?'▀':'▄',v>.14?col(v):dark);continue}const up=y>0&&(!M[(y-1)*COLS+x]||M[(y-1)*COLS+x]===1);pt(x,y,'█',up&&v>.2?col(v*.6):dark)}},
  /* stamp a square-pixel shape into a mask. f(px,py,w) says if pixel px,py is solid; w = walk phase */
  stamp(M,f,w,h,x0,gy,s=1,dir=1,ph=0){const pw=Math.round(w*s),phh=Math.round(h*s),top=gy*2-phh,on=(px,py)=>px>=0&&py>=0&&px<pw&&py<phh&&f(dir>0?Math.floor(px/s):w-1-Math.floor(px/s),Math.floor(py/s),ph);
    for(let cy=Math.floor(top/2);cy<=gy;cy++){if(cy<0||cy>=ROWS)continue;for(let cx=0;cx<pw;cx++){const x=x0+cx;if(x<0||x>=COLS)continue;const a=on(cx,cy*2-top),b=on(cx,cy*2+1-top);if(!a&&!b)continue;const i=cy*COLS+x,c=a&&b?2:a?1:3;M[i]=M[i]===2||c===2?2:M[i]&&M[i]!==c?2:c}}
    return{x:x0,w:pw,top:Math.floor(top/2)}},
  /* box helper for masks: fill a rectangle of cells */
  box(M,x0,y0,x1,y1){for(let y=Math.max(0,y0);y<=Math.min(ROWS-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(COLS-1,x1);x++)M[y*COLS+x]=2},
  /* motes that only show near the light, drifting (dx,dy cells per second) */
  motes(n,light,t,col=GL.era(),dx=0,dy=-.3,seed=11,M=null){for(let i=0;i<n;i++){const x=((hr(i,1,seed)*COLS+t*dx*(.5+hr(i,4,seed)))%COLS+COLS)%COLS,y=((hr(i,2,seed)*ROWS+t*dy*(.5+hr(i,4,seed)))%ROWS+ROWS)%ROWS;
    const v=light(x|0,y|0);if(v<.18||hr(i,3,seed)>v+.15)continue;if(M&&M[(y|0)*COLS+(x|0)])continue;pt(x,y,hr(i,5,seed)>.9?'+':'·',col(Math.min(1,v+.35)))}},
  /* shapes in square pixels (one cell = 1 px wide, 2 px tall), facing right. From the savanna wallpaper. */
  E:(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1,
  SH:{}
};
GL.SH.elephant={w:31,h:21,f:(x,y,w)=>{const E=GL.E;if(E(x,y,12,9.5,11,6)||E(x,y,10,6.5,8,5)||E(x,y,24,7,4.6,4.6)||E(x,y,21,8.5,3.6,5.2))return 1;
  const tx=27+(y>15?(y-15)*.6:0);if(y>=8&&y<=19&&x>=tx&&x<=tx+1.6)return 1;
  for(const [lx,o] of [[3,0],[7,Math.PI],[15,Math.PI],[19,0]]){const sh=y>=17?Math.round(Math.sin(w+o)*1.2):0;if(y>=13&&y<=20&&x-sh>=lx&&x-sh<=lx+2)return 1}return 0}};
GL.SH.person={w:7,h:16,f:(x,y,w)=>{const E=GL.E;if(E(x,y,3,2,1.6,1.8))return 1;if(y>=4&&y<=9&&x>=1&&x<=5)return 1;
  const s=Math.round(Math.sin(w)*1);if(y>=10&&y<=15&&(x===2-(y>12?s:0)||x===4+(y>12?s:0)))return 1;return 0}};
GL.SH.acacia={w:44,h:26,f:(x,y)=>{const cw2=[30,38,42,44,40,30][Math.min(5,y)];if(y<=5&&Math.abs(x-22+Math.sin(y)*1.5)<=cw2/2&&!(y===0&&hr(x,1,7)<.35))return 1;
  if(y>=5&&y<=25){if(y>=15&&(x===21||x===22))return 1;const u=(15-y)/10;if(y<15&&(Math.round(21-u*12)===x||Math.round(22+u*11)===x||(y>9&&Math.round(21-u*4)===x)))return 1}return 0}};
