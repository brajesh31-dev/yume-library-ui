(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],txt=(s,v)=>q(s).textContent=v,summary=s=>txt('#summary',s),say=s=>txt('#story-line','“'+s+'”'),status=s=>txt('#status',s);function el(t,s='',c=''){const e=document.createElement(t);e.textContent=s;if(c)e.className=c;return e}function btn(s,fn){const b=el('button',s);b.type='button';b.onclick=fn;return b}
let a=Array(8).fill(''),h=[];function draw(){q('#pages').replaceChildren(...a.map((v,i)=>{let b=btn('Page '+(i+1)+': '+(v||'Empty'),()=>{h.push([...a]);a[i]=v?'':q('#motif').value;draw()});b.setAttribute('aria-pressed',String(!!v));return b}));summary(a.filter(Boolean).length+'/8 MARKED');q('#undo').disabled=!h.length;say('Decorative local pages.')}q('#undo').onclick=()=>{a=h.pop();draw()};draw();
})();
