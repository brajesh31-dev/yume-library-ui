'use strict';
// Fixture-driven local host; the original component is unmodified.
const frame=document.querySelector('#component'), run=document.querySelector('#run'), result=document.querySelector('#result');
let scenario=null,ready=false;
function announce(s,pass){result.textContent=s;if(pass!==undefined)result.dataset.pass=String(pass)}
function fit(){try{const m=frame.contentDocument.querySelector('main');if(m)frame.style.height=Math.max(460,m.scrollHeight+8)+'px'}catch{}}
function enable(){run.disabled=!(ready&&scenario);if(ready&&scenario)announce('Ready')}
function panelReady(){try{ready=!!frame.contentDocument?.querySelector('main');fit()}catch{ready=false}enable()}
frame.addEventListener('load',panelReady);document.querySelector('#reload').onclick=()=>{ready=false;run.disabled=true;announce('Loading local panel…');frame.src='../index.html'};
fetch('scenario.json').then(r=>{if(!r.ok)throw Error('Fixture unavailable');return r.json()}).then(x=>{scenario=x;enable()}).catch(e=>announce(e.message,false));
run.addEventListener('click',()=>{run.disabled=true;try{let doc=frame.contentDocument;for(const a of scenario.actions){let el=a.kind==='named'?[...doc.querySelectorAll('button,label,input')].find(x=>(x.getAttribute('aria-label')||x.textContent.trim())===a.selector):doc.querySelector(a.selector);if(!el||el.disabled)throw Error('Target unavailable: '+a.selector);if(a.kind==='click'||a.kind==='named')el.click();else if(a.kind==='value'){el.value=a.value;el.dispatchEvent(new frame.contentWindow.Event('input',{bubbles:true}));el.dispatchEvent(new frame.contentWindow.Event('change',{bubbles:true}))}else throw Error('Unknown fixture action')};let actual=doc.querySelector(scenario.expected.selector)?.textContent.trim()||'';let pass=actual===scenario.expected.text;announce((pass?'PASS: ':'Unexpected: ')+actual+(pass?'':'; expected '+scenario.expected.text),pass);fit()}catch(e){announce(e.message,false)}});
panelReady();
