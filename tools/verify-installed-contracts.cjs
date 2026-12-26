'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const sourceRoot=fs.realpathSync(process.env.YUME_SOURCE_ROOT||path.resolve(__dirname,'..'));
const consumerInput=process.env.YUME_CONSUMER_ROOT;
const packageForm=process.env.YUME_PACKAGE_FORM;
assert.equal(Boolean(consumerInput),Boolean(packageForm),'Set YUME_CONSUMER_ROOT and YUME_PACKAGE_FORM together');
if(packageForm)assert.ok(['umbrella','individual'].includes(packageForm),'YUME_PACKAGE_FORM must be umbrella or individual');
const consumerRoot=consumerInput?fs.realpathSync(consumerInput):null;
function file(root,relative){
  const result=fs.realpathSync(path.resolve(root,relative));
  assert.ok(result.startsWith(root+path.sep),'Path escapes authorized root: '+relative);
  assert.ok(fs.statSync(result).isFile(),'Not a regular file: '+relative);
  return result;
}
const read=(root,relative)=>fs.readFileSync(file(root,relative));
const json=(root,relative)=>JSON.parse(read(root,relative));
const catalog=json(sourceRoot,'catalog.json');
const original=new Set(['shelf-index','page-marker','loan-desk','reading-desk','bookplate','reading-notes']);
assert.equal(catalog.components.length,25);
assert.equal(new Set(catalog.components.map(c=>c.slug)).size,25);
const fixtures=catalog.components.map(c=>{
  assert.match(c.slug,/^[a-z-]+$/);
  const definition=json(sourceRoot,path.join(c.slug,c.exampleScenario));
  const boundary=original.has(c.slug)?null:json(sourceRoot,path.join(c.slug,'tests/fixtures/boundary-state.json'));
  for(const scenario of [definition,boundary].filter(Boolean)){
    assert.equal(scenario.component,c.slug);
    assert.ok(Array.isArray(scenario.actions)&&scenario.actions.length>0);
    for(const action of scenario.actions){
      assert.ok(['value','click','named'].includes(action.kind));
      assert.equal(typeof action.selector,'string');
      if(action.kind==='value')assert.equal(typeof action.value,'string');
    }
    assert.equal(typeof scenario.expected.selector,'string');
    assert.equal(typeof scenario.expected.text,'string');
  }
  // Existing fixture type declarations are intentionally kept verbatim.
  const types=read(sourceRoot,path.join(c.slug,'types/component.d.ts'));
  assert.ok(types.includes(Buffer.from('ComponentSlug')));
  const manifest=json(sourceRoot,path.join(c.slug,'package.json'));
  assert.equal(manifest.name,'@brajesh31-dev/yume-'+c.slug);
  return {slug:c.slug,definition,boundary,types};
});
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.webp':'image/webp'};
const runtimes=new Map(),markup=new Map(),artwork=new Map();
for(const fixture of fixtures){
  const slug=fixture.slug;
  let html=read(sourceRoot,path.join(slug,'index.html')).toString('utf8');
  let packageDir;
  if(packageForm){
    const packageName=packageForm==='umbrella'?'yume-library-ui':'yume-'+slug;
    packageDir=path.join('node_modules','@brajesh31-dev',packageName);
    assert.equal(json(consumerRoot,path.join(packageDir,'package.json')).name,'@brajesh31-dev/'+packageName);
    const packageRelative=(name)=>path.join(packageDir,...(packageForm==='umbrella'?[slug,name]:[name]));
    assert.deepEqual(read(consumerRoot,packageRelative('types/component.d.ts')),fixture.types,slug+': packaged existing type contract bytes');
  }
  for(const [extension,attribute] of [['js','src'],['css','href']]){
    const filename=slug+'.'+extension;
    const baseline=read(sourceRoot,path.join(slug,filename));
    const body=packageForm?read(consumerRoot,path.join(packageDir,...(packageForm==='umbrella'?[slug,filename]:[filename]))):baseline;
    assert.deepEqual(body,baseline,slug+': exact approved source bytes of '+extension);
    const url=(packageForm?'/installed/':'/source/')+slug+'/'+filename;
    runtimes.set(url,{body,mime:mime['.'+extension]});
    const before=attribute+'="'+filename+'"';
    assert.equal(html.split(before).length,2,'One baseline fixture reference: '+before);
    html=html.replace(before,attribute+'="'+url+'"');
  }
  // The source illustration is only a browser test fixture, never a package payload.
  const refs=[...html.matchAll(/src="(assets\/[a-zA-Z0-9_.-]+\.webp)"/g)].map(m=>m[1]);
  assert.ok(refs.length>0,slug+': original artwork fixture references');
  for(const ref of refs)artwork.set('/'+slug+'/'+ref,read(sourceRoot,path.join(slug,ref)));
  markup.set('/'+slug+'/index.html',html);
}
const server=http.createServer((req,res)=>{
  try{
    const url=new URL(req.url,'http://127.0.0.1');
    const target=decodeURIComponent(url.pathname);
    if(runtimes.has(target)){
      const r=runtimes.get(target);res.setHeader('Content-Type',r.mime);res.end(r.body);return;
    }
    if(markup.has(target)){res.setHeader('Content-Type',mime['.html']);res.end(markup.get(target));return;}
    if(artwork.has(target)){res.setHeader('Content-Type',mime['.webp']);res.end(artwork.get(target));return;}
    throw Error('Not an explicitly permitted local fixture path');
  }catch{res.writeHead(404);res.end();}
});
async function apply(page,action){
  let target;
  if(action.kind==='named'){
    target=page.getByRole('button',{name:action.selector,exact:true}).or(page.getByRole('checkbox',{name:action.selector,exact:true}));
    assert.equal(await target.count(),1,'Unique named native control '+action.selector);
    await target.press('Space');
    return;
  }
  target=page.locator(action.selector);
  assert.equal(await target.count(),1,'Unique native target '+action.selector);
  if(action.kind==='click'){await target.click();return;}
  assert.equal(action.kind,'value');
  const tag=await target.evaluate(el=>el.tagName.toLowerCase());
  if(tag==='select')await target.selectOption(action.value);else await target.fill(action.value);
}
async function verifyScenario(page,scenario){
  for(const action of scenario.actions)await apply(page,action);
  await page.waitForFunction(e=>document.querySelector(e.selector)?.textContent.trim()===e.text,scenario.expected);
  assert.equal((await page.locator(scenario.expected.selector).first().textContent()).trim(),scenario.expected.text);
}
async function main(){
  const boundaryCount=fixtures.filter(f=>f.boundary).length;
  assert.equal(boundaryCount,19);
  if(process.argv.includes('--validate-only')){
    console.log(fixtures.length+' existing scenarios, '+boundaryCount+' existing boundary fixtures, '+runtimes.size+' exact '+(packageForm?'installed':'source')+' JS/CSS resources; '+artwork.size+' source art fixtures; browser not run.');
    return;
  }
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  let browser;
  try{
    browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
    let cases=0,assertions=0;
    const origin='http://127.0.0.1:'+server.address().port;
    for(const fixture of fixtures){
      for(const width of [930,390,320]){
        const context=await browser.newContext({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
        try{
          await context.addInitScript(()=>{
            for(const k of ['AudioContext','webkitAudioContext','OfflineAudioContext','webkitOfflineAudioContext'])Object.defineProperty(window,k,{value:undefined,writable:false,configurable:false});
          });
          const page=await context.newPage(),errors=[],loaded=new Map();
          page.on('pageerror',e=>errors.push(String(e)));
          page.on('response',r=>{
            const pathname=new URL(r.url()).pathname;
            if(runtimes.has(pathname))loaded.set(pathname,r);
            if(r.status()>=400)errors.push(r.status()+' '+r.url());
          });
          await page.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
          await page.goto(origin+'/'+fixture.slug+'/index.html');
          const modePrefix=packageForm?'/installed/':'/source/';
          const jsUrl=modePrefix+fixture.slug+'/'+fixture.slug+'.js',cssUrl=modePrefix+fixture.slug+'/'+fixture.slug+'.css';
          for(const url of [jsUrl,cssUrl]){
            const response=loaded.get(url);
            assert.ok(response,fixture.slug+': expected script/style network response '+url);
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),runtimes.get(url).body,fixture.slug+': exact browser resource bytes '+url);
          }
          const urls=await page.evaluate(()=>({
            scripts:[...document.scripts].filter(el=>el.src).map(el=>new URL(el.src).pathname),
            sheets:[...document.styleSheets].filter(sheet=>sheet.href).map(sheet=>new URL(sheet.href).pathname)
          }));
          assert.deepEqual(urls.scripts,[jsUrl]);assert.deepEqual(urls.sheets,[cssUrl]);
          assert.equal(await page.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>i.decode()));return imgs.length>0&&imgs.every(i=>i.naturalWidth>0);}),true);
          assert.equal(await page.evaluate(()=>typeof window.AudioContext),'undefined');
          await verifyScenario(page,fixture.definition);assertions++;
          if(fixture.boundary){await verifyScenario(page,fixture.boundary);assertions++;}
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
          assert.deepEqual(errors,[]);
          cases++;console.log(fixture.slug,'PASS',width,packageForm||'source');
        }finally{await context.close();}
      }
    }
    assert.equal(cases,75);assert.equal(assertions,132);
    console.log(cases+' responsive native-control browser cases, '+assertions+' existing scenario/boundary assertions, exact runtime bytes and URL provenance.');
  }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
}
main().catch(e=>{console.error(e);process.exitCode=1});
