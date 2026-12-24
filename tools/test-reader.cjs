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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../reading-desk/index.html')).href);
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
      await page.locator('#size').fill('24');
      await page.locator('#line').fill('2');
      await page.locator('#width').fill('30');
      await page.locator('#font').selectOption('sans');
      await page.locator('#theme').selectOption('night');
      assert.equal(
        await page.locator('#text').evaluate((x) => getComputedStyle(x).fontSize),
        '24px'
      );
      assert.equal(
        await page.locator('#text').evaluate((x) => getComputedStyle(x).lineHeight),
        '48px'
      );
      assert.equal(
        await page.locator('#sheet').evaluate((x) => getComputedStyle(x).backgroundColor),
        'rgb(34, 37, 46)'
      );
      const data = await download('Download CSS', 'yume-reading-display.css');
      assert.match(data, /font-size: 24px; line-height: 2; max-width: 30ch/);
      assert.match(data, /#22252e/);
      await page.getByRole('button', { name: 'Restore page' }).click();
      assert.equal(await page.locator('#size').inputValue(), '18');
      await page.screenshot({ path: '/tmp/yume-reader-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('reading-desk pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
