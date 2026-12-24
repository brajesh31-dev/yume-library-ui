const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs/promises'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference',
        acceptDownloads: true
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(pathToFileURL(path.resolve(__dirname, '../bookplate/index.html')).href);
      assert.equal(
        await page.locator('img').evaluate(async (i) => {
          await i.decode();
          return i.naturalWidth > 0;
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      const download = async (name, filename) => {
        const [dl] = await Promise.all([
          page.waitForEvent('download'),
          page.getByRole('button', { name }).click()
        ]);
        assert.equal(dl.suggestedFilename(), filename);
        return fs.readFile(await dl.path(), 'utf8');
      };
      await page.locator('#name').fill('Moon < leaf & book');
      await page.locator('#ink').fill('#355b47');
      await page.locator('#motif').selectOption('moon');
      await page.locator('#border-style').selectOption('dotted');
      assert.equal(await page.locator('#owner').textContent(), 'Moon < leaf & book');
      assert.equal(await page.locator('#motif-use').getAttribute('href'), '#moon');
      assert.equal(await page.locator('#border').getAttribute('stroke-dasharray'), '3 5');
      const data = await download('Download SVG', 'yume-bookplate.svg');
      assert.match(data, /Moon &lt; leaf &amp; book/);
      assert.match(data, /href="#moon"/);
      assert.match(data, /#355b47/);
      // The SVG reference must be selected only from the fixed local symbol catalog.
      await page.locator('#motif').selectOption('book');
      assert.equal(await page.locator('#motif-use').getAttribute('href'), '#book');
      await page.locator('#motif').selectOption('leaf');
      assert.equal(await page.locator('#motif-use').getAttribute('href'), '#leaf');
      const markup = '<g id="inert-marker">literal</g>';
      await page.locator('#name').fill(markup);
      assert.equal(await page.locator('#owner').textContent(), markup);
      assert.equal(await page.locator('#owner').locator('*').count(), 0);
      assert.equal(await page.locator('#speech').textContent(), '“A bookplate for ' + markup + '. ”');
      assert.equal(await page.locator('#card-title').textContent(), 'Decorative bookplate for ' + markup);
      // An unexpected DOM option must not become an arbitrary SVG href.
      await page.locator('#motif').evaluate((select, value) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = 'Unexpected test option';
        select.appendChild(option);
        select.value = value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }, markup);
      assert.equal(await page.locator('#motif-use').getAttribute('href'), '#leaf');
      const safeSvg = await download('Download SVG', 'yume-bookplate.svg');
      const proof = await page.evaluate((source) => {
        const svg = new DOMParser().parseFromString(source, 'image/svg+xml');
        return {
          owner: svg.getElementById('owner').textContent,
          href: svg.getElementById('motif-use').getAttribute('href'),
          nodes: svg.querySelectorAll('#inert-marker, parsererror').length
        };
      }, safeSvg);
      assert.deepEqual(proof, { owner: markup, href: '#leaf', nodes: 0 });
      await page.getByRole('button', { name: 'Restore bookplate' }).click();
      assert.equal(await page.locator('#name').inputValue(), 'My little library');
      await page.screenshot({ path: '/tmp/yume-plate-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('bookplate pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
