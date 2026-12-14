/* After Life: the epilogue on the end screen (Anu, Dec 14: "I need to feel rewarded").
   Adds, under the ending's title: animated postcards of the world at that time, the world in numbers,
   what life is like then, the run's key moments with their years, a journey strip from first life to the end,
   and the run in numbers. Everything is worked out from the run, so two runs never read quite the same. */

/* ---------- small helpers ---------- */
function epiSeed(){let h=7;(S.path||[]).forEach(p=>{for(const ch of p.id)h=(h*31+ch.charCodeAt(0))|0;h=(h*31+(p.o|0))|0});return hr(h,3,17)}
function bigWords(n){if(n>=1e24)return 'over a trillion trillion';const U=[[1e18,'billion billion'],[1e15,'million billion'],[1e12,'trillion'],[1e9,'billion'],[1e6,'million'],[1e3,'thousand']];for(const[v,w]of U)if(n>=v){const x=n/v;return `${x>=100?Math.round(x):+x.toFixed(x>=10?0:1)} ${w}`}return Math.round(n).toLocaleString('en-US')}
function niceInt(n){const p=Math.pow(10,Math.max(0,Math.floor(Math.log10(Math.max(1,n)))-1));return Math.round(n/p)*p}
function ageWords(y){let a=Math.abs(y);if(a>=1e4)a=niceInt(a);if(a>=1e9)return `${+(a/1e9).toFixed(1)} billion years`;if(a>=1e6)return `${+(a/1e6).toFixed(1)} million years`;return `${Math.round(a).toLocaleString('en-US')} years`}
function epiEndY(R){if(R.rec.endY!=null)return R.rec.endY;const b=S.branch;return b&&byId[FINAL[b]]?byId[FINAL[b]].y:2026}
const FIRST_LIFE=-3.8e9;

/* ---------- the world at the end, in numbers ---------- */
function epiNumbers(R){const sv=k=>clamp(S.st[k]??5,0,10);const sd=epiSeed();const pv=sv('people'),lv=sv('life'),best=R.rec.galaxy,b=S.branch;
 const endY=epiEndY(R);const out=[];
 const add=(v,l,t)=>out.push({v,l,t});
 if(R.rec.bad){add('None','People alive','');
  add(ageWords(endY-FIRST_LIFE),'How long the story lasted','From the first living cells to the end of humanity.');
  add(ageWords(7.6e9-endY),'How long Earth lasted without us','Until the sun swelled up and swallowed it.');}
 else if(b==='stars'){const worlds=niceInt((best?42000:6000)*(.7+pv*.08)*(.8+sd*.5));const per=(best?2.5e9:9e8)*(.6+pv*.1);
  add(bigWords(worlds*per),'People alive',`Spread across ${worlds.toLocaleString('en-US')} worlds.`);
  add(worlds.toLocaleString('en-US'),'Worlds with people on them',best?'Joined as one, in every arm of the galaxy.':'Scattered, and mostly out of touch.');
  add(`${niceInt((best?70000:12000)*(.8+sd*.4)).toLocaleString('en-US')} light years`,'Farthest world from Earth','A light year is how far light travels in a year. The galaxy is about 100,000 light years across.');}
 else if(b==='garden'){const worlds=niceInt((best?60:12)*(.7+lv*.08)*(.8+sd*.5));
  add(bigWords(3e9*(.6+pv*.08)),'People on Earth','Fewer than in 2026, and nobody goes hungry.');
  add(bigWords(8.7e6*(.6+lv*.09)),'Kinds of plants and animals','Today there are about 8.7 million. Most of the lost ones came back.');
  add(worlds.toLocaleString('en-US'),'Other worlds turned green',best?'Planted only where nothing lived before.':'Planted everywhere, crowding out what was there.');}
 else if(b==='machines'){const suns=niceInt((best?1000:300)*(.8+sd*.6));
  add(bigWords(6e10*(.6+pv*.08)),'People alive',`Living around ${suns.toLocaleString('en-US')} suns.`);
  add(bigWords(1e18*(.5+sd)),'Thinking machines','About a billion for every person who has ever lived.');
  add(best?'Every one':'None','Minds with a human voice in them',best?'People and machines decide things together.':'The machines moved on, politely.');}
 else if(b==='united'){const worlds=niceInt(9*(.7+sd*.8));const nb=Math.round(3+sd*9+(best?6:0));
  add(bigWords(3e10*(.6+pv*.08)),'People alive',`One people, on Earth and ${worlds} nearby worlds.`);
  add(nb.toLocaleString('en-US'),'Other civilisations met',best?'Every one of them a friend.':'Neighbours, kept at arm’s length.');
  add(best?ageWords(endY-2026):`${niceInt(200+sd*600).toLocaleString('en-US')} years`,best?'Without a single war':'Since the last big war',best?'Counting from 2026.':'Peace, kept carefully.');}
 if(!R.rec.bad){const sw=Math.round(clamp(S.swarm||0,0,1)*100);if(sw)add(`${sw}%`,'Of the sun’s light caught','By the swarm of mirrors around it. Scientists call it a Dyson swarm.');
  const ty=R.m>=10?['Type III','Uses the power of a whole galaxy']:R.m>=9?['Type II','Uses the power of a whole star']:R.m>=8?['Type I','Uses all the power of one planet']:null;
  if(ty)add(ty[0],'Kind of civilisation',ty[1]+'. Astronomers call this the Kardashev scale.');}
 add(fmtY(endY).replace(/^Year /,''),R.rec.bad?'When it ended':'Where the story ends',R.rec.bad?'':`${ageWords(endY-2026)} after 2026.`);
 return out}

