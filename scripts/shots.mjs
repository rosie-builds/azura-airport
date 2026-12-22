import { chromium } from 'playwright-core';
import fs from 'node:fs';

const BASE = process.env.BASE || 'http://localhost:4173';
const OUT = '/workspace/azura/shots';
const MODE = process.argv[2] || 'desktop';
fs.mkdirSync(OUT, { recursive: true });

const report = { consoleErrors: [], pageErrors: [], failedRequests: [], pages: [], checks: [] };

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
});

async function newPage(width, height, opts = {}) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    locale: opts.locale || 'en-GB',
    colorScheme: opts.colorScheme || 'light',
  });
  const page = await ctx.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error') report.consoleErrors.push({ url: page.url(), text: m.text().slice(0, 300) });
  });
  page.on('pageerror', (e) => report.pageErrors.push({ url: page.url(), text: String(e).slice(0, 300) }));
  page.on('requestfailed', (r) => {
    const u = r.url();
    if (!u.includes('fonts.gstatic') && !u.includes('fonts.googleapis')) {
      report.failedRequests.push({ url: u, err: r.failure()?.errorText });
    }
  });
  return { ctx, page };
}

const routes = [
  '/', '/flights', '/terminals', '/terminals/t1', '/terminals/t3', '/terminals/t5',
  '/parking', '/shops', '/shops/azura-duty-free', '/lounges', '/transport',
  '/accessibility', '/security', '/map', '/newsroom', '/newsroom/winter-routes',
  '/careers', '/plan', '/help', '/does-not-exist',
];

