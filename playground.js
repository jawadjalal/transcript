// The playground: presets, a block and state picker, themes, and a code export that builds.
import { createElement as h, useState, useEffect, useMemo, useRef, Fragment } from 'react';
import { createRoot } from 'react-dom/client';
import { CaptainTranscript } from './dist/index.js';
import { createSim, fixture, gallery, bigThread, BLOCK_TYPES, BLOCK_STATES } from './dist/fixtures.js';

const q = new URLSearchParams(location.search);
const ACCENTS = ['#2E5BFF', '#171717', '#1E8A4C', '#C2410C', '#6B4BD6'];
const PRESETS = { live: 'Live run', gallery: 'Every block', block: 'One block', big: '10,000 messages', empty: 'Empty' };
const STATE_WORDS = { thinking: 'Thinking', planning: 'Planning', delegating: 'Handing out', working: 'Working', waiting: 'Needs you', reviewing: 'Reviewing', done: 'Done' };

function Seg({ value, options, onChange }) {
  const ref = useRef(null), [pill, setPill] = useState({});
  useEffect(() => { const m = () => { const b = ref.current && ref.current.querySelector('[aria-pressed=true]'); if (b) setPill({ transform: `translateX(${b.offsetLeft - 2}px)`, width: b.offsetWidth }); }; m(); document.fonts && document.fonts.ready.then(m); }, [value]);
  return h('div', { className: 'seg', ref }, h('i', { style: pill }), Object.entries(options).map(([k, v]) => h('button', { key: k, 'aria-pressed': value === k, onClick: () => onChange(k) }, v)));
}
const Words = ({ value, options, onChange }) => h('div', { className: 'words' }, Object.entries(options).map(([k, v]) => h('button', { key: k, 'aria-pressed': value === k, onClick: () => onChange(k) }, v)));

function useFps() {
  const [fps, set] = useState(0);
  useEffect(() => { let n = 0, t0 = performance.now(), id; const f = t => { n++; if (t - t0 >= 1000) { set(Math.round(n * 1000 / (t - t0))); n = 0; t0 = t; } id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); return () => cancelAnimationFrame(id); }, []);
  return fps;
}

