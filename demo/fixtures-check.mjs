// Opens every block in every state in the playground, checks it renders with no errors, and shoots it.
// usage: node fixtures-check.mjs <baseUrl> <outdir>
import { chromium } from '/home/node/w/node_modules/playwright/index.mjs';
import { mkdirSync } from 'node:fs';
const [base, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const TYPES = ['text', 'thinking', 'plan', 'swarm', 'diff', 'files', 'terminal', 'preview', 'tests', 'timeline', 'conflict', 'choice', 'cost', 'diagram'];
const STATES = ['thinking', 'planning', 'delegating', 'working', 'waiting', 'reviewing', 'done'];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errs = []; page.on('pageerror', e => errs.push(e.message));
let ok = 0, bad = [];
for (const theme of ['light', 'dark']) for (const t of TYPES) for (const s of STATES) {
  const n0 = errs.length;
  await page.goto(`${base}/?block=${t}&state=${s}&theme=${theme}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  const blk = await page.$('.ct-blk');
  const hgt = blk ? (await blk.boundingBox()).height : 0;
  if (!blk || hgt < 16 || errs.length > n0) bad.push({ t, s, theme, hgt, err: errs.slice(n0) }); else ok++;
  if (theme === 'light' || t === 'swarm' || t === 'diff' || t === 'preview') await (await page.$('#tx')).screenshot({ path: `${out}/${theme}-${t}-${s}.png` });
}
console.log(JSON.stringify({ ok, bad }));
await browser.close();
