(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
function draw(){let w=+q('#width').value-2*+q('#trim').value,h=+q('#height').value-2*+q('#trim').value;txt('#result',w>0&&h>0?w*h+' mm²':'Invalid trim');summary(w>0&&h>0?'READY':'CHECK TRIM');say('A printed jacket proof.')}qa('input').forEach(x=>x.oninput=draw);draw();
})();
