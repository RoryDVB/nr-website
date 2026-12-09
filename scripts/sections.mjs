// Schermvullende screenshot per sectie na de hero. node scripts/sections.mjs <naam> [pad] [breedte]
import { chromium } from 'playwright-core';
const [naam, pad = '/', w = '1440'] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: +w, height: +w < 500 ? 844 : 900 } });
const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
await p.goto((process.env.BASE || 'http://localhost:4322') + pad);
const tops = await p.evaluate(() => [...document.querySelectorAll('main > section')].slice(1).map((s) => Math.round(s.getBoundingClientRect().top + scrollY)));
let i = 0;
for (const y of tops) { await p.evaluate((y) => scrollTo(0, y - 72), y); await p.waitForTimeout(1300); await p.screenshot({ path: `shots/${naam}-${w}-s${++i}.png` }); }
console.log(tops.length, 'secties | overflow:', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), '| fouten:', errors);
await b.close();
