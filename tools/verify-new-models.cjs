'use strict';
// Execute only the 19 new silent model scripts in a small DOM-shaped VM stub.
// This is a deterministic model test, not a browser, layout, CSS, accessibility, image, or export test.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),catalog=require('../catalog.json');
const newSlugs=new Set(["jacket-margin-proof", "signature-sheet-count", "paper-swatch-index", "archive-stamp-pages", "archive-label-ordinal", "catalog-card-grid", "binding-ribbon-allocation", "spine-ink-sample", "pagination-proof", "chapter-caption-sequence", "emblem-motif-pairs", "journal-label-checklist", "repair-paper-stock", "folio-digit-total", "archive-strip-remainder", "archive-caption-notes", "exhibit-emblem-conflict", "paper-ribbon-comparison", "archive-label-plate-fit"]);
class NodeStub{
 constructor(tag='div'){this.tagName=tag.toLowerCase();this.children=[];this.attributes={};this.style={};this.disabled=false;this.checked=false;this.value='';this._text='';this.parentElement=null;this.className='';}
 set textContent(v){this._text=String(v);this.children=[]}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join('')}
 append(...elements){for(const e of elements){assert.ok(e instanceof NodeStub);e.parentElement=this;this.children.push(e)}}
 replaceChildren(...elements){this.children=[];this._text='';this.append(...elements)}
 setAttribute(k,v){this.attributes[k]=String(v)}
 getAttribute(k){return this.attributes[k]??null}
 click(){if(this.disabled)throw Error('Disabled stub control clicked');if(this.tagName==='input'&&this.type==='checkbox'){this.checked=!this.checked;this.oninput?.();this.onchange?.()}else if(this.tagName==='label'){const c=this.querySelector('input');if(c)c.click()}else this.onclick?.()}
 focus(){/* focus behavior is intentionally not asserted outside a browser */}
 querySelectorAll(selector){const walk=(n)=>n.children.flatMap(x=>[x,...walk(x)]);return walk(this).filter(x=>matches(x,selector))}
 querySelector(selector){return this.querySelectorAll(selector)[0]??null}
}
function matches(n,s){
 if(s.startsWith('.'))return n.className.split(' ').includes(s.slice(1));
 if(s.startsWith('#'))return n.getAttribute('id')===s.slice(1);
 return n.tagName===s;
}
function fresh(c){
 const dir=path.join(root,c.slug),read=f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')),controls=read('contracts/controls.json').controls,outputs=read('contracts/outputs.json').outputs;
 const ids={};for(const rec of [...controls,...outputs]){const e=new NodeStub(rec.tag);e.setAttribute('id',rec.id);for(const [k,v] of Object.entries(rec.attributes))e.setAttribute(k,v);e.type=rec.attributes.type;e.value=rec.attributes.value??rec.options?.find(x=>x.selected)?.value??rec.options?.[0]?.value??'';e.checked='checked' in rec.attributes;e.disabled='disabled' in rec.attributes;e.textContent=rec.label??'';ids[rec.id]=e;}
 function query(selector){let [first,...tail]=selector.split(' '),x=first.startsWith('#')?ids[first.slice(1)]:undefined;for(const p of tail)x=x?.querySelector(p);return x??null}
 const document={querySelector:query,querySelectorAll(s){if(s.startsWith('#')&&s.includes(' ')){const [f,...t]=s.split(' ');return ids[f.slice(1)].querySelectorAll(t.join(' '));}const walk=x=>[x,...x.children.flatMap(walk)];return [...new Set(Object.values(ids).flatMap(walk))].filter(x=>matches(x,s))},createElement:t=>new NodeStub(t)};
 vm.runInNewContext(fs.readFileSync(path.join(dir,c.script),'utf8'),{document},{timeout:1000,filename:c.script});
 function action(a){
  if(a.kind==='named'){
   const walk=x=>[x,...x.children.flatMap(walk)];
   const candidates=Object.values(ids).flatMap(walk);
   const e=candidates.find(e=>['button','input','label'].includes(e.tagName)&&(e.getAttribute('aria-label')||e.textContent.trim())===a.selector);
   assert.ok(e,c.slug+' '+a.selector);e.click();return;
  }
  const e=query(a.selector);assert.ok(e,c.slug+': '+a.selector);
  if(a.kind==='click')e.click();
  else{assert.equal(a.kind,'value');e.value=a.value;e.oninput?.();e.onchange?.();}
 }
 return {query,action,fixture:read(c.exampleScenario)};
}
const C=id=>({kind:'click',selector:'#'+id}),V=(id,value)=>({kind:'value',selector:'#'+id,value}),N=name=>({kind:'named',selector:name});
const extra={
'jacket-margin-proof':{ops:[V('width','20')],target:'#result',text:'Invalid trim'},
'signature-sheet-count':{ops:[V('pages','16')],target:'#result',text:'2 signatures / 0 blanks'},
'paper-swatch-index':{ops:[V('query','unknown')],target:'#summary',text:'0 SWATCHES'},
'archive-stamp-pages':{ops:[C('undo')],target:'#summary',text:'0/8 MARKED'},
'archive-label-ordinal':{ops:[V('sort','title')],target:'#list .card',text:'Aurora card / 8'},
'catalog-card-grid':{ops:[V('cols','1'),V('rows','1')],target:'#summary',text:'1 CARDS'},
'binding-ribbon-allocation':{ops:[V('rose','30'),V('blue','30')],target:'#left',text:'Over 30 cm'},
'spine-ink-sample':{ops:[V('mix','100')],target:'#rgb',text:'RGB 180, 130, 100'},
'pagination-proof':{ops:[V('group','4')],target:'#result',text:'No such group'},
'chapter-caption-sequence':{ops:[C('reset'),C('check')],target:'#summary',text:'TRY AGAIN'},
'emblem-motif-pairs':{ops:[C('reset')],target:'#summary',text:'0/3 PAIRS'},
'journal-label-checklist':{ops:[C('clear')],target:'#summary',text:'0/5 READY'},
'repair-paper-stock':{ops:[V('sheets','25')],target:'#remain',text:'7 sheets over'},
'folio-digit-total':{ops:[V('digits','123')],target:'#result',text:'Invalid sample'},
'archive-strip-remainder':{ops:[V('sheet','60')],target:'#result',text:'5 strips / 0 mm left'},
'archive-caption-notes':{ops:[N('Remove 2'),V('caption',''),C('add')],target:'#summary',text:'1 CAPTIONS'},
'exhibit-emblem-conflict':{ops:[V('second','Moon')],target:'#result',text:'Duplicate emblem'},
'paper-ribbon-comparison':{ops:[V('b','50')],target:'#result',text:'Equal lengths'},
'archive-label-plate-fit':{ops:[V('width','70')],target:'#result',text:'Does not fit'}
};
let n=0;for(const c of catalog.components.filter(c=>newSlugs.has(c.slug))){
 const h=fresh(c);for(const a of h.fixture.actions)h.action(a);
 assert.equal(h.query(h.fixture.expected.selector)?.textContent.trim(),h.fixture.expected.text,c.slug+' fixture');
 for(const a of extra[c.slug].ops)h.action(a);
 assert.equal(h.query(extra[c.slug].target)?.textContent.trim(),extra[c.slug].text,c.slug+' boundary');
 n++;console.log(c.slug+' fixture and boundary model assertions passed (VM stub, not browser)');
}
assert.equal(n,19);console.log('19 new model fixtures + 19 boundary assertions passed without browser/audio/network.');
