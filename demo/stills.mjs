// Dark still of the reviewed diff, at 2x.
import { chromium } from '/home/node/w/node_modules/playwright/index.mjs';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
await p.goto('https://captain-transcript.vercel.app/?block=diff&state=reviewing&theme=dark', { waitUntil: 'networkidle' });
await p.waitForTimeout(2500);
await (await p.$('#tx')).screenshot({ path: '/home/node/tx/still-dark.png' });
await b.close();
