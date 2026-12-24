(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
const a=[['Walnut folio',4],['Leaf slip',1],['Aurora card',8]];function draw(){let b=[...a].sort((x,y)=>q('#sort').value==='number'?x[1]-y[1]:x[0].localeCompare(y[0]));q('#list').replaceChildren(...b.map(x=>el('div',x.join(' / '),'card')));summary(b.length+' LABELS');say('A fictional archive label list.')}q('#sort').onchange=draw;draw();
})();
