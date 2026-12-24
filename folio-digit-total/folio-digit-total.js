(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
function draw(){let s=q('#digits').value;if(!/^\d{4}$/.test(s)){txt('#result','Invalid sample');summary('CHECK DIGITS');return}let n=[...s].reduce((a,x)=>a+Number(x),0);txt('#result',n+' toy points');summary('PAPER SAMPLE');say('Not an authentic identifier.')}q('#digits').oninput=draw;draw();
})();
