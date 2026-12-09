// Screenshots met Playwright (gebruikt de geïnstalleerde Chrome). Gebruik:
//   node scripts/shots.mjs <naam> <pad> [scrollY-fracties, bv. 0,0.5,1] [--reduced]
// Draait tegen `npm run preview` op poort 4322 (BASE=... om te wijzigen). Uitvoer in shots/ (niet in git).
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const [name, path = '/', fr = '', ...flags] = process.argv.slice(2);
const base = process.env.BASE || 'http://localhost:4322';
mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
for (const [w, h] of [[390, 844], [768, 1024], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: flags.includes('--reduced') ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  if (overflow) console.log(`  ! horizontale overflow op ${w}px`);
  if (fr) {
    for (const f of fr.split(',')) {
      await page.evaluate((f) => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * f), Number(f));
      await page.waitForTimeout(700);
      await page.screenshot({ path: `shots/${name}-${w}-at${f}.png` });
    }
  } else {
    // Scroll eerst door de pagina zodat lazy media laadt, dan één volledige opname.
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `shots/${name}-${w}.png`, fullPage: true });
  }
  if (errors.length) console.log(`  ! console op ${w}px:`, errors.slice(0, 3));
  await ctx.close();
}
await browser.close();
console.log('klaar:', name);