/* ---------- what life is like then, in plain words ---------- */
const EPI_LIFE={
 stars:[['A child born today could live on a hundred different worlds and still be home.','Ships leave every hour, pushed by beams of sunlight.','News from the far side of the galaxy is 100,000 years old when it arrives, and nobody minds.'],
        ['Most worlds have forgotten the name of Earth.','Some still send messages. Few are answered.','Every world speaks its own language now.']],
 garden:[['Cities are small and quiet, with forests between them.','Wolves, whales and elephants are common again.','Most people have planted a tree on a world they will never visit.'],
         ['Earth is green, and very peaceful.','On the planted worlds, Earth’s grass grows over older things.','Some people wonder what was there before.']],
 machines:[['Every question a person can ask has an answer, if they want it.','Nobody has to work. Most people still make things anyway.','Machines ask people what things feel like, and listen.'],
           ['People live well, in the shade of minds they cannot follow.','Now and then, a machine sends a postcard home.','Nobody is sure what the machines are doing. It seems to be going well.']],
 united:[['Nobody alive has seen a border.','Every world votes on the big things, and the votes are calm.','Visitors from other stars come to learn how we stopped fighting.'],
         ['The peace holds, mostly.','Old arguments come back every few hundred years, then fade.','The neighbours are polite, and a little cautious.']]};
const EPI_STAT={life:'The air smells of rain and leaves.',peace:'War is something from old stories.',tech:'There is almost nothing people cannot build.',fair:'Nobody is very rich, and nobody is poor.',reach:'Somebody, somewhere, is always setting off.',wealth:'There is more than enough food for everyone.',people:'There are more people than ever, and room for all of them.',trust:'People believe each other. Promises are kept.',health:'Hardly anyone is ever ill.',unity:'Everyone feels like part of one family.',wisdom:'People know when not to use what they have built.'};
function epiLife(R){if(R.rec.bad||!S.branch)return[];const L=EPI_LIFE[S.branch][R.rec.galaxy?0:1].slice();const top=TR().slice().sort((a,b)=>(S.st[b]||0)-(S.st[a]||0))[0];if(top&&(S.st[top]||0)>=7)L.push(EPI_STAT[top]);return L}

/* ---------- the run in numbers ---------- */
function epiRun(){const P=S.path||[];const touched=P.filter(p=>p.o!=null);const won=touched.filter(p=>p.o===0).length,bad=touched.filter(p=>p.o===2).length;
 const fights=touched.filter(p=>byId[p.id]&&typeof isBoss==='function'&&isBoss(byId[p.id])),fw=fights.filter(p=>p.o===0).length;
 const ys=P.map(p=>byId[p.id]&&byId[p.id].y).filter(y=>y!=null&&isFinite(y));const span=ys.length?Math.max(...ys)-Math.min(...ys):0;
 return[[touched.length,'Moments you changed'],[won,'Choices that worked'],[bad,'Choices that went wrong'],[`${fw} of ${fights.length}`,'Fights won'],[S.jumps||0,'Jumps through time'],[span?ageWords(span):'0 years','Time you crossed'],[Math.max(0,S.drift|0),'Energy left over']]}

