/* Scenes redrawn in glyph light (art bible). Each overrides an SC entry; older versions stay in
   07-art.js / 07b / 07c / 19c / 19d as fallbacks. Add new ones here, one hero light each. */
Object.assign(SC,{
  /* Toba: the eruption is the hero light. A glowing column of glyph fire rises from the crater; the cone is a
     dark cut-out whose rim catches it; ash falls (v='ash') and embers show only near the glow. */
  volcano(t,v){const ash=v==='ash',cx=Math.round(COLS*(ash?.6:.5)),g=ROWS-1,top=Math.round(ROWS*(ash?.45:.38)),col=GL.fam([255,120,50]);
    const vent=(x,y)=>{const asp=ART.lh/cw,dx=(x-cx)/asp,h=top-y,w=1.2+Math.max(0,h)*.55;let v=0;
      if(h>=-1){const core=Math.exp(-(dx*dx)/(w*w)),fl=.75+.25*Math.sin(t*3+y*.7);v=core*fl*Math.exp(-Math.max(0,h)/(ROWS*.55))}
      return v+.35*Math.exp(-Math.hypot(dx,y-top)/5)+.12*Math.exp(-(g-y)/3)};
    GL.halo(cx,top,4,[255,110,50],.45);
    GL.field(vent,col,.08);
    const M=GL.mask();for(let y=top;y<=g;y++){const w=Math.round((y-top)*1.7+1);for(let x=cx-w;x<=cx+w;x++){if(y===top&&Math.abs(x-cx)<2)continue;if(x>=0&&x<COLS)M[y*COLS+x]=2}}
    GL.cut(M,vent,col);
    /* lava rivers on the cone, the only lit lines inside the cut-out */
    for(const s of [-1,1])for(let y=top+1;y<=g;y++){const x=cx+s*Math.round((y-top)*(.6+.25*Math.sin(y*.5)));const k=hr(x,y,Math.floor(t*4));if(k<.75)pt(x,y,k<.3?'#':'*',col(.55+k*.3))}
    GL.motes(Math.round(COLS*ROWS/14),vent,t,col,ash?1.2:.3,ash?.9:-1.2,7,M);
    if(ash)for(let i=0;i<COLS*1.2;i++){const x=(hr(i,1,4)*COLS+t*1.5)%COLS,y=(hr(i,2,4)*ROWS+t*.8)%ROWS;if(!M[(y|0)*COLS+(x|0)]&&vent(x|0,y|0)<.15)pt(x,y,':','#3a3038')}}
});
