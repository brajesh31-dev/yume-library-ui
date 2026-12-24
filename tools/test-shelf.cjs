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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../shelf-index/index.html')).href);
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
      assert.equal(await page.locator('.book').count(), 6);
      await page.locator('#search').fill('aria moss');
      assert.equal(await page.locator('.book').count(), 2);
      await page.locator('#genre').selectOption('Fantasy');
      await page.locator('#sort').selectOption('pages');
      assert.deepEqual(await page.locator('.book h3').allTextContents(), [
        'Moon in the Pocket',
        'Lanterns at Dawn'
      ]);
      await page.getByRole('button', { name: 'Favorite Moon in the Pocket' }).click();
      await page.locator('#favorites').check();
      assert.equal(await page.locator('.book').count(), 1);
      assert.equal(await page.locator('.book h3').textContent(), 'Moon in the Pocket');
      await page.getByRole('button', { name: 'Reset filters' }).click();
      assert.equal(await page.locator('.book').count(), 6);
      await page.locator('#search').fill('not found');
      assert.equal(await page.locator('.book').count(), 0);
      await page.screenshot({ path: '/tmp/yume-shelf-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('shelf-index pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
