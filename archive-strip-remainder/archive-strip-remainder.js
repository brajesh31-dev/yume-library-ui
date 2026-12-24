(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
function draw(){let a=+q('#sheet').value,b=+q('#strip').value;txt('#result',Math.floor(a/b)+' strips / '+a%b+' mm left');summary('PAPER MODEL');say('A sample strip count.')}qa('input').forEach(x=>x.oninput=draw);draw();
})();