if (MODE === 'desktop') {
  const { page } = await newPage(1440, 900);
  for (const r of routes) {
    const res = await page.goto(BASE + r, { waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.waitForTimeout(1500);
    const h1 = await page.locator('h1').first().textContent().catch(() => null);
    const brokenImgs = await page.$$eval('img', (imgs) =>
      imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'))
    );
    const bodyLen = (await page.locator('body').innerText()).length;
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    report.pages.push({ route: r, status: res?.status(), h1: (h1 || '').trim().slice(0, 80), brokenImgs, bodyLen, overflow: ov });
    if (['/', '/flights', '/parking', '/shops', '/map', '/terminals/t3', '/careers'].includes(r)) {
      await page.screenshot({ path: `${OUT}/d-${r === '/' ? 'home' : r.replace(/\//g, '_').replace(/^_/, '')}.png` });
    }
  }

  // home hero + sections
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${OUT}/d-home-hero.png` });
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/d-home-2.png` });
  await page.evaluate(() => window.scrollTo(0, 2100));
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/d-home-3.png` });

  // flights
  await page.goto(BASE + '/flights', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1600);
  await page.getByRole('tab', { name: /arrivals/i }).click();
  await page.waitForTimeout(250);
  await page.locator('.search-field input').fill('london');
  await page.waitForTimeout(400);
  const arrivalsRows = await page.locator('.board-list .board-row').count();
  if (arrivalsRows > 0) {
    await page.locator('.board-list .board-row').first().click();
    await page.waitForTimeout(300);
  }
  const detailVisible = await page.locator('.board-detail').first().isVisible().catch(() => false);
  await page.screenshot({ path: `${OUT}/d-flights-search.png` });
  report.checks.push({ name: 'flights arrivals search', arrivalsRows, detailVisible });

  // parking
  await page.goto(BASE + '/parking', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1400);
  await page.getByRole('button', { name: /Premium valet/i }).first().click();
  await page.waitForTimeout(250);
  const totalBefore = await page.locator('.quote-total strong').first().textContent();
  await page.getByRole('button', { name: /Reserve this space/i }).click();
  await page.waitForTimeout(400);
  const ref = await page.locator('.confirm-code').first().textContent().catch(() => null);
  await page.screenshot({ path: `${OUT}/d-parking-confirm.png` });
  report.checks.push({ name: 'parking booking', totalBefore, ref });

  // shops
  await page.goto(BASE + '/shops', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1400);
  await page.getByRole('button', { name: /^Fashion$/ }).click();
  await page.waitForTimeout(250);
  const fashionCards = await page.locator('.grid-3 a.card').count();
  await page.locator('.search-field input').fill('marjan');
  await page.waitForTimeout(350);
  const searchCards = await page.locator('.grid-3 a.card').count();
  await page.screenshot({ path: `${OUT}/d-shops-filter.png` });
  report.checks.push({ name: 'shops filter+search', fashionCards, searchCards });

  // lounges
  await page.goto(BASE + '/lounges', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1400);
  const formInputs = page.locator('#reserve form input');
  const inputCount = await formInputs.count();
  if (inputCount >= 2) {
    await formInputs.nth(inputCount - 2).fill('Test Guest');
    await page.locator('#reserve form input[type="email"]').fill('test@example.com');
    await page.locator('#reserve form button[type="submit"]').click();
    await page.waitForTimeout(400);
  }
  const loungeRef = await page.locator('.confirm-code').first().textContent().catch(() => null);
  await page.screenshot({ path: `${OUT}/d-lounges-confirm.png` });
  report.checks.push({ name: 'lounge booking', inputCount, loungeRef });

  // map
  await page.goto(BASE + '/map', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1400);
  const zoneCount = await page.locator('.map-zone').count();
  await page.locator('.map-zone').nth(4).click();
  await page.waitForTimeout(300);
  const mapTitle = await page.locator('.map-info h2').textContent();
  await page.screenshot({ path: `${OUT}/d-map-selected.png` });
  report.checks.push({ name: 'map zones', zoneCount, mapTitle });

  // careers
  await page.goto(BASE + '/careers', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1400);
  await page.locator('.panel button').first().click();
  await page.waitForTimeout(300);
  await page.locator('form input').first().fill('Test Applicant');
  await page.locator('form input[type="email"]').fill('applicant@example.com');
  await page.locator('form button[type="submit"]').click();
  await page.waitForTimeout(350);
  const careerRef = await page.locator('.confirm-code').first().textContent().catch(() => null);
  await page.screenshot({ path: `${OUT}/d-careers-apply.png` });
  report.checks.push({ name: 'careers apply', careerRef });

  // accessibility
  await page.goto(BASE + '/accessibility', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1400);
  await page.locator('form input[placeholder="AZ 482"]').fill('AZ 221');
  const accInputs = page.locator('form input');
  const accCount = await accInputs.count();
  await accInputs.nth(accCount - 2).fill('Test Passenger');
  await page.locator('form button[type="submit"]').click();
  await page.waitForTimeout(350);
  const accessRef = await page.locator('.confirm-code').first().textContent().catch(() => null);
  report.checks.push({ name: 'accessibility request', accessRef });

  // theme
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1600);
  await page.locator('.header-actions .icon-btn').first().click();
  await page.waitForTimeout(500);
  const theme = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.screenshot({ path: `${OUT}/d-home-dark.png` });
  report.checks.push({ name: 'theme toggle', theme });

  // arabic
  await page.locator('.header-actions .lang-btn').click();
  await page.waitForTimeout(600);
  const dir = await page.evaluate(() => document.documentElement.dir);
  const arClass = await page.evaluate(() => document.documentElement.classList.contains('ar'));
  const fontFamily = await page.evaluate(() => getComputedStyle(document.querySelector('h1')).fontFamily);
  await page.screenshot({ path: `${OUT}/d-home-ar.png` });
  report.checks.push({ name: 'language toggle', dir, arClass, fontFamily });
  await page.goto(BASE + '/flights', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/d-flights-ar.png` });
  await page.goto(BASE + '/parking', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/d-parking-ar.png` });
}

if (MODE === 'mobile') {
  const { page: mp } = await newPage(390, 844);
  await mp.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await mp.waitForTimeout(2000);
  await mp.screenshot({ path: `${OUT}/m-home.png` });
  await mp.evaluate(() => window.scrollTo(0, 800));
  await mp.waitForTimeout(600);
  await mp.screenshot({ path: `${OUT}/m-home-2.png` });
  const mOverflow = await mp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await mp.locator('.burger').click();
  await mp.waitForTimeout(400);
  await mp.screenshot({ path: `${OUT}/m-menu.png` });
  await mp.locator('.burger').click();
  report.checks.push({ name: 'mobile overflow px', mOverflow });
  for (const r of ['/flights', '/parking', '/shops', '/map', '/terminals/t3', '/lounges']) {
    await mp.goto(BASE + r, { waitUntil: 'domcontentloaded' });
    await mp.waitForTimeout(500);
    const ov = await mp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    report.checks.push({ name: `mobile overflow ${r}`, ov });
    await mp.screenshot({ path: `${OUT}/m-${r.replace('/', '').replace('/', '-')}.png` });
  }
}

if (MODE === 'tablet') {
  const { page: tp } = await newPage(768, 1024);
  for (const r of ['/', '/flights', '/shops', '/terminals', '/parking']) {
    await tp.goto(BASE + r, { waitUntil: 'domcontentloaded' });
    await tp.waitForTimeout(1800);
    const ov = await tp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    report.checks.push({ name: `tablet overflow ${r}`, ov });
    await tp.screenshot({ path: `${OUT}/t-${r === '/' ? 'home' : r.replace('/', '')}.png` });
  }
}

await browser.close();
fs.writeFileSync(`/tmp/report-${MODE}.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify({ mode: MODE, pages: report.pages, checks: report.checks, consoleErrors: report.consoleErrors.slice(0, 15), pageErrors: report.pageErrors.slice(0, 8), failedRequests: report.failedRequests.slice(0, 8) }, null, 1));
