'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||path.resolve(__dirname,'test-runtime/node_modules/playwright'));
const source=path.join(__dirname,'..'),edition=path.resolve(process.env.COMPONENT_ROOT||source),catalog=require(path.join(source,'catalog.json'));
const original=new Set(['shelf-index','page-marker','loan-desk','reading-desk','bookplate','reading-notes']);
const components=catalog.components.filter(c=>!original.has(c.slug));assert.equal(components.length,19);
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://127.0.0.1'),f=path.resolve(edition,'.'+u.pathname);if(f!==edition&&!f.startsWith(edition+path.sep))return res.writeHead(404).end();const file=fs.statSync(f).isDirectory()?path.join(f,'index.html'):f;res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file));}catch{return res.writeHead(404).end();}});
async function apply(page,a){
  let target;
  if(a.kind==='named'){
    const button=page.getByRole('button',{name:a.selector,exact:true});
    const check=page.getByRole('checkbox',{name:a.selector,exact:true});
    target=button.or(check);assert.equal(await target.count(),1,'Unique named native control: '+a.selector);
    await target.press('Space');return;
  }
  target=page.locator(a.selector);assert.equal(await target.count(),1,'Unique fixture target: '+a.selector);
  if(a.kind==='click'){await target.click();return;}
  assert.equal(a.kind,'value');const tag=await target.evaluate(e=>e.tagName.toLowerCase());
  if(tag==='select')await target.selectOption(a.value);else await target.fill(a.value);
}
async function result(page,expected){
  await page.waitForFunction(e=>document.querySelector(e.selector)?.textContent.trim()===e.text,expected);
  assert.equal((await page.locator(expected.selector).first().textContent()).trim(),expected.text);
}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true});let cases=0,assertions=0;try{
  for(const c of components){
    const fixture=require(path.join(source,c.slug,c.exampleScenario));const boundary=require(path.join(source,c.slug,'tests/fixtures/boundary-state.json'));assert.equal(fixture.component,c.slug);assert.equal(boundary.component,c.slug);
    for(const width of [930,390,320]){
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
      try{
        await page.goto('http://127.0.0.1:'+server.address().port+'/'+c.slug+'/index.html');
        await page.locator('main').waitFor();assert.equal(await page.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>i.decode()));return imgs.every(i=>i.naturalWidth>0)}),true);
        for(const a of fixture.actions)await apply(page,a);await result(page,fixture.expected);assertions++;
        for(const a of boundary.actions)await apply(page,a);await result(page,boundary.expected);assertions++;
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        assert.deepEqual(errors,[]);console.log(c.slug,'native fixture + boundary PASS',width);cases++;
      }finally{await page.close();}
    }
  }
}finally{await browser.close();server.close();}assert.equal(cases,57);assert.equal(assertions,114);console.log('57 genuine new-control responsive browser cases, 114 state assertions.');})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
