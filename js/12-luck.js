/* After Life: luck */
/* ---------- luck source: normal, or today's shared timeline ---------- */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let RNG=Math.random;const rnd=()=>RNG();
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const seedOf=k=>{let h=2166136261;for(const c of k)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
/* ---------- heat: the timeline pushes back ---------- */
const heatLvl=()=>Math.min(5,Math.floor((S.heat||0)/4));
const lvlOpen=()=>{let o=0;if(ATLAS.some(a=>a.m>=9))o=1;for(let l=1;l<=3;l++)if(ATLAS.some(a=>(a.lvl||0)>=l&&a.m>=9))o=Math.max(o,l+1);return Math.min(3,o)};
function lvlHtml(){const o=lvlOpen();return `<div class="lvls">${o?'<span class="muted">Difficulty:</span>'+LEVELS.slice(0,o+1).map((l,i)=>`<button class="lv${(S.lvl||0)===i?' on':''}" data-lvl="${i}" ${i>o?'disabled title="Reach step 9 on the level before to unlock"':''} title="${esc(l.t)}">${esc(l.n)}</button>`).join(''):'<span class="muted small">Harder levels unlock after a great run.</span>'}<label class="daily"><input type="checkbox" id="daily" ${S.daily?'checked':''}> Play today’s timeline (everyone gets the same luck today)</label></div>`}
