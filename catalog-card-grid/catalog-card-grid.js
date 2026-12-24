(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
function draw(){let a=+q('#cols').value,b=+q('#rows').value,g=q('#grid');g.style.gridTemplateColumns='repeat('+a+',minmax(0,1fr))';g.replaceChildren(...Array.from({length:a*b},(_,i)=>el('div','Card '+(i+1),'card')));summary(a*b+' CARDS');say('A paper catalog grid.')}qa('input').forEach(x=>x.oninput=draw);draw();
})();
