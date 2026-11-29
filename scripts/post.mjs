// After tsup: mark the React entries as client modules (tsup's tree-shake pass drops banners),
// then write dist/styles.css (tokens + transcript) and dist/transcript.css (transcript only).
import { readFileSync, writeFileSync } from 'node:fs';
for (const f of ['index', 'headless', 'fixtures']) {
  const p = `dist/${f}.js`, s = readFileSync(p, 'utf8');
  if (!s.startsWith("'use client';")) writeFileSync(p, "'use client';\n" + s);
}
const { CSS, TOKENS } = await import('../dist/index.js');
writeFileSync('dist/transcript.css', CSS.trim() + '\n');
writeFileSync('dist/styles.css', TOKENS.trim() + '\n\n' + CSS.trim() + '\n');
