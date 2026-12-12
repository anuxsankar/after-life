/* After Life: what 2026 looks like in this timeline, and why */
function facts(){const sv=k=>S.st[k]??5;
 const L=FACTS.map(([l,k,a])=>{const v=clamp(sv(k)-1,0,10);const ch=v!==4;const src=S.statSrc&&S.statSrc[k];
  const why=!ch?'':v>4&&src&&src.t?`because of “${src.t}”${src.n?' at '+src.n:''}`:`because ${SN[k]} is ${sv(k)}`;
  return{l,v:a[v],was:a[4],ch,d:Math.abs(v-4),bad:v<4,why}});
 FPF.forEach(([fp,l,v,was])=>{if(S.fp.includes(fp))L.push({l,v,was,ch:true,d:5,why:'because history went differently: '+fp.toLowerCase()})});
 (S.visions||[]).forEach(id=>{const v=visionOf(id);if(v&&v.now)L.push({l:v.now[0],v:v.now[1],was:v.now[2],ch:true,d:7,why:'because a vision came true: '+v.n.toLowerCase()})});
 conspNow().forEach(c=>L.push({l:'Rumour come true: '+c[1],v:c[2],was:c[3],ch:true,d:6,why:'because of how '+c[1].toLowerCase()+' went in this timeline'}));
 return L.sort((a,b)=>b.d-a.d)}
