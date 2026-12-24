(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
let rotated=false;function draw(){let a=+q('#width').value,b=+q('#height').value,w=rotated?b:a,h=rotated?a:b;txt('#result',w<=40&&h<=65?'Fits plate':'Does not fit');summary(w+' × '+h+' MODEL MM');say('A decorative paper label plate.')}qa('input').forEach(x=>x.oninput=draw);q('#rotate').onclick=()=>{rotated=!rotated;draw()};draw();
})();
