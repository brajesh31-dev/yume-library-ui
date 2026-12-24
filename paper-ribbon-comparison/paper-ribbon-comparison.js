(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
function draw(){let n=+q('#a').value-+q('#b').value;txt('#result',n===0?'Equal lengths':Math.abs(n)+' mm '+(n>0?'first longer':'second longer'));summary('PAPER COMPARISON');say('A decorative ribbon proof.')}qa('input').forEach(x=>x.oninput=draw);draw();
})();