/* ---------- the journey strip: first life on the left, 2026 in the middle, the far future on the right ---------- */
function epiX(y){const f=v=>Math.sign(v)*Math.log10(1+Math.abs(v));const lo=f(FIRST_LIFE-2026),hi=f(2e9);return((f(y-2026)-lo)/(hi-lo))*100}
function epiJourney(R){const P=(S.path||[]).filter(p=>byId[p.id]);if(!P.length)return'';const endY=epiEndY(R);
 const dots=P.map(p=>{const e=byId[p.id];if(!isFinite(e.y))return'';const x=epiX(e.y).toFixed(2);const k=p.o===0?'ok':p.o===2?'bad':p.o===1?'meh':'skip';const fight=typeof isBoss==='function'&&isBoss(e);const tip=`${fmtY(e.y)}: ${e.n}${p.o===0?', it worked':p.o===2?', it went wrong':p.o===1?', nothing changed':''}`;
  return fight?`<rect x="${x}%" y="22" width="9" height="9" transform="translate(-4.5 -4.5)" class="j ${k}"><title>${esc(tip)}</title></rect>`:`<circle cx="${x}%" cy="22" r="${p.o==null?2.5:4}" class="j ${k}"><title>${esc(tip)}</title></circle>`}).join('');
 const mk=[[FIRST_LIFE,'First life'],[-3200,'Writing'],[2026,'2026'],[1e6,'A million years on']].map(([y,l])=>`<line x1="${epiX(y).toFixed(2)}%" x2="${epiX(y).toFixed(2)}%" y1="14" y2="30" class="tick"/><text x="${epiX(y).toFixed(2)}%" y="46" class="tl${l==='Writing'?' mid':''}" text-anchor="${epiX(y)<6?'start':epiX(y)>94?'end':'middle'}">${esc(l)}</text>`).join('');
 const ex=epiX(endY).toFixed(2);
 return `<div class="epi-sec epi-jr"><h3>Your journey through time</h3><svg class="jstrip" width="100%" height="52" role="img" aria-label="A line from first life to the end of this run, with a dot for every moment you visited"><line x1="0%" x2="${ex}%" y1="22" y2="22" class="rail"/><line x1="${ex}%" x2="100%" y1="22" y2="22" class="rail off"/>${mk}${dots}<text x="${ex}%" y="10" class="tl end" text-anchor="${+ex>90?'end':'middle'}">${R.rec.bad?'It ended here':'The end'}</text></svg>
 <p class="jkey"><span><i class="ok"></i>worked</span><span><i class="meh"></i>nothing changed</span><span><i class="bad"></i>went wrong</span><span><i class="sq"></i>a fight</span><span class="muted">Time is squeezed: each step out from 2026 is ten times longer.</span></p></div>`}

/* ---------- postcards: animated art of the world at the end ---------- */
const EPI_CARDS={
 stars:[['The galaxy, lit up','Every bright point is a world where people live.'],['A home world','City lights on the night side. Ships leave all the time.'],['The old sun','Wrapped in mirrors, still lighting the way home.']],
 garden:[['Earth, a garden','Forests between small cities. Animals everywhere.'],['The sun, kept young','A gentle swarm lifts a little of its gas away every year.'],['Seeds for other stars','Ships carry Earth’s gardens to worlds with nothing on them.']],
 machines:[['Minds across the galaxy','Every line is a thought travelling between suns.'],['A brain around the sun','Layer after layer of thinking machines, warmed by the sun.'],['People among the machines','Life goes on in the cities. The machines hum quietly.']],
 after:[['Cities, overgrown','Roots crack the roads. Deer walk where the traffic was.'],['Earth, without us','The planet turns on, green and quiet, with no lights at night.'],['The end of Earth','Billions of years later, the sun swells up and swallows the planet.']],
 united:[['One people','Lights held up on every world at once.'],['The neighbours','Others answer from the dark. They came to say hello.'],['The shared sun','Light shared out fairly between every world.']]};
