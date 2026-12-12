/* After Life: lore */
const conspNow=()=>CONSP.filter(c=>{try{return c[4]()}catch(e){return false}});
/* ---------- the book of secret truths (kept between runs) ---------- */
let BOOK=[];try{BOOK=JSON.parse(localStorage.getItem('timegame.book.v1')||'[]')}catch(e){BOOK=[]}
const saveBook=()=>{try{localStorage.setItem('timegame.book.v1',JSON.stringify(BOOK))}catch(e){}};
const has=fp=>S.fp.includes(fp),did=id=>S.done.includes(id)&&S.deathAt!==id;
function bookCheck(){const nw=[];TRUTHS.forEach(([id,,,f])=>{if(BOOK.includes(id))return;let ok=false;try{ok=f()}catch(e){}if(ok){BOOK.push(id);nw.push(id)}});if(nw.length)saveBook();return nw}
/* a new truth is a small notice, not a box in the moment */
const bookHtml=nw=>{(nw||[]).forEach(id=>toast(`<b>New secret truth</b><span>${esc(TRUTHS.find(t=>t[0]===id)[1])}</span><small>Kept in your Book across every run.</small>`,{ic:'book',dock:'book',act:'Open the Book'}));return ''};
