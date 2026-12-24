'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),root=path.resolve(__dirname,'..');
const catalog=require('../catalog.json'),names=catalog.components.map(c=>c.slug),manifest=require('../package.json');
for(const name of ['.',...names]){
 const file=path.join(root,name,'package.json'),m=JSON.parse(fs.readFileSync(file));
 assert.equal(m.private,true,'Illustrated source must not allow direct registry publication: '+name);
 for(const key of ['dependencies','optionalDependencies','peerDependencies','bundledDependencies','bundleDependencies'])assert.equal(Object.keys(m[key]||{}).length,0,'Production dependency: '+name+' '+key);
 assert.ok(!m.scripts||!['preinstall','install','postinstall','prepublishOnly','publish','postpublish'].some(k=>k in m.scripts),'Unexpected package lifecycle: '+name);
}
const runtime=[path.join(root,'gallery.js'),...names.map(name=>path.join(root,name,name+'.js'))];
for(const f of runtime){
 const text=fs.readFileSync(f,'utf8');
 const suspicious=[/\b(?:eval|Function)\s*\(/,/\.innerHTML\s*=/,/\.outerHTML\s*=/,/\bdocument\.write\s*\(/,/\bfetch\s*\(/,/\bXMLHttpRequest\b/,/\bWebSocket\s*\(/,/\bnavigator\.sendBeacon\s*\(/];
 for(const pattern of suspicious)assert.ok(!pattern.test(text),'Review runtime primitive '+pattern+' in '+path.relative(root,f));
}
const lock=require('./test-runtime/package-lock.json');
const dev=require('./test-runtime/package.json');
assert.equal(dev.private,true);
assert.equal(lock.packages['node_modules/playwright'].version,dev.devDependencies.playwright);
assert.ok(lock.packages['node_modules/playwright'].integrity&&lock.packages['node_modules/playwright-core'].integrity);
console.log('26 production manifests have zero runtime dependencies; no direct illustrated package publication or flagged runtime network/script sinks; dev runtime locked.');
