/* ambient glow (Dec 18, Anu: "like YouTube"): the scene's own colours bleed softly past its frame.
   A tiny copy of the scene canvas, blurred and scaled up behind it, refreshed a few times a second. */
(()=>{const sc=document.getElementById('scene');if(!sc)return;
 const a=document.createElement('canvas');a.id='ambi';a.width=40;a.height=10;a.getContext('2d',{willReadFrequently:true});a.setAttribute('aria-hidden','true');sc.parentNode.insertBefore(a,sc);
 const x=a.getContext('2d');
 function tick(){const cv=ART&&ART.cv;const on=cv&&cv.width&&sc.offsetParent&&sc.offsetHeight>20;a.hidden=!on;if(!on)return;
  try{x.clearRect(0,0,40,10);x.drawImage(cv,0,0,40,10);
   // keep only the light: dark pixels turn see-through, lit ones keep their colour at full strength, so the glow is coloured light on paper and on black
   const im=x.getImageData(0,0,40,10),d=im.data,era=(ART.era||[127,224,212]);
   for(let i=0;i<d.length;i+=4){const L=Math.max(d[i],d[i+1],d[i+2]);const k=L>8?255/L:0;const a=Math.min(255,Math.max(0,(L-14)*2.2));
    if(a<110){d[i]=era[0];d[i+1]=era[1];d[i+2]=era[2];d[i+3]=110}else{d[i]*=k;d[i+1]*=k;d[i+2]*=k;d[i+3]=a}}
   x.putImageData(im,0,0)}catch(e){}
  const s=a.style;s.top=sc.offsetTop+'px';s.left=sc.offsetLeft+'px';s.width=sc.offsetWidth+'px';s.height=sc.offsetHeight+'px'}
 setInterval(tick,RM?1500:300);tick()})();
