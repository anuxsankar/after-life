/* After Life: cards and fights (Dec 15 rework, Anu: "pick a card" fights).
   Each round fate rolls a dice (−2 to +3 on this round's hit) and the disaster shows its next hit.
   You tap one of your cards: it hits first, then it takes the disaster's hit.
   Cards of the disaster's weak stat hit twice as hard. Cards that fall are used up; cards still standing come home.
   Some Rare or better cards do one extra thing, printed on the card (Blocks, Heals, Hits twice). */
const isBoss=e=>!!(e&&BOSS[e.id]);
/* mini-bosses: small fights you can jump past; only big bosses block the way (gates) */
const isMini=e=>!!(e&&BOSS[e.id]&&BOSS[e.id].mini),isGate=e=>isBoss(e)&&!isMini(e);
const lossOf=e=>e.loss||(BOSS[e.id]&&BOSS[e.id].loss)||{};
const slotsOf=B=>B&&B.mini?2:3;
/* reserves (Anu, Dec 15): extra cards that step in when one of yours falls; form places 0-2 fight, 3-4 wait */
const resOf=B=>B&&B.mini?1:2,sizeOf=B=>slotsOf(B)+resOf(B);
const formIdx=B=>[...Array(slotsOf(B)).keys(),...Array(resOf(B)).keys()].map((v,j)=>j<slotsOf(B)?v:3+v);
/* difficulty (retuned Dec 15 for one card a round): boss health and hit strength multipliers, see GAME_RULES 8 */
const HPMUL=+(globalThis.__HPMUL||1.8),DMGMUL=+(globalThis.__DMGMUL||1.3),MINIHP=1.35;
function bossOf(e){const B=BOSS[e.id];const wk=mapStat(B.weak)||TR()[0];let hp=Math.round(B.hp*HPMUL*(B.mini?MINIHP:1))+(S.bossBoost||0);if(B.easier&&S.fp.includes(B.easier.fp))hp+=Math.round(B.easier.hp*HPMUL);
 const H=Math.max(8,hp);const mvs=B.mv.map(m=>[m[0],m[1]==='all'?'all':'one',Math.max(1,Math.round(m[2]*DMGMUL))]);return{...B,id:e.id,name:e.n,wk,sh:null,hp:H,mv:bossMoves(B,mvs)}}
/* big disasters: 5 rounds (its 3 moves, the first again, then its biggest hit); small fights: its 3 moves */
const ROUNDS=5;
/* Dec 14 (Anu): a disaster still standing means the end; only a near-win (a tenth of its health or less left) counts as close */
const CLOSE=.10;
function bossMoves(B,m){if(B.mini)return m.slice(0,3);if(m.length>=ROUNDS)return m.slice(0,ROUNDS);const one=m.filter(x=>x[1]==='one');const big=(one.length?one:m).slice().sort((a,b)=>b[2]-a[2])[0];return [m[0],m[1],m[2],m[0],big].filter(Boolean)}
const bossHp=e=>bossOf(e).hp;
const pick=a=>a[Math.floor(Math.random()*a.length)];
/* fate (Dec 15): one dice a round, −2 to +3 on your hit, shown before you pick a card.
   A fight's rolls are fixed when it starts (seeded per disaster), so reloading can't change them. */
const FATE=[-2,-1,0,1,2,3];
const sgn=n=>n>0?'+'+n:n<0?'−'+(-n):'0';
function seedRng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function fateRolls(e){S.fseed=S.fseed||{};if(S.fseed[e.id]==null)S.fseed[e.id]=Math.floor(Math.random()*1e9);const r=seedRng(S.fseed[e.id]);return Array.from({length:12},()=>FATE[Math.floor(r()*6)])}

/* ---------- cards ---------- */
const cAtk=c=>c.A+Math.round((S.st[c.k]??4)/2),cDef=c=>Math.max(1,c.D+(S.st[c.k]??4));
const FILLER={n:'Villagers',k:null,A:3,D:5,kind:'filler',fill:1};
/* villagers want paying: each band that joins costs 1 of this stat, and 1 more if it falls (at most 3 a fight) */
const payK=()=>tracked('people')?'people':tracked('health')?'health':mapStat('people')||mapStat('health')||TR()[0];
function payVillagers(n,fell,why){if(!n)return;const v=Math.min(3,n+fell);applyFx({[payK()]:-v},1,why||`You paid ${n===1?'the villagers':n+' bands of villagers'} who fought for you${fell?` (${fell} fell)`:''}`)}
const fAtk=c=>c.fill?3:cAtk(c),fDef=c=>c.fill?5:cDef(c);
/* card abilities (Dec 15): only Rare or better cards have one, printed on the card, so players learn them when they pick the card */
const ABIL={block:{n:'Blocks half',ic:'shield',t:'takes only half of any hit'},heal:{n:'Heals 3',ic:'health',t:'after it hits, gives 3 health to your most hurt card'},twice:{n:'Hits twice',ic:'danger',t:'hits again for half as much'}};
function abil(c){if(!c||c.fill||c.charm)return null;const r=c.rar;if(r!=='rare'&&r!=='epic'&&r!=='legendary')return null;if(c.kind==='ruin'||c.kind==='place')return 'block';if(c.kind==='custom'||c.kind==='prophecy')return 'heal';return r==='rare'?null:'twice'}
function findCard(){const c=drawCard();if(c)S.cards.push(c);return c}
function drawPair(trophy){const a=drawCard(trophy?2:0);let b=drawCard(trophy?1:0);if(b&&a&&b.n===a.n)b=drawCard(trophy?1:0);const P=[a,b].filter(Boolean);if(trophy&&rnd()<.5)P.reverse();return P}
/* the back of a face-down card is tiled with its stat's icon (no word), so players learn to read it; charms show stars */
/* the centre is a card emblem: a tall diamond with notched points and a double line, the stat icon in its heart, small icons in two corners like a playing card */
const BFRAME=`<svg class="bfr" viewBox="0 0 100 130" aria-hidden="true"><path class="o" d="M50 3 L58 15 L93 58 L97 65 L93 72 L58 115 L50 127 L42 115 L7 72 L3 65 L7 58 L42 15 Z"/><path class="i" d="M50 15 L84 65 L50 115 L16 65 Z"/><path class="t" d="M50 3 v8 M50 119 v8 M3 65 h8 M89 65 h8"/><circle cx="50" cy="26" r="2"/><circle cx="50" cy="104" r="2"/><circle cx="27" cy="65" r="2"/><circle cx="73" cy="65" r="2"/></svg>`;
/* card back (Dec 18): dark, Art Nouveau frame: arched window, sun halo, whiplash vines, lily */
const NOUV=(()=>{const rays=Array.from({length:28},(_,i)=>{const a=i/28*Math.PI*2,r1=i%2?42:40,r2=i%2?52:60;return `M${(100+Math.cos(a)*r1).toFixed(1)} ${(118+Math.sin(a)*r1).toFixed(1)}L${(100+Math.cos(a)*r2).toFixed(1)} ${(118+Math.sin(a)*r2).toFixed(1)}`}).join('');
 const vine=`M44 262C44 226 66 214 56 184C48 160 62 146 74 154C82 160 76 172 68 168M56 184C40 176 34 196 44 202M50 230C34 228 30 246 40 250`;
 const leaf=`M58 206c-12-4-16-14-12-22c8 2 14 10 12 22zM66 240c-10-6-12-16-6-22c7 4 10 12 6 22z`;
 const curl=`M16 46C16 26 28 16 46 16M16 46c0-8 6-12 12-10c5 2 5 9 0 10M24 16c8 0 10 6 8 10`;
 const m=d=>`<g transform="translate(200 0) scale(-1 1)">${d}</g>`;
 return `<svg class="nouv" viewBox="0 0 200 280" preserveAspectRatio="none" aria-hidden="true"><rect x="7" y="7" width="186" height="266" rx="14" class="n1"/><rect x="12" y="12" width="176" height="256" rx="10" class="n2"/><path class="n1" d="M30 264V100C30 56 60 34 100 24C140 34 170 56 170 100V264"/><path class="n2" d="M36 264V102C36 62 64 42 100 32C136 42 164 62 164 102V264"/><circle cx="100" cy="118" r="34" class="n1"/><circle cx="100" cy="118" r="38" class="n2"/><path class="n2" d="${rays}"/><path class="n1" d="${vine}"/><path class="nf" d="${leaf}"/>${m(`<path class="n1" d="${vine}"/><path class="nf" d="${leaf}"/>`)}<path class="n1" d="${curl}"/>${m(`<path class="n1" d="${curl}"/>`)}<g transform="translate(0 280) scale(1 -1)"><path class="n1" d="${curl}"/>${m(`<path class="n1" d="${curl}"/>`)}</g><path class="n1" d="M100 196c-8 10-8 22 0 30c8-8 8-20 0-30zM100 226c-14-2-22 6-24 14c10 2 20-4 24-14zM100 226c14-2 22 6 24 14c-10 2-20-4-24-14z"/><path class="n2" d="M100 226V262M84 262h32"/><circle cx="100" cy="24" r="3" class="nf"/></svg>`})();