let EPI={on:false,i:0,cols:80,rows:15,last:0,flip:0};
const epiKind=()=>S.deathAt?'after':S.branch;
function epiCardHtml(){const C=EPI_CARDS[epiKind()];if(!C)return'';
 return `<div class="epi-card" id="epiCard"><pre id="epiArt" aria-hidden="true"></pre><div class="epi-cap"><b id="epiT">${esc(C[0][0])}</b> <span id="epiD">${esc(C[0][1])}</span></div><div class="epi-dots" role="group" aria-label="Pictures of this world">${C.map((c,i)=>`<button class="${i?'':'on'}" data-epi="${i}" aria-label="${esc(c[0])}"></button>`).join('')}</div></div>`}
function epiMeasure(){const pre=$('#epiArt');if(!pre)return;const sp=document.createElement('span');sp.textContent='M'.repeat(20);pre.appendChild(sp);const r=sp.getBoundingClientRect();sp.remove();EPI.cols=clamp(Math.floor((pre.clientWidth-2)/((r.width/20)||7.2)),30,140);EPI.rows=innerWidth<600?11:15}
function epiShow(i){const C=EPI_CARDS[epiKind()];if(!C)return;EPI.i=(i+C.length)%C.length;EPI.flip=performance.now();$('#epiT').textContent=C[EPI.i][0];$('#epiD').textContent=C[EPI.i][1];document.querySelectorAll('[data-epi]').forEach(b=>b.classList.toggle('on',+b.dataset.epi===EPI.i));epiDraw(performance.now()/1000)}
function epiDraw(t){const pre=$('#epiArt');if(!pre)return;const W=EPI.cols,H=EPI.rows,g=Array.from({length:H},()=>Array(W).fill(' ')),c=Array.from({length:H},()=>Array(W).fill(''));
 const P=(x,y,ch,k='')=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<W&&y>=0&&y<H){g[y][x]=ch;c[y][x]=k}};const T=(x,y,s,k)=>{for(let i=0;i<s.length;i++)if(s[i]!==' ')P(x+i,y,s[i],k)};
 const sky=(n,s=5)=>{for(let i=0;i<n;i++){const f=Math.sin(t*1.3+i*2.7)*.5+.5;P(hr(i,1,s)*W,hr(i,2,s)*H,f>.9?'*':f>.45?'.':'·',f>.9?'s':'d')}};
 const sun=(cx,cy,R,k='f')=>{for(let y=-R;y<=R;y++)for(let x=-R*2;x<=R*2;x++){const q=(x/2)**2+y*y;if(q<=R*R)P(cx+x,cy+y,q>(R-.8)**2?'*':hr(cx+x,cy+y,Math.floor(t*5))<.4?'%':'@',k)}};
 const swarm=(cx,cy,R,fill,k='g')=>{const n=Math.floor(30+fill*220);for(let i=0;i<n;i++){const a=hr(i,1,41)*6.283+t*(.12+hr(i,2,41)*.25),r=R+1.5+hr(i,3,41)*Math.min(W/6,R*2.6);P(cx+Math.cos(a)*r*2,cy+Math.sin(a)*r*.5,Math.sin(t*3+i)>.6?'=':'-',i%6?k:'s')}};
 const planet=(cx,cy,R,k,lights)=>{for(let y=-R;y<=R;y++)for(let x=-R*2;x<=R*2;x++){const q=(x/2)**2+y*y;if(q<=R*R){const night=x>R*.2;const lit=lights&&night&&hr(cx+x,cy+y,3)>.72;P(cx+x,cy+y,q>(R-.8)**2?'o':lit?(Math.sin(t*4+x*y)>-.3?'+':'.'):night?' ':hr(x,y,8)>.5?'~':'.',lit?'f':q>(R-.8)**2?'g':'d')}}};
 const k=epiKind(),i=EPI.i,sw=clamp(S.swarm||0,0,1),best=!!S.galaxy||k==='after',cx=W/2,cy=H/2;
 if(k==='after'){if(i===0){const gy=H-2;sky(W*H/40,91);for(let x=0;x<W;x++)P(x,gy+1,hr(x,1,92)>.5?'"':',','v');
   for(let n=0;n<Math.floor(W/7);n++){const bx=Math.floor(n*7+hr(n,1,93)*2),bh=2+Math.floor(hr(n,2,93)*(H-6)),cut=Math.floor(hr(n,3,93)*3);for(let y=0;y<bh;y++){const top=y===bh-1;const row=top?(cut?'/\\.'.slice(0,3):'_._'):'|'+(hr(n,y,94)>.7?'#':' ')+'|';T(bx,gy-y,row,'w');if(hr(n,y,95)>.55)P(bx+(hr(n,y,96)>.5?0:2),gy-y,hr(n,y,97)>.5?'%':'"','v')}}
   for(let n=0;n<3;n++){const ax=Math.floor((t*(1.5+n*.5)+n*W/3)%(W+10))-5;T(ax,gy,n%2?' _/)':' /)','w');}
   for(let n=0;n<4;n++){const bx=(t*3+n*W/4)%W;P(bx,2+n%3+Math.round(Math.sin(t*2+n)),Math.sin(t*6+n)>0?'v':'-','d')}}
  else if(i===1){sky(W*H/28,98);const R=Math.floor(H*.42),pcx=Math.floor(cx),pcy=Math.floor(cy);for(let y=-R;y<=R;y++)for(let x=-R*2;x<=R*2;x++){const q=(x/2)**2+y*y;if(q<=R*R){const lon=x/(R*2)+t*.05;const land=Math.sin(lon*9)+Math.sin(y*.7+lon*4)>.4;const night=x>R*.6;P(pcx+x,pcy+y,q>(R-.8)**2?'o':night?(land?'.':' '):land?(hr(x,y,99)>.5?'"':'%'):'~',q>(R-.8)**2?'w':land?'v':'b')}}}
  else{sky(W*H/30,100);const ph=(t*.06)%1;const R=Math.floor(H*.3+ph*H*.9);const scx=W+R*.6,scy=Math.floor(cy);for(let y=-R;y<=R;y++){if(scy+y<0||scy+y>=H)continue;for(let x=-R*2;x<=0;x++){const q=(x/2)**2+y*y;if(q<=R*R)P(scx+x,scy+y,q>(R-1)**2?'*':hr(scx+x,scy+y,Math.floor(t*4))<.4?'%':'@',q>(R-1)**2?'o':'h')}}
   const ex=Math.floor(W*.3),ey=Math.floor(cy);if(scx-R*2>ex+2){T(ex-1,ey-1,'.-.','w');T(ex-1,ey,'(o)','w');T(ex-1,ey+1,"'-'",'w')}}}
 else 
 if(k==='stars'){if(i===0){sky(W*H/30,71);for(let a=0;a<520;a++){const r=a/520*Math.min(W*.24,H*.95),an=a*.13+t*.12;for(const arm of[0,2.09,4.19]){const x=cx+Math.cos(an+arm)*r*2,y=cy+Math.sin(an+arm)*r*.48;const home=hr(a,arm*10|0,5)>(best?.8:.93);P(x,y,a<40?'@':home?(Math.sin(t*3+a)>0?'*':'+'):a%5?'.':'·',a<40?'s':home?'f':'d')}}}
  else if(i===1){sky(W*H/28,72);planet(Math.floor(W*.38),Math.floor(H*.55),Math.floor(H*.38),'g',1);for(let n=0;n<6;n++){const p=(t*.18+n/6)%1;const x=W*.5+p*W*.5,y=H*.5-p*H*.45+Math.sin(n)*2;T(x,y,'=>','s');if(p>.08)P(x-2,y,'-','d')}}
  else{sky(W*H/30,73);sun(Math.floor(cx),Math.floor(cy),Math.max(2,Math.floor(H*.2)));swarm(cx,cy,Math.max(2,Math.floor(H*.2)),Math.max(sw,.5));for(let n=0;n<3;n++){const p=(t*.1+n/3)%1;T(cx+p*W*.5,cy-H*.35+n,'·',  'd')}}}
 else if(k==='garden'){if(i===0){const gy=Math.floor(H*.7);for(let n=0;n<4;n++){const bx=(t*3+n*W/4)%W;P(bx,2+n%3+Math.round(Math.sin(t*2+n)),Math.sin(t*6+n)>0?'v':'-','d')}sun(Math.floor(W*.85),2,1,'f');
   for(let x=0;x<W;x++){const hh=Math.floor(H*.12+Math.sin(x*.07)*2+Math.sin(x*.19));for(let y=gy-hh;y<gy;y++)if(y===gy-hh)P(x,y,'^','d')}
   for(let n=0;n<Math.floor(W/9);n++){const tx2=Math.floor(hr(n,1,61)*W);const th=2+Math.floor(hr(n,2,61)*3);for(let j=0;j<th;j++)T(tx2-j,gy-th-1+j,'/'+' '.repeat(j*2)+'\\','g');P(tx2,gy-1,'|','w')}
   for(let y=gy;y<H;y++)for(let x=0;x<W;x++){const w=Math.sin(t*1.6+x*.2+y*.5);P(x,y,w>.4?'/':w<-.4?'\\':'|',y<gy+2?'g':'d')}
   const ax=Math.floor((t*2)%(W+20))-10;T(ax,gy-2,' _  /)','w');T(ax,gy-1,'/(_(  ','w');T(Math.floor(W*.6),gy-2,'[]^[]','s');T(Math.floor(W*.6),gy-1,'|_ _|','s')}
  else if(i===1){sky(W*H/30,74);const R=Math.max(2,Math.floor(H*.25));sun(Math.floor(cx),Math.floor(cy),R);for(let n=0;n<14;n++){const p=(t*.2+n/14)%1;const a=n/14*6.283;P(cx+Math.cos(a)*(R+1+p*8)*2,cy+Math.sin(a)*(R+1+p*8)*.5,p<.5?'~':'.','g')}swarm(cx,cy,R,sw*.5,'d')}
  else{sky(W*H/30,75);for(let n=0;n<5;n++){const px=Math.floor(W*(.15+n*.18)),py=Math.floor(H*(.3+((n*37)%5)/10));const green=(t*.25+n*.3)%3>1;for(let y=-1;y<=1;y++)for(let x=-3;x<=3;x++)if((x/2)**2+y*y<=1.6)P(px+x,py+y,green?(hr(x,y,n)>.5?'*':'"'):'o',green?'g':'d')}for(let n=0;n<4;n++){const p=(t*.12+n/4)%1;T(p*W,H*.8-n*2,'<*>','f')}}}
 else if(k==='machines'){if(i===0){sky(W*H/40,76);const N=Array.from({length:14},(_,n)=>[2+hr(n,1,77)*(W-4),1+hr(n,2,77)*(H-2)]);N.forEach(([x,y],n)=>{const[x2,y2]=N[(n*5+3)%N.length];const steps=Math.max(Math.abs(x2-x),Math.abs(y2-y));for(let s=0;s<=steps;s+=2){const f=s/steps;const pulse=Math.abs(((t*.4+n*.13)%1)-f)<.06;P(x+(x2-x)*f,y+(y2-y)*f,pulse?'#':'.',pulse?'s':'d')}});N.forEach(([x,y],n)=>P(x,y,Math.sin(t*2+n)>0?'@':'O','g'))}
  else if(i===1){sky(W*H/40,78);const R=Math.max(2,Math.floor(H*.15));sun(Math.floor(cx),Math.floor(cy),R);for(let L=0;L<3;L++){const rr=R+2+L*2.2;for(let a=0;a<90;a++){const an=a/90*6.283+t*(.1-L*.03);P(cx+Math.cos(an)*rr*2,cy+Math.sin(an)*rr*.6,(a+L)%4?(Math.sin(t*5+a)>.7?'#':'='):'+',L===0?'g':L===1?'s':'d')}}}
  else{const gy=H-2;for(let n=0;n<Math.floor(W/6);n++){const bx=Math.floor(n*6+hr(n,1,79)*2),bh=3+Math.floor(hr(n,2,79)*(H-6));for(let y=0;y<bh;y++)T(bx,gy-y,y===bh-1?'/^\\':'|'+(hr(n,y,80)>.6?'#':' ')+'|',y===bh-1?'g':'d')}for(let x=0;x<W;x++)P(x,gy+1,'_','w');for(let n=0;n<10;n++){const x=(t*(2+n%3)+n*W/10)%W;P(x,gy,'o','s')}for(let n=0;n<5;n++){const x=(W-((t*4+n*W/5)%W));T(x,2+n%3,'<o>','g')}}}
 else if(k==='united'){if(i===0){sky(W*H/30,81);const gy=H-3;for(let x=0;x<W;x++)P(x,gy+1,'_','w');for(let n=0;n<Math.floor(W/2.5);n++){const x=Math.floor(n*2.5);const up=Math.sin(t*1.5+n*.4)>0;P(x,gy,'o','s');P(x,gy-1,up?'\\':'|','w');P(x+(up?-1:0),gy-2,'*','f')}for(let n=0;n<Math.floor(W/6);n++){const p=(t*.3+hr(n,1,82))%1;P(hr(n,2,82)*W,gy-3-p*(gy-3),p<.7?'o':'.','f')}}
  else if(i===1){sky(W*H/30,83);const ex=Math.floor(W*.15),ey=Math.floor(H*.6);planet(ex,ey,Math.floor(H*.25),'g',1);for(let n=0;n<6;n++){const bx=Math.floor(W*(.45+n*.09)),by=Math.floor(H*(.2+((n*3)%5)*.13));const on=Math.sin(t*2-n)>.2;P(bx,by,on?'*':'.',on?'s':'d');if(on){const p=(t*.5+n*.2)%1;P(bx-(bx-ex)*p,by-(by-ey)*p,'~','g')}}}
  else{sky(W*H/32,84);const R=Math.max(2,Math.floor(H*.2));sun(Math.floor(cx),Math.floor(cy),R);const pl=8;for(let n=0;n<pl;n++){const a=n/pl*6.283+t*.05,rr=R+4+(n%3)*1.6;const px=cx+Math.cos(a)*rr*2,py=cy+Math.sin(a)*rr*.55;P(px,py,'o','g');const p=(t*.5+n/pl)%1;P(cx+Math.cos(a)*(R+1+p*(rr-R-1))*2,cy+Math.sin(a)*(R+1+p*(rr-R-1))*.55,'·','f')}}}
 if(!best)for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(c[y][x]==='s'||c[y][x]==='f')c[y][x]='d';
 /* a quick glitch when a new picture comes in */
 const since=(performance.now()-EPI.flip)/1000;if(since<.35&&!RM)for(let n=0;n<W*H/12;n++)P(hr(n,1,Math.floor(t*30))*W,hr(n,2,Math.floor(t*30))*H,'▓▒░/\\'[n%5],'d');
 let h='';for(let y=0;y<H;y++){let rc='';for(let x=0;x<W;x++){const kk=c[y][x];if(kk!==rc){if(rc)h+='</span>';if(kk)h+=`<span class="f${kk}">`;rc=kk}const ch=g[y][x];h+=ch==='<'?'&lt;':ch==='>'?'&gt;':ch==='&'?'&amp;':ch}if(rc)h+='</span>';h+='\n'}pre.innerHTML=h}
