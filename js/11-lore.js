/* After Life: lore */
const conspNow=()=>CONSP.filter(c=>{try{return c[4]()}catch(e){return false}});
/* ---------- the book of secret truths (kept between runs) ---------- */
let BOOK=[];try{BOOK=JSON.parse(localStorage.getItem('timegame.book.v1')||'[]')}catch(e){BOOK=[]}
const saveBook=()=>{try{localStorage.setItem('timegame.book.v1',JSON.stringify(BOOK))}catch(e){}};
const has=fp=>S.fp.includes(fp),did=id=>S.done.includes(id)&&S.deathAt!==id;
function bookCheck(){const nw=[];TRUTHS.forEach(([id,,,f])=>{if(BOOK.includes(id))return;let ok=false;try{ok=f()}catch(e){}if(ok){BOOK.push(id);nw.push(id)}});if(nw.length)saveBook();return nw}
const bookHtml=nw=>nw&&nw.length?`<div class="newm book">${nw.map(id=>`<p><b>Written in the book of secret truths:</b> ${esc(TRUTHS.find(t=>t[0]===id)[1])}</p>`).join('')}</div>`:'';
function renderBook(){scrollTo(0,0);S.scr='book';refresh();panel.innerHTML=`<h1>The book of secret truths</h1><p class="why">It fills up across all your runs. ${BOOK.length} of ${TRUTHS.length} truths found.</p><ol class="booklist">${TRUTHS.map(([id,t,hint])=>BOOK.includes(id)?`<li><span>${esc(t)}</span></li>`:`<li class="unk"><span>? ? ?</span><small>Hint: ${esc(hint)}</small></li>`).join('')}</ol><div class="row act"><button class="btn big" id="bookBack">Back</button></div>`}