const backTile=k=>`<span class="nv" aria-hidden="true">${NOUV}<span class="nvic">${Ic(k)}</span></span>`,backTileOld=k=>`<span class="btile" aria-hidden="true">${Array(35).fill(I(k)).join('')}</span><span class="bbig" aria-hidden="true">${BFRAME}<span class="bic">${Ic(k)}</span></span><span class="bpip tl" aria-hidden="true">${I(k)}</span><span class="bpip br" aria-hidden="true">${I(k)}</span>`;
const CARDBACK="  .------.  \n  | ?  ? |  \n  |  ??  |  \n  | ?  ? |  \n  '------'  ";
function revealHtml(){const P=S.found,k=S.foundKept,done=k!=null;const kc=done?P[k]:null;return `<div class="reveal"><p class="rv-l">${done?'You took one':S.foundTrophy?'Two strong cards. Tap one to keep it.':'You found two cards. Pick one.'}</p>${S.foundTrophy&&!done?'<p class="muted small rv-t">For beating it, both are Rare or better, and one is Epic or better.</p>':''}<div class="pair${done?' picked':''}">${P.map((c,i)=>{const R=RARITY.find(r=>r.id===c.rar);const rc=c.charm?'#ffd166':R?R.col:'#a3a19a';return `<div class="pslot${done?(i===k?' mine':' passed'):''}"><div class="flip r-${c.charm?'charm':R?R.id:'common'}${done?' open':''}" data-pick="${i}" style="--rc:${rc}" role="button" tabindex="0" aria-label="Take this card"><div class="fb2" aria-label="${c.charm?'A lucky charm':'A '+SN[c.k]+' card'}">${backTile(c.charm?'star':c.k)}<span class="cbt">Tap to take</span></div><div class="ff">${bigCard(c)}</div></div><p class="ptag">${done?(i===k?'Yours':'You passed on'):'&nbsp;'}</p></div>`}).join('')}</div><p class="rv-n muted small">${done?(kc.charm?'A lucky charm. It helps your next choice, then it is gone.':'It will fight for you when something could end humanity.'):'The pattern on each back shows its stat, as in the bar at the top. Stars mean a lucky charm. You keep the one you pick.'}</p></div>`}
function keepCard(i,auto){if(!S.found||S.foundKept!=null||!S.found.length)return;const c=S.found[i]||S.found[0];S.cards=S.cards||[];S.cards.push(c);S.foundKept=S.found.indexOf(c);saveRun();if(!auto)pickReveal(S.foundKept)}
function pickReveal(k){const sl=[...document.querySelectorAll('.pair .pslot')];const lab=document.querySelector('.reveal .rv-l');if(lab)lab.textContent='You took one';document.querySelector('.reveal .rv-t')?.remove();const me=sl[k],ot=sl[1-k];if(me){me.classList.add('mine');me.querySelector('.flip').classList.add('open')}const leg=me&&me.querySelector('.r-legendary');const w=RM?0:(leg?1700:1000);setTimeout(()=>{if(me)me.querySelector('.ptag').textContent='Yours';if(ot){ot.classList.add('passed');ot.querySelector('.flip').classList.add('open');ot.querySelector('.ptag').textContent='You passed on'}const n=document.querySelector('.reveal .rv-n');const c=S.found[k];if(n&&c)n.textContent=c.charm?'A lucky charm. It helps your next choice, then it is gone.':'It will fight for you when something could end humanity.';document.querySelector('.pair')?.classList.add('picked');{const nb=document.querySelector('#move #toTrail,#move #finish');if(nb){nb.focus({preventScroll:true});nb.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}}refresh()},w)}
function drawCard(floor=0){const ci=ERAS.indexOf(byId[S.cur].era);S.cards=S.cards||[];if(!floor&&ci>=1&&rnd()<.12){const ch=CHARMS[Math.floor(rnd()*CHARMS.length)];return{n:ch[0],k:null,kind:'charm',charm:1,note:ch[1],era:byId[S.cur].era}}const RP=RARITY.slice(floor);const rr=rnd()*RP.reduce((a,r)=>a+r.p,0);let acc=0;const rar=RP.find(r=>(acc+=r.p)>rr)||RP[0];if(rar.id==='legendary'){const own0=new Set(S.cards.map(c=>c.n).concat(S.legSeen||[]));const L=LEGENDS.filter(f=>f[4]<=ci&&ci<=f[5]&&!own0.has(f[0]));if(L.length){const f=L[Math.floor(rnd()*L.length)];const k=mapStat(f[1])||TR()[Math.floor(rnd()*5)];S.legSeen=(S.legSeen||[]).concat(f[0]);return{n:f[0],k,A:f[2]+rar.a,D:f[3]+rar.d,kind:f[6],era:byId[S.cur].era,rar:'legendary'}}}const own=new Set(S.cards.map(c=>c.n));let pool=FINDS.filter(f=>f[4]<=ci&&ci<=f[5]&&!own.has(f[0]));if(!pool.length)pool=FINDS.filter(f=>f[4]<=ci&&ci<=f[5]);const f=pool[Math.floor(rnd()*pool.length)];if(!f)return null;const k=mapStat(f[1])||TR()[Math.floor(rnd()*5)];return{n:f[0],k,A:f[2]+rar.a,D:f[3]+rar.d,kind:f[6],era:byId[S.cur].era,rar:rar.id}}
const fighters=()=>(S.cards||[]).filter(c=>!c.charm);
/* a card: one era colour for its stat line, rarity shown by a shimmer and a label */
/* a card (Dec 18 frame): the picture on a dark plate with the rarity gems, Hit and Health stamped on its lower edge,
   then the name, its stat, one line of story (data/flavour.js) and its special move */
function bigCard(c,cls=''){const R=RARITY.find(r=>r.id===c.rar);const j=abil(c);const rk=c.charm?0:R?RARITY.indexOf(R)+1:1;const fl=c.charm?c.note:(typeof FLAV!=='undefined'&&FLAV[c.n])||'';
 return `<div class="pcard tilt ${cls}${R?' r-'+R.id:''}${c.charm?' charm':''}${c.fill?' filler':''}${c.keep?' keep':''}${j?' j-'+j:''}"><div class="pplate"><pre class="part" data-cart="${c.charm?'charm':c.kind}">${(CART[c.charm?'charm':c.kind]||CART.relic)[0].join('\n')}</pre><div class="pk">${c.charm?'Lucky charm':c.fill?'Joined in':KIND[c.kind]||''}<span>${c.fill?'':rk?`<i class="gems" title="${R?esc(R.n):'Common'}" aria-label="${R?esc(R.n):'Common'}">${[1,2,3,4].map(n=>`<b class="${n<=rk?'on':''}"></b>`).join('')}</i>`:''}</span></div></div>${c.charm?'':`<span class="med h"><i>HIT</i><b>${fAtk(c)}</b></span><span class="med p"><i>HEALTH</i><b>${fDef(c)}</b></span>`}<div class="pn"><span class="${c.n.length>34?'xl':c.n.length>20?'lg':''}">${esc(c.n)}</span></div>${c.charm?'':`<div class="pst">${c.k?SI(c.k):c.fill?'Not your card':'Anyone'}</div>`}${fl?`<p class="pfl">${esc(fl)}</p>`:''}${j||c.keep?`<div class="pab">${j?`<span class="jb" title="${ABIL[j].n}: ${ABIL[j].t}">${I(ABIL[j].ic)}${ABIL[j].n}</span>`:''}${c.keep?'<span class="jb">Never used up</span>':''}</div>`:''}</div>`}
setInterval(()=>{const f=Math.floor(Date.now()/600)%2;document.querySelectorAll('[data-cart]').forEach(el=>{const a=CART[el.dataset.cart];if(a)el.textContent=a[f].join('\n')})},600);
/* cards lean toward the pointer in 3D (from the card-deck mock), no light on them */
const TILT_OK=()=>!RM&&matchMedia('(hover:hover)').matches;
document.addEventListener('pointermove',e=>{if(!TILT_OK()||DRAG)return;const c=e.target.closest&&e.target.closest('.tilt,.bcard');if(!c)return;if(!c.classList.contains('on')){c.classList.add('on');const pre=c.querySelector('[data-boss]');if(pre)pre._kick=1}const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;const big=c.classList.contains('bcard');c.style.setProperty('--gx',(x*100).toFixed(1)+'%');c.style.setProperty('--gy',(y*100).toFixed(1)+'%');c.style.transform=`perspective(800px) rotateY(${(x-.5)*(big?16:18)}deg) rotateX(${(.5-y)*(big?12:14)}deg) translateZ(10px)`},{passive:true});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.tilt,.bcard');if(c&&!c.contains(e.relatedTarget)){c.classList.remove('on');c.style.transform=''}});