function exportCode(o, kind) {
  const th = o.theme === 'auto' ? 'system' : o.theme;
  const props = `theme="${th}" accent="${o.accent}" width={${o.width}}`;
  if (kind === 'react') {
    if (o.preset === 'live') return `import { useEffect, useMemo, useState } from 'react';
import { CaptainTranscript, type Message } from 'captain-transcript';
import { createSim } from 'captain-transcript/fixtures';

export default function App() {
  const sim = useMemo(() => createSim({ auto: true }), []);
  const [messages, setMessages] = useState<Message[]>([]);
  useEffect(() => {
    const off = sim.subscribe(setMessages);
    sim.start();
    return () => { off(); sim.stop(); };
  }, [sim]);
  return (
    <div style={{ height: '100vh' }}>
      <CaptainTranscript messages={messages} ${props} onAction={e => sim.act(e)} />
    </div>
  );
}
`;
    const data = o.preset === 'block' ? `fixture('${o.block}', '${o.state}')` : o.preset === 'gallery' ? 'gallery()' : o.preset === 'big' ? 'bigThread(10000)' : '[]';
    const imp = o.preset === 'block' ? 'fixture' : o.preset === 'gallery' ? 'gallery' : o.preset === 'big' ? 'bigThread' : null;
    return `import { useMemo } from 'react';
import { CaptainTranscript${imp ? '' : ', type Message'} } from 'captain-transcript';
${imp ? `import { ${imp} } from 'captain-transcript/fixtures';\n` : ''}
export default function App() {
  const messages = useMemo(() => ${imp ? data : '[] as Message[]'}, []);
  return (
    <div style={{ height: '100vh' }}>
      <CaptainTranscript messages={messages} ${props} onAction={e => console.log(e)} />
    </div>
  );
}
`;
  }
  const data = o.preset === 'block' ? `fixture('${o.block}', '${o.state}')` : o.preset === 'gallery' ? 'gallery()' : o.preset === 'big' ? 'bigThread(10000)' : o.preset === 'empty' ? '[]' : null;
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..500&display=swap" rel="stylesheet">
<script type="importmap">{"imports": {
  "react": "https://esm.sh/react@18.3.1",
  "react/jsx-runtime": "https://esm.sh/react@18.3.1/jsx-runtime",
  "react-dom/client": "https://esm.sh/react-dom@18.3.1/client",
  "captain-transcript": "https://cdn.jsdelivr.net/gh/jawadjalal/transcript@main/dist/index.js",
  "captain-transcript/fixtures": "https://cdn.jsdelivr.net/gh/jawadjalal/transcript@main/dist/fixtures.js"
}}</script>
</head>
<body style="margin:0;height:100vh">
<div id="root" style="height:100%"></div>
<script type="module">
import { createElement as h, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CaptainTranscript } from 'captain-transcript';
import { ${data ? data.split('(')[0] : 'createSim'} } from 'captain-transcript/fixtures';
${data ? `const messages = ${data};
createRoot(document.getElementById('root')).render(h(CaptainTranscript, { messages, theme: '${o.theme === 'auto' ? 'system' : o.theme}', accent: '${o.accent}', width: ${o.width} }));` : `const sim = createSim();
function App() {
  const [messages, set] = useState([]);
  useEffect(() => { const off = sim.subscribe(set); sim.start(); return () => { off(); sim.stop(); }; }, []);
  return h(CaptainTranscript, { messages, theme: '${o.theme === 'auto' ? 'system' : o.theme}', accent: '${o.accent}', width: ${o.width}, onAction: e => sim.act(e) });
}
createRoot(document.getElementById('root')).render(h(App));`}
</script>
</body>
</html>
`;
}

function App() {
  const [preset, setPreset] = useState(PRESETS[q.get('preset')] ? q.get('preset') : q.get('block') ? 'block' : 'live');
  const [blk, setBlk] = useState(BLOCK_TYPES.includes(q.get('block')) ? q.get('block') : 'plan');
  const [st, setSt] = useState(BLOCK_STATES.includes(q.get('state')) ? q.get('state') : 'waiting');
  const [theme, setTheme] = useState(q.get('theme') || 'light');
  const [accent, setAccent] = useState(q.get('accent') ? '#' + q.get('accent') : ACCENTS[0]);
  const [width, setWidth] = useState(+(q.get('width') || 760));
  const [kind, setKind] = useState('react');
  const [run, setRun] = useState(0);
  const [msgs, setMsgs] = useState([]);
  const [copied, setCopied] = useState(false);
  const [rows, setRows] = useState(0);
  const sim = useRef(null), tx = useRef(null), comp = useRef(null);
  const fps = useFps();
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  useEffect(() => { document.documentElement.dataset.theme = theme === 'auto' ? (dark ? 'dark' : 'light') : theme; }, [theme]);

  useEffect(() => {
    if (sim.current) { sim.current.stop(); sim.current = null; }
    if (preset === 'live') { const s = createSim({ auto: true }); sim.current = s; const off = s.subscribe(setMsgs); s.start(); return () => { off(); s.stop(); }; }
    setMsgs(preset === 'block' ? fixture(blk, st) : preset === 'gallery' ? gallery() : preset === 'big' ? bigThread(10000) : []);
  }, [preset, blk, st, run]);
  useEffect(() => { const id = setInterval(() => setRows(document.querySelectorAll('#tx .ct-row').length), 500); return () => clearInterval(id); }, []);

  // the real composer, from github.com/jawadjalal/composer, sits under the transcript
  useEffect(() => {
    let c, tries = 0;
    const mount = () => {
      if (!window.ComposerKit) { if (tries++ < 50) setTimeout(mount, 100); return; }
      c = window.ComposerKit.create('#composer', { look: { theme, accent, placeholder: 'Ask the Captain', glass: 0 }, captain: { size: 12, autonomy: 'risk', budget: 20 } });
      comp.current = c;
      c.on('submit', p => {
        const text = (p && p.text || '').trim(); if (!text) return;
        const id = 'u' + Date.now().toString(36);
        setMsgs(m => [...m, { id, role: 'you', text }, { id: id + 'c', role: 'captain', state: 'done', ms: 1200, blocks: [{ id: id + 't', type: 'text', text: 'This playground runs a scripted Captain, so nothing reads that. Pick **Live run** to watch the whole passkeys run again.' }] }]);
        c.finish && c.finish(); c.clear && c.clear();
      });
    };
    mount();
    return () => { if (c && c.el) c.el.remove(); comp.current = null; };
  }, []);
  useEffect(() => { const c = comp.current; if (c) { c.setTheme(theme); c.look && c.look({ accent }); } }, [theme, accent]);

  const onAction = e => { if (sim.current) sim.current.act(e); };
  const o = { preset, block: blk, state: st, theme, accent, width };
  const code = exportCode(o, kind);
  return h(Fragment, null,
    h('div', { className: 'grid' },
      h('div', null,
        h('div', { className: 'win' },
          h('div', { id: 'tx' }, h(CaptainTranscript, { ref: tx, messages: msgs, theme: theme === 'auto' ? 'system' : theme, accent, width, onAction })),
          h('div', { className: 'dock' }, h('div', { id: 'composer' }))),
        h('div', { className: 'stats' },
          h('span', null, h('b', null, msgs.length.toLocaleString('en')), ' messages'),
          h('span', null, h('b', null, rows), ' in the DOM'),
          h('span', null, h('b', null, fps), ' fps'),
          h('span', null, 'React ', h('b', null, '18.3'), ', no other dependencies'))),
      h('aside', { className: 'panel' },
        h('div', { className: 'row' }, h('span', null, 'Data'), h(Words, { value: preset, options: PRESETS, onChange: p => { setPreset(p); setRun(r => r + 1); } })),
        h('div', { className: 'row' }, h('span', null, 'Block'), h(Words, { value: preset === 'block' ? blk : null, options: Object.fromEntries(BLOCK_TYPES.map(t => [t, t[0].toUpperCase() + t.slice(1)])), onChange: b => { setBlk(b); setPreset('block'); } })),
        h('div', { className: 'row' }, h('span', null, 'State'), h(Words, { value: preset === 'block' ? st : null, options: STATE_WORDS, onChange: s => { setSt(s); setPreset('block'); } })),
        h('div', { className: 'row' }, h('span', null, 'Theme'), h(Seg, { value: theme, options: { light: 'Light', dark: 'Dark', auto: 'Auto' }, onChange: setTheme })),
        h('div', { className: 'row' }, h('span', null, 'Column'), h(Seg, { value: String(width), options: { 640: '640', 760: '760', 900: '900' }, onChange: v => setWidth(+v) })),
        h('div', { className: 'row' }, h('span', null, 'Accent'), h('div', { className: 'sw' }, ACCENTS.map(c => h('button', { key: c, style: { background: c }, 'aria-pressed': accent === c, 'aria-label': c, onClick: () => setAccent(c) })))),
        h('div', { className: 'row' }, h('span', null, 'Again'), h(Words, { value: null, options: { run: preset === 'live' ? 'Replay the run' : 'Reset', latest: 'Jump to latest' }, onChange: k => k === 'run' ? setRun(r => r + 1) : tx.current && tx.current.scrollToEnd() })),
        h('div', { className: 'out' },
          h('div', { className: 'out-h' }, h(Seg, { value: kind, options: { react: 'React', html: 'HTML' }, onChange: setKind }), h('button', { className: 'cp', onClick: () => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1200); } }, copied ? 'Copied' : 'Copy code')),
          h('pre', { className: 'code' }, code)))));
}
createRoot(document.getElementById('app')).render(h(App));
