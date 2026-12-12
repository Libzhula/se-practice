const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.TSIS_PLAYWRIGHT || 'playwright');

const base = new URL(process.argv[2] || pathToFileURL(path.resolve(__dirname, '../site') + '/'));
const cases = [
  ['T-26', 'Keyboard switch keeps the Research section through EN → RU → KK → EN', async page => {
    await page.goto(new URL('en/index.html#research', base).href);
    for (const lang of ['ru', 'kk', 'en']) {
      const link = page.locator('.locales a[hreflang=' + lang + ']');
      await link.focus();
      await link.press('Enter');
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      assert.match(new URL(page.url()).pathname, new RegExp('/' + lang + '/index\\.html$'));
      assert.equal(new URL(page.url()).hash, '#research');
      assert.equal(await page.locator('#research h2').isVisible(), true);
    }
    return 'Research stays selected in all three languages';
  }],
  ['T-27', 'Change the section hash after loading Contact, then switch by pointer', async page => {
    await page.goto(new URL('ru/contact.html', base).href);
    await page.locator('footer a').click();
    await page.locator('.locales a[hreflang=kk]').click();
    assert.match(new URL(page.url()).pathname, /\/kk\/contact\.html$/);
    assert.equal(new URL(page.url()).hash, '#privacy');
    return 'Updated locale link preserved #privacy';
  }],
  ['T-28', 'Unknown fragment is dropped and a valid Projects anchor is retained', async page => {
    await page.goto(new URL('en/work.html#unknown', base).href);
    await page.locator('.locales a[hreflang=ru]').click();
    assert.equal(new URL(page.url()).hash, '');
    await page.goto(new URL('kk/work.html#coursework', base).href);
    await page.locator('.locales a[hreflang=en]').click();
    assert.equal(new URL(page.url()).hash, '#coursework');
    return 'Unknown fragment dropped; #coursework retained';
  }],
  ['T-29', 'Switch with JavaScript disabled using the ordinary locale link', async page => {
    await page.goto(new URL('en/contact.html#privacy', base).href);
    await page.locator('.locales a[hreflang=ru]').click();
    assert.match(new URL(page.url()).pathname, /\/ru\/contact\.html$/);
    assert.equal(await page.locator('html').getAttribute('lang'), 'ru');
    assert.equal(new URL(page.url()).hash, '');
    return 'Ordinary HTML fallback retained the Contact page';
  }]
];

(async () => {
  const browser = await chromium.launch();
  try {
    for (const [id, steps, test] of cases) {
      const category = base.protocol === 'https:' ? 'deployed-site' : 'language switching';
      const environment = 'Chromium ' + browser.version() + ', ' + base.protocol;
      const page = await browser.newPage({ javaScriptEnabled: id !== 'T-29' });
      const expected = steps;
      try {
        const observed = await test(page);
        console.log(JSON.stringify({ id, category, steps, expected, observed, result: 'PASS', environment }));
      } catch (error) {
        console.log(JSON.stringify({ id, category, steps, expected, observed: String(error), result: 'FAIL', environment }));
        process.exitCode = 1;
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
