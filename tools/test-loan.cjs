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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../loan-desk/index.html')).href);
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
      await page.locator('#date').fill('2028-02-25');
      await page.locator('#days').selectOption('7');
      await page.getByRole('button', { name: 'Create model loan' }).click();
      assert.match(await page.locator('.slip p').textContent(), /DUE 2028-03-03/);
      assert.equal(
        await page.locator('#book option[value="Lanterns at Dawn"]').evaluate((o) => o.disabled),
        true
      );
      await page.getByRole('button', { name: 'Return Lanterns at Dawn' }).click();
      assert.equal(await page.locator('.slip').count(), 0);
      await page.getByRole('button', { name: 'Undo last return' }).click();
      assert.equal(await page.locator('.slip').count(), 1);
      const data = JSON.parse(await download('Download slips', 'yume-loan-slips.json'));
      assert.deepEqual(data.entries, [
        { name: 'Lanterns at Dawn', date: '2028-02-25', days: 7, due: '2028-03-03' }
      ]);
      await page.screenshot({ path: '/tmp/yume-loan-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('loan-desk pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
