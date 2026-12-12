/* After Life: events. Sorts the moments and folds in the extra data tables. */
EV.sort((a,b)=>a.y-b.y);
const byId=Object.fromEntries(EV.map(e=>[e.id,e]));
EV.forEach(e=>{e.sub=SUB[e.id]||e.sub;(ADD[e.id]||[]).forEach((a,i)=>{const c=e.ch[i];if(!c)return;for(const[k,v]of Object.entries(a))c.fx[k]=(c.fx[k]||0)+v;const pos=Object.keys(a).find(k=>a[k]>0);if(pos&&!c.use.includes(pos))c.use.push(pos)});if(LOSS[e.id])e.loss=Object.assign({},e.loss,LOSS[e.id]);if(e.skip&&SKIPU[e.id])e.skip.use=[...e.skip.use,...SKIPU[e.id]];(BFADD[e.id]||[]).forEach((a,i)=>{const c=e.ch[i];if(c)c.bf=Object.assign({},c.bf||{},a)});e.ch.forEach(c=>{c.fx=c.fx||{};c.use=c.use||[]})});
EV.forEach(e=>{if(COINS[e.id])e.coin=COINS[e.id]});

/* Choices with a price (gameplay study idea 1): most choices that work cost nothing.
   The easiest good choice at each moment now costs 1 point of something related. */
const PRICE={tech:'life',wealth:'fair',reach:'people',people:'life',peace:'tech',unity:'reach',fair:'wealth',trust:'tech',health:'wealth',life:'wealth',wisdom:'tech'};
EV.forEach(e=>{if(e.final||e.w==='filter'||e.w==='calamity'||e.id==='origin')return;let best=null,bs=0;e.ch.forEach(c=>{const v=Object.values(c.fx);if(c.soft||v.some(x=>x<0)||c.who)return;const gain=v.filter(x=>x>0).reduce((a,b)=>a+b,0);if(gain<2||e.cult)return;const sc=c.c*gain;if(sc>bs){bs=sc;best=c}});if(!best)return;const top=Object.entries(best.fx).sort((a,b)=>b[1]-a[1])[0][0];const k=PRICE[top];if(!k||best.fx[k])return;best.fx[k]=-1;best.price=1});
