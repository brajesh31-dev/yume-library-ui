'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),site=path.resolve(process.argv[2]||'_site');
assert.notEqual(site,root);assert.ok(fs.statSync(site).isDirectory());
const base='https://brajesh31-dev.github.io/yume-library-ui/';
const cat=JSON.parse(fs.readFileSync(path.join(site,'catalog.json'),'utf8'));
assert.equal(cat.components.length,25);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pages=[{file:'index.html',route:'',image:'art/library-cover.webp',description:'Twenty-five original fictional library and digital paper controls with independent examples.'}];
for(const c of cat.components){
 assert.match(c.slug,/^[a-z0-9-]+$/);
 for(const file of [c.entry,c.example,c.art])assert.ok(fs.statSync(path.join(site,c.slug,file)).isFile());
 pages.push({file:c.slug+'/'+c.entry,route:c.slug+'/',image:c.slug+'/'+c.art,description:c.description});
 pages.push({file:c.slug+'/'+c.example,route:c.slug+'/examples/',image:c.slug+'/'+c.art,description:'Interactive developer example for '+c.title+'. '+c.description});
}
assert.equal(pages.length,51);assert.equal(new Set(pages.map(p=>p.route)).size,51);
for(const p of pages){
 const file=path.join(site,p.file),html=fs.readFileSync(file,'utf8'),title=html.match(/<title>([^<]+)<\/title>/i)?.[1];assert.ok(title,p.file);
 assert.ok(!/<link[^>]*rel=["']canonical["']/i.test(html),p.file);
 const url=base+p.route,image=base+p.image,description=esc(p.description);
 const meta=[`<link rel="canonical" href="${url}">`,...(/<meta[^>]*name=["']description["']/i.test(html)?[]:[`<meta name="description" content="${description}">`]),`<meta property="og:type" content="website">`,`<meta property="og:site_name" content="Yume Library UI">`,`<meta property="og:title" content="${esc(title)}">`,`<meta property="og:description" content="${description}">`,`<meta property="og:url" content="${url}">`,`<meta property="og:image" content="${image}">`,`<meta name="twitter:card" content="summary_large_image">`,`<meta name="twitter:title" content="${esc(title)}">`,`<meta name="twitter:description" content="${description}">`,`<meta name="twitter:image" content="${image}">`].join('\n');
 const generated=html.replace(/<\/head>/i,meta+'\n</head>');assert.equal(generated.replace(meta+'\n',''),html);fs.writeFileSync(file,generated);
 assert.ok(generated.includes('rel="canonical" href="'+url+'"')&&generated.includes('property="og:url" content="'+url+'"'));
}
fs.writeFileSync(path.join(site,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+base+p.route+'</loc></url>').join('\n')+'\n</urlset>\n');
fs.writeFileSync(path.join(site,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
fs.writeFileSync(path.join(site,'404.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Yume Library UI</title></head><body><main><h1>Page not found</h1><p><a href="/yume-library-ui/">Return to the illustrated library</a></p></main></body></html>\n');
console.log('Verified 51 canonical pages (gallery, 25 controls, 25 examples). Body and source markup unchanged; sitemap, robots, social metadata and noindex 404 added to artifact only.');
