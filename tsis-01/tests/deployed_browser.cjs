const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require(process.env.TSIS_PLAYWRIGHT || 'playwright');

const base = new URL(process.argv[2]);
assert.equal(base.protocol, 'https:');
const evidence = path.resolve(__dirname, '../evidence');
const site = path.resolve(__dirname, '../site');
const locales = ['en', 'ru', 'kk'];
const pages = ['index.html', 'work.html', 'contact.html'];
const routes = locales.flatMap(lang => pages.map(file => lang + '/' + file));

async function open(page, file) {
  const expected = new URL(file, base);
  const response = await page.goto(expected.href, { timeout: 30000 });
  assert.equal(response.status(), 200);
  assert.equal(new URL(page.url()).origin, base.origin);
  assert.equal(new URL(page.url()).pathname, expected.pathname);
  await page.locator('main h1').waitFor();
  return response;
}

async function run() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(10000);
  const environment = 'Chromium ' + browser.version() + ', public HTTPS';
  let failures = 0;
  async function check(id, steps, expected, test) {
    try {
      const observed = await test();
      console.log(JSON.stringify({id, category:'deployed-site', steps, expected, observed, result:'PASS', environment}));
    } catch (error) {
      failures++;
      console.log(JSON.stringify({id, category:'deployed-site', steps, expected, observed:String(error), result:'FAIL', environment}));
    }
  }

  try {
    await check('T-19', 'Open public HTTPS with browser certificate validation enabled', 'Trusted HTTPS, HTTP 200 and portfolio visible', async () => {
      const response = await open(page, '');
      assert.match(await page.title(), /Alexandr Vainshtok/);
      const security = await response.securityDetails();
      assert.match(security.protocol, /TLS/);
      return page.url() + ' returned 200 over ' + security.protocol + ' (' + security.issuer + ')';
    });
    await check('T-20', 'Compare HTTP response bodies for all public routes and two assets to the candidate files', 'All thirteen payloads match', async () => {
      let matches = 0;
      for (const file of ['', ...routes, 'style.css', 'filter.js', 'locale.js']) {
        const response = routes.includes(file) || !file ? await open(page, file) : await page.request.get(new URL(file, base).href);
        assert.equal(response.status(), 200, file);
        assert.deepEqual(await response.body(), await fs.readFile(path.join(site, file || 'index.html')), file);
        matches++;
      }
      return matches + ' HTTP response bodies match the local release byte for byte';
    });
    await check('T-21', 'Navigate all main routes and switch locale on each kind of page', 'Same route in target locale, working nav and same-origin assets', async () => {
      let transitions = 0;
      for (const lang of locales) {
        await open(page, lang + '/index.html');
        for (const [index, file] of pages.entries()) {
          await page.locator('header nav').first().locator('a').nth(index).click();
          assert.equal(new URL(page.url()).pathname, '/' + lang + '/' + file);
          const next = locales[(locales.indexOf(lang) + 1) % locales.length];
          await page.locator('.locales a[hreflang=' + next + ']').click();
          assert.equal(new URL(page.url()).pathname, '/' + next + '/' + file);
          transitions += 2;
          await open(page, lang + '/' + file);
        }
        await page.locator('footer a').click();
        assert.equal(new URL(page.url()).hash, '#privacy');
        assert.equal(await page.locator('main .button').getAttribute('href'), 'https://github.com/Libzhula');
      }
      return transitions + ' navigation and locale transitions, plus three privacy links';
    });
    await check('T-22', 'Compare localized metadata on all nine pages and check Kazakh characters', 'Correct lang, charset, title, description and locale options', async () => {
      const catalog = JSON.parse(await fs.readFile(path.join(site, 'copy.json'), 'utf8'));
      for (const lang of locales) for (const [index, file] of pages.entries()) {
        const copy = catalog[lang];
        await open(page, lang + '/' + file);
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.equal(await page.evaluate(() => document.characterSet), 'UTF-8');
        assert.equal(await page.title(), [copy.portfolio, copy.work, copy.contact][index] + ' · ' + copy.name);
        assert.equal(await page.locator('meta[name=description]').getAttribute('content'), [copy.intro, copy.workIntro, copy.contactIntro][index]);
        assert.equal(await page.locator('.locales [hreflang]').count(), 3);
        if (lang === 'kk') assert.match(await page.locator('main').innerText(), /[әғқңөұүһі]/i);
      }
      return 'All nine localized documents match their source metadata and Kazakh characters render';
    });
    await check('T-23', 'Submit a match, no match, invalid and reset on each public Projects page', 'Localized status and correct visible results without sending queries', async () => {
      for (const lang of locales) {
        await open(page, lang + '/work.html');
        const requests = [];
        const collect = request => requests.push(request.url());
        page.on('request', collect);
        try {
          const query = page.locator('#query');
          for (const [term, count, message] of [['PolyTracker',1,'some'],['zzzzzzz',0,'none'],['x'.repeat(61),0,'invalid'],['',6,'some']]) {
            await query.fill(term);
            await query.press('Enter');
            assert.equal(await page.locator('article:visible').count(), count);
            assert.equal(await page.locator('#filter-status').textContent(), await page.locator('#filter').getAttribute('data-' + message));
          }
          assert.equal(requests.length, 0);
        } finally { page.off('request', collect); }
      }
      return 'Twelve filter submissions verified across EN/RU/KK with no requests';
    });
    await check('T-24', 'Check all public pages at phone width with emulated touch', 'Mobile content fits without horizontal overflow', async () => {
      const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
      try {
        for (const file of ['', ...routes]) {
          await open(mobile, file);
          assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 390);
        }
        await open(mobile, '');
        await mobile.screenshot({ path: path.join(evidence, 'launch-mobile.png'), fullPage: true });
      } finally { await mobile.close(); }
      return 'Ten pages fit 390 CSS px; launch-mobile.png captured from the public home';
    });
    await check('T-25', 'Capture desktop home and each public locale', 'Four screenshots captured from live pages', async () => {
      await open(page, '');
      await page.screenshot({ path: path.join(evidence, 'launch-desktop.png'), fullPage: true });
      for (const lang of locales) {
        await open(page, lang + '/index.html');
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        await page.screenshot({ path: path.join(evidence, 'lang-' + lang + '.png'), fullPage: true });
      }
      return 'Desktop and all three language screenshots captured from public HTML';
    });
  } finally {
    await browser.close();
  }
  process.exitCode = failures ? 1 : 0;
}

run().catch(error => { console.error(error); process.exitCode = 1; });