function epiLoop(now){if(!EPI.on||!$('#epiArt')||$('#fin').hidden){EPI.on=false;return}requestAnimationFrame(epiLoop);if(now-EPI.last<100)return;EPI.last=now;if(!EPI.hold&&now-EPI.flip>7000)epiShow(EPI.i+1);epiDraw(now/1000)}
function epiStart(){if(!$('#epiArt'))return;EPI.i=0;EPI.hold=false;EPI.flip=performance.now()-1000;epiMeasure();epiDraw(1);if(RM)return;if(!EPI.on){EPI.on=true;requestAnimationFrame(epiLoop)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-epi]');if(b){EPI.hold=true;epiShow(+b.dataset.epi);return}if(e.target.closest&&e.target.closest('#epiArt')){EPI.hold=true;epiShow(EPI.i+1)}});
addEventListener('resize',()=>{if($('#epiArt')){epiMeasure();epiDraw(performance.now()/1000)}});

/* ---------- after us: how the planet carried on without people, and how it ended (Anu) ---------- */
function epiAfter(){if(!S.deathAt||!byId[S.deathAt])return'';const e=byId[S.deathAt],Y=e.y,mode=typeof endMode==='function'?endMode(e):3;const L=[];const add=(y,t)=>{if(y>Y)L.push([y,t])};
 const first=['The dust from the impact settles within a few years. The sky clears, and the survivors that were small enough, mostly insects and burrowing animals, spread out.','Without people burning anything, the air slowly cools. It takes tens of thousands of years, but the ice comes back to the poles.','The fallout fades within a few decades. Wolves, deer and wild boar move into the empty zones first.','Within weeks the lights go out. Within a few years, grass grows through the roads.'][mode];
 L.push([Y,first]);
 if(Y>1800){add(Y+300,'Most buildings have fallen. Forests and swamps take back the cities. The last satellites drop out of the sky.');add(Y+50000,'Almost nothing of us is left on the surface. Concrete and plastic lie buried in the rock, a thin strange layer.')}
 else if(Y>-1e6){add(Y+20000,'The places people lived grow wild again. Old fireplaces turn to dust.')}
 add(Math.max(Y+5e6,Y<0?2e5:0),'New kinds of animals spread into the empty places. None of them build cities. Yet.');
 add(6e8,'The sun is brighter. There is less carbon dioxide in the air, and most plants can no longer grow.');
 add(1e9,'The oceans boil away. The last living things hide deep underground.');
 add(7.6e9,'The sun swells into a red giant, wider than Earth’s orbit. It swallows the planet. Earth is over.');
 return `<div class="epi-sec"><h3>After us: how the planet carried on</h3><ol class="epi-km">${L.map(([y,t])=>`<li><span>${esc(fmtY(y))}</span><p>${esc(t)}</p></li>`).join('')}</ol></div>`}

/* ---------- the whole epilogue, as it appears under the score ---------- */
function epilogueHtml(R){const nums=epiNumbers(R),life=epiLife(R),run=epiRun();const sv=TR().map(k=>[k,clamp(S.st[k]??0,0,10)]);
 const where=R.rec.bad?'The world, at the end':`The world, ${fmtY(epiEndY(R)).replace(/^Year /,'in the year ')}`;
 return `${epiCardHtml()}
 ${epiAfter()}
 <div class="epi-sec"><h3>${esc(where)}</h3><div class="epi-nums">${nums.map(n=>`<div class="en"><b>${esc(String(n.v))}</b><span>${esc(n.l)}</span>${n.t?`<small>${esc(n.t)}</small>`:''}</div>`).join('')}</div></div>
 ${life.length?`<div class="epi-sec"><h3>What life is like</h3><ul class="epi-life">${life.map(l=>`<li>${esc(l)}</li>`).join('')}</ul></div>`:''}
 <div class="epi-sec"><h3>How the world ended up</h3><div class="epi-stats">${sv.map(([k,v])=>`<div><span>${esc(SN[k])}</span><i style="--v:${v*10}%"></i><b>${v}</b></div>`).join('')}</div></div>`}
function epiKeyMoments(R){const T=(S.turns||[]).map((t,i)=>({...t,i})).sort((a,c)=>c.w-a.w||c.i-a.i).slice(0,6).sort((a,c)=>(a.y??0)-(c.y??0)||a.i-c.i);if(!T.length)return'';
 return `<div class="epi-sec"><h3>${S.deathAt?'What led here':'Key moments of your run'}</h3><ol class="epi-km">${T.map(t=>`<li><span>${t.y!=null&&isFinite(t.y)?esc(fmtY(t.y)):''}</span><p>${esc(t.t)}</p></li>`).join('')}</ol></div>`}
function epiRunHtml(){return `<div class="epi-sec"><h3>Your run in numbers</h3><div class="epi-run">${epiRun().map(([v,l])=>`<div><b>${esc(String(v))}</b><span>${esc(l)}</span></div>`).join('')}</div></div>`}
