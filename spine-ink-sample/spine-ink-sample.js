(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
function draw(){let t=+q('#mix').value/100,a=[40,52,76],b=[180,130,100],v=a.map((x,i)=>Math.round(x*(1-t)+b[i]*t));txt('#rgb','RGB '+v.join(', '));summary(Math.round(100*t)+'% MIX');say('Digital print swatch.')}q('#mix').oninput=draw;draw();
})();