/* ---------- boss art: every [data-boss] and Danger ahead picture animates; bosses glitch on hover ---------- */
let baT=0;const baGl=new WeakMap();
function drawDanger(){}
function drawBossArt(){baT++;const calm=!RM&&stageT()<2.8;document.querySelectorAll('[data-boss],[data-dart]').forEach(el=>{const id=baId(el.dataset.boss||el.dataset.dart);if(!id)return;if(el.dataset.dart){if(calm){if(!el.classList.contains('calm')){el.classList.add('calm');el.innerHTML=baRender(id,0,false)}fitArt(el);return}if(el.classList.contains('calm')){el.classList.remove('calm');el._kick=1;el.classList.add('erupt');setTimeout(()=>el.classList.remove('erupt'),900)}}let g=baGl.get(el)||0;if(el._kick&&!RM){el._kick=0;g=5}else if(g>0)g--;else if(!RM&&Math.random()<.01)g=3;baGl.set(el,g);el.classList.toggle('glitch',g>0);el.innerHTML=baRender(id,RM?40:baT,g>0);if(el.dataset.dart)fitArt(el)})}
/* Danger ahead art fills the width of its box: the font grows until the picture spans it edge to edge */
let CHW=0;function fitArt(el){const w=el.clientWidth;if(!w||el._fw===w)return;if(!CHW){const m=document.createElement('pre');m.style.cssText='position:absolute;visibility:hidden;margin:0;font:100px/1 "Departure Mono",monospace';m.textContent='0'.repeat(10);document.body.appendChild(m);CHW=m.getBoundingClientRect().width/1000;m.remove();if(!document.fonts||document.fonts.status!=='loaded'){setTimeout(()=>{CHW=0;el._fw=0},800)}}const cols=Math.max(...el.textContent.split('\n').map(l=>l.length))||38;el.style.fontSize=Math.min(16,(w-8)/(cols*CHW)).toFixed(2)+'px';el._fw=w}
setInterval(drawBossArt,RM?2000:110);
document.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('.bcard,.box.danger');if(b){const p=b.querySelector('[data-boss],[data-dart]');if(p)p._kick=1}});

/* ---------- the fight itself ---------- */
function newFight(B,party,rolls){const NS=slotsOf(B);return{B,hp:B.hp,max:B.hp,r:0,over:false,res:null,firstKO:null,rolls:(rolls||B.mv.map(()=>FATE[Math.floor(Math.random()*6)])).concat(Array.from({length:6},()=>FATE[Math.floor(Math.random()*6)])),spare:B.mv.length,cs:party.map((c,i)=>({c,hp:fDef(c),max:fDef(c),atk:fAtk(c),ab:abil(c),slot:i<NS?i:null,in:i<NS})),log:[]}}
/* cards in play (in place order), and reserves still waiting */
const inPlay=F=>F.cs.filter(x=>x.slot!=null).sort((a,b)=>a.slot-b.slot),upOf=F=>F.cs.filter(x=>x.slot!=null&&x.hp>0),waiting=F=>F.cs.filter(x=>x.slot==null&&x.hp>0);
const multOf=(F,c)=>c.k&&c.k===F.B.wk?2:1;
/* this round's hit for a card: its Hit (×2 on the weak spot) plus fate; Hits twice adds half again */
function hitOf(F,x){const d=Math.max(1,Math.round(x.atk*multOf(F,x.c))+(F.rolls[F.r]||0));return x.ab==='twice'?d+Math.max(1,Math.floor(d/2)):d}
const takeOf=(x,n)=>x.ab==='block'?Math.ceil(n/2):n;
/* what playing card i would do this round: shown on the card, used by the round itself and the sim */
function outcome(F,i){const x=F.cs[i],m=F.B.mv[F.r];const d=hitOf(F,x);const left=Math.max(0,F.hp-d);if(left<=0)return{d,left,win:true,hits:[]};const hits=(m[1]==='all'?upOf(F):[x]).map(y=>{const t=takeOf(y,m[2]);return{y,t,after:Math.max(0,y.hp-t)}});return{d,left,hits}}
/* play one round with card i; returns lines for the battle log */
function fightRound(F,i){const B=F.B,L=[];const P=o=>{o.s={bhp:F.hp,hps:F.cs.map(x=>x.hp)};L.push(o)};const up=()=>upOf(F);const x=F.cs[i];const roll=F.rolls[F.r]||0;const m=multOf(F,x.c);
 P({t:`Round ${F.r+1} · fate ${sgn(roll)}`,cls:'rd'});
 const d=hitOf(F,x);F.hp=Math.max(0,F.hp-d);
 P({t:pick(ATKL[x.c.kind]||ATKL.custom).replace('{n}',x.c.n).replace('{d}',d)+(m>1?` ${SN[x.c.k]} is its weak spot: double damage.`:'')+(x.ab==='twice'?' It hits twice.':''),cls:m>1?'good':'',who:i,dmg:d,mult:m});
 if(F.hp<=0){P({t:`${B.name} breaks. Humanity holds.`,cls:'good'});F.over=true;F.res='win';F.r++;return L}
 if(x.ab==='heal'){const t=up().filter(y=>y!==x&&y.hp<y.max).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];if(t){const v=Math.min(3,t.max-t.hp);t.hp+=v;P({t:`${x.c.n} heals ${t.c.n}, +${v}.`,cls:'',who:i,heal:F.cs.indexOf(t),v})}}
 const [mn,how,n]=B.mv[F.r];const tg=how==='all'?up():[x];const ko=[],hit=[];
 tg.forEach(y=>{y.hp=Math.max(0,y.hp-takeOf(y,n));hit.push(F.cs.indexOf(y));if(y.hp<=0){ko.push(y.c.n);if(!F.firstKO)F.firstKO=y.c}});
 P({t:`${mn}: ${how==='all'?'every card takes '+n:x.c.n+' takes '+takeOf(x,n)}.${x.ab==='block'?` ${x.c.n} blocks half.`:''}${ko.length?' Fallen: '+ko.join(', ')+'.':''}`,cls:'bad',hit,dmg:n,ds:tg.map(y=>takeOf(y,n))});
 /* a reserve steps into the place of each card that fell */
 F.cs.filter(y=>y.slot!=null&&y.hp<=0).forEach(y=>{const r=waiting(F)[0];if(!r)return;r.slot=y.slot;r.in=true;y.slot=null;P({t:`${r.c.n} steps in for ${y.c.n}.`,cls:'rd2',stepin:1})});
 F.r++;
 if(!up().length){P({t:'None of your cards are left standing.',cls:'bad'});F.over=true}
 if(F.r>=B.mv.length)F.over=true;
 if(F.over&&!F.res){F.res=F.hp/F.max<=CLOSE?'close':'lose';if(up().length)P({t:`After ${B.mv.length} rounds ${B.name} is still standing, with ${F.hp} health left.`,cls:'bad'})}
 return L}
/* a careful player's pick: finish it if a card can; else the most damage for the least loss */
function autoPick(F){let best=-1,bs=-1e9;F.cs.forEach((x,i)=>{if(x.hp<=0||x.slot==null)return;const o=outcome(F,i);let s;if(o.win)s=1e4-(x.c.fill?0:x.atk);else{s=o.d*3;o.hits.forEach(h=>{s-=h.after<=0?(h.y.c.fill?3:h.y.atk*2+h.y.max*.8):2*h.t/h.y.max})}if(s>bs){bs=s;best=i}});return best}
function simFight(B,party,rolls){const F=newFight(B,party,rolls);while(!F.over){const i=autoPick(F);if(i<0)break;F.log.push(...fightRound(F,i))}if(!F.res)F.res=F.hp<=0?'win':F.hp/F.max<=CLOSE?'close':'lose';return F}
/* the best cards for a fight: weak-spot cards and strong hitters first */
function bestParty(B,n=sizeOf(B)){const C=fighters().slice();const sc=c=>{const m=c.k&&c.k===B.wk?2:1;return fAtk(c)*m*1.4+fDef(c)*.6+(abil(c)?2:0)};const top=C.sort((a,b)=>sc(b)-sc(a)).slice(0,n);while(top.length<Math.min(n,slotsOf(B)))top.push(FILLER);return top}
function partyIdx(B,n=3){const C=S.cards||[];return bestParty(B,n).filter(c=>!c.fill).map(c=>C.indexOf(c))}

