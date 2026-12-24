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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../page-marker/index.html')).href);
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
      await page.locator('#total').fill('200');
      await page.locator('#current').fill('50');
      assert.equal(await page.locator('#progress-text').textContent(), '25.0% READ');
      assert.equal(await page.locator('#ribbon').evaluate((x) => x.style.left), '25%');
      await page.locator('#title').fill('My reading');
      await page.getByRole('button', { name: 'Save mark', exact: true }).click();
      await page.getByRole('button', { name: 'Next page' }).click();
      assert.equal(await page.locator('#current').inputValue(), '51');
      await page.getByRole('button', { name: 'Restore saved mark' }).click();
      assert.equal(await page.locator('#current').inputValue(), '50');
      const data = JSON.parse(await download('Download mark', 'yume-reading-mark.json'));
      assert.deepEqual(data, { title: 'My reading', totalPages: 200, currentPage: 50 });
      await page.locator('#total').fill('30');
      assert.equal(await page.locator('#current').inputValue(), '30');
      assert.equal(await page.locator('#progress-text').textContent(), '100.0% READ');
      await page.screenshot({ path: '/tmp/yume-marker-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('page-marker pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
