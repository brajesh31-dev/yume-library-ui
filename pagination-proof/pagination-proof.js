(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
function draw(){let n=+q('#total').value,p=+q('#per').value,i=+q('#group').value,a=(i-1)*p+1,b=Math.min(i*p,n);txt('#result',a>n?'No such group':a+'–'+b);summary(Math.ceil(n/p)+' GROUPS');say('A fictional pagination proof.')}qa('input').forEach(x=>x.oninput=draw);draw();
})();
