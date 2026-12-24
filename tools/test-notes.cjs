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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../reading-notes/index.html')).href);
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
      await page.locator('#book').fill('Own reading');
      await page.locator('#page').fill('23');
      await page.locator('#text').fill('A quiet note.');
      await page.getByRole('button', { name: 'Add note' }).click();
      assert.equal(await page.locator('.entry').count(), 3);
      await page.locator('#search').fill('Own reading');
      assert.equal(await page.locator('.entry').count(), 1);
      await page.getByRole('button', { name: 'Edit note 3' }).click();
      await page.locator('#text').fill('A quiet note & new thought.');
      await page.getByRole('button', { name: 'Save edit' }).click();
      assert.equal(
        await page.locator('[data-id="3"] p').textContent(),
        'A quiet note & new thought.'
      );
      await page.getByRole('button', { name: 'Remove note 3' }).click();
      assert.equal(await page.locator('.entry').count(), 2);
      await page.getByRole('button', { name: 'Undo removal' }).click();
      const data = await download('Download notes', 'yume-margin-notes.txt');
      assert.match(data, /NOTE 3 \/ Own reading \/ PAGE 23\nA quiet note & new thought\./);
      await page.screenshot({ path: '/tmp/yume-notes-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('reading-notes pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
