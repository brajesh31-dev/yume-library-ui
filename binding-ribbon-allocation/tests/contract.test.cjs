'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),base=path.join(__dirname,'..'),read=f=>JSON.parse(fs.readFileSync(path.join(base,f),'utf8'));
test('Binding Ribbon Allocation: source, package and fixture contracts agree',()=>{
const c=read('component.json'),m=read('package.json'),a=read('contracts/controls.json'),o=read('contracts/outputs.json'),s=read('examples/scenario.json'),f=read('tests/fixtures/expected-state.json'),i=read('tests/fixtures/initial-state.json'),t=read('design/tokens.json');
assert.equal(c.slug,"binding-ribbon-allocation");assert.equal(c.package,m.name);assert.equal(m.private,true);assert.equal(a.component,c.slug);assert.equal(o.component,c.slug);assert.equal(s.component,c.slug);assert.equal(f.component,c.slug);assert.equal(i.component,c.slug);assert.equal(t.component,c.slug);assert.deepEqual(s.expected,{selector:f.selector,text:f.text});assert.ok(s.actions.length);
for(const key of ['entry','style','script','art','example','exampleScenario','browserTest','staticTest','contracts'])assert.ok(fs.existsSync(path.join(base,c[key])),key);
const source=fs.readFileSync(path.join(base,c.entry),'utf8'),css=fs.readFileSync(path.join(base,c.style),'utf8'),types=fs.readFileSync(path.join(base,'types/component.d.ts'),'utf8');
for(const x of [...a.controls,...o.outputs]){assert.ok(source.includes('id="'+x.id+'"'),x.id);assert.ok(types.includes(JSON.stringify(x.id)),x.id)}
for(const [k,v] of Object.entries(t.customProperties))assert.ok(css.includes(k)&&css.includes(v),k);
assert.equal(require('./example.cjs').name,c.slug)
});
