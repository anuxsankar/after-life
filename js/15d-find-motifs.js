/* Find card motifs (Anu, Dec 16: "simple but specific art" on every reward card, grouped if there are many).
   The 100 finds and 22 legends fall into 24 motif groups by what they are (a ship, a book, a gear, a vaccine...).
   Each motif is a small glyph-light vignette; the card's kind colour tints it, and its rarity changes the ground:
   common plain, rare a field of stars, epic slow rays, legendary a gold sweep and drifting sparks.
   Palette: 0 grey, 1 kind colour, 2 fire, 3 water, 4 pale, 5 dim, 6 white, 7 red, 9 deep kind colour, 10 cut-out. */
(function(){
const F=Math.floor,R=Math.round,TAU=Math.PI*2,RP=' .:-=+*#%@';const hr=(x,y,s)=>GART.hr(x,y,s);
function glow(a,cx,cy,r,k=1,c=1){for(let y=F(cy-r);y<=cy+r+1;y++)for(let x=F(cx-r*2.2);x<=cx+r*2.2+1;x++){const d=Math.hypot((x-cx)/2.2,y-cy)/r;if(d>=1)continue;const v=Math.pow(1-d,1.4)*k;if(v<.12)continue;a.pe(x,y,RP[Math.min(9,Math.max(1,F(v*10)))],v>.72?6:v>.3?c:5)}}
const cut=(a,x,y,ch='█')=>a.pt(x,y,ch,10);
function rows(a,x,y,L,c=10){L.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!==' ')a.pt(x+i,y+j,r[i],c)})}
function ground(a,y,ch='▀'){for(let x=0;x<a.W;x++)a.pt(x,y,ch,10)}
const M={
 cell:(a,t)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2-.5,sp=Math.max(0,Math.sin(t*.6))*3;[-1,1].forEach(s=>{const x=cx+s*sp;glow(a,x,cy,H*.42,.95);a.pt(x,cy,'█',6)})},
 axe:(a,t)=>{const W=a.W,H=a.H,cx=W/2,g=H-1;glow(a,cx,g-3,H*.5,.6);rows(a,R(cx-3),g-5,['  ▄▄  ',' ▟██▙ ','▐████▌',' ▜██▛ ','  ▀▀  ']);if(F(t*2)%4===0)a.pt(R(cx+4),g-4,'∙',6);ground(a,g)},
 shell:(a,t)=>{const W=a.W,H=a.H,cx=W/2,g=H-1;glow(a,cx,g-2,H*.5,.6);rows(a,R(cx-7),g-5,['    ▄▄▄▄▄▄    ','  ▄█▀▀█▀▀█▄▄  ','▄█▀ █  █  █▀█▄','█▄▄▄█▄▄█▄▄█▄▄█','  ▀▀▀▀▀▀▀▀▀▀  ']);ground(a,g)},
 creature:(a,t)=>{const W=a.W,H=a.H,g=H-1,x=R(W/2-4+Math.sin(t*.5)*Math.max(0,W/2-6));glow(a,W*.7,1,H*.5,.6,1);rows(a,x,g-3,['    ▄▄ ','▄▄▄███▀','█████▀ ','▐▌ ▐▌  ']);a.pt(x+5,g-3,'▄',6);ground(a,g)},
 plant:(a,t)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2),gr=Math.min(1,(t*.15)%1.3);glow(a,cx,g-2-gr*3,2+gr*3,.7,1);const h=1+F(gr*(H-3));for(let y=g-h;y<g;y++)a.pt(cx,y,'│',9);for(let k=0;k<h-1;k++){const y=g-1-k;if(k%2)a.pt(cx-1-F(k/3),y,'╲',1);else a.pt(cx+1+F(k/3),y,'╱',1)}a.pt(cx,g-h-1,'▲',6);ground(a,g)},
 eye:(a,t)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2-.5,ew=Math.min(W*.35,H*3),eh=H*.4,b=(t*.3)%1>.95;for(let x=-ew;x<=ew;x+=.5){const l=b?.2:eh*(1-(x/ew)**2);a.pt(cx+x,cy-l,'▄',0);a.pt(cx+x,cy+l,'▀',0)}if(!b){const lx=Math.sin(t*.8)*ew*.25;glow(a,cx+lx,cy,H*.3,1);a.pt(cx+lx,cy,'█',10)}},
 stones:(a,t)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.75,1,H*.45,.8,2);for(let r=0;r<Math.min(4,H-2);r++){const w=F(W*.5)-r*4,x0=F(W*.3)-F(w/2)+r*2;for(let x=x0;x<x0+w;x++)cut(a,x,g-1-r,(x+r)%4===0?'▌':'█')}ground(a,g)},
 book:(a,t)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),pw=Math.min(9,F(W*.3)),rd=(t*.2)%1;glow(a,cx,cy,H*.45,.5);for(let y=cy-2;y<=cy+2;y++){for(let x=cx-pw;x<cx;x++)a.pt(x,y,'▒',10);for(let x=cx+1;x<=cx+pw;x++)a.pt(x,y,'▒',10)}a.pt(cx,cy-2,'▄',0);for(let y=cy-1;y<=cy+2;y++)a.pt(cx,y,'│',0);
   let n=0;const tot=8;for(let y=cy-1;y<=cy+1;y++)for(const s of[-1,1]){const on=n++<rd*tot*1.2;for(let k=1;k<pw-1;k++)if(hr(k,y,s)>.3)a.pt(cx+s*k,y,'─',on?6:5)}},
 globe:(a,t)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2-.5,r=H*.42;for(let y=F(cy-r);y<=cy+r;y++)for(let x=F(cx-r*2.2);x<=cx+r*2.2;x++){const dx=(x-cx)/2.2/r,dy=(y-cy)/r,d=dx*dx+dy*dy;if(d>1)continue;const lon=F((Math.atan2(dx,Math.sqrt(1-d))+t*.3)*3),land=hr(lon,F(dy*4+4),3)>.55;const l=Math.max(0,-dx*.6-dy*.4+Math.sqrt(1-d)*.6);a.pt(x,y,land?(l>.5?'▓':'▒'):RP[Math.max(2,Math.min(9,F(l*10)))],land?(l>.4?4:0):3)}glow(a,cx,cy,r*1.4,.35,3)},
 fire:(a,t)=>{const W=a.W,H=a.H,g=H-1,cx=W/2;glow(a,cx,g-2,H*.55,1,2);for(let i=0;i<10;i++){const ph=(t*.8+hr(i,1,3))%1;a.pe(cx+Math.sin(t*3+i)*ph*2,g-2-ph*(H-3),'∙',2)}a.pt(cx,g-1,Math.sin(t*11)>0?'▲':'█',6);rows(a,R(cx-3),g,['▀▀▀▀▀▀▀'])},
 pot:(a,t)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-3,H*.45,.6);rows(a,cx-3,g-4,[' ▄███▄ ','███████','▀█████▀','  ▀▀▀  ']);a.tx(cx-2,g-3,'▒▒▒▒▒',1);for(let i=0;i<5;i++){const ph=(t*.4+i/5)%1;a.pe(cx-2+i,g-5-ph*2,'·',1)}ground(a,g)},
 ship:(a,t)=>{const W=a.W,H=a.H,sea=H-2,x=F(W*.3+Math.sin(t*.4)*2);glow(a,W*.8,1,H*.45,.7,1);for(let y=sea;y<H;y++)for(let xx=0;xx<W;xx++){const s=Math.sin(xx*.5-t*2+y);if(s>.6)a.pt(xx,y,'─',3)}rows(a,x,sea-4,['   ▐▌   ','  ▄█▌▄  ',' ▟██▌██▖','▀▀▀▀▀▀▀▀']);a.pt(x+4,sea-4,'▀',6)},
 gear:(a,t)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2-.5,r=H*.38;for(let k=0;k<16;k++){const q=t*.8+k/16*TAU;a.pt(cx+Math.cos(q)*r*2.2,cy+Math.sin(q)*r,k%2?'▓':'█',k%2?0:1)}for(let k=0;k<4;k++){const q=t*.8+k/4*TAU;for(let rr=.8;rr<r;rr+=.5)a.pt(cx+Math.cos(q)*rr*2.2,cy+Math.sin(q)*rr,'·',0)}glow(a,cx,cy,r*.9,.9)},
 signal:(a,t)=>{const W=a.W,H=a.H,cx=F(W*.2),g=H-1;for(let y=g-4;y<=g;y++)a.pt(cx,y,'│',0);a.pt(cx,g-5,'█',6);glow(a,cx,g-5,1.6,.9);for(let k=0;k<3;k++){const r=((t*.7+k/3)%1)*W*.75;for(let q=-1.3;q<1.3;q+=.08)a.pe(cx+Math.cos(q)*r,g-5+Math.sin(q)*r*.35,r<W*.4?')':'·',r<W*.4?1:5)}ground(a,g)},
 medicine:(a,t)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),p=.8+Math.sin(t*2)*.2;glow(a,cx,cy,H*.48,p);for(let y=cy-2;y<=cy+2;y++)a.pt(cx,y,'█',6);for(let x=cx-4;x<=cx+4;x++)a.pt(x,cy,'█',6)},
 rocket:(a,t)=>{const W=a.W,H=a.H,cx=F(W/2),ly=H-4-((t*1.5)%(H+4))+3;for(let i=0;i<F(W*.4);i++)a.pe(hr(i,1,4)*W,hr(i,2,4)*H,'·',5);rows(a,cx-1,R(ly)-3,[' ▲ ','███','███','▟█▙']);glow(a,cx,R(ly)+1.5,1.8,1,2)},
 star:(a,t)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2-.5;for(let i=0;i<F(W*.6);i++)a.pe(hr(i,1,7)*W,hr(i,2,7)*H,Math.sin(t*2+i)>.8?'∙':'·',5);glow(a,cx,cy,H*.45,1);const k=F(H*.4);for(let i=-k;i<=k;i++){a.pt(cx,cy+i,i===0?'█':'│',6);a.pt(cx+i*2,cy,i===0?'█':'─',6)}},
 people:(a,t)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2);glow(a,cx,g-3,H*.5,.9,2);a.pt(cx,g-1,'▲',6);const n=Math.min(6,F(W/5));for(let i=0;i<n;i++){const x=R(cx+(i-(n-1)/2)*4.2);if(Math.abs(x-cx)<2)continue;a.pt(x,g-2,'▄',10);a.pt(x,g-1,'█',10)}ground(a,g)},
 hands:(a,t)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2),m=Math.max(0,F(3-((t*.5)%1)*4));glow(a,cx,cy,H*.35,m===0?1:.4);rows(a,cx-7-m,cy,['▄▄▄▄▄▖','▀▀▀▀▀▘']);rows(a,cx+2+m,cy,['▗▄▄▄▄▄','▝▀▀▀▀▀'])},
 music:(a,t)=>{const W=a.W,H=a.H;glow(a,W*.5,H/2,H*.45,.5);for(let i=0;i<4;i++){const x=F(W*(.2+i*.2)),y=F(H/2+Math.sin(t*2+i*1.3)*(H*.25));a.pt(x,y,'█',6);a.pt(x+1,y,'▌',1);for(let k=1;k<3;k++)a.pt(x+1,y-k,'│',1);a.pt(x+2,y-2,'╲',1)}},
 coins:(a,t)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.55,g-3,H*.5,.8,1);[[.3,2],[.5,4],[.7,3]].forEach(([v,h])=>{const x=F(W*v);for(let k=0;k<h;k++)a.tx(x-2,g-1-k,'▄██▄',k===h-1?1:0)});const ph=(t*.6)%1;a.pt(W*.5,ph*(g-5),'■',6);ground(a,g)},
 feet:(a,t)=>{const W=a.W,H=a.H,g=H-1,n=F((t*1.2)%8);glow(a,W*.85,1,H*.4,.6,2);for(let i=0;i<=Math.min(n,6);i++){const x=F(W*.1+i*W*.12),y=g-1-(i%2);a.tx(x,y,'▄▖',i===n?1:9)}ground(a,g,'▓')},
 mind:(a,t)=>{const W=a.W,H=a.H,cx=W/2,cy=H/2-.5;rows(a,R(cx-4),F(cy-2),['▗▄▄▄▄▄▄▖','▐█▀██▀█▌','▐██████▌','▝▀▀▀▀▀▀▘']);a.pt(R(cx-2),F(cy-1),'█',Math.sin(t*3)>0?6:1);a.pt(R(cx+1),F(cy-1),'█',Math.sin(t*3)>0?6:1);glow(a,cx,cy,H*.48,.5);for(let k=0;k<3;k++){const r=((t*.5+k/3)%1)*W*.5;a.pe(cx-r,cy,'·',1);a.pe(cx+r,cy,'·',1)}},
 handprint:(a,t)=>{const W=a.W,H=a.H,cx=F(W/2),cy=F(H/2);for(let y=0;y<H;y++)for(let x=0;x<W;x++)a.pt(x,y,hr(x,y,3)>.6?'▓':'█',10);glow(a,F(W*.15),H-2,H*.5,.7,2);rows(a,cx-3,cy-2,['▌▐ ▌▐ ','▐█████','▐████▌',' ▀██▀ '],2)},
 arches:(a,t)=>{const W=a.W,H=a.H,g=H-1;glow(a,W*.5,g-1,H*.45,.6);for(let x=0;x<W;x++)cut(a,x,F(H*.3),'▀');for(let i=0;i<W;i+=6)for(let y=F(H*.3)+1;y<g;y++){cut(a,i,y);cut(a,i+1,y,'▌')}for(let x=0;x<W;x++)if(Math.sin(x*.6-t*3)>.4)a.pt(x,F(H*.3)-1,'~',3);ground(a,g)},
 sundial:(a,t)=>{const W=a.W,H=a.H,g=H-1,cx=F(W/2),q=-Math.PI*.9+((t*.08)%1)*Math.PI*.8;glow(a,cx+Math.cos(q)*W*.4,g-1+Math.sin(q)*H*.9,1.6,1,2);rows(a,cx-4,g-1,['▄▄▄▄▄▄▄▄▄']);a.pt(cx,g-2,'▲',0);for(let r=1;r<W*.3;r++)a.pe(cx-Math.cos(q)*r,g-1,'─',9);ground(a,g)}};
