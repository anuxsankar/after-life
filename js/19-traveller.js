/* After Life: traveller */
/* ---------- traveller totem ---------- */
function driftPct(){if(!S||!S.strat)return 0;let d=0;for(const k in S.st)d+=Math.abs(S.st[k]-4);d+=S.fp.length*3+(S.branch?3:0);return Math.min(100,Math.round(d*2.2))}
const tplant=$('#tplant'),tlab=$('#tlab');if(matchMedia('(min-width:601px)').matches){const tt=$('#totem');tt.classList.add('tframe');tt.insertAdjacentHTML('afterbegin','<p class="sh">Your traveller</p>');$('#side').prepend(tt)}
function figForm(){if(S.galaxy&&S.ended)return'light';const y=curY();if(!S.cur||y<-5.4e8)return'cells';if(y<-6.6e7)return'fish';if(y<-7e6)return'mammal';if(y<-2e6)return'ape';if(y<-1e4)return'cave';if(y<1760)return'farmer';if(y<1990)return'worker';if(y<2100)return'modern';if(y<1e6)return'cyber';return S.ended&&S.galaxy?'light':'cyber'}
function figMood(){if(S.scr==='death')return'gone';if(!S.strat)return'steady';const v=TR().map(k=>S.st[k]),mn=Math.min(...v),av=v.reduce((a,b)=>a+b,0)/v.length;if(mn<=1||(S.clock&&S.clock<60))return'dying';if(driftPct()>=55)return'strange';if(mn<=3)return'strained';if(mn>=6&&av>=6.5)return'thriving';return'steady'}
function figReact(){const e=S.cur&&byId[S.cur];if(!e||!['event','result'].includes(S.scr))return null;if(S.scr==='result'&&S.last&&S.last.o===0&&e.loss&&e.ch[S.last.i].soft)return null;const sc=e.sc,sub=e.sub;if(sc==='ice'||e.id==='snow')return'cold';if(sub==='Disease'||e.id==='plague')return'sick';if(sc==='volcano'||sc==='asteroid'||e.id==='toba'||e.id==='erupt'||e.id==='dying')return'ash';if(sc==='flash'||sc==='heat'||e.id==='fire')return'fire';if((sc==='sea'||sc==='ocean')&&e.w!=='small')return'rain';return null}
function figSprite(f,k,mood){const L=[' / \\ ','  |\\ ','  |  ',' /|  '][k%4],hunch=mood==='strained'||mood==='dying';const H=(hat,head,arms,item)=>{const rows=[hat,head,arms,'  |  ',L];if(hunch){rows[0]=' '+rows[0];rows[1]=' '+rows[1]}return rows};
switch(f){case'cells':{const p=k%6;return p<2?['','  .--.  ',' ( .o )'," '--'  ",'']:p<4?['',' .---.  ','( . o )'," '---'  ",'']:['','  .-~.  ',' ( o. )'," '~-'  ",'']}
case'fish':{return['','',k%2?' ><(((°>':'>=<(((°>','','']}
case'mammal':{return['','','  __    ','~(  \'o> ',k%2?' ^^  ^^ ':'  ^ ^^ ^']}
case'ape':{return['','   __  ','  (oo) ',k%2?' /||\\  ':'  ||\\\\ ',k%2?' /  \\  ':'  ) (  ']}
case'cave':return H('  ## ','  o  ',' /|\\'+(k%2?'*':'!'),'');
case'farmer':return H(' _^_ ','  o  ',' /|\\_','');
case'worker':return H('  n  ','  o  ',' /|\\T','');
case'modern':return H('     ','  o[]',' /|  ','');
case'cyber':return H('  =  ',' [o=]',' /|=\\','');
case'light':return H(' \\*/ ','- o -',' /|\\ ','')}}
let figGone=0;
function drawPlant(t){if(!tplant||!S)return;const W=15,Hh=6,g=Array.from({length:Hh},()=>Array(W).fill(' '));const P=(x,y,c)=>{x=Math.round(x);if(x>=0&&x<W&&y>=0&&y<Hh)g[y][x]=c};const f=figForm(),mood=figMood(),re=figReact(),p=driftPct();const sp={thriving:7,steady:5,strained:3,strange:6,dying:2,gone:0}[mood];const k=Math.floor(t*sp);
let rows=figSprite(f,k,mood).map(r=>r||'');if(mood==='strange'){rows=rows.map(r=>r.replace(/o(?![>\]=])/,'%').replace('|','¦'))}if(mood==='thriving'&&f!=='cells'&&f!=='fish')rows=['',...rows].slice(-5);
const ox=4,oy=0;if(mood==='gone'){figGone=Math.min(1,figGone+.04)}else figGone=0;rows.forEach((r,y)=>{for(let i=0;i<r.length;i++){if(r[i]===' ')continue;let c=r[i];if(mood==='gone'&&hr(i,y,7)<figGone){c=hr(i,y,Math.floor(t*6))<.5?'.':' ';P(ox+i,Math.min(Hh-1,oy+y+Math.floor(figGone*3)),c);continue}if(mood==='dying'&&hr(i,y,Math.floor(t*3))<.12)c=':';P(ox+i,oy+y+(f==='fish'?Math.round(Math.sin(t*3)):0),c)}});
for(let i=0;i<(S.scars||0);i++)P(ox+3+i,oy+2,'x');
for(let x=0;x<W;x++)P(x,Hh-1,f==='fish'||f==='cells'?((x+k)%4?'~':' '):((x+k)%3?'.':'_'));
if(re==='fire')for(let i=0;i<4;i++)P(ox+1+Math.floor(hr(i,Math.floor(t*8),3)*5),Math.floor(hr(i,2,Math.floor(t*8))*3),'^*\''[i%3]);
if(re==='cold'){for(let i=0;i<5;i++)P(Math.floor(hr(i,1,9)*W),Math.floor((t*2+hr(i,2,9)*5)%(Hh-1)),'*');}
if(re==='rain')for(let i=0;i<6;i++)P(Math.floor(hr(i,1,5)*W),Math.floor((t*6+hr(i,2,5)*5)%(Hh-1)),'/');
if(re==='ash')for(let i=0;i<6;i++)P(Math.floor(hr(i,1,4)*W),Math.floor((t*1.5+hr(i,2,4)*5)%(Hh-1)),'.');
if(re==='sick')P(ox+5,1,Math.sin(t*4)>0?'~':'°');
if(mood==='strange'&&Math.sin(t*5)>.7)P(ox+Math.floor(hr(1,Math.floor(t*5),2)*6),Math.floor(hr(2,Math.floor(t*5),2)*4),'@');
const shake=(re==='cold'||mood==='strained')&&Math.sin(t*20)>0?' ':'';tplant.textContent=g.map(r=>shake+r.join('')).join('\n');
const col={thriving:'var(--a)',steady:'var(--a)',strained:'color-mix(in srgb,var(--a) 60%,#6e6c67)',strange:'#c48bff',dying:Math.sin(t*6)>0?'var(--hot)':'#6e6c67',gone:'#6e6c67'}[mood];tplant.style.color=re==='fire'?'var(--fire)':re==='cold'?'var(--water)':re==='sick'?'#9acd32':col;tplant.style.opacity=mood==='gone'?1-figGone*.7:mood==='steady'?.9:1;
tlab.textContent=`${p}% from our world`;$('#totem').setAttribute('aria-label',`Your traveller, ${FORMNAME[f]}, ${mood==='gone'?'gone':mood}. This world is ${p}% different from ours.`)}
setInterval(()=>{if(!document.hidden)drawPlant(RM?0:performance.now()/1000)},RM?2000:120);
