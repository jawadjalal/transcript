// Measures the transcript in headless Chromium on a render box (2 vCPU, no GPU), real clock, 10 s per run.
// usage: node perf.mjs <baseUrl>
import { chromium } from '/home/node/w/node_modules/playwright/index.mjs';
const base = process.argv[2];
const runs = [
  ['ceiling: empty page', 'data:text/html,<body style=margin:0><div style="height:5000px"></div>', 'none'],
  ['10,000 messages, still', `${base}/perf?n=10000`, 'none'],
  ['10,000 messages, reading scroll (40 px a frame)', `${base}/perf?n=10000`, 'read'],
  ['10,000 messages, fast wheel (200 px a frame)', `${base}/perf?n=10000`, 'fast'],
  ['10,000 messages, fling (2,400 px a frame)', `${base}/perf?n=10000`, 'flick'],
  ['10,000 messages, a random jump every 100 ms', `${base}/perf?n=10000`, 'jump'],
  ['10,000 messages, live run streaming at the end', `${base}/perf?n=10000&live=1`, 'none'],
  ['100,000 messages, fast wheel', `${base}/perf?n=100000`, 'fast'],
  ['100,000 messages, fling', `${base}/perf?n=100000`, 'flick'],
];
const browser = await chromium.launch();
for (const [name, url, mode] of runs) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);
  const r = await page.evaluate(async mode => {
    const sc = document.querySelector('.ct-sc') || document.scrollingElement;
    const lt = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => lt.push(e.duration))).observe({ type: 'longtask', buffered: false }); } catch (e) {}
    const d = []; let last = performance.now(), dir = -1, k = 0, maxRows = 0, skims = 0;
    await new Promise(res => { const t0 = last; const f = now => {
      d.push(now - last); last = now; k++;
      const sp = mode === 'flick' ? 2400 : mode === 'fast' ? 200 : mode === 'read' ? 40 : 0;
      if (sp) { sc.scrollTop += sp * dir; if (sc.scrollTop <= 0 || sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2) dir = -dir; }
      if (mode === 'jump' && k % 6 === 0) sc.scrollTop = Math.random() * (sc.scrollHeight - sc.clientHeight);
      maxRows = Math.max(maxRows, document.querySelectorAll('.ct-row').length); if (document.querySelector('.ct-skim')) skims++;
      if (now - t0 < 10000) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
    d.sort((a, b) => a - b);
    const q = p => d[Math.min(d.length - 1, Math.floor(d.length * p))];
    return { frames: d.length, fps: +(d.length / 10).toFixed(1), p50: +q(.5).toFixed(1), p95: +q(.95).toFixed(1), p99: +q(.99).toFixed(1), over20: d.filter(x => x > 20).length, longtasks: lt.length, longMs: Math.round(lt.reduce((a, b) => a + b, 0)), maxRowsInDom: maxRows, framesWithSkims: skims, domNodes: document.querySelectorAll('*').length, build: window.__build && Math.round(window.__build), mount: window.__mount && Math.round(window.__mount), heightPx: sc.scrollHeight };
  }, mode);
  console.log(JSON.stringify({ name, ...r, errors: errs.length ? errs : undefined }));
  await page.close();
}
await browser.close();
