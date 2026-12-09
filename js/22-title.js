/* After Life: title */
/* ---------- title screen ---------- */
const tart=$('#tart'),tEl=$('#title');let tOn=true,tCols=100,tRows=40;
function tMeasure(){if(matchMedia('(hover:none)').matches)document.getElementById('tpress').textContent='Tap anywhere to start';const s=document.createElement('span');s.textContent='M'.repeat(20);tart.appendChild(s);const r=s.getBoundingClientRect();s.remove();const cw=r.width/20||7.2,ch=r.height||13;tCols=Math.max(40,Math.floor((tart.clientWidth-20)/cw));tRows=Math.max(18,Math.floor((tart.clientHeight-20)/ch))}
let tD=-1,tD0=0;
function tDraw(t){const W=tCols,H=tRows,g=Array.from({length:H},()=>Array(W).fill(' ')),c=Array.from({length:H},()=>Array(W).fill(''));const P=(x,y,ch,k='')=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<W&&y>=0&&y<H){g[y][x]=ch;c[y][x]=k}};const T=(x,y,s2,k)=>{for(let i=0;i<s2.length;i++)if(s2[i]!==' ')P(x+i,y,s2[i],k)};
const dt=tD<0?0:t-tD0;const gy=Math.floor(H*.74);
/* impact point and timings: asteroid falls for 1.3s, flash, then a shockwave */
const ix=Math.floor(W*.58),iy=gy;const fallT=1.3;const hit=dt>fallT;const wr=hit?(dt-fallT)*W*.28:0;const burnt=(x,y)=>hit&&Math.hypot((x-ix)/2.2,(y-iy))*2.2<wr;
/* sky: stars and a slow aurora */
for(let i=0;i<Math.floor(W*H/45);i++){const x=hr(i,1,41)*W,y=hr(i,2,41)*(gy*.7);const f=Math.sin(t*1.3+i*1.7);P(x,y,f>.92?'*':f>.3?'.':'·',f>.92?'i':'')}
for(let x=0;x<W;x++){const y=Math.round(H*.1+Math.sin(x*.07+t*.6)*2+Math.sin(x*.023-t*.3)*2);const on=Math.sin(x*.05-t*.9)>-.2;if(on){P(x,y,'~','c');if(Math.sin(x*.11+t)>.5)P(x,y+1,'-','c')}}
/* a big ringed planet hangs over the world */
{const R=Math.max(3,Math.min(Math.floor(H*.13),Math.floor(W*.06))),cx=Math.floor(W*.16),cy=Math.floor(H*.24);for(let y=-R;y<=R;y++)for(let x=-R*2;x<=R*2;x++){const q=(x/2)**2+y*y;if(q<=R*R){const sh=(x/2+y*.6)/R;P(cx+x,cy+y,q>(R-.8)**2?'.':sh>.35?' ':sh>-.1?':':'%',sh>-.1?'':'a')}}for(let x=-R*4;x<=R*4;x++){const y=Math.round(x*.18);const k=(x/2)**2+(y)**2;if(k>R*R||y>0)P(cx+x,cy+y,Math.abs(x)>R*3.4?'-':'=','b')}}
/* a small second moon */
T(Math.floor(W*.72),Math.floor(H*.08),'(.)','i');
/* floating islands with waterfalls, bobbing */
[[.32,.3,14],[.47,.2,9],[.86,.28,11]].forEach(([fx,fy,w],n)=>{const x0=Math.floor(W*fx),y0=Math.floor(H*fy+Math.sin(t*.7+n*2)*1.2);T(x0+2,y0-2,'^ ^'.slice(0,Math.min(3,w-4)),'c');T(x0+Math.floor(w/2),y0-2,'/\\','c');T(x0,y0-1,'_'.repeat(w),'');for(let k=0;k<4;k++){const ww=w-k*3;if(ww>1)T(x0+Math.floor(k*1.5),y0+k,'\\'+'#'.repeat(Math.max(0,ww-2))+'/','')}const wx=x0+w-3;for(let y=y0+1;y<gy-1;y++)if((y+Math.floor(t*6))%3)P(wx,y,(y+Math.floor(t*6))%3===1?'|':':','c')});
/* a lighthouse with a turning beam */
{const lx=Math.floor(W*.93);for(let y=gy-9;y<gy;y++)T(lx,y,y%3?'| |':'|=|','');T(lx-1,gy-11,'/^\\','i');T(lx,gy-10,'(o)',Math.sin(t*2)>0?'a':'i');const ang=Math.sin(t*.8);for(let k=3;k<28;k++)P(lx+1-k*Math.cos(ang*0.6+.3)*2,gy-10-k*Math.sin(ang*.4+.2)*.5,'.','a')}
/* dunes, a giant skeleton, glowing mushrooms */
for(let x=0;x<W;x++){const y=gy+Math.round(Math.sin(x*.09)*1.2);P(x,y,'_','');for(let yy=y+1;yy<H-3;yy++)if(hr(x,yy,3)<.12)P(x,yy,'.','')}
{const sx=Math.floor(W*.38);T(sx,gy-4,'  _.--~~~~--._','i');T(sx,gy-3,' ( ) ) ) ) ) ) )','i');T(sx,gy-2,'( ( ( ( ( ( ( ( <','i');T(sx,gy-1,' )_)_)_)_)_)_)_/','i')}
for(let k=0;k<6;k++){const mx=Math.floor(W*(.64+k*.045)),h=3+Math.floor(hr(k,4,9)*4);for(let y=1;y<=h;y++)P(mx+1,gy-y,'|','');const glow=Math.sin(t*2+k)>0?'c':'a';T(mx-1,gy-h-1,'.-"-.',glow);if(Math.sin(t*1.5+k*2)>.6)P(mx+1+Math.round(Math.sin(t+k)*3),gy-h-3,'o',glow)}
/* little walkers */
for(let k=0;k<4;k++){const px=Math.floor((t*(1.2+k*.4)+k*W/4)%W);T(px,gy-1,Math.floor(t*4+k)%2?'i':'l','i')}
/* the sea */
for(let y=H-3;y<H;y++)for(let x=0;x<W;x++)if((x+y*3+Math.floor(t*3))%5===0)P(x,y,'~','c');
/* the asteroid */
if(tD>=0&&!hit){const p=dt/fallT;const ax=W*1.05+(ix-W*1.05)*p,ay=-3+(iy+3)*p*p;for(let k=1;k<18;k++)P(ax+k*1.6,ay-k*(iy/W)*1.4-k*.4*(1-p),k<4?'*':k<9?'+':'.',k<6?'b':'a');T(ax-1,ay,'(@)','b')}
/* impact: flash, then fire spreads out in a ring */
if(hit){for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(burnt(x,y)){const edge=Math.hypot((x-ix)/2.2,(y-iy))*2.2>wr-3;if(edge)P(x,y,hr(x,y,Math.floor(t*12))<.5?'#':'%','b');else if(hr(x,y,Math.floor(t*6))<.06)P(x,y,'^','b');else P(x,y,' ','')}}if(dt-fallT<.15)for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(hr(x,y,Math.floor(t*30))<.6)P(x,y,'#','i')}
let h='';for(let y=0;y<H;y++){let rc='';for(let xx=0;xx<W;xx++){const k=c[y][xx];if(k!==rc){if(rc)h+='</span>';if(k)h+=`<span class="${k}">`;rc=k}const ch=g[y][xx];h+=ch==='<'?'&lt;':ch==='>'?'&gt;':ch==='&'?'&amp;':ch}if(rc)h+='</span>';h+='\n'}tart.innerHTML=h;tart.style.opacity=dt>3.2?Math.max(0,1-(dt-3.2)*1.5):1}
let tLast=0;function tLoop(now){if(!tOn&&tD<0)return;if(tD>=0&&tEl.hidden)return;requestAnimationFrame(tLoop);if(now-tLast<90)return;tLast=now;tDraw(now/1000)}
async function tStart(){if(!tOn)return;tOn=false;tEl.classList.add('dying');
if(!RM){tD=0;tD0=performance.now()/1000;await wait(1300);tart.classList.add('flash');await wait(140);tart.classList.remove('flash');tart.classList.add('boom');await wait(2700);tart.classList.remove('boom')}
tEl.style.transition='opacity .8s';tEl.style.opacity='0';await wait(RM?0:800);tEl.hidden=true;tEl.style.opacity='';tD=-1;tEl.classList.remove('dying');measure();if(S.scr==='start')renderStart(true)}
tEl.addEventListener('click',tStart);addEventListener('keydown',e=>{if(tOn){e.preventDefault();tStart()}else if(!tEl.hidden)e.preventDefault()},true);
const tro=new ResizeObserver(()=>{if(tOn){tMeasure();if(RM)tDraw(1)}});tro.observe(tart);
