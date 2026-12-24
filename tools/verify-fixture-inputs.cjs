'use strict';
// Static fixture review: checks actual native options, exact source and known generated selectors.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),catalog=require('../catalog.json');
const oldTests=fs.readdirSync(__dirname).filter(p=>/^test-[a-z]+\.cjs$/.test(p)).map(p=>fs.readFileSync(path.join(__dirname,p),'utf8')).join('\n');
const named={
'archive-stamp-pages':{'Page 1: Empty':"'Page '+(i+1)",'Page 2: Empty':"'Page '+(i+1)"},
'chapter-caption-sequence':{'Up Choose paper':"'Up '+n"},
'emblem-motif-pairs':{'Card 1: Hidden':"'Card '+(i+1)",'Card 4: Hidden':"'Card '+(i+1)"},
'journal-label-checklist':{'Cover label':"'Cover label'",'Ink swatch':"'Ink swatch'"},
'archive-caption-notes':{'Remove 2':"'Remove '+x.id"}
};
let n=0;
for(const c of catalog.components){
 const folder=path.join(root,c.slug),read=p=>JSON.parse(fs.readFileSync(path.join(folder,p),'utf8'));
 const controls=read(c.contracts).controls,fixture=read(c.exampleScenario),outputs=read('contracts/outputs.json').outputs;
 const boundaryPath='tests/fixtures/boundary-state.json',boundary=fs.existsSync(path.join(folder,boundaryPath))?read(boundaryPath):null;
 const source=fs.readFileSync(path.join(folder,c.script),'utf8');
 const baseline=read('tests/fixtures/initial-state.json');
 assert.deepEqual(baseline.controlDefaults,Object.fromEntries(controls.map(x=>[x.id,x.attributes])));
 assert.ok(fixture.expected.text.trim());
 assert.ok([...controls,...outputs].some(x=>'#'+x.id===fixture.expected.selector.split(' ')[0]));
 if(boundary){assert.equal(boundary.component,c.slug);assert.equal(boundary.after,c.exampleScenario);assert.ok(boundary.expected.text.trim());assert.ok([...controls,...outputs].some(x=>'#'+x.id===boundary.expected.selector.split(' ')[0]));}
 for(const a of [...fixture.actions,...(boundary?.actions||[])]){
  if(a.kind==='named'){
   const fragment=named[c.slug]?.[a.selector];
   assert.ok(oldTests.includes(a.selector)||fragment&&source.includes(fragment),c.slug+': fixture name not covered by old test or actual generation');
    }else {
   const el=controls.find(x=>'#'+x.id===a.selector);
   assert.ok(el,c.slug+': missing native fixture input '+a.selector);
   if(a.kind==='value'){
    assert.notEqual(el.attributes.type,'checkbox','Checkbox state requires native click');
    if(el.options)assert.ok(el.options.some(o=>o.value===a.value),c.slug+': invalid option '+a.value);
    if(el.attributes.type==='range'||el.attributes.type==='number'){
     const v=Number(a.value);assert.ok(Number.isFinite(v));
     if(el.attributes.min!==undefined)assert.ok(v>=Number(el.attributes.min));
     if(el.attributes.max!==undefined)assert.ok(v<=Number(el.attributes.max));
    }
   }else assert.equal(a.kind,'click');
   assert.ok(source.includes(a.selector)||source.includes(a.selector.slice(1)),c.slug+': missing target in source');
  }
  n++;
 }
}
console.log(n+' native fixture actions statically cross-checked against old test or actual new generation; browser execution pending.');
