const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.TSIS_PLAYWRIGHT || 'playwright');

const site = path.resolve(__dirname, '../site');
const locales = ['en', 'ru', 'kk'];
const routes = ['index.html', 'work.html', 'contact.html'];
const cases = [];
const add = (category, steps, expected, run) => cases.push({ category, steps, expected, run });
const url = (route) => pathToFileURL(path.join(site, route)).href;
const go = (page, route) => page.goto(url(route));
const text = (page, selector) => page.locator(selector).textContent();

add('navigation', 'Open the root and inspect the title heading and education section', 'Identity and KBTU education appear', async (page) => {
  await go(page, 'index.html');
  assert.match(await text(page, 'h1'), /Alexandr Vainshtok/);
  assert.match(await text(page, 'main'), /KBTU/);
  return 'Identity and KBTU context are visible';
});
add('navigation', 'Use main navigation from every localized page', 'All main routes open and mark the current page', async (page) => {
  for (const lang of locales) {
    for (const from of routes) {
      for (const to of routes) {
        await go(page, lang + '/' + from);
        await page.locator('header nav').first().locator('a').nth(routes.indexOf(to)).click();
        assert.equal(page.url(), url(lang + '/' + to));
        assert.equal(await page.locator('header nav').first().locator('a[aria-current=page]').count(), 1);
      }
    }
  }
  return '27 route transitions passed';
});
add('language switching', 'Follow every locale link from each page in each locale', 'The main page stays the same and lang changes correctly', async (page) => {
  for (const route of routes) {
    for (const from of locales) {
      for (const to of locales) {
        await go(page, from + '/' + route);
        await page.locator('.locales a[hreflang=' + to + ']').click();
        assert.equal(page.url(), url(to + '/' + route));
        assert.equal(await page.locator('html').getAttribute('lang'), to);
      }
    }
  }
  return '27 locale transitions reached the expected page and language';
});
add('language switching', 'Read HTML title, description and charset on every route', 'Unique localized metadata and UTF-8 across locales', async (page) => {
  for (const route of routes) {
    const titles = new Set();
    const descriptions = new Set();
    for (const lang of locales) {
      await go(page, lang + '/' + route);
      titles.add(await page.title());
      descriptions.add(await page.locator('meta[name=description]').getAttribute('content'));
      assert.equal(await page.evaluate(() => document.characterSet), 'UTF-8');
    }
    assert.equal(titles.size, 3);
    assert.equal(descriptions.size, 3);
  }
  return 'Each main page has three distinct titles and descriptions';
});
for (const width of [320, 1440]) {
  add('responsive layout', 'Open all nine pages at ' + width + ' CSS px', 'No horizontal overflow', async (page) => {
    await page.setViewportSize({ width, height: 900 });
    for (const lang of locales) for (const route of routes) {
      await go(page, lang + '/' + route);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    return 'All nine pages fit';
  });
}
add('links', 'Resolve every local href and fragment in shipped HTML', 'Every target exists', async (page) => {
  let checked = 0;
  for (const route of ['index.html', ...locales.flatMap((lang) => routes.map((name) => lang + '/' + name))]) {
    await go(page, route);
    for (const href of await page.locator('a[href], link[href]').evaluateAll((nodes) => nodes.map((a) => a.href))) {
      if (!href.startsWith('file:')) continue;
      const target = new URL(href);
      const id = target.hash.slice(1);
      target.hash = '';
      await fs.access(target);
      if (id) assert.match(await fs.readFile(target, 'utf8'), new RegExp('id="' + id + '"'));
      checked++;
    }
  }
  return checked + ' local references resolved';
});
add('links', 'Inspect GitHub and privacy in each Contact page', 'Profile URL is exact and privacy section is present', async (page) => {
  for (const lang of locales) {
    await go(page, lang + '/contact.html');
    assert.equal(await page.locator('main .button').getAttribute('href'), 'https://github.com/Libzhula');
    assert.ok((await text(page, '#privacy p')).trim().length > 30);
  }
  return 'Three contact pages point to the intended HTTPS profile';
});
add('forms', 'Filter Work by a known matching topic in each locale', 'One article remains and the localized status is visible', async (page) => {
  for (const lang of locales) {
    await go(page, lang + '/work.html');
    await page.locator('#query').fill('PolyTracker');
    await page.locator('#query').press('Enter');
    assert.equal(await page.locator('article:visible').count(), 1);
    assert.equal(await text(page, '#filter-status'), await page.locator('#filter').getAttribute('data-some'));
  }
  return 'One matching article in each locale';
});
add('error handling', 'Submit no-match, overlong and empty searches in each locale', 'Distinct messages, invalid state and complete recovery', async (page) => {
  for (const lang of locales) {
    await go(page, lang + '/work.html');
    const query = page.locator('#query');
    await query.fill('zzzzzzzzz');
    await query.press('Enter');
    assert.equal(await page.locator('article:visible').count(), 0);
    assert.equal(await text(page, '#filter-status'), await page.locator('#filter').getAttribute('data-none'));
    await query.fill('x'.repeat(61));
    await query.press('Enter');
    assert.equal(await query.getAttribute('aria-invalid'), 'true');
    assert.equal(await text(page, '#filter-status'), await page.locator('#filter').getAttribute('data-invalid'));
    await query.fill('');
    await query.press('Enter');
    assert.equal(await query.getAttribute('aria-invalid'), null);
    assert.equal(await page.locator('article:visible').count(), 6);
  }
  return 'All three languages show the correct state transitions';
});
add('forms', 'Check the Unicode length boundary and invalid-field focus', '60 letters pass, 61 fail and focus returns to the invalid input', async (page) => {
  await go(page, 'en/work.html');
  const query = page.locator('#query');
  await query.fill('İ'.repeat(60));
  await page.locator('#filter button').click();
  assert.equal(await query.getAttribute('aria-invalid'), null);
  await query.fill('İ'.repeat(61));
  await page.locator('#filter button').click();
  assert.equal(await query.getAttribute('aria-invalid'), 'true');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'query');
  return 'Unicode boundary and invalid focus verified';
});
add('forms', 'Observe requests while submitting searches', 'No request and no change to the URL', async (page) => {
  await go(page, 'en/work.html');
  const requests = [];
  page.on('request', (r) => requests.push(r.url()));
  await page.locator('#query').fill('PolyTracker');
  await page.locator('#query').press('Enter');
  await page.waitForTimeout(100);
  assert.deepEqual(requests, []);
  assert.equal(page.url(), url('en/work.html'));
  return 'No requests and unchanged URL';
});
add('accessibility', 'Use Tab then Enter from a fresh load', 'The visible skip link gives focus to main', async (page) => {
  await go(page, 'en/index.html');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.className), 'skip');
  assert.notEqual(await page.locator('.skip').evaluate((a) => getComputedStyle(a).outlineStyle), 'none');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
  return 'Skip link showed focus and moved it to main';
});
add('accessibility', 'Inspect semantic landmarks, filter label and status', 'Named navigation, one main and heading, labelled search, status region', async (page) => {
  await go(page, 'ru/work.html');
  assert.equal(await page.getByRole('navigation').count(), 2);
  assert.equal(await page.getByRole('main').count(), 1);
  assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
  assert.equal(await page.getByRole('searchbox', { name: 'Поиск по проектам' }).count(), 1);
  assert.equal(await page.getByRole('status').count(), 1);
  return 'Landmarks, heading, label and live status verified';
});
add('error handling', 'Open Work and follow a locale link with JavaScript disabled', 'Examples remain, the search form is hidden, locale changes', async (page, browser) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const noScriptPage = await context.newPage();
    await go(noScriptPage, 'en/work.html');
    assert.equal(await noScriptPage.locator('article:visible').count(), 6);
    assert.equal(await noScriptPage.locator('#filter').isVisible(), false);
    await noScriptPage.locator('.locales a[hreflang=kk]').click();
    assert.equal(noScriptPage.url(), url('kk/work.html'));
  } finally { await context.close(); }
  return 'Static content and language links work without JS';
});
add('browser compatibility', 'Load and filter Work using Chromium in kk, ru and en', 'No unhandled JS errors and six visible articles after reset', async (page) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  for (const lang of locales) {
    await go(page, lang + '/work.html');
    await page.locator('#query').press('Enter');
    assert.equal(await page.locator('article:visible').count(), 6);
  }
  assert.deepEqual(errors, []);
  return 'Chromium passed; other engines not exercised by this case';
});
add('navigation', 'Inspect project status labels and navigate to the three profile sections', 'Six distinct projects and three working profile links in each language', async (page) => {
  for (const lang of locales) {
    await go(page, lang + '/work.html');
    assert.equal(await page.locator('.cards article h2').count(), 6);
    assert.equal(await page.locator('.cards article .status').count(), 6);
    assert.equal(await page.locator('#coursework h3').count(), 2);
    for (const id of ['about', 'research', 'beyond']) {
      await go(page, lang + '/work.html');
      await page.locator('header a[href="index.html#' + id + '"]').click();
      assert.equal(new URL(page.url()).hash, '#' + id);
      assert.equal(await page.locator('#' + id + ' h2').isVisible(), true);
    }
  }
  return 'Six status labels, two coursework topics and nine section transitions verified';
});
add('performance', 'Measure each route and its same-origin assets', 'Every initial load is under 100 KB', async (page) => {
  let max = 0;
  for (const lang of locales) for (const route of routes) {
    const file = lang + '/' + route;
    await go(page, file);
    const size = (await fs.stat(path.join(site, file))).size
      + (await fs.stat(path.join(site, 'style.css'))).size
      + (route === 'work.html' ? (await fs.stat(path.join(site, 'filter.js'))).size : 0);
    max = Math.max(max, size);
    assert.ok(size < 100_000);
  }
  return 'Largest uncompressed page and assets: ' + max + ' bytes';
});

async function run() {
  const browser = await chromium.launch({ headless: true });
  let failures = 0;
  try {
    for (const [index, test] of cases.entries()) {
      const page = await browser.newPage();
      const id = 'T-' + String(index + 1).padStart(2, '0');
      const { run: execute, ...details } = test;
      const environment = 'Chromium ' + browser.version() + ', local file';
      try {
        const observed = await execute(page, browser);
        console.log(JSON.stringify({ id, ...details, observed, result: 'PASS', environment }));
      } catch (error) {
        failures++;
        console.log(JSON.stringify({ id, ...details, observed: String(error), result: 'FAIL', environment }));
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
  process.exitCode = failures ? 1 : 0;
}

run().catch((error) => { console.error(error); process.exitCode = 1; });