/* every find and legend, by name, to its motif */
const RULES=[[/stromatolite|cell|spark/i,'cell'],[/shell|trilobite/i,'shell'],[/fish|grazers|raptor/i,'creature'],[/fern|seed|grove|herb|park|forest|gardener/i,'plant'],
 [/first eye|oracle|shaman|dream/i,'eye'],[/hoard|wall|göbekli|pyramid|castle|guild/i,'stones'],[/law|scroll|notebook|encyclop|library|canon|carta|newspaper|lovelace/i,'book'],
 [/marble|earthrise|council|climate/i,'globe'],[/axe/i,'axe'],[/fire pit/i,'fire'],[/pot|granary|feast|fields/i,'pot'],[/ship|fleet|caravan|silk road/i,'ship'],
 [/engine|railway|press|fusion|robot|free energy/i,'gear'],[/telegraph|phone|news|fact|web|online|open-source|mind link|transistor/i,'signal'],
 [/vaccine|penicillin|red cross|nurse|hospital|healer|doctor|clinic|gene|hippocrates|nightingale/i,'medicine'],[/rocket|space station|moon base|apollo|mars|colony/i,'rocket'],
 [/sun|stars|star |future|map in/i,'star'],[/hunters|tribe|elders|union|family|school|suffrag|baby|income|kill/i,'people'],[/handshake|peace|treaty|marshall|arkhipov/i,'hands'],
 [/song|choir|football|cup/i,'music'],[/stock|index fund|treasure/i,'coins'],[/footprint/i,'feet'],[/machine|drone|kind machine/i,'mind'],[/cave paint/i,'handprint'],[/aqueduct|roman road/i,'arches'],[/sundial/i,'sundial']];