/* ---------- boss card ---------- */
/* every round's move, the next one marked */
const mvText=m=>m[1]==='all'?`hits every card for ${m[2]}`:`hits for ${m[2]}`;
function mvList(B,F){const nx=F&&!F.over?F.r:-1;return `<ol class="mv">${B.mv.map((m,i)=>`<li class="${i===nx?'nx':''}${F&&i<F.r?' done':''} mv-${m[1]}"><span>Round ${i+1}${i===nx?' · next':''}</span><b>${esc(m[0])}</b> ${mvText(m)}</li>`).join('')}</ol>`}
function bossCard(e,B,F){return `<div class="bcard"><div class="pk">${B.prize?'Prize fight':B.mini?'Small fight':'Could end humanity'}<span>${esc(fmtY(e.y))}</span></div><pre class="bart" data-boss="${baId(e.id)?e.id:''}">${baId(e.id)?baRender(baId(e.id),1,false):(BART[e.sub]||BART.Nature)[0].join('\n')}</pre><div class="pn">${esc(B.name)}</div><div class="bhp"><span class="bbar"><s style="width:${100*(F?F.hp:B.hp)/B.hp}%"></s><i style="width:${100*(F?F.hp:B.hp)/B.hp}%"></i></span><b class="bhpn">${F?F.hp:B.hp}</b>/${B.hp} health</div><div class="wk"><span class="w2">Weak to ${SI(B.wk)}<small>${SN[B.wk]} cards hit twice as hard</small></span></div>${mvList(B,F)}</div>`}

/* ---------- your party: three places you fill yourself, any time ---------- */
const cardId=c=>c.id||(c.id='c'+(S.cid=(S.cid||0)+1)+'_'+Math.floor(Math.random()*1e4));
function formCards(){const C=fighters();C.forEach(cardId);S.form=(S.form||[]).slice(0,5);while(S.form.length<5)S.form.push(null);S.form=S.form.map(id=>C.some(c=>c.id===id)?id:null);return S.form.map(id=>C.find(c=>c.id===id)||null)}
const multB=(c,B)=>!B||!c.k?1:c.k===B.wk?2:1;
function cardEl(c,B,sz){const m=multB(c,B);return `<div class="dc" data-cid="${c.id}" tabindex="0" role="button" aria-label="${esc(c.n)}. Press to ${S.form.includes(c.id)?'leave it behind':'bring it'}.">${bigCard(c,sz)}${m>1?`<span class="wtag up" title="It is weak to ${SN[c.k]}, so this card hits it twice as hard.">▲ Hits ×2</span>`:''}</div>`}
function partyBoard(B){const P=formCards();const NS=B?slotsOf(B):3,NR=B?resOf(B):2;const IX=B?formIdx(B):[0,1,2,3,4];const rest=fighters().filter(c=>!IX.some(k=>S.form[k]===c.id)).sort((a,b)=>multB(b,B)-multB(a,B));const charms=(S.cards||[]).filter(c=>c.charm);
 const slot=(k,res)=>{const c=P[k];return `<div class="slot3${c?'':' empty'}${res?' res':''}" data-slot="${k}">${c?cardEl(c,B,res?'sm':'md'):`<div class="pcard ${res?'sm':'md'} ghost"><p>${res?'Reserve':'Empty'}<small>Tap a card below to bring it</small></p><p class="op">Villagers fill an empty place. They cost ${I(payK())}${SN[payK()]} −1 if they fight, and 1 more if they fall.</p></div>`}</div>`};
 return `<div class="board"><h2 class="zl">Fighting <span>${NS}</span></h2><div class="slots3">${IX.slice(0,NS).map(k=>slot(k,0)).join('')}</div>
 <h2 class="zl">Reserves <span>${NR}</span></h2><p class="muted small">A reserve steps in when one of your fighting cards falls.</p><div class="slots3 resv">${IX.slice(NS).map(k=>slot(k,1)).join('')}</div>
 <div class="poolh"><h2 class="zl">Your other cards <span>${rest.length}</span></h2><p class="muted small">Tap a card to bring it or leave it behind.</p></div>
 <div class="pool" data-pool>${rest.map(c=>cardEl(c,B,'sm')).join('')||'<p class="muted small">No other cards. You find one at each stop.</p>'}</div>
 ${charms.length?`<h2 class="zl">Lucky charms</h2><div class="pool">${charms.map(c=>bigCard(c,'sm')).join('')}</div>`:''}</div>`}
