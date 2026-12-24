(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
function draw(){let n=+q('#pages').value,d=+q('#per').value,k=Math.ceil(n/d);txt('#result',k+' signatures / '+(k*d-n)+' blanks');summary(n+' MODEL PAGES');say('A toy page-count model.')}q('#pages').oninput=draw;q('#per').onchange=draw;draw();
})();