const motifOf=n=>{for(const[re,m]of RULES)if(re.test(n||''))return m;return null};
/* rarity grounds: drawn first, on empty cells only, so the motif sits on top */
const GROUND={rare:(a,t)=>{for(let i=0;i<F(a.W*a.H/12);i++)a.pe(hr(i,1,21)*a.W,hr(i,2,21)*a.H,Math.sin(t*2+i)>.7?'∙':'·',5)},
 epic:(a,t)=>{const cx=a.W/2,cy=a.H/2;for(let k=0;k<10;k++){const q=k/10*TAU+t*.15;for(let r=a.H*.45;r<a.W*.6;r+=1.5)a.pe(cx+Math.cos(q)*r*2,cy+Math.sin(q)*r*.5,'·',9)}},
 legendary:(a,t)=>{const s=((t*.35)%1.6-.3)*a.W;for(let y=0;y<a.H;y++)for(let x=0;x<a.W;x++){const d=Math.abs(x-s-y*1.5);if(d<.8&&y%2===0)a.pe(x,y,'╱',1);else if(d<2.5&&(x+y)%3===0)a.pe(x,y,'·',1)}for(let i=0;i<8;i++){const ph=(t*.3+hr(i,1,9))%1;a.pe(hr(i,2,9)*a.W,a.H-ph*a.H,'∙',6)}}};
window.FINDMOTIF={M,motifOf,GROUND};
})();
