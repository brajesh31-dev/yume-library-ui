const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs'),
  http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..'),
  server = http.createServer((req, res) => {
    try {
      const u = new URL(req.url, 'http://localhost'),
        f = path.resolve(root, '.' + u.pathname);
      if (f !== root && !f.startsWith(root + path.sep)) return res.writeHead(404).end();
      const target = fs.statSync(f).isDirectory() ? path.join(f, 'index.html') : f;
      res.setHeader(
        'Content-Type',
        {
          '.html': 'text/html',
          '.css': 'text/css',
          '.js': 'text/javascript',
          '.webp': 'image/webp'
        }[path.extname(target)] || 'application/octet-stream'
      );
      res.end(fs.readFileSync(target));
    } catch {
      res.writeHead(404).end();
    }
  });
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference'
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
      });
      await page.goto('http://127.0.0.1:' + server.address().port + '/');
      assert.equal(await page.locator('.card').count(), 25);
      // The static directory has exact demo and source links for verified-live projects.
      const expectedLibraries = [
        ['koma-press-ui', 180],
        ['hushgrid-ui', 8],
        ['komorebi-field-ui', 12],
        ['aozora-station-ui', 8],
        ['hibiki-studio-ui', 8],
        ['yoru-lantern-ui', 6],
        ['sora-observatory-ui', 6],
        ['kintsugi-atelier-ui', 6],
        ['mori-neko-cafe-ui', 6],
        ['yume-library-ui', 25],
        ['apothecary-diaries-fan-ui', 25],
        ['blue-box-fan-ui', 25],
        ['ranma-half-fan-ui', 25],
        ['frieren-fan-ui', 27],
        ['black-clover-fan-ui', 25],
        ['dragon-ball-super-fan-ui', 25],
        ['firefly-wedding-fan-ui', 25],
        ['ramparts-of-ice-fan-ui', 25],
        ['magical-girl-raising-project-restart-fan-ui', 25],
        ['student-council-fan-ui', 25],
        ['rezero-fan-ui', 25],
        ['witch-hat-atelier-fan-ui', 25],
        ['wistoria-fan-ui', 25],
        ['slime-fan-ui', 25],
        ['dr-stone-fan-ui', 25],
        ['love-unseen-fan-ui', 25],
        ['classroom-of-the-elite-fan-ui', 25],
        ['agents-of-four-seasons-fan-ui', 25],
        ['polar-opposites-fan-ui', 29],
        ['inept-villainess-fan-ui', 25],
        ['jaadugar-fan-ui', 25],
        ['akane-banashi-fan-ui', 25],
        ['ascendance-of-a-bookworm-fan-ui', 25],
        ['chitose-ramune-fan-ui', 25],
        ['aoashi-fan-ui', 25],
        ['one-piece-fan-ui', 25],
        ['bleach-fan-ui', 25],
        ['cold-sato-san-fan-ui', 25],
        ['detective-is-already-dead-fan-ui', 58],
        ['wild-last-boss-fan-ui', 31],
        ['witch-letter-atelier-fan-ui', 97],
      ];
      const collectionItems = page.locator('.collection-list > li');
      assert.equal(await collectionItems.count(), 41);
      const actualLibraries = await collectionItems.evaluateAll((items) =>
        items.map((item) => ({
          slug: item.dataset.library,
          controls: Number(item.dataset.controls),
          demo: item.querySelector('.collection-demo').getAttribute('href'),
          source: item.querySelector('.collection-source').getAttribute('href')
        }))
      );
      assert.deepEqual(actualLibraries, expectedLibraries.map(([slug, controls]) => ({
        slug,
        controls,
        demo: 'https://brajesh31-dev.github.io/' + slug + '/',
        source: 'https://github.com/brajesh31-dev/' + slug
      })));
      assert.equal(new Set(actualLibraries.map((row) => row.slug)).size, 41);
      assert.equal(new Set(actualLibraries.map((row) => row.demo)).size, 41);
      assert.equal(new Set(actualLibraries.map((row) => row.source)).size, 41);
      assert.equal(actualLibraries.some((row) => /laid-off-mage|second-chance-guild|rumble-press/.test(row.slug)), false);
      assert.equal(await page.locator('.collection-demo').count(), 41);
      assert.equal(await page.locator('.collection-source').count(), 41);
      assert.equal(await page.locator('#collection-count').textContent(), '41 libraries · 1,157 controls');
      assert.equal(await page.locator('#collection-original li').count(), 10);
      assert.equal(await page.locator('#collection-trending li').count(), 31);
      assert.equal(
        await page.locator('img').evaluateAll(async (imgs) => {
          imgs.forEach((i) => (i.loading = 'eager'));
          await Promise.all(imgs.map((i) => i.decode()));
          return imgs.every((i) => i.naturalWidth > 0);
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      // Independently filter the collection without changing the chapter controls.
      const collectionSearch = page.getByLabel('Find a library');
      const collectionGroup = page.getByLabel('Collection wave');
      await collectionGroup.selectOption('original');
      assert.equal(await page.locator('.collection-list > li:visible').count(), 10);
      assert.equal(await page.locator('#collection-count').textContent(), '10 libraries · 265 controls');
      assert.equal(await page.locator('#collection-trending').isVisible(), false);
      await collectionSearch.fill('courier');
      assert.equal(await page.locator('.collection-list > li:visible').count(), 1);
      assert.equal(await page.locator('#collection-count').textContent(), '1 library · 8 controls');
      assert.equal(await page.locator('.collection-demo:visible').getAttribute('href'), 'https://brajesh31-dev.github.io/hushgrid-ui/');
      await collectionGroup.selectOption('trending');
      assert.equal(await page.locator('#collection-empty').isVisible(), true);
      assert.equal(await page.locator('#collection-count').textContent(), '0 libraries · 0 controls');
      await collectionSearch.fill('');
      assert.equal(await page.locator('.collection-list > li:visible').count(), 31);
      assert.equal(await page.locator('#collection-count').textContent(), '31 libraries · 892 controls');
      await collectionSearch.fill('Detective');
      assert.equal(await page.locator('#collection-count').textContent(), '1 library · 58 controls');
      assert.equal(await page.locator('.collection-source:visible').getAttribute('href'),
        'https://github.com/brajesh31-dev/detective-is-already-dead-fan-ui');
      await collectionSearch.fill('Wild Boss');
      assert.equal(await page.locator('#collection-count').textContent(), '1 library · 31 controls');
      assert.equal(await page.locator('.collection-source:visible').getAttribute('href'),
        'https://github.com/brajesh31-dev/wild-last-boss-fan-ui');
      assert.equal(await page.locator('#collection-empty').isVisible(), false);
      await collectionSearch.fill('Witch Letter Atelier');
      assert.equal(await page.locator('#collection-count').textContent(), '1 library · 97 controls');
      assert.equal(await page.locator('.collection-demo:visible').getAttribute('href'),
        'https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/');
      assert.ok((await page.locator('.collection-list > li:visible').textContent()).includes('Browser-verified preview; production release pending.'));
      await collectionSearch.fill('Frieren');
      assert.equal(await page.locator('.collection-list > li:visible').count(), 1);
      assert.equal(await page.locator('#collection-count').textContent(), '1 library · 27 controls');
      assert.equal(await page.locator('.collection-demo:visible').getAttribute('href'),
        'https://brajesh31-dev.github.io/frieren-fan-ui/');
      assert.equal(await page.locator('.collection-source:visible').getAttribute('href'),
        'https://github.com/brajesh31-dev/frieren-fan-ui');
      await collectionSearch.fill('Polar Opposites');
      assert.equal(await page.locator('#collection-count').textContent(), '1 library · 29 controls');
      assert.equal(await page.locator('.collection-source:visible').getAttribute('href'),
        'https://github.com/brajesh31-dev/polar-opposites-fan-ui');
      await collectionSearch.fill('no matching collection title');
      assert.equal(await page.locator('#collection-empty').isVisible(), true);
      assert.equal(await page.locator('#collection-count').textContent(), '0 libraries · 0 controls');
      await page.getByRole('button', { name: 'Clear collection filters' }).press('Enter');
      assert.equal(await collectionSearch.inputValue(), '');
      assert.equal(await collectionGroup.inputValue(), 'all');
      assert.equal(await page.locator('#collection-count').textContent(), '41 libraries · 1,157 controls');
      assert.equal(await page.locator('.collection-list > li:visible').count(), 41);
      assert.equal(await page.evaluate(() => document.activeElement.id), 'collection-search');
      assert.equal(await page.locator('.card:visible').count(), 25);
      await page.getByLabel('Find a chapter').fill('typography');
      assert.equal(await page.locator('.card:visible').count(), 1);
      assert.equal(await page.locator('#count').textContent(), '1 chapter found');
      await page.getByRole('button', { name: 'Try Reading Lamp' }).click();
      assert.equal(await page.locator('#preview-title').textContent(), 'Reading Lamp');
      assert.equal(await page.locator('#standalone').getAttribute('href'), 'reading-desk/');
      await page.frameLocator('#demo').locator('main').waitFor();
      await page.getByLabel('Find a chapter').fill('nonexistent');
      assert.equal(await page.locator('.card:visible').count(), 0);
      await page.getByLabel('Find a chapter').fill('');
      assert.equal(await page.locator('.card:visible').count(), 25);
      await page.getByRole('button', { name: 'Try Shelf Index' }).click();
      await page.frameLocator('#demo').locator('#books').waitFor();
      await page.frameLocator('#demo').locator('#search').fill('Aria Moss');
      assert.equal(await page.frameLocator('#demo').locator('.book').count(), 2);
      await page.waitForFunction(() => {
        const i = document.querySelector('#demo');
        const m = i.contentDocument?.querySelector('main');
        return m && Math.abs(i.clientHeight - Math.ceil(m.getBoundingClientRect().height)) <= 4;
      });
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/yume-gallery-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Yume anthology search and preview pass', width);
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  server.close();
  process.exitCode = 1;
});