function placeCard(id,i){const f=S.form.indexOf(id),cur=S.form[i];S.form[i]=id;if(f>=0&&f!==i)S.form[f]=cur;reBoard()}
function tapCard(id){if(FIGHT&&FIGHT.started)return;const e0=FIGHT?FIGHT.e:dangers().find(isBoss);const IX=e0?formIdx(bossOf(e0)):[0,1,2,3,4];const f=S.form.indexOf(id);if(f>=0)S.form[f]=null;else{const e=IX.find(k=>!S.form[k]);S.form[e!=null?e:IX[IX.length-1]]=id}reBoard()}
function unplace(id){const f=S.form.indexOf(id);if(f>=0)S.form[f]=null;reBoard()}
function reBoard(){const a=document.activeElement;const id=a&&a.dataset&&a.dataset.cid;saveRun();if(FIGHT&&!FIGHT.started&&S.scr==='fighting')renderBoss(true);if(!sheetEl.hidden&&$('#partyWrap'))openParty(true);refresh();if(id){const n=document.querySelector(`.board [data-cid="${id}"]`);if(n)n.focus({preventScroll:true})}}
/* drag and drop with the pointer (mouse and touch) */
let DRAG=null;
document.addEventListener('pointerdown',e=>{const d=e.target.closest&&e.target.closest('.board .dc');if(!d||e.button>0||FIGHT&&FIGHT.started)return;if(e.pointerType==='mouse')e.preventDefault();DRAG={id:d.dataset.cid,el:d,x:e.clientX,y:e.clientY,on:false};});
document.addEventListener('pointermove',e=>{if(!DRAG)return;const dx=e.clientX-DRAG.x,dy=e.clientY-DRAG.y;if(!DRAG.on){if(Math.hypot(dx,dy)<7)return;DRAG.on=true;const r=DRAG.el.getBoundingClientRect();const g=DRAG.el.cloneNode(true);g.className='dc ghostdrag';g.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px`;document.body.appendChild(g);DRAG.g=g;DRAG.ox=e.clientX-r.left;DRAG.oy=e.clientY-r.top;DRAG.el.classList.add('lifted');document.body.classList.add('dragging')}
 e.preventDefault();DRAG.g.style.left=(e.clientX-DRAG.ox)+'px';DRAG.g.style.top=(e.clientY-DRAG.oy)+'px';const t=document.elementFromPoint(e.clientX,e.clientY);document.querySelectorAll('.slot3.over,.pool.over').forEach(x=>x.classList.remove('over'));const s=t&&t.closest('.slot3,[data-pool]');if(s)s.classList.add('over')},{passive:false});
document.addEventListener('pointerup',e=>{if(!DRAG)return;const D=DRAG;DRAG=null;if(!D.on)return;D.g.remove();document.body.classList.remove('dragging');D.el.classList.remove('lifted');const t=document.elementFromPoint(e.clientX,e.clientY);const s=t&&t.closest('.slot3');const pl=t&&t.closest('[data-pool]');D.el._nodrop=1;setTimeout(()=>D.el._nodrop=0,50);if(s)placeCard(D.id,+s.dataset.slot);else if(pl)unplace(D.id);else reBoard()});
document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('.board .dc');if(!d||d._nodrop)return;tapCard(d.dataset.cid)});
document.addEventListener('keydown',e=>{const d=e.target.closest&&e.target.closest('.board .dc');if(d&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tapCard(d.dataset.cid)}});
/* the forecast plays the fight out with a careful pick each round and no help from fate */
function forecastHtml(B,party,e,short){const NS=slotsOf(B);const P=(party||[]).slice(0,NS);while(P.length<NS)P.push(null);const RS=(party||[]).slice(NS);while(RS.length<resOf(B))RS.push(null);const f=simFight(B,P.map(c=>c||FILLER).concat(RS.filter(Boolean)),B.mv.map(()=>0));
 const v=f.res==='win'?['good','likely to win']:f.res==='close'?['flat','too close to call']:['bad','likely to lose'];if(short)return `<b class="${v[0]}">${v[1]}</b>`;
 const fell=f.cs.filter(x=>!x.c.fill&&x.hp<=0).length;const nv=P.filter(c=>!c).length;
 return `<b class="${v[0]}">${v[1][0].toUpperCase()+v[1].slice(1)}</b>${f.res==='win'?(fell?`, but ${fell} card${fell>1?'s':''} may fall`:', and your cards should all come home'):''}.${nv?` Villagers fill ${nv} empty place${nv>1?'s':''}.`:''}`}
/* your cards for the next fight: pick them any time before its first round */
function openParty(keep){if(FIGHT&&FIGHT.started){openSheet(`<div id="partyWrap"><p class="lede">${I('cards')}These cards are fighting now. You can change them before the next fight.</p><div class="lockrow">${FIGHT.cs.filter(x=>!x.c.fill).map(x=>`<div>${bigCard(x.c,x.c.fill?'sm filler':'sm')}</div>`).join('')}</div></div>`,'Your cards',{float:true,k:'party',keep});return}
 const e=FIGHT?FIGHT.e:dangers().find(isBoss);const B=e?(FIGHT?FIGHT.B:bossOf(e)):null;const P=formCards();
 const head=B?`<div class="nextfight"><pre class="dart" aria-hidden="true" data-dart="${e.id}"></pre><div><p class="eyebrow">${e.id===S.cur?'This fight':'Next fight · '+(stopsBetween(e)===0?'the next moment':stopsBetween(e)+' stops away')}</p><h2>${esc(e.n)}</h2><p>${B.hp} health · ${B.mv.length} rounds · weak to ${SI(B.wk)}</p><p class="fc">${forecastHtml(B,P,e)}</p></div></div>`:'<p class="muted">No fight ahead right now.</p>';
 openSheet(`<div id="partyWrap"><p class="lede">Bring up to ${B?slotsOf(B):3} cards to fight and ${B?resOf(B):2} in reserve. Cards that fall are used up; cards still standing come home.</p>${head}${partyBoard(B)}${FIGHT?'<div class="row act"><button class="btn big" id="partyDone">Back to the fight</button></div>':''}</div>`,'Your cards',{float:true,k:'party',keep})}
/* the cards a fight would use: the ones you picked, then your best others for any empty place */
function partyFor(B){const NS=slotsOf(B),IX=formIdx(B);const F0=formCards();const P=IX.map(k=>F0[k]);const rest=bestParty(B,fighters().length).filter(c=>!c.fill&&!P.includes(c));for(let k=0;k<P.length;k++)if(!P[k]&&rest.length)P[k]=rest.shift();return P}
/* fill empty places with your best cards not already picked, so a fight can start with one tap */
function autoFill(B){const P=partyFor(B);formIdx(B).forEach((k,n)=>{const c=P[n];S.form[k]=c?cardId(c):null})}
/* the fight screen: your cards are picked for you (change them before the first round), then each round you tap one */
function renderBoss(keep){if(!keep)scrollTo(0,0);setMove('');const e=byId[S.cur];const B=bossOf(e);setScene(e.sc,e.v);
 const sv=S.fstate&&S.fstate.id===e.id?S.fstate:null;let P;
 if(sv)P=sv.ids.map(id=>id&&fighters().find(c=>c.id===id)||FILLER);else{autoFill(B);P=partyFor(B).map((c,j)=>c||(j<slotsOf(B)?FILLER:null)).filter(Boolean)}
 FIGHT=newFight(B,P,fateRolls(e));FIGHT.e=e;FIGHT.party=P;
 if(sv){const F=FIGHT;F.r=sv.r;F.hp=sv.hp;F.rolls=sv.rolls;F.spare=sv.spare;F.rr=sv.rr;F.started=true;F.cs.forEach((x,i)=>{x.hp=sv.hps[i];if(sv.sl)x.slot=sv.sl[i]})}
 S.scr='fighting';if(!keep)S.fights=(S.fights||0)+(sv?0:1);saveRun();drawFight();
 const nf=P.filter(c=>c.fill).length;if(nf&&!sv){const p=document.createElement('p');p.className='rd2';p.textContent=`${nf===P.length?'You have no cards here, so villagers join the fight.':`Villagers fill ${nf} empty place${nf>1?'s':''}.`} Only the bands you see fight. Each one that fights costs ${SN[payK()]} −1, and 1 more if it falls.`;$('#blog').appendChild(p)}
 roundAsk();bar(e.y,e.era);refresh()}
async function typeLine(el,txt,cls,tag){const p=document.createElement('p');p.className=cls;p.innerHTML=`<span class="tt">${tag}</span><span class="tx"></span>`;el.appendChild(p);const tx=p.querySelector('.tx');if(RM||PREFS.fast){tx.textContent=txt;el.scrollTop=el.scrollHeight;return}for(let i=1;i<=txt.length;i+=3){tx.textContent=txt.slice(0,i);await wait(10)}tx.textContent=txt;el.scrollTop=el.scrollHeight}
let FIGHT=null;
/* the boss you can see: the big card, or on a phone the small one pinned above your cards */
const bossEl=()=>{const m=document.querySelector('#mboss');return m&&m.offsetParent?m:document.querySelector('#bcol .bcard')||document.querySelector('.bcard')};
/* the fight button's old-style round bomb: the fuse fizzes, then it bursts (pixel art, 10x10) */
function bombIcon(){const px=(rows,cls)=>{let r='';rows.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==='#')r+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}));return `<g class="${cls}">${r}</g>`};
 const body=["..........","..........",".......#..","....##....","..######..",".########.",".#.######.",".#.######.","..######..","...####..."];
 const fuse=["..........","......#...",".....#....",".........."];
 const spark=["........#.",".......#.#","........#."];
 const boom=["#...#...#.",".#..#..#..","..#...#...","##..#...##","...###....","#.#####.#.","...###....","##..#...##","..#...#...",".#..#..#.."];
 return `<span class="bomb" aria-hidden="true"><svg viewBox="0 0 10 10">${px(body,'bb')}${px(fuse,'bf')}${px(spark,'bs')}${px(boom,'bx')}</svg></span>`}
/* each card in play shows what it would do this round in a fixed panel (Deals / Takes), so one tap plays it */
function fcard(x,i){const F=FIGHT,c=x.c;const live=x.hp>0&&!F.over;const w2=multOf(F,c)>1;let o='<div class="fo2 off"><span><i>Deals</i><b>–</b></span><span><i>Takes</i><b>–</b></span></div>';
 if(live){const r=outcome(F,i);const me=r.hits.find(h=>h.y===x);const roll=F.rolls[F.r]||0;const how=`${x.atk}${w2?'×2':''}${roll?(roll>0?'+':'−')+Math.abs(roll):''}${x.ab==='twice'?' twice':''}`;
  o=`<div class="fo2${r.win?' win':me&&me.after<=0?' dies':''}"><span class="d" title="${esc(`Hit ${x.atk}${w2?`, doubled because ${F.B.name} is weak to ${SN[c.k]}`:''}${roll?`, ${sgn(roll)} from fate`:''}${x.ab==='twice'?', then hits again for half':''} = ${r.d}`)}"><i>${r.win?'Wins':'Deals'}</i><b>${r.d}</b><small>${how}</small></span><span class="t"><i>${me&&me.after<=0?'Falls':'Takes'}</i><b>${r.win?'0':me?me.t:0}</b><small>${r.win?'it breaks':me?(me.after<=0?'used up':me.after+' left'):'no hit'}</small></span></div>`}
 return `<div class="fslot${x.hp<=0?' ko':''}${w2?' wk2':''}" data-i="${i}"${live?' tabindex="0" role="button"':''} aria-label="${esc(c.n)}. ${live?'Play this card.':'Fallen.'}">${w2?`<span class="x2" title="${esc(F.B.name)} is weak to ${SN[c.k]}, so this card hits twice as hard"><b>×2</b> Double damage</span>`:''}${bigCard(c,c.fill?'md filler':'md')}<div class="hpb"><i style="width:${100*x.hp/x.max}%"></i><b>${x.hp>0?x.hp+'/'+x.max:'Fallen'}</b></div>${o}</div>`}
const rowHtml=()=>inPlay(FIGHT).map(x=>fcard(x,FIGHT.cs.indexOf(x))).join('');
/* reserves wait below your cards; fallen cards that were replaced are listed there too */
function resHtml(){const F=FIGHT;const R=F.cs.filter(x=>x.slot==null);const n=resOf(F.B);if(!n)return '';let first=true;
 const slots=Array.from({length:Math.max(n,R.length)},(_,j)=>{const x=R[j];if(!x)return `<div class="rslot empty"><span class="rl">Reserve ${j+1}</span><div class="pcard md rph">Empty</div></div>`;const up=x.hp>0&&first;if(up)first=false;
  return `<div class="rslot${x.hp<=0?' out':''}${up?' up':''}"><span class="rl">${x.hp<=0?'Fallen':up?'Steps in next':'Reserve '+(j+1)}</span>${bigCard(x.c,'md res')}</div>`}).join('');
 return `<span class="rsl">Reserves <em>step in when a card falls</em></span><div class="rrow frow">${slots}</div>`}
function drawFight(){const F=FIGHT,e=F.e,B=F.B;panel.innerHTML=`${tagsHtml(e)}<h1>${esc(B.name)}</h1>${historyFold(e)?`<div class="bhist">${historyFold(e)}</div>`:''}<div class="arena2"><div class="acol" id="bcol">${bossCard(e,B,F)}</div><div class="acol wide"><div class="fstage"><div class="mboss" id="mboss" aria-hidden="true"><pre class="mart" data-boss="${baId(e.id)?e.id:''}"></pre><div class="mbi"><b class="mbn">${esc(B.name)}</b><span class="bbar"><s style="width:${100*F.hp/F.max}%"></s><i style="width:${100*F.hp/F.max}%"></i></span><span class="mbh"><b class="bhpn">${F.hp}</b>/${F.max} health</span></div></div><div class="rnow" id="rnow"><div class="fatebox" id="fatebox"></div><div class="nxbox" id="nxbox"></div></div><div class="fhd" id="fhd"></div><div class="frow" id="frow">${rowHtml()}</div></div><div class="rstrip" id="rstrip">${resHtml()}</div><div class="blog fixed" id="blog"></div><div id="fend"></div></div></div>`}
function stageH(){const st=document.querySelector('.fstage');if(st&&st.offsetParent)document.documentElement.style.setProperty('--stageh',(st.offsetHeight+12)+'px')}
function updFight(hps){const F=FIGHT;if(!F)return;document.querySelectorAll('#frow .fslot').forEach(el=>{const x0=F.cs[+el.dataset.i];const x={hp:hps?hps[+el.dataset.i]:x0.hp,max:x0.max};el.classList.toggle('ko',x.hp<=0);el.querySelector('.hpb i').style.width=(100*x.hp/x.max)+'%';el.querySelector('.hpb b').textContent=x.hp>0?x.hp+'/'+x.max:'Fallen'})}
/* the round: fate's own box with its dice, the disaster's next hit beside it; the cards show the rest */
/* fate: Fate's own hand (the same ASCII hands as Challenge Fate, data/lore.js HANDF) throws an ASCII die
   across a little table, in the game's line-art style. handScene() draws one frame; rollDie(final) plays the throw. */
const DIEF={face:v=>[".-----.",`| ${(sgn(v)+'  ').slice(0,3)} |`,"'-----'"],t1:[" .---. ","/ ? /|"," '---' "],t2:["  /\\   "," <  >  ","  \\/   "]};
const SCW=34,SCH=8,HX=17;
function handScene(hand,hy,die,dx,dy,cls){const g=Array.from({length:SCH},()=>Array(SCW).fill(null));
 HANDF[hand].forEach((l,y)=>[...l].forEach((c,x)=>{const yy=y+hy;if(c!==' '&&yy>=0&&yy<SCH&&x+HX<SCW)g[yy][x+HX]={c,k:'h'}}));
 if(die)die.forEach((l,y)=>[...l].forEach((c,x)=>{const yy=y+dy,xx=x+dx;if(c!==' '&&yy>=0&&yy<SCH&&xx>=0&&xx<SCW)g[yy][xx]={c,k:'d'}}));
 g[SCH-1]=g[SCH-1].map((v,x)=>v||(x<HX?{c:'_',k:'t'}:null));
 return g.map(r=>{let o='',cur=null;r.forEach(v=>{const k=v?v.k:'';if(k!==cur){if(cur)o+='</i>';if(k)o+=`<i class="${k}${k==='d'?' '+cls:''}">`;cur=k}o+=v?esc(v.c):' '});if(cur)o+='</i>';return o}).join('\n')}
const restScene=roll=>handScene('paper',1,DIEF.face(roll),2,4,roll<0?'bad':roll>0?'good':'');
function fateBox(roll,coin){return `<span class="fl">Fate throws</span><pre class="fscene" id="fdie" aria-label="Fate rolled ${sgn(roll)}">${restScene(roll)}</pre><div class="fres"><span class="ft ${roll<0?'bad':roll>0?'good':''}"><b>${roll?sgn(roll):'0'}</b> ${roll?'to your hit this round':'no change this round'}</span>${coin?`<button id="refate">${I('coin')}Reroll · 1 coin</button>`:''}</div>`}
function rollDie(final){const d=$('#fdie');if(!d||RM)return;const box=d.closest('.fatebox');box.classList.add('rolling');const cls=final<0?'bad':final>0?'good':'';
 const F=[['rock',1,null],['rock',0,null],['rock',1,null],['rock',0,null],['rock',1,null],['paper',1,DIEF.t1,12,1],['paper',1,DIEF.t2,9,0],['paper',1,DIEF.t1,6,1],['paper',1,DIEF.t2,4,3],['paper',1,DIEF.t1,3,2],['paper',1,DIEF.t2,2,4],['paper',1,DIEF.face(final),2,4]];
 let i=0;const step=()=>{if(!document.body.contains(d))return;if(i<F.length){const f=F[i];d.innerHTML=handScene(f[0],f[1],f[2],f[3],f[4],i===F.length-1?cls:'');i++;setTimeout(step,i<=5?110:i<F.length?75+i*5:160)}else{d.innerHTML=restScene(final);box.classList.remove('rolling');box.classList.add('land');setTimeout(()=>box.classList.remove('land'),500)}};step()}
function roundAsk(anim){const F=FIGHT;if(!F||F.over)return;const m=F.B.mv[F.r];const roll=F.rolls[F.r]||0;const coin=(S.coins||0)>0&&!F.rr;
 $('#fatebox').innerHTML=fateBox(roll,coin);
 $('#nxbox').innerHTML=`<span class="fl">Round ${F.r+1} of ${F.B.mv.length} · next attack</span><b class="nxn">${esc(m[0])}</b><span class="nxh"><span>${m[1]==='all'?`Hits <b>every card</b>`:`Hits <b>the card you play</b>`}</span><span class="nxd">${I('danger')}${m[2]}</span></span><span class="nxt">Tap a card below to play it.</span>`;
 $('#fhd').innerHTML=`<span class="fl">Your cards <em>${upOf(F).length} fighting · ${F.cs.filter(x=>x.slot==null&&x.hp>0).length} in reserve</em></span>${F.started?'':`<button class="btn ghost sm" id="chgCards">${I('cards')}Choose cards</button>`}`;
 $('#frow').innerHTML=rowHtml();$('#rstrip').innerHTML=resHtml();stageH();if(anim!==false)rollDie(roll);window.kbMark&&kbMark(document.querySelector('#frow .fslot[tabindex]'))}
/* the dice tumbles through faces, then lands on this round's fate */
function reFate(){const F=FIGHT;if(!F||F.busy||F.over||F.rr||!(S.coins>0))return;S.coins--;F.rr=1;const o=F.rolls[F.r];F.rolls[F.r]=F.rolls[F.spare++]??FATE[Math.floor(Math.random()*6)];const p=document.createElement('p');p.className='rd2';p.textContent=`You spent a coin: fate ${sgn(o)} becomes ${sgn(F.rolls[F.r])}.`;$('#blog').appendChild(p);fightSave();roundAsk();refresh()}
/* mid-fight saves: a refresh carries on from the same round with the same rolls */
function fightSave(){const F=FIGHT;if(!F||!F.started)return;S.fstate={id:F.e.id,r:F.r,hp:F.hp,hps:F.cs.map(x=>x.hp),sl:F.cs.map(x=>x.slot),rolls:F.rolls,spare:F.spare,rr:F.rr||0,ids:F.party.map(c=>c.fill?null:cardId(c))};saveRun()}
/* the fight made visible: the card that acts steps out and strikes, numbers fly */
function popNum(el,txt,cls){if(!el)return;const r=el.getBoundingClientRect();if(el.id==='mboss'){const n=document.createElement('div');n.className='fnum '+cls;n.textContent=txt;n.style.left=(r.left+r.width*.6)+'px';n.style.top=(r.bottom+6)+'px';document.body.appendChild(n);setTimeout(()=>n.remove(),1100);return}const n=document.createElement('div');n.className='fnum '+cls;n.textContent=txt;n.style.left=(r.left+r.width/2)+'px';n.style.top=(r.top+r.height*.35)+'px';document.body.appendChild(n);setTimeout(()=>n.remove(),1100)}
async function showMove(l){const slots=new Proxy({},{get:(o,k)=>document.querySelector(`#frow .fslot[data-i="${String(k)}"]`)});const boss=bossEl();
 if(l.who!=null&&l.dmg!=null){const c=slots[l.who];if(!c)return;c.classList.remove('strike');void c.offsetWidth;c.classList.add('strike');await wait(260);if(boss){boss.classList.remove('hit','hurt');void boss.offsetWidth;boss.classList.add('hurt')}popNum(boss,'−'+l.dmg+(l.mult>1?' ×2':l.mult<1?' ×½':''),l.mult>1?'big':'');await wait(320);c.classList.remove('strike');return}
 if(l.heal!=null){const c=slots[l.who],t=slots[l.heal];if(c){c.classList.remove('cast');void c.offsetWidth;c.classList.add('cast')}await wait(250);popNum(t,'+'+l.v,'heal');await wait(250);return}
 if(l.hit){if(boss){boss.classList.remove('lunge');void boss.offsetWidth;boss.classList.add('lunge')}await wait(240);l.hit.forEach((i,k)=>{const t=slots[i];if(!t)return;t.classList.remove('struck');void t.offsetWidth;t.classList.add('struck');popNum(t,'−'+(l.ds?l.ds[k]:l.dmg),'bad')});await wait(380)}}
/* the boss shrugs off a hit it resists: a shield flares on its card and the damage shows halved */
function bossShrug(d,head='Shrugs it off',sub2){const bc=bossEl();if(!bc)return;bc.classList.remove('shrug');void bc.offsetWidth;bc.classList.add('shrug');const s=document.createElement('div');s.className='shld';s.setAttribute('aria-hidden','true');s.innerHTML=`<pre> .-===-. \n|  [#]  |\n \\     / \n  '._.' </pre><b>${head}</b><span>${sub2||'only '+d+' damage'}</span>`;bc.appendChild(s);setTimeout(()=>{s.remove();bc.classList.remove('shrug')},1300)}
async function playRound(i){const F=FIGHT;if(!F||F.busy||F.over)return;const x=F.cs[i];if(!x||x.hp<=0)return;F.busy=true;F.started=true;F.rr=0;
 document.querySelectorAll('#frow .fslot').forEach(el=>{el.classList.toggle('sel',+el.dataset.i===i);el.removeAttribute('tabindex')});$('#chgCards')?.remove();$('#refate')?.remove();
 {const ph=!!(document.querySelector('.fstage')||{}).offsetParent&&matchMedia('(max-width:800px)').matches;const fs=document.querySelector('.fstage');if(fs&&!ph){const y=fs.getBoundingClientRect().top+scrollY-(($('#bar')||{}).offsetHeight||0)-8;if(Math.abs(y-scrollY)>4)scrollTo({top:y,behavior:RM?'auto':'smooth'})}}
 const lg=$('#blog');const L=fightRound(F,i);for(const l of L){if(l.stepin){$('#frow').innerHTML=rowHtml();$('#rstrip').innerHTML=resHtml();const p=document.createElement('p');p.className='rd2';p.textContent=l.t;lg.appendChild(p);lg.scrollTop=lg.scrollHeight;await wait(RM?0:500);continue}if(l.cls==='rd'){const p=document.createElement('p');p.className='rd';p.textContent=l.t;lg.appendChild(p);lg.scrollTop=lg.scrollHeight;await wait(150);continue}if(!RM)await showMove(l);
  {const hp=l.s?l.s.bhp:F.hp;document.querySelectorAll('.bhpn').forEach(n=>{if(+n.textContent!==hp){n.textContent=hp;n.classList.remove('tick');void n.offsetWidth;n.classList.add('tick')}});document.querySelectorAll('#bcol .bbar i,#bcol .bbar s,#mboss .bbar i,#mboss .bbar s').forEach(x=>x.style.width=(100*hp/F.max)+'%');updFight(l.s&&l.s.hps)}
  await typeLine(lg,l.t,l.cls,'R'+Math.min(F.B.mv.length,F.r||1));
  if(l.cls==='bad'&&!RM){const bc=$('#frow');bc.classList.remove('hit');void bc.offsetWidth;bc.classList.add('hit')}
  if(l.cls==='good'&&!RM){const bc=bossEl();if(bc){bc.classList.remove('hit');void bc.offsetWidth;bc.classList.add('hit')}}
  await wait(200)}
 $('#bcol').innerHTML=bossCard(F.e,F.B,F);F.busy=false;if(F.over){$('#frow').innerHTML=rowHtml();return endFight()}fightSave();roundAsk()}
async function endFight(){const F=FIGHT,e=F.e,B=F.B,party=F.party;FIGHT=null;S.fstate=null;await wait(400);{const sd=$('#stance');if(sd){sd.innerHTML='';sd.style.minHeight=''}}
 const used=party.filter((c,i)=>!c.fill&&!c.keep&&F.cs[i].hp<=0);const home=party.filter((c,i)=>!c.fill&&F.cs[i].hp>0);S.cards=(S.cards||[]).filter(c=>!used.includes(c));
 if(S.prize)return endPrize(F,used);
 S.delta={};S.why=[];S.log=[];S.done.push(e.id);const o=F.res==='win'?0:F.res==='close'?1:2;S.foundTrophy=o===0&&!B.mini;S.found=e.final?null:drawPair(o===0);S.foundKept=null;S.path[S.path.length-1]={id:e.id,o,ch:0};S.sinceDuel=(S.sinceDuel||0)+1;S.streak=0;S.bossBoost=0;S.mood=o===0?'good':'bad';
 let head,line,hint='';
 if(F.res==='win'){const ps=party.map(c=>c.k);const sc=e.ch.map(c=>(c.use||[]).map(mapStat).filter(k=>ps.includes(k)).length);const ci=sc.indexOf(Math.max(...sc));const c=e.ch[ci];applyFx(c.fx,1,'Your party won: '+c.t,{n:e.n,t:c.t,y:e.y});if(c.fp&&!S.fp.includes(c.fp))S.fp.push(c.fp);S.pers.J++;head='Humanity holds';line=((OUT[e.id]||[])[ci]||[])[0]||'Humanity gets through.';turn(`Your cards beat ${e.n} (${party.filter(c=>!c.fill).map(c=>c.n).join(', ')||'villagers'})`,3)}
 else{const lossK=B.wk;const other=(F.firstKO&&F.firstKO.k&&F.firstKO.k!==lossK)?F.firstKO.k:TR().filter(k=>k!==lossK).sort((a,b)=>S.st[b]-S.st[a])[0];
  hint=!party.some(c=>c.k===B.wk)?`Next time: bring ${SN[B.wk]} cards. It is weak to ${SN[B.wk]}.`:'Next time: keep a sturdy card for its biggest hit, and look after your stats before the fight: cards get stronger when their stat is high.';S.pers.P++;
  if(!B.fatal){if(F.res==='close'){applyFx(softLoss(lossOf(e)),1,'The disaster hit, but your party softened it');head='Softened'}else{applyFx(lossOf(e),2,'Your party lost: the disaster hit twice as hard');head='It hit hard'}line=F.res==='close'?'Your party nearly won. The losses are smaller than they could have been.':'Your party fell. The disaster hit everyone.';turn(`${e.n} beat your cards`,2)}
  else if(F.res==='close'){applyFx({[lossK]:-2},1,'Nearly lost: '+e.n+' took its toll');applyFx({[other]:-2},1,'Nearly lost: '+(F.firstKO&&F.firstKO.k===other?F.firstKO.n+' fell':'it cost more than it should have'));head='Humanity survives, just';line='It was almost beaten, so humanity lives. But it is badly hurt.';turn(`Humanity barely survived ${e.n}`,2)}
  else{S.deathAt=e.id;S.cause=e.death;S.endedBy='fight';S.lastFight={party:party.map(c=>c.n),hint};turn(`Your cards lost to ${e.n}`,3);$('#fend').innerHTML=`<p class="result bad">Humanity falls.</p><p class="why">${esc(hint)}</p>`;await wait(1600);await doGlitch(1400);return renderDeath()}}
 {const fl=F.cs.filter(x=>x.c.fill&&x.in);payVillagers(fl.length,fl.filter(x=>x.hp<=0).length)}
 if(deadStat())return endByStat();
 const nb=e.final?['finish','See your ending']:['toTrail','Where next?'];
 $('#fend').innerHTML=`<p class="result ${['good','flat','bad'][o]}">${head}</p><p class="story">${esc(line)}</p>${hint?`<p class="why">${esc(hint)}</p>`:''}<p class="why small">${used.length?'Fallen and used up: '+used.map(c=>esc(c.n)).join(', ')+'. ':'No cards fell. '}${home.length?'Coming home: '+home.map(c=>esc(c.n)).join(', ')+'.':''}</p>${changesHtml()}${S.found&&!S.foundTrophy?revealHtml():''}${S.foundTrophy?'<p class="rwline" id="rwline"></p>':''}<div class="row act"><button class="btn big" id="${nb[0]}">${nb[1]}</button></div>`;S.scr='result';S.last={id:e.id,i:0,o,fight:1,head,line};saveRun();refresh();attn($('#fend .result'));if(S.found&&S.foundTrophy)setTimeout(()=>{if(S.scr==='result')openReward(B.name)},RM?0:1400);else if(S.found){setTimeout(()=>attn(document.querySelector('#fend .rv-l'),700),900);nudgeCards(1700)}$('#fend').scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'})}
/* when history runs on without you, your best cards fight on their own */
function autoFight(e){const B=bossOf(e);const party=bestParty(B);const F=simFight(B,party);S.cards=(S.cards||[]).filter(c=>{const i=party.indexOf(c);return i<0||c.keep||F.cs[i].hp>0});const used=party.filter(c=>!c.fill).map(c=>c.n);const who=used.length?used.join(', '):'Villagers';const nf=F.cs.filter(x=>x.c.fill&&x.in).length;if(nf&&F.res!=='lose'||nf&&!B.fatal){const d=applyFx({[payK()]:-Math.min(3,nf)},1,'You paid the villagers who fought '+e.n);S.log.push(`${e.n}: villagers fought for you and were paid. ${dText(d)}`)}if(F.res==='win'){S.log.push(`${e.n}: your cards fought it without you and won (${who}).`);return true}if(F.res==='close'||!B.fatal){const d=B.fatal?applyFx({[B.wk]:-2},1,'Nearly lost '+e.n):applyFx(F.res==='close'?softLoss(lossOf(e)):lossOf(e),F.res==='close'?1:2,e.n+' hit');S.log.push(`${e.n}: your cards nearly lost (${who}). ${dText(d)}`);return true}return false}
/* the "Face it" brief: what you are about to fight, what you have, what is at stake, and a button with the fight's energy */
function faceHtml(e){const B=bossOf(e);const NS=slotsOf(B);const owned=fighters().length;const wkN=fighters().filter(c=>c.k===B.wk).length;const best=partyFor(B);const fc=forecastHtml(B,best,e,1);
 const stake=B.mini?{w:'a card to keep (pick 1 of 2)',l:`${Object.entries(lossOf(e)).map(([k,v])=>SI(mapStat(k)||k)+' '+(v*2)).join(', ')||'stats drop'}. It can’t end humanity`}:B.fatal?{w:'2 strong cards to pick from',l:'<b class="bad">humanity ends</b>, unless it is nearly beaten (a tenth of its health or less)'}:{w:'2 strong cards to pick from',l:'the disaster hits twice as hard'};
 return `<div class="face"><div class="fhead"><pre class="fart" aria-hidden="true" data-dart="${e.id}"></pre><div class="finfo"><p class="eyebrow">${B.mini?'Small fight':'Fight'} · ${B.hp} health · ${B.mv.length} rounds</p>
 <p class="wkx">Weak to ${SI(B.wk)}: ${SN[B.wk]} cards hit twice as hard.</p><p class="frule">Each round, tap one of your cards. It hits first, then it takes the disaster’s hit. When a card falls, a reserve steps in.</p></div></div>
 <div class="fgrid"><div><span class="eyebrow">Your cards</span>${owned?`<button class="btn ghost sm fchoose" id="chgCards">${I('cards')}Choose cards</button>`:''}<p>${owned?`${owned} card${owned>1?'s':''}, ${wkN} ${SN[B.wk]}. With ${best.filter(Boolean).map(c=>esc(c.n)).join(', ')}: ${fc}.`:`None yet. Villagers will fight for you: ${SN[payK()]} −1 each.`}</p></div>
 <div><span class="eyebrow">If you win</span><p>${stake.w}. Cards still standing come home.</p></div><div><span class="eyebrow">If you lose</span><p>${stake.l}.</p></div></div>
 <div class="fcta"><span class="fgw"><span class="drum" aria-hidden="true"><i></i><i></i></span><button class="btn big fightgo" id="faceBoss">${bombIcon()}Face it</button></span><button class="lnk tapx" data-tap="fight">How fights work</button></div></div>`}
function fightInfo(){return `<h3>How fights work</h3><p>Each round, fate rolls a dice that makes your hit a little stronger or weaker, and you see the disaster’s next hit. Tap one of your cards: it hits first, then it takes the hit.</p><p>Cards of the disaster’s weak stat hit twice as hard. A card that falls is used up. Cards still standing come home for the next fight. Some rare cards do one extra thing, written on the card.</p><p>Bring its health to 0 within its rounds to win. If a disaster that could end humanity is still standing at the end, humanity ends, unless it has a tenth of its health or less left.</p>`}

/* ---------- optional prize fights: at most one per age, 2 cards, losing never ends humanity ---------- */
function prizeOffer(e){return null;/* removed after the Dec 12 playtest: they ate cards right before real disasters */if(e.final||S.prize||curY()<-2e6)return null;const era=e.era;if(S.prizeEra[era])return null;const P=PRIZES.find(p=>p.era===era);if(!P)return null;if(fighters().length<2)return null;return P}
function startPrize(){const P=prizeOffer(byId[S.cur]);if(!P)return;S.prizeEra[P.era]=1;const e={id:'prize_'+P.id,y:curY(),era:P.era,sc:'void',w:'turn',sub:P.sub||'Conflict',n:P.n,t:P.t};const B={name:P.n,hp:P.hp,mv:P.mv,wk:mapStat(P.weak)||TR()[0],sh:null,wk2:null,fatal:0,prize:1};S.prize={e,B,t:P.t,prize:P.prize,prizeText:P.pt};S.party=null;renderBoss()}
function endPrize(F,used){const P=S.prize;S.prize=null;S.scr='result';let line;if(F.res==='win'){line=givePrize(P.prize);turn(`Won the prize fight: ${P.e.n}`,1)}else line=F.res==='close'?'So close. The prize slips away, but nobody is hurt.':'Your cards are beaten. Nobody else is hurt.';
 $('#fend').innerHTML=`<p class="result ${F.res==='win'?'good':'flat'}">${F.res==='win'?'You won the prize':'No prize this time'}</p><p class="story">${esc(line)}</p><p class="why small">Used up: ${used.map(c=>esc(c.n)).join(', ')||'nothing'}.</p><div class="row act"><button class="btn big" id="toTrail">Where next?</button></div>`;refresh()}
function givePrize(p){if(p==='coin'){S.coins=Math.min(3,(S.coins||0)+1);return 'You win a coin. Spend it to reroll a choice that doesn’t work.'}if(p==='energy'){S.drift+=15;return 'You win 15 energy.'}if(p==='legend'){const ci=ERAS.indexOf(byId[S.cur].era);const L=LEGENDS.filter(f=>f[4]<=ci+1&&!(S.cards||[]).some(c=>c.n===f[0]));const f=L.length?L[L.length-1]:LEGENDS[0];const k=mapStat(f[1])||TR()[0];S.cards.push({n:f[0],k,A:f[2]+3,D:f[3]+5,kind:f[6],era:byId[S.cur].era,rar:'legendary',keep:1});return `${f[0]} joins you, and is never used up in fights.`}
 if(p.startsWith('stat:')){const k=mapStat(p.slice(5))||TR()[0];applyFx({[k]:2},1,'You won the prize fight');return `${SN[k]} +2.`}return ''}

/* boss reward: its own overlay, so it never gets lost under the fight log */
function openReward(name){if($('#reward')||!S.found)return;const d=document.createElement('div');d.id='reward';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="rwbox"><h2 class="rwh">You beat ${esc(name)}</h2><p class="rwsub">Your reward: pick <b>1 of these 2 cards</b> to keep. Both are face down.</p>${revealHtml()}<div class="row act rwact" hidden><button class="btn big" id="rwDone">Take it and continue</button></div></div>`;document.body.appendChild(d);
 d.addEventListener('click',ev=>{const fl=ev.target.closest('.flip[data-pick]');if(fl&&S.foundKept==null){keepCard(+fl.dataset.pick);rewardPicked();return}if(ev.target.closest('#rwDone'))closeReward()});
 d.addEventListener('keydown',ev=>{if(ev.target.dataset&&ev.target.dataset.pick!=null&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();ev.stopPropagation();if(S.foundKept==null){keepCard(+ev.target.dataset.pick);rewardPicked()}}});
 requestAnimationFrame(()=>d.classList.add('on'));overlayMoment(d,{motif:'burst',art:rewardArt,top:104,at:{appear:.3,rise:1.2,show:1.6},done:()=>nudgeCards(900)})}
function rewardPicked(){const d=$('#reward');if(!d)return;setTimeout(()=>{const a=d.querySelector('.rwact');if(a){a.hidden=false;$('#rwDone').focus()}},RM?0:1300)}
function closeReward(){const d=$('#reward');if(!d)return;const c=S.found&&S.found[S.foundKept];d.classList.remove('on');setTimeout(()=>d.remove(),RM?0:250);const l=$('#rwline');if(l&&c)l.innerHTML=`${I('cards')}<span><b>Your reward:</b> ${esc(c.n)} joined your cards.</span>`;refresh();const nb=$('#toTrail')||$('#finish');if(nb)nb.focus({preventScroll:true})}

/* tap a card in the fight to play it; the fight screen's small buttons */
document.addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('#frow .fslot');if(f&&FIGHT){playRound(+f.dataset.i);return}const b=e.target.closest&&e.target.closest('#refate,#chgCards,#partyDone');if(!b)return;if(b.id==='refate')reFate();else if(b.id==='chgCards')openParty();else{closeSheet();const d=document.querySelector('#frow .fslot[tabindex]');if(d)d.focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{const f=e.target.closest&&e.target.closest('#frow .fslot');if(f&&(e.key==='Enter'||e.key===' ')){e.preventDefault();playRound(+f.dataset.i)}});
