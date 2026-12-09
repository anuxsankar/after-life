/* After Life: events */
EV.sort((a,b)=>a.y-b.y);
const byId=Object.fromEntries(EV.map(e=>[e.id,e]));
EV.forEach(e=>{e.sub=SUB[e.id]||e.sub;(ADD[e.id]||[]).forEach((a,i)=>{const c=e.ch[i];if(!c)return;for(const[k,v]of Object.entries(a))c.fx[k]=(c.fx[k]||0)+v;const pos=Object.keys(a).find(k=>a[k]>0);if(pos&&!c.use.includes(pos))c.use.push(pos)});if(LOSS[e.id])e.loss=Object.assign({},e.loss,LOSS[e.id]);if(SKIPU[e.id])e.skip.use=[...e.skip.use,...SKIPU[e.id]];(BFADD[e.id]||[]).forEach((a,i)=>{const c=e.ch[i];c.bf=Object.assign({},c.bf||{},a)});if(e.id==='galaxy')e.ch.forEach(c=>c.use.push('unity','trust'))});
EV.forEach(e=>{if(COINS[e.id])e.coin=COINS[e.id]});
