/* After Life: present */
function facts(){const sv=k=>S.st[k]??5;const L=FACTS.map(([l,k,a])=>{const v=clamp(sv(k)-1,0,10);return{l,v:a[v],was:a[4],ch:v!==4,d:Math.abs(v-4)}});FPF.forEach(([fp,l,v,was])=>{if(S.fp.includes(fp))L.push({l,v,was,ch:true,d:5})});conspNow().forEach(c=>L.push({l:'Rumour come true: '+c[1],v:c[2],was:c[3],ch:true,d:6}));return L.sort((a,b)=>b.d-a.d)}
