/*! captain-transcript 0.1.0 · MIT · https://github.com/jawadjalal/transcript
   A chat transcript for coding with a Captain: one agent that plans the work and runs swarms of agents.
   Its turns are drawn, not just written: plans you can edit, live swarms, diffs, terminals, previews,
   tests, timelines, conflicts, choices, costs and diagrams. One file, React only. CSS and icons are inside. */
import { createElement as h, Fragment, memo, useState, useEffect, useLayoutEffect, useRef, useMemo, useCallback, forwardRef, useImperativeHandle, createContext, useContext } from 'react';

const DOM = typeof document !== 'undefined';
const useLE = DOM ? useLayoutEffect : useEffect;
const still = () => DOM && matchMedia('(prefers-reduced-motion: reduce)').matches;
const Ctx = createContext(null);

/* ---------- one clock for every live number and motion ---------- */
const subs = new Set();
let raf = 0;
function loop(t) { subs.forEach(f => f(t)); raf = subs.size ? requestAnimationFrame(loop) : 0; }
function onTick(f) { subs.add(f); if (!raf && DOM) raf = requestAnimationFrame(loop); return () => { subs.delete(f); }; }

/* ---------- square-pixel glyphs: '#' solid, '+' 50% dither (shared with composer and the sidebar) ---------- */
const P = s => s.split('/');
const pc = new Map();
function paths(rows, ph) {
  const k = rows.join() + ph;
  if (pc.has(k)) return pc.get(k);
  let s = '', d = '';
  rows.forEach((r, y) => {
    let run = -1;
    for (let x = 0; x <= r.length; x++) {
      const c = r[x];
      if (c === '#') { if (run < 0) run = x; } else if (run >= 0) { s += `M${run} ${y}h${x - run}v1h${run - x}z`; run = -1; }
      if (c === '+' && (x + y + ph) % 2 === 0) d += `M${x} ${y}h1v1h-1z`;
    }
  });
  pc.set(k, [s, d]);
  return [s, d];
}
const E = '..............';
const I = {
  copy: P(`${E}/....########../....########../....##....##../.#######..##../.#######..##../.##...##..##../.##...######../.##...######../.##...##....../.##...##....../.#######....../.#######....../${E}`),
  link: P(`${E}/....##...##.../....##...##.../.############./.############./...##...##..../...##...##..../...##...##..../.############./.############./..##...##...../..##...##...../${E}/${E}`),
  chev: P(`${E}/${E}/${E}/${E}/...##....##.../....##..##..../.....####...../......##....../${E}/${E}/${E}/${E}/${E}/${E}`),
  check: P(`${E}/${E}/${E}/...........##./..........###./.........###../.##.....###.../.###...###..../..###.###...../...#####....../....###......./.....#......../${E}/${E}`),
  x: P(`${E}/${E}/${E}/...##....##.../...###..###.../....######..../.....####...../.....####...../....######..../...###..###.../...##....##.../${E}/${E}/${E}`),
  grip: P(`${E}/${E}/....##..##..../....##..##..../${E}/${E}/....##..##..../....##..##..../${E}/${E}/....##..##..../....##..##..../${E}/${E}`),
  plus: P(`${E}/${E}/......##....../......##....../......##....../......##....../..##########../..##########../......##....../......##....../......##....../......##....../${E}/${E}`),
  down: P(`${E}/......##....../......##....../......##....../......##....../......##....../..##..##..##../...##.##.##.../....######..../.....####...../......##....../${E}/${E}/${E}`),
  file: P(`${E}/..#######...../..##...###..../..##....###.../..##.....##.../..##.....##.../..##.....##.../..##.....##.../..##.....##.../..##.....##.../..#########.../..#########.../${E}/${E}`),
  dir: P(`${E}/${E}/.#####......../.##..######.../.##.......###./.############./.##........##./.##........##./.##........##./.##........##./.############./${E}/${E}/${E}`),
  term: P(`${E}/${E}/.##.........../..##........../...##........./....##......../...##........./..##........../.##....######./.......######./${E}/${E}/${E}/${E}`),
  warn: P(`${E}/......##....../......##....../.....####...../....##..##..../....##..##..../...###..###.../...###..###.../..##########../..####..####../.############./.############./${E}/${E}`),
  play: P(`${E}/${E}/...##........./...####......./...######...../...########.../...#########../...#########../...########.../...######...../...####......./...##........./${E}/${E}`),
  drag: P(`${E}/${E}/${E}/${E}/..##......##../.##........##./##..........##/##..........##/.##........##./..##......##../${E}/${E}/${E}/${E}`),
};
/* agent marks, the same silhouettes and colours as composer and the sidebar */
const M16 = '................';
const MK = {
  eye: P(`${M16}/${M16}/${M16}/......####....../...##########.../..####....####../.####..##..####./####..####..####/####..####..####/.####..##..####./..####....####../...++++++++++.../......++++....../${M16}/${M16}/${M16}`),
  nib: P(`${M16}/.......##......./......####....../.....######...../....########..../....###..###..../...####..####.../...#####.####.../...####.#####.../....###.####..../....###.###...../.....++++++...../.....++++++...../.....++++++...../${M16}/${M16}`),
  flask: P(`${M16}/.....######...../......####....../......####....../......####....../.....######...../....###..###..../...###....###.../..###......###../..##++++++++##../.###++++++++###./.##++++++++++##./.##############./${M16}/${M16}/${M16}`),
  bolt: P(`${M16}/.........####.../........####..../.......####...../......####....../.....####......./....##########../...##########.../........####..../.......####...../......++++....../.....+++......../....++........../${M16}/${M16}/${M16}`),
  lens: P(`${M16}/....######....../...########...../..###++++###..../..##++++++##..../..##++++++##..../..##++++++##..../..###++++###..../...########...../....#######...../.........###..../..........###.../...........###../............##../${M16}/${M16}`),
  shield: P(`${M16}/..############../..##++++++####../..##++++++####../..##++++++####../..##++++++####../..###+++++####../...##+++++###.../...###++++###.../....##++++##..../.....##++##...../......####....../.......##......./${M16}/${M16}/${M16}`),
  leaf: P(`${M16}/............##../.........#####../......########../....##########../...###++######../..###++#######../..##++#######.../..##+#######..../..#.######....../.#..####......../#.............../${M16}/${M16}/${M16}/${M16}`),
  cube: P(`${M16}/${M16}/.......++......./.....++++++...../...++++++++++.../..++++++++++++../..##++++++++##../..####++++####../..######.######./..######.######./..######.######./..######.######./...#####.#####../.....###.###..../${M16}/${M16}`),
  captain: P(`.......##......./.......##......./..#....##....#../...#...##...#.../....#.####.#..../.....######...../....###++###..../#######++#######/#######++#######/....###++###..../.....######...../....#.####.#..../...#...##...#.../..#....##....#../.......##......./.......##.......`),
};
const NAMES = ['eye', 'nib', 'flask', 'bolt', 'lens', 'shield', 'leaf', 'cube'];
const HUES = ['#2E5BFF', '#C98A0B', '#1E8A4C', '#0E7C86', '#6B4BD6', '#A63A9C'];
export const TYPES = {
  review: ['Review', 'eye', '#2E5BFF'], tests: ['Tests', 'flask', '#1E8A4C'], build: ['Build', 'cube', '#0E7C86'],
  research: ['Research', 'lens', '#6B4BD6'], security: ['Security', 'shield', '#A63A9C'], docs: ['Docs', 'leaf', '#8A6A12'],
  design: ['Design', 'nib', '#C2410C'], ship: ['Ship', 'bolt', '#C98A0B'],
};
const hash = s => { let n = 0; for (const c of String(s)) n = (n * 31 + c.charCodeAt(0)) >>> 0; return n; };
const typeOf = t => TYPES[t] || [String(t), NAMES[hash(t) % 8], HUES[hash(t) % 6]];
const hue = t => typeOf(t)[2];

function Ic({ i, s = 14 }) {
  const r = I[i], [a, b] = paths(r, 0);
  return h('svg', { className: 'ct-i', width: s, height: s, viewBox: `0 0 ${r[0].length} ${r.length}`, shapeRendering: 'crispEdges', 'aria-hidden': true }, h('path', { d: a }), b && h('path', { d: b, opacity: .5 }));
}
const Mark = memo(function Mark({ type, work, s = 16, ink }) {
  const cap = type === 'captain', t = cap ? [0, 'captain'] : typeOf(type), r = MK[t[1]], [a, d0] = paths(r, 0), d1 = paths(r, 1)[1];
  return h('svg', { className: 'ct-mk' + (work ? ' work' : ''), width: s, height: s, viewBox: '0 0 16 16', shapeRendering: 'crispEdges', style: cap || ink ? null : { color: t[2] }, 'aria-hidden': true },
    h('path', { d: a }), h('path', { className: 'p0', d: d0 }), h('path', { className: 'p1', d: d1 }));
});

/* ---------- the Captain's states: twelve pixels of motion each, a pure function of time ---------- */
export const STATES = { thinking: 'Thinking', planning: 'Planning', delegating: 'Handing out', working: 'Agents working', waiting: 'Needs you', reviewing: 'Reviewing', done: 'Done' };
export const BLOCKS = ['text', 'thinking', 'plan', 'swarm', 'diff', 'files', 'terminal', 'preview', 'tests', 'timeline', 'conflict', 'choice', 'cost', 'diagram'];
function cells(s, t) {
  const c = [], sq = (x, y, w = 2, hh = 2) => { for (let i = 0; i < w; i++) for (let j = 0; j < hh; j++) c.push(x + i, y + j); };
  if (s === 'thinking') [1, 5, 9].forEach((y, i) => sq(1, y, 3 + Math.round(7 * (.5 + .5 * Math.sin(t / 300 + i * 2.1))), 2));
  else if (s === 'planning') { const k = (t % 2400) / 2400; [1, 5, 9].forEach((y, i) => { sq(0, y); sq(4, y, Math.round(8 * Math.min(1, Math.max(0, k * 1.7 - i * .3))), 2); }); }
  else if (s === 'delegating') { sq(5, 5); const d = Math.round(5 * ((t % 900) / 900)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, y]) => sq(5 + x * d, 5 + y * d)); }
  else if (s === 'working') { const k = Math.floor((t % 2400) / 600); [[0, 0], [10, 0], [10, 10], [0, 10]].forEach(([x, y], i) => { if (i <= k) sq(x, y); }); sq(5, 5); }
  else if (s === 'reviewing') { for (let x = 1; x <= 10; x++) c.push(x, 0, x, 11); for (let y = 1; y <= 10; y++) c.push(1, y, 10, y); sq(3, 2 + Math.floor((t % 1600) / 200), 6, 1); }
  else if (s === 'done') { [[0, 6], [1, 7], [2, 8], [3, 9], [4, 8], [5, 7], [6, 6], [7, 5], [8, 4], [9, 3], [10, 2]].slice(0, Math.ceil(t / 30)).forEach(([x, y]) => sq(x, y)); }
  else if (s === 'waiting') { for (let x = 1; x <= 10; x++) c.push(x, 1, x, 8); for (let y = 2; y <= 7; y++) c.push(0, y, 11, y); c.push(2, 9, 3, 9, 2, 10); const k = Math.floor(t / 400) % 4; [3, 5, 7].forEach((x, i) => { if (i < k) sq(x, 4, 2, 2); }); }
  else sq(5, 5);
  let d = '';
  for (let i = 0; i < c.length; i += 2) if (c[i] >= 0 && c[i + 1] >= 0 && c[i] < 12 && c[i + 1] < 12) d += `M${c[i]} ${c[i + 1]}h1v1h-1z`;
  return d;
}
function StateGlyph({ s }) {
  const ref = useRef(null);
  useLE(() => {
    const el = ref.current, t0 = performance.now();
    let last = '', n = 0;
    const paint = now => { const d = cells(s, still() ? (s === 'done' ? 1e4 : 0) : Math.floor((now - t0) / 100) * 100); if (d !== last) el.setAttribute('d', last = d); };
    paint(t0);
    if (still()) return;
    return onTick(now => { if (s === 'done' && ++n > 30) return; paint(now); });
  }, [s]);
  return h('svg', { className: 'ct-sg', 'data-s': s, width: 12, height: 12, viewBox: '0 0 12 12', shapeRendering: 'crispEdges', 'aria-hidden': true }, h('path', { ref }));
}

/* ---------- helpers ---------- */
const money = v => '$' + (v || 0).toFixed(2);
const dur = ms => { const s = Math.max(0, Math.floor(ms / 1e3)), m = Math.floor(s / 60); return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : m ? `${m}m ${s % 60}s` : `${s}s`; };
const clock = ms => { const s = Math.max(0, Math.floor(ms / 1e3)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const plural = (n, w) => `${n.toLocaleString('en')} ${w}${n === 1 ? '' : 's'}`;
const cx = (...a) => a.filter(Boolean).join(' ');
/* a number that counts itself every second, without re-rendering React */
function Since({ at, fmt = dur, pre = '' }) {
  const ref = useRef(null);
  useLE(() => {
    let last = '';
    const paint = () => { const v = pre + fmt(Date.now() - at); if (v !== last && ref.current) ref.current.textContent = last = v; };
    paint();
    return onTick(paint);
  }, [at]);
  return h('span', { ref, className: 'ct-num' });
}
/* seeded noise, so ghosts and fixtures are the same on every load */
const rnd = seed => { let s = hash(seed) || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

/* ---------- inline text: **bold**, `code`, #123 and [links](url); new words fade in while streaming ---------- */
const INL = /(\*\*[^*]+\*\*|`[^`]+`|#\d+\b|\[[^\]]+\]\([^)]+\))/g;
function inline(text, from, out, seen) {
  text.split(INL).forEach((part, i) => {
    if (!part) return;
    const k = out.length, fresh = seen != null && out.w++ >= seen;
    const cls = fresh ? 'ct-nw' : undefined;
    if (i % 2) {
      if (part[0] === '*') out.push(h('b', { key: k, className: cls }, part.slice(2, -2)));
      else if (part[0] === '`') out.push(h('code', { key: k, className: cls }, part.slice(1, -1)));
      else if (part[0] === '#') out.push(h('span', { key: k, className: cx('ct-ref', cls) }, part));
      else { const m = /\[([^\]]+)\]\(([^)]+)\)/.exec(part); out.push(h('a', { key: k, className: cls, href: m[2], target: '_blank', rel: 'noreferrer' }, m[1])); }
      return;
    }
    if (seen == null) { out.push(part); return; }
    part.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { out.push(w); return; } out.push(out.w++ >= seen ? h('span', { key: out.length, className: 'ct-nw' }, w) : w); });
  });
}
function Prose({ text, streaming }) {
  const seen = useRef(0), out = [];
  out.w = 0;
  const paras = String(text || '').split(/\n{2,}/);
  const res = paras.map((p, i) => { const o = []; o.w = out.w; inline(p, 0, o, streaming ? seen.current : null); out.w = o.w; return h('p', { key: i }, o); });
  useEffect(() => { seen.current = streaming ? out.w : 0; });
  return h(Fragment, null, res, streaming && h('span', { className: 'ct-caret', 'aria-hidden': true }));
}

/* ---------- code: a small tokenizer for ts, tsx, js, css, json and shell ---------- */
const KW = 'import|from|export|default|const|let|var|function|return|if|else|await|async|new|class|extends|type|interface|true|false|null|undefined|try|catch|throw|for|of|in|while|switch|case|break|as|void|this|typeof';
const PARTS = [['c', String.raw`\/\/.*|\/\*[^]*?\*\/`], ['s', String.raw`'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|` + '`(?:[^`\\\\]|\\\\.)*`'], ['k', String.raw`\b(?:${KW})\b`], ['n', String.raw`#[0-9a-fA-F]{3,8}\b|\b\d[\d_.]*(?:px|ms|s|%)?\b`], ['t', String.raw`<\/?[A-Za-z][\w.]*|\/?>`], ['f', String.raw`[A-Za-z_$][\w$]*(?=\()`], ['p', String.raw`[\w-]+(?=\??:\s)`]];
const RX = {};
function rx(lang) {
  if (RX[lang]) return RX[lang];
  const use = PARTS.filter(([c]) => !(lang === 'sh' && (c === 'p' || c === 't' || c === 'c')) && !(lang === 'css' && (c === 'k' || c === 't')) && !(lang === 'json' && (c === 'k' || c === 't' || c === 'f')));
  if (lang === 'sh') use.unshift(['c', String.raw`(?:^|\s)#.*`], ['p', String.raw`\s--?[\w-]+`]);
  return RX[lang] = [new RegExp(use.map(([, r]) => `(${r})`).join('|'), 'g'), use.map(([c]) => c)];
}
const hlc = new Map();
function hl(code, lang) {
  const key = lang + '\u0000' + code;
  if (hlc.has(key)) return hlc.get(key);
  const [re, cls] = rx(lang), out = [];
  let last = 0, m;
  re.lastIndex = 0;
  while ((m = re.exec(code))) {
    if (!m[0].length) { re.lastIndex++; continue; }
    let g = 1; while (m[g] === undefined) g++;
    if (m.index > last) out.push([0, code.slice(last, m.index)]);
    out.push([cls[g - 1], m[0]]);
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push([0, code.slice(last)]);
  if (hlc.size > 4000) hlc.clear();
  hlc.set(key, out);
  return out;
}
const langOf = p => { const e = String(p || '').split('.').pop(); return { ts: 'ts', tsx: 'tsx', js: 'ts', jsx: 'tsx', mjs: 'ts', css: 'css', json: 'json', sh: 'sh' }[e] || 'ts'; };
const Code = memo(function Code({ text, lang }) {
  return h(Fragment, null, hl(text, lang).map(([c, s], i) => c ? h('span', { key: i, className: 'k' + c }, s) : s));
});

/* ---------- ghosts: what a block looks like while the Captain is still thinking about it ---------- */
const GH = {
  text: [[92], [100], [64]],
  thinking: [[70], [86]],
  plan: [[44, 'h'], [72], [58], [80], [40]],
  swarm: [[30, 'h'], ['cells', 9], ['cells', 6], ['cells', 12]],
  diff: [[38, 'h'], ['code', 9]],
  files: [[30, 'h'], [46], [52], [38], [44]],
  terminal: [['code', 5]],
  preview: [['win']],
  tests: [[24, 'big'], ['cells', 40]],
  timeline: [['bars', 4]],
  conflict: [['two']],
  choice: [[54, 'h'], [70], [62], [66]],
  cost: [[20, 'big'], [100, 'bar']],
  diagram: [['nodes']],
};
function Ghost({ type, id }) {
  const r = rnd(id + type), rows = GH[type] || GH.text;
  return h('div', { className: 'ct-gh', 'aria-hidden': true }, rows.map((row, i) => {
    const [a, b] = row;
    if (a === 'cells') return h('div', { key: i, className: 'ct-gcells' }, Array.from({ length: b }, (_, j) => h('i', { key: j, style: { animationDelay: j * 40 + 'ms' } })));
    if (a === 'code') return h('div', { key: i, className: 'ct-gcode' }, Array.from({ length: b }, (_, j) => h('i', { key: j, style: { width: 20 + r() * 60 + '%', marginLeft: (j % 3 ? 16 : 0) + 'px' } })));
    if (a === 'bars') return h('div', { key: i, className: 'ct-gbars' }, Array.from({ length: b }, (_, j) => h('i', { key: j, style: { marginLeft: r() * 40 + '%', width: 20 + r() * 40 + '%' } })));
    if (a === 'win') return h('div', { key: i, className: 'ct-gwin' }, h('i'), h('b'), h('b'), h('b'));
    if (a === 'two') return h('div', { key: i, className: 'ct-gtwo' }, h('div', { className: 'ct-gcode' }, [50, 70, 40].map((w, j) => h('i', { key: j, style: { width: w + '%' } }))), h('div', { className: 'ct-gcode' }, [60, 40, 66].map((w, j) => h('i', { key: j, style: { width: w + '%' } }))));
    if (a === 'nodes') return h('div', { key: i, className: 'ct-gnodes' }, h('i'), h('i'), h('i'), h('i'));
    return h('i', { key: i, className: cx('ct-gl', b && 'g' + b), style: { width: a + '%' } });
  }));
}

/* ---------- buttons ---------- */
const Btn = ({ kind, onClick, children, k, tip, disabled }) => h('button', { className: cx('ct-b', kind && 'ct-b-' + kind), onClick, 'data-tip': tip, disabled, type: 'button' }, k && h('kbd', null, k), children);

/* ---------- blocks ---------- */
function TextBlock({ b }) { return h('div', { className: 'ct-prose' }, h(Prose, { text: b.text, streaming: b.streaming })); }

function ThinkingBlock({ b, st, turn }) {
  const [open, setOpen] = useState(false);
  const live = st !== 'done';
  const tail = useRef(null);
  useLE(() => { if (live && tail.current) tail.current.scrollTop = tail.current.scrollHeight; });
  if (live) return h('div', { className: 'ct-think live' },
    turn !== 'thinking' && h('div', { className: 'ct-think-h' }, h(StateGlyph, { s: 'thinking' }), h('span', null, 'Thinking'), b.since && h(Since, { at: b.since })),
    h('div', { className: 'ct-think-t', ref: tail }, h(Prose, { text: b.text, streaming: true })));
  return h('div', { className: 'ct-think' },
    h('button', { className: 'ct-think-h', onClick: () => setOpen(!open), 'aria-expanded': open, type: 'button' }, h('span', null, `Thought for ${dur(b.ms || 0)}`), h('span', { className: cx('ct-chev', open && 'open') }, h(Ic, { i: 'chev', s: 12 }))),
    open && h('div', { className: 'ct-think-t open' }, h(Prose, { text: b.text })));
}

/* the plan: drag steps to reorder, click a title to edit it, then approve */
function PlanBlock({ b, st, act }) {
  const [steps, setSteps] = useState(b.steps || []);
  const [edit, setEdit] = useState(null);
  const [drag, setDrag] = useState(null);
  useEffect(() => { setSteps(b.steps || []); }, [b.steps]);
  const live = st === 'waiting';
  const rows = useRef([]);
  const start = (e, i) => {
    if (!live) return;
    e.preventDefault();
    const y0 = e.clientY, hs = rows.current.map(r => r ? r.getBoundingClientRect() : { top: 0, height: 36 });
    let to = i;
    const move = ev => {
      const dy = ev.clientY - y0, mid = hs[i].top + hs[i].height / 2 + dy;
      to = hs.reduce((n, r, j) => n + (j !== i && r.top + r.height / 2 < mid ? 1 : 0), 0);
      setDrag({ i, dy, to });
    };
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      setDrag(null);
      if (to !== i) setSteps(s => { const n = s.slice(), [x] = n.splice(i, 1); n.splice(to, 0, x); act('reorder', n); return n; });
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  };
  const shift = j => {
    if (!drag || j === drag.i) return 0;
    const hgt = rows.current[drag.i] ? rows.current[drag.i].offsetHeight : 40;
    if (drag.to > drag.i && j > drag.i && j <= drag.to) return -hgt;
    if (drag.to < drag.i && j < drag.i && j >= drag.to) return hgt;
    return 0;
  };
  const agents = steps.reduce((n, s) => n + (s.agents || 1), 0);
  return h('div', { className: cx('ct-plan', live && 'live', drag && 'dragging') },
    h('div', { className: 'ct-plan-l' }, steps.map((s, i) => h('div', {
      key: s.id, ref: el => { rows.current[i] = el; }, className: cx('ct-step', drag && drag.i === i && 'lift'),
      style: { transform: drag ? (drag.i === i ? `translateY(${drag.dy}px)` : `translateY(${shift(i)}px)`) : null, '--d': i * 70 + 'ms' },
    },
      live ? h('span', { className: 'ct-grip', onPointerDown: e => start(e, i), 'data-tip': 'Drag to reorder' }, h(Ic, { i: 'grip' })) : h('span', { className: 'ct-tick' }, st === 'done' ? h(Ic, { i: 'check' }) : h('i')),
      edit === s.id
        ? h('input', { className: 'ct-step-in', autoFocus: true, defaultValue: s.title, onBlur: e => { const v = e.target.value.trim(); setEdit(null); if (v && v !== s.title) setSteps(x => { const n = x.map(y => y.id === s.id ? { ...y, title: v } : y); act('edit', n); return n; }); }, onKeyDown: e => { if (e.key === 'Enter') e.target.blur(); if (e.key === 'Escape') setEdit(null); } })
        : h('span', { className: 'ct-step-t', onClick: () => live && setEdit(s.id) }, s.title),
      h('span', { className: 'ct-step-a' }, h(Mark, { type: s.type, s: 16 }), h('span', { className: 'ct-x' }, (s.agents || 1) > 1 ? '×' + s.agents : '')),
      live && h('button', { className: 'ct-step-rm', onClick: () => setSteps(x => { const n = x.filter(y => y.id !== s.id); act('edit', n); return n; }), 'data-tip': 'Remove step', type: 'button' }, h(Ic, { i: 'x', s: 12 }))))),
    live && h('div', { className: 'ct-acts' },
      h(Btn, { kind: 'ink', onClick: () => act('approve', steps), k: '↵' }, `Approve and start ${plural(agents, 'agent')}`),
      h(Btn, { onClick: () => { const id = 's' + Date.now().toString(36); setSteps(x => [...x, { id, title: 'New step', type: 'build', agents: 1 }]); setEdit(id); } }, h(Ic, { i: 'plus', s: 12 }), 'Add step')));
}

/* the swarm: one cell per agent, grouped by the task it is on */
const ASTATE = { queued: 'Queued', working: 'Working', needs: 'Needs you', failed: 'Failed, retrying', done: 'Done' };
function SwarmBlock({ b, st, act }) {
  const [pick, setPick] = useState(null);
  const lanes = b.lanes || [];
  const big = lanes.reduce((n, l) => n + l.agents.length, 0) > 120;
  let k = 0;
  const ask = b.ask;
  return h('div', { className: cx('ct-swarm', big && 'big', st === 'delegating' && 'fan') },
    lanes.map(l => {
      const sel = pick && l.agents.find(a => a.id === pick);
      return h('div', { key: l.id, className: 'ct-lane' },
        h('div', { className: 'ct-lane-t' }, l.title),
        h('div', { className: 'ct-cells' }, l.agents.map(a => h('button', {
          key: a.id, type: 'button', className: cx('ct-cell', a.state, pick === a.id && 'sel'), style: { '--h': hue(a.type), '--d': (k++ * 45) % 1400 + 'ms' },
          'data-tip': big ? null : `${a.id} · ${ASTATE[a.state] || a.state}`, onClick: () => setPick(pick === a.id ? null : a.id), 'aria-label': `${a.id}, ${ASTATE[a.state] || a.state}`,
        }, !big && h(Mark, { type: a.type, s: 16, work: a.state === 'working', ink: a.state === 'done' || a.state === 'needs' })))),
        sel && h('div', { className: 'ct-agent-line' }, h(Mark, { type: sel.type, s: 14 }), h('b', null, sel.id), h('span', null, sel.step || ASTATE[sel.state]), sel.ms != null && h('span', { className: 'ct-dim' }, clock(sel.ms))));
    }),
    ask && st === 'waiting' && h('div', { className: 'ct-ask' },
      h('div', { className: 'ct-ask-q' }, h(Mark, { type: ask.from.type, s: 14 }), h('b', null, ask.from.id), h('span', null, ask.text)),
      h('div', { className: 'ct-acts' }, ask.options.map((o, i) => h(Btn, { key: o, kind: i ? null : 'ink', k: String(i + 1), onClick: () => act('answer', o) }, o)))));
}
function swarmMeta(b) {
  let n = 0; const c = {};
  for (const l of b.lanes || []) for (const a of l.agents) { n++; c[a.state] = (c[a.state] || 0) + 1; }
  return h(Fragment, null, plural(n, 'agent'), c.working ? ` · ${c.working} working` : '', c.done ? ` · ${c.done} done` : '', c.failed ? ` · ${c.failed} retrying` : '', c.needs ? h('span', { className: 'ct-acc' }, ` · ${c.needs} needs you`) : '');
}

/* files that changed, as a tree with counts */
function tree(files) {
  const root = { kids: new Map(), files: [] };
  files.forEach((f, i) => { const parts = f.path.split('/'), name = parts.pop(); let n = root; for (const p of parts) { if (!n.kids.has(p)) n.kids.set(p, { kids: new Map(), files: [] }); n = n.kids.get(p); } n.files.push({ ...f, name, i }); });
  const rows = [];
  const walk = (n, depth, prefix) => {
    for (const [name, kid] of n.kids) {
      let label = name, k = kid;
      while (!k.files.length && k.kids.size === 1) { const [[n2, k2]] = k.kids; label += '/' + n2; k = k2; }
      rows.push({ dir: true, name: label, depth }); walk(k, depth + 1);
    }
    for (const f of n.files) rows.push({ ...f, depth });
  };
  walk(root, 0);
  return rows;
}
function Tree({ files, sel, onSel, by }) {
  const rows = useMemo(() => tree(files), [files]);
  return h('div', { className: 'ct-tree', role: 'tree' }, rows.map((r, j) => r.dir
    ? h('div', { key: 'd' + j, className: 'ct-tr dir', style: { paddingLeft: 8 + r.depth * 16 } }, h(Ic, { i: 'dir', s: 12 }), h('span', null, r.name))
    : h('button', { key: r.path, type: 'button', className: cx('ct-tr', sel === r.i && 'sel'), style: { paddingLeft: 8 + r.depth * 16 }, onClick: () => onSel && onSel(r.i) },
      by && r.by ? h(Mark, { type: r.by.type, s: 12 }) : h(Ic, { i: 'file', s: 12 }), h('span', { className: 'n' }, r.name),
      h('span', { className: 'ct-pm' }, r.add ? h('i', { className: 'a' }, '+' + r.add) : null, r.del ? h('i', { className: 'd' }, '−' + r.del) : null))));
}
function FilesBlock({ b, st }) { return h('div', { className: 'ct-well ct-files' }, h(Tree, { files: b.files || [], by: st === 'delegating' })); }

function Hunk({ hk, lang, note }) {
  let o = hk.at ? hk.at[0] : 1, n = hk.at ? hk.at[1] : 1;
  return h(Fragment, null,
    hk.skip ? h('div', { className: 'ct-skip' }, h(Ic, { i: 'drag', s: 12 }), `${hk.skip} unchanged lines`) : null,
    hk.lines.map(([s, t], i) => {
      const on = s === '-' ? o++ : s === '+' ? '' : o++, nn = s === '-' ? '' : n++;
      return h(Fragment, { key: i },
        h('div', { className: cx('ct-ln', s === '+' && 'add', s === '-' && 'del') }, h('span', { className: 'o' }, on), h('span', { className: 'o' }, nn), h('span', { className: 'sg' }, s === ' ' ? '' : s === '-' ? '−' : s), h('code', null, h(Code, { text: t, lang }))),
        note && note.line === i && h('div', { className: 'ct-note' }, h(Mark, { type: note.by.type, s: 14 }), h('b', null, note.by.id), h('span', null, note.text)));
    }));
}
function DiffBlock({ b, st, act }) {
  const files = b.files || [];
  const [sel, setSel] = useState(0);
  const [all, setAll] = useState(false);
  const f = files[Math.min(sel, files.length - 1)];
  if (!f) return null;
  const lang = langOf(f.path);
  const total = f.hunks.reduce((n, x) => n + x.lines.length, 0);
  const cap = all ? 1e9 : 28;
  let left = cap;
  const hunks = f.hunks.map(x => { const take = Math.max(0, Math.min(x.lines.length, left)); left -= take; return take < x.lines.length ? { ...x, lines: x.lines.slice(0, take) } : x; }).filter(x => x.lines.length);
  return h(Fragment, null,
    h('div', { className: cx('ct-diff', files.length > 1 && 'two') },
      files.length > 1 && h(Tree, { files, sel, onSel: setSel, by: st === 'delegating' }),
      h('div', { className: 'ct-code' },
        h('div', { className: 'ct-code-h' }, h('span', null, f.path), h('span', { className: 'ct-pm' }, f.add ? h('i', { className: 'a' }, '+' + f.add) : null, f.del ? h('i', { className: 'd' }, '−' + f.del) : null)),
        h('div', { className: 'ct-code-b' }, hunks.map((x, i) => h(Hunk, { key: i, hk: x, lang, note: st === 'reviewing' && i === 0 ? b.note : null }))),
        total > 28 && h('button', { className: 'ct-more', onClick: () => setAll(!all), type: 'button' }, all ? 'Show less' : `Show all ${total} lines`))),
    st === 'waiting' && h('div', { className: 'ct-acts' }, h(Btn, { kind: 'ink', k: '↵', onClick: () => act('accept') }, 'Accept changes'), h(Btn, { onClick: () => act('changes') }, 'Ask for changes')));
}

function TerminalBlock({ b, st, act }) {
  const [open, setOpen] = useState(false);
  const lines = b.lines || [];
  const run = st !== 'done' && st !== 'waiting' && b.exit == null;
  const show = open ? lines : lines.slice(-5);
  return h(Fragment, null,
    h('div', { className: 'ct-term' },
      h('div', { className: 'ct-term-c' }, h('span', { className: 'ct-pr' }, '$'), h('code', null, h(Code, { text: b.cmd || '', lang: 'sh' }))),
      lines.length > 5 && h('button', { className: 'ct-term-more', onClick: () => setOpen(!open), type: 'button' }, open ? 'Fewer lines' : `${lines.length - 5} earlier lines`),
      st !== 'waiting' && h('pre', { className: 'ct-term-o' }, show.map((l, i) => h('div', { key: i, className: /error|fail|✗/i.test(l) ? 'e' : /✓|pass|ok\b|ready/i.test(l) ? 'g' : null }, l || ' ')), run && h('span', { className: 'ct-caret t' })),
      h('div', { className: 'ct-term-f' }, run ? h(Fragment, null, h('span', null, 'Running'), b.since && h(Since, { at: b.since })) : st === 'waiting' ? h('span', null, 'Not run yet') : h(Fragment, null, h('span', { className: b.exit ? 'e' : 'g' }, b.exit ? `exit ${b.exit}` : 'exit 0'), b.ms != null && h('span', null, dur(b.ms))))),
    st === 'waiting' && h('div', { className: 'ct-acts' }, h(Btn, { kind: 'ink', k: '↵', onClick: () => act('run') }, 'Run it'), h(Btn, { onClick: () => act('always') }, 'Always allow'), h(Btn, { onClick: () => act('deny') }, 'Skip')));
}

/* the running app, with a before and after you can drag between */
function Shot({ v }) { return typeof v === 'string' ? h('img', { src: v, alt: '', draggable: false }) : v; }
function PreviewBlock({ b, st, act }) {
  const [x, setX] = useState(b.split != null ? b.split : .5);
  const box = useRef(null);
  useEffect(() => { if (b.split != null) setX(b.split); }, [b.split]);
  const two = b.before != null && b.after != null;
  const go = e => {
    const r = box.current.getBoundingClientRect();
    const set = ev => setX(Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width)));
    set(e); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {}
    const up = () => { removeEventListener('pointermove', set); removeEventListener('pointerup', up); };
    addEventListener('pointermove', set); addEventListener('pointerup', up);
  };
  const key = e => { if (e.key === 'ArrowLeft') setX(v => Math.max(0, v - .05)); if (e.key === 'ArrowRight') setX(v => Math.min(1, v + .05)); };
  return h(Fragment, null,
    h('div', { className: 'ct-win' },
      h('div', { className: 'ct-win-h' }, h('span', { className: 'ct-url' }, b.url || 'localhost:3000')),
      h('div', { className: 'ct-win-b', ref: box, style: { aspectRatio: b.ratio || '16 / 10' } },
        h('div', { className: 'ct-shot' }, h(Shot, { v: two ? b.before : (b.after != null ? b.after : b.before) })),
        two && h('div', { className: 'ct-shot after', style: { clipPath: `inset(0 0 0 ${x * 100}%)` } }, h(Shot, { v: b.after })),
        two && h('div', { className: 'ct-split', style: { left: x * 100 + '%' }, onPointerDown: go, onKeyDown: key, tabIndex: 0, role: 'slider', 'aria-label': 'Before and after', 'aria-valuenow': Math.round(x * 100) }, h('i', null, h(Ic, { i: 'drag', s: 14 }))),
        two && h('span', { className: 'ct-lab l', style: { opacity: x > .12 ? 1 : 0 } }, 'Before'),
        two && h('span', { className: 'ct-lab r', style: { opacity: x < .88 ? 1 : 0 } }, 'After'))),
    st === 'waiting' && h('div', { className: 'ct-acts' }, h(Btn, { kind: 'ink', k: '↵', onClick: () => act('ship') }, 'Keep the new one'), h(Btn, { onClick: () => act('revert') }, 'Go back')));
}

function TestsBlock({ b, st, act }) {
  const cases = b.cases || '';
  const p = b.passed != null ? b.passed : (cases.match(/p/g) || []).length, f = b.failed != null ? b.failed : (cases.match(/f/g) || []).length, s = b.skipped != null ? b.skipped : (cases.match(/s/g) || []).length;
  const run = st !== 'done' && st !== 'waiting';
  return h(Fragment, null,
    h('div', { className: 'ct-tests' },
      h('div', { className: 'ct-big' }, h('b', null, p.toLocaleString('en')), h('span', null, run ? 'passing so far' : 'passed'), h('span', { className: 'ct-dim' }, [f ? `${f} failed` : '', s ? `${s} skipped` : '', b.ms != null ? dur(b.ms) : ''].filter(Boolean).join(' · '))),
      h('div', { className: 'ct-strip', 'aria-hidden': true }, Array.from(cases, (c, i) => h('i', { key: i, className: c }))),
      (b.failures || []).map((x, i) => h('div', { key: i, className: 'ct-fail' }, h('div', { className: 'ct-fail-t' }, h(Ic, { i: 'x', s: 12 }), h('span', null, x.name), x.at && h('span', { className: 'ct-dim' }, x.at)), x.message && h('code', null, x.message)))),
    st === 'waiting' && f > 0 && h('div', { className: 'ct-acts' }, h(Btn, { kind: 'ink', k: '↵', onClick: () => act('fix') }, `Fix the ${f === 1 ? 'failing test' : f + ' failing tests'}`), h(Btn, { onClick: () => act('ignore') }, 'Ship anyway')));
}

function TimelineBlock({ b, st }) {
  const T = b.ms || 1, lanes = b.lanes || [];
  const ticks = []; const step = T > 6e5 ? 3e5 : T > 18e4 ? 6e4 : T > 6e4 ? 3e4 : 1e4;
  for (let t = 0; t <= T; t += step) ticks.push(t);
  return h('div', { className: 'ct-tl' },
    lanes.map((l, i) => h('div', { key: l.agent.id, className: 'ct-tl-r' },
      h('span', { className: 'ct-tl-a' }, h(Mark, { type: l.agent.type, s: 14 }), h('span', null, l.agent.id)),
      h('span', { className: 'ct-tl-t' }, l.spans.map((s, j) => h('i', { key: j, className: s.state, 'data-tip': s.label, style: { left: s.t0 / T * 100 + '%', width: Math.max(.6, (s.t1 - s.t0) / T * 100) + '%', '--h': hue(l.agent.type), '--d': (i * 3 + j) * 60 + 'ms' } })),
        b.now != null && st !== 'done' && h('b', { className: 'ct-now', style: { left: b.now / T * 100 + '%' } })))),
    h('div', { className: 'ct-tl-r ax' }, h('span', { className: 'ct-tl-a' }), h('span', { className: 'ct-tl-t' }, ticks.map(t => h('em', { key: t, style: { left: t / T * 100 + '%' } }, clock(t))))));
}

function ConflictBlock({ b, st, act }) {
  const done = st === 'done' || b.picked != null;
  const side = (x, k) => h('div', { className: cx('ct-side', b.picked === k && 'won', b.picked != null && b.picked !== k && 'lost') },
    h('div', { className: 'ct-side-h' }, h(Mark, { type: x.agent.type, s: 14 }), h('b', null, x.agent.id), h('span', null, x.title)),
    x.code && h('pre', { className: 'ct-snip' }, h(Code, { text: x.code, lang: x.lang || 'ts' })));
  return h(Fragment, null,
    h('div', { className: 'ct-vs' }, side(b.a, 'a'), side(b.b, 'b')),
    h('div', { className: 'ct-q' }, b.question),
    !done && h('div', { className: 'ct-acts' }, (b.options || [`Use ${b.a.agent.id}'s`, `Use ${b.b.agent.id}'s`]).map((o, i) => h(Btn, { key: o, kind: i ? null : 'ink', k: String(i + 1), onClick: () => act('pick', i === 0 ? 'a' : i === 1 ? 'b' : o) }, o))));
}

function ChoiceBlock({ b, st, act }) {
  const [p, setP] = useState(b.picked);
  useEffect(() => setP(b.picked), [b.picked]);
  const open = st === 'waiting' && p == null;
  return h('div', { className: 'ct-choice', role: 'radiogroup', 'aria-label': b.question },
    b.question && h('div', { className: 'ct-q' }, b.question),
    (b.options || []).map((o, i) => h('button', { key: o.id, type: 'button', role: 'radio', 'aria-checked': p === o.id, className: cx('ct-opt', p === o.id && 'on', p != null && p !== o.id && 'off'), disabled: !open, onClick: () => { setP(o.id); act('pick', o.id); } },
      h('kbd', null, i + 1), h('span', { className: 'ct-opt-t' }, h('b', null, o.label), o.detail && h('span', null, o.detail)), o.cost && h('span', { className: 'ct-dim' }, o.cost), p === o.id && h(Ic, { i: 'check', s: 12 }))));
}

function CostBlock({ b, st, act }) {
  const items = b.items || [], sum = items.reduce((n, x) => n + x.cost, 0) || b.spent || 1;
  const cap = b.cap, spent = b.spent != null ? b.spent : sum, near = cap && spent / cap >= .8;
  return h(Fragment, null,
    h('div', { className: 'ct-cost' },
      h('div', { className: 'ct-big' }, h('b', null, money(spent)), cap ? h('span', null, `of ${money(cap)}`) : null, h('span', { className: 'ct-dim' }, [b.tokens ? `${(b.tokens / 1e6).toFixed(1)}M tokens` : '', b.agents ? plural(b.agents, 'agent') : ''].filter(Boolean).join(' · '))),
      h('div', { className: 'ct-track' }, h('div', { className: 'ct-bar', style: { width: cap ? Math.min(100, spent / cap * 100) + '%' : '100%' } }, items.map(x => h('i', { key: x.type, style: { flex: x.cost, '--h': hue(x.type) }, 'data-tip': `${typeOf(x.type)[0]} ${money(x.cost)}` })))),
      h('div', { className: 'ct-legend' }, items.map(x => h('span', { key: x.type }, h(Mark, { type: x.type, s: 12 }), typeOf(x.type)[0], h('span', { className: 'ct-dim' }, money(x.cost)))))),
    st === 'waiting' && near && h('div', { className: 'ct-acts' }, h(Btn, { kind: 'ink', onClick: () => act('raise', cap * 2) }, `Raise the cap to ${money(cap * 2)}`), h(Btn, { onClick: () => act('stop') }, 'Stop at the cap')));
}

/* a small diagram: nodes on a 0-100 grid, curved edges that flow while the Captain works */
function DiagramBlock({ b, st, act }) {
  const nodes = b.nodes || [], edges = b.edges || [], W = 720, H = b.h || 220, NW = 60;
  const at = Object.fromEntries(nodes.map(n => [n.id, [n.x / 100 * W, n.y / 100 * H]]));
  return h(Fragment, null,
    h('div', { className: 'ct-dia' }, h('svg', { viewBox: `0 0 ${W} ${H}`, className: cx(st !== 'done' && 'flow') },
      h('defs', null, h('marker', { id: 'ct-ah', viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 8, markerHeight: 8, orient: 'auto-start-reverse' }, h('path', { d: 'M0 0L8 4L0 8z', className: 'ct-ah' }))),
      edges.map((e, i) => {
        const [x1, y1] = at[e.from] || [0, 0], [x2, y2] = at[e.to] || [0, 0], v = Math.abs(y2 - y1) > Math.abs(x2 - x1);
        let d, lx, ly, anchor = 'middle';
        if (v) { const sy = y2 > y1 ? 1 : -1, a1 = y1 + sy * 18, a2 = y2 - sy * 20; d = `M${x1} ${a1}C${x1} ${(a1 + a2) / 2} ${x2} ${(a1 + a2) / 2} ${x2} ${a2}`; lx = (x1 + x2) / 2 + 10; ly = (y1 + y2) / 2 + 4; anchor = 'start'; }
        else { const sx = x2 > x1 ? 1 : -1, a1 = x1 + sx * NW, a2 = x2 - sx * (NW + 2), flat = Math.abs(y1 - y2) < 4; d = flat ? `M${a1} ${y1}L${a2} ${y2}` : `M${a1} ${y1}C${(a1 + a2) / 2} ${y1} ${(a1 + a2) / 2} ${y2} ${a2} ${y2}`; lx = (a1 + a2) / 2 + (flat ? 0 : sx * 8); ly = flat ? y1 - 8 : (y1 + y2) / 2 + 4; anchor = flat ? 'middle' : sx > 0 ? 'start' : 'end'; }
        return h('g', { key: i }, h('path', { d, className: cx('ct-e', e.hot && 'hot'), markerEnd: 'url(#ct-ah)' }), e.label && h('text', { x: lx, y: ly, className: 'ct-el', textAnchor: anchor }, e.label));
      }),
      nodes.map(n => { const [x, y] = at[n.id]; return h('g', { key: n.id, className: cx('ct-n', n.kind), transform: `translate(${x - NW} ${y - 18})` }, h('rect', { width: NW * 2, height: 36, rx: 4 }), h('text', { x: NW, y: 22 }, n.label)); }))),
    st === 'waiting' && h('div', { className: 'ct-acts' }, h(Btn, { kind: 'ink', k: '↵', onClick: () => act('approve') }, 'This is right'), h(Btn, { onClick: () => act('changes') }, 'Change it')));
}

const BODY = { text: TextBlock, thinking: ThinkingBlock, plan: PlanBlock, swarm: SwarmBlock, diff: DiffBlock, files: FilesBlock, terminal: TerminalBlock, preview: PreviewBlock, tests: TestsBlock, timeline: TimelineBlock, conflict: ConflictBlock, choice: ChoiceBlock, cost: CostBlock, diagram: DiagramBlock };
const BARE = { text: 1, thinking: 1 };

/* what a block says about itself when it is done */
function meta(b) {
  const t = b.type;
  if (t === 'plan') return `${plural((b.steps || []).length, 'step')} · ${plural((b.steps || []).reduce((n, s) => n + (s.agents || 1), 0), 'agent')}`;
  if (t === 'swarm') return swarmMeta(b);
  if (t === 'diff' || t === 'files') { const f = b.files || []; return h(Fragment, null, plural(f.length, 'file'), ' ', h('span', { className: 'ct-pm' }, h('i', { className: 'a' }, '+' + f.reduce((n, x) => n + (x.add || 0), 0)), h('i', { className: 'd' }, '−' + f.reduce((n, x) => n + (x.del || 0), 0)))); }
  if (t === 'timeline') return dur(b.ms || 0);
  if (t === 'preview') return b.url;
  return null;
}
const WORDS = { terminal: { working: 'Running' }, tests: { working: 'Running' }, diff: { working: 'Writing' }, files: { working: 'Writing' }, preview: { working: 'Building', reviewing: 'Checking' } };
const TITLE = { plan: 'Plan', swarm: 'Swarm', diff: 'Changes', files: 'Files', terminal: 'Terminal', preview: 'Preview', tests: 'Tests', timeline: 'What each agent did', conflict: 'Two agents disagree', choice: 'Pick one', cost: 'Cost', diagram: 'Diagram' };

/* plain text for the copy action */
export function toText(b) {
  const t = b.type;
  if (t === 'text' || t === 'thinking') return b.text || '';
  if (t === 'plan') return (b.title ? b.title + '\n' : '') + (b.steps || []).map(s => `- ${s.title} (${s.agents || 1} ${s.type})`).join('\n');
  if (t === 'swarm') return (b.lanes || []).map(l => `${l.title}\n` + l.agents.map(a => `  ${a.id}: ${a.state}${a.step ? ' · ' + a.step : ''}`).join('\n')).join('\n');
  if (t === 'diff') return (b.files || []).map(f => `--- a/${f.path}\n+++ b/${f.path}\n` + f.hunks.map(x => `@@ -${x.at ? x.at[0] : 1} +${x.at ? x.at[1] : 1} @@\n` + x.lines.map(([s, l]) => s + l).join('\n')).join('\n')).join('\n');
  if (t === 'files') return (b.files || []).map(f => `${f.path} +${f.add || 0} -${f.del || 0}`).join('\n');
  if (t === 'terminal') return `$ ${b.cmd}\n${(b.lines || []).join('\n')}`;
  if (t === 'preview') return b.url || '';
  if (t === 'tests') return `${b.passed} passed, ${b.failed || 0} failed, ${b.skipped || 0} skipped` + (b.failures || []).map(f => `\n✗ ${f.name}: ${f.message || ''}`).join('');
  if (t === 'timeline') return (b.lanes || []).map(l => `${l.agent.id}: ` + l.spans.map(s => `${s.label} ${clock(s.t0)}-${clock(s.t1)}`).join(', ')).join('\n');
  if (t === 'conflict') return `${b.question}\nA (${b.a.agent.id}): ${b.a.title}\nB (${b.b.agent.id}): ${b.b.title}`;
  if (t === 'choice') return `${b.question || ''}\n` + (b.options || []).map((o, i) => `${i + 1}. ${o.label}${o.detail ? ': ' + o.detail : ''}`).join('\n');
  if (t === 'cost') return `${money(b.spent)}${b.cap ? ' of ' + money(b.cap) : ''}\n` + (b.items || []).map(x => `${x.type}: ${money(x.cost)}`).join('\n');
  if (t === 'diagram') return (b.edges || []).map(e => `${e.from} -> ${e.to}${e.label ? ' (' + e.label + ')' : ''}`).join('\n');
  return '';
}
const copy = s => { try { navigator.clipboard.writeText(s); } catch (e) {} };

/* ---------- a block: the shell every kind shares ---------- */
const Block = memo(function Block({ b, turnState }) {
  const ctx = useContext(Ctx);
  const st = b.state || (turnState === 'done' ? 'done' : 'done');
  const [ok, setOk] = useState('');
  const [fold, setFold] = useState(!!b.folded);
  const act = useCallback((action, value) => ctx.cb.current({ block: b.id, type: b.type, action, value }), [b.id, b.type]);
  const Body = BODY[b.type] || TextBlock;
  const bare = BARE[b.type];
  const flash = k => { setOk(k); setTimeout(() => setOk(''), 1200); };
  const tools = h('span', { className: 'ct-tools' },
    h('button', { className: 'ct-ib', 'data-tip': ok === 'c' ? 'Copied' : 'Copy', 'aria-label': 'Copy', type: 'button', onClick: () => { copy(toText(b)); flash('c'); } }, h(Ic, { i: ok === 'c' ? 'check' : 'copy', s: 14 })),
    h('button', { className: 'ct-ib', 'data-tip': ok === 'l' ? 'Link copied' : 'Copy link', 'aria-label': 'Copy link', type: 'button', onClick: () => { const u = location.href.split('#')[0] + '#ct-' + b.id; copy(u); try { history.replaceState(null, '', '#ct-' + b.id); } catch (e) {} flash('l'); ctx.onLink && ctx.onLink(b.id); } }, h(Ic, { i: ok === 'l' ? 'check' : 'link', s: 14 })));
  /* digits answer, Enter takes the main action, when the block has focus */
  const keys = e => {
    if (e.metaKey || e.ctrlKey || e.altKey || (e.target.closest && e.target.closest('input'))) return;
    const root = e.currentTarget;
    if (/^[1-9]$/.test(e.key)) { const b = root.querySelectorAll('.ct-acts .ct-b, .ct-opt')[+e.key - 1]; if (b && !b.disabled) { b.click(); e.preventDefault(); } }
    else if (e.key === 'Enter' && e.target === root) { const p = root.querySelector('.ct-b-ink'); if (p) { p.click(); e.preventDefault(); } }
  };
  const ghost = st === 'thinking' && b.type !== 'thinking';
  const word = st === 'done' ? null : (WORDS[b.type] && WORDS[b.type][st]) || STATES[st];
  const by = b.by || (st === 'delegating' && b.to);
  return h('section', { id: 'ct-' + b.id, className: cx('ct-blk', 'ct-' + b.type, 'is-' + st, bare && 'bare'), 'data-block': b.id, tabIndex: st === 'waiting' ? 0 : -1, onKeyDown: keys },
    !bare && h('header', { className: 'ct-bh' },
      h('button', { className: 'ct-bt', onClick: () => setFold(!fold), 'aria-expanded': !fold, type: 'button' },
        word && h(StateGlyph, { s: st }),
        h('span', { className: 'n' }, b.title || TITLE[b.type]),
        word ? h('span', { className: cx('w', st === 'waiting' && 'ct-acc') }, word, b.since && st !== 'waiting' ? h(Fragment, null, ' ', h(Since, { at: b.since })) : null) : h('span', { className: 'w' }, meta(b)),
        h('span', { className: cx('ct-chev', !fold && 'open') }, h(Ic, { i: 'chev', s: 12 }))),
      by && h('span', { className: 'ct-by' }, (Array.isArray(by) ? by : [by]).slice(0, 4).map((a, i) => h('span', { key: a.id, className: 'ct-byi', style: { '--d': i * 120 + 'ms' } }, h(Mark, { type: a.type, s: 14 }), i === 0 && h('span', null, (Array.isArray(by) && by.length > 1) ? `${a.id} +${by.length - 1}` : a.id)))),
      tools),
    bare && h('span', { className: 'ct-tools float' }, tools.props.children),
    !fold && h('div', { className: cx('ct-bb', st === 'planning' && 'draft', st === 'reviewing' && 'scan') }, ghost ? h(Ghost, { type: b.type, id: b.id }) : h(Body, { b, st, act, turn: turnState })));
});

/* ---------- turns ---------- */
const CapMark = memo(function CapMark({ s, work }) {
  return h('span', { className: cx('ct-cap', work && 'work') }, h(Mark, { type: 'captain', s, work }));
});
function you(m) {
  return h('div', { className: 'ct-you' }, h('div', { className: 'ct-you-b' }, h(Prose, { text: m.text })), m.note && h('div', { className: 'ct-you-n' }, m.note));
}
function captain(m, name) {
  const st = m.state || 'done', live = st !== 'done';
  return h('div', { className: cx('ct-turn', live && 'live') },
    h('div', { className: 'ct-th' },
      h(CapMark, { s: 32, work: live && st !== 'waiting' }),
      h('span', { className: 'n' }, m.name || name),
      live && h('span', { className: cx('w', st === 'waiting' && 'ct-acc') }, h(StateGlyph, { s: st }), STATES[st] || st, m.since && st !== 'waiting' ? h(Since, { at: m.since, fmt: clock }) : null)),
    h('div', { className: 'ct-tb' }, (m.blocks || []).map(b => h(Block, { key: b.id, b, turnState: st }))),
    !live && m.ms != null && h('div', { className: 'ct-ev' }, [`Worked for ${dur(m.ms)}`, m.agents ? plural(m.agents, 'agent') : '', m.cost != null ? money(m.cost) : ''].filter(Boolean).join(' · ')));
}
function event(m) { return h('div', { className: cx('ct-ev', m.tone) }, m.tone === 'bad' && h(Ic, { i: 'x', s: 12 }), m.text); }
const Row = memo(function Row({ m, name, fresh, skim, hh }) {
  if (skim) return h('div', { className: 'ct-row ct-skim', 'data-id': m.id, 'data-skim': 1, style: { height: hh } }, h('i'), h('i'), h('i'));
  return h('div', { className: cx('ct-row', fresh && 'new'), 'data-role': m.role, 'data-id': m.id }, m.role === 'you' ? you(m) : m.role === 'captain' ? captain(m, name) : event(m));
});

/* ---------- the list: only what is on screen is in the DOM ---------- */
const ESTC = new WeakMap();
const EST = m => { let v = ESTC.get(m); if (v == null) ESTC.set(m, v = EST0(m)); return v; };
const EST0 = m => m.role === 'you' ? 64 : m.role === 'captain' ? 72 + (m.blocks || []).reduce((n, b) => n + ({ text: 64, thinking: 36, plan: 260, swarm: 220, diff: 420, files: 180, terminal: 200, preview: 460, tests: 180, timeline: 220, conflict: 280, choice: 220, cost: 160, diagram: 300 }[b.type] || 120), 0) : 40;
function waitingIn(messages) {
  const w = [];
  for (let i = messages.length - 1; i >= 0 && w.length < 50; i--) {
    const m = messages[i];
    if (m.role === 'captain' && m.state !== 'done') for (const b of m.blocks || []) if (b.state === 'waiting') w.push([i, b.id]);
  }
  return w;
}

export const CaptainTranscript = forwardRef(function CaptainTranscript(props, ref) {
  const { messages = [], onAction, theme = 'auto', accent = '#2E5BFF', name = 'Captain', width = 760, className, style, overscan = 800, onLink, empty } = props;
  useCss();
  const dark = useMedia('(prefers-color-scheme: dark)');
  const th = theme === 'auto' ? (dark ? 'dark' : 'light') : theme;
  const cb = useRef(onAction); cb.current = onAction || (() => {});
  const ctx = useMemo(() => ({ cb, onLink }), [onLink]);

  const sc = useRef(null);
  const hs = useRef(new Map());              // measured heights by message id
  const [ver, setVer] = useState(0);         // bumps when a height changes
  const [vp, setVp] = useState({ top: 0, h: 800 });
  const bottom = useRef(true);
  const [away, setAway] = useState(false);
  const seenN = useRef(messages.length);
  const lastTop = useRef(0), skimRef = useRef(false), skimT = useRef(0), full = useRef(new Set());
  const [skim, setSkim] = useState(false);
  useEffect(() => () => clearTimeout(skimT.current), []);
  // rows that arrive at the end of the thread animate in; rows that scroll into view do not
  const fresh = useRef(new Set()), prevM = useRef(null);
  if (prevM.current !== messages) {
    const p = prevM.current;
    if (p && p.length && messages.length > p.length && messages[0] && p[0] && messages[0].id === p[0].id) { for (let i = p.length; i < messages.length; i++) fresh.current.add(messages[i].id); if (fresh.current.size > 400) fresh.current = new Set([...fresh.current].slice(-200)); }
    else if (!p || !messages[0] || !p[0] || messages[0].id !== p[0].id) fresh.current = new Set();
    prevM.current = messages;
  }

  // offsets: one pass over the list, O(n), measured heights where known and estimates elsewhere
  const off = useMemo(() => {
    const n = messages.length, o = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) { const m = messages[i]; o[i + 1] = o[i] + (hs.current.get(m.id) || EST(m)); }
    return o;
  }, [messages, ver]);
  const total = off[messages.length];
  const find = y => { let lo = 0, hi = messages.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (off[mid + 1] <= y) lo = mid + 1; else hi = mid; } return lo; };
  const a = Math.max(0, find(vp.top - overscan)), z = Math.min(messages.length, find(vp.top + vp.h + overscan) + 1);

  // measure what is drawn; keep the reader's place when something above them changes height
  const ro = useMemo(() => DOM && typeof ResizeObserver !== 'undefined' ? new ResizeObserver((es, ro) => {
    let changed = false, above = 0;
    const el = sc.current; if (!el) return;
    for (const e of es) {
      if (!e.target.isConnected) { ro.unobserve(e.target); continue; }
      if (e.target.hasAttribute('data-skim')) continue;
      const id = e.target.getAttribute('data-id'), hh = Math.round(e.borderBoxSize ? e.borderBoxSize[0].blockSize : e.target.offsetHeight);
      const old = hs.current.get(id);
      if (old === hh) continue;
      hs.current.set(id, hh); changed = true;
      if (!bottom.current && e.target.offsetTop + (old || hh) < el.scrollTop) above += hh - (old || hh);
    }
    if (changed) { if (above) el.scrollTop += above; setVer(v => v + 1); }
  }) : null, []);
  useEffect(() => () => ro && ro.disconnect(), [ro]);
  const inner = useRef(null);
  useLE(() => {
    if (!ro || !inner.current) return;
    const rows = inner.current.children;
    for (const r of rows) if (!r.__ct) { r.__ct = 1; ro.observe(r); }
    full.current = new Set(); for (const r of rows) if (!r.hasAttribute('data-skim')) full.current.add(r.getAttribute('data-id'));
  });

  const onScroll = useCallback(() => {
    const el = sc.current; if (!el) return;
    const jump = Math.abs(el.scrollTop - lastTop.current) > el.clientHeight;
    lastTop.current = el.scrollTop;
    if (jump) { if (!skimRef.current) { skimRef.current = true; setSkim(true); } clearTimeout(skimT.current); skimT.current = setTimeout(() => { skimRef.current = false; setSkim(false); }, 140); }
    const atB = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
    bottom.current = atB;
    setAway(!atB);
    if (atB) seenN.current = Infinity;
    setVp(v => (Math.abs(v.top - el.scrollTop) < 1 && v.h === el.clientHeight) ? v : { top: el.scrollTop, h: el.clientHeight });
  }, []);
  useLE(() => {
    const el = sc.current; if (!el) return;
    const rs = DOM && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { if (bottom.current) el.scrollTop = el.scrollHeight; onScroll(); }) : null;
    rs && rs.observe(el);
    el.scrollTop = el.scrollHeight; onScroll();
    return () => rs && rs.disconnect();
  }, []);
  // follow the newest message while the reader is at the bottom
  useLE(() => { const el = sc.current; if (el && bottom.current) { el.scrollTop = el.scrollHeight; } }, [messages, ver]);
  if (bottom.current) seenN.current = messages.length;
  const unseen = Math.max(0, messages.length - Math.min(seenN.current, messages.length));

  const toIndex = useCallback((i, blockId, smooth) => {
    const el = sc.current; if (!el) return;
    el.scrollTo({ top: Math.max(0, off[i] - 24), behavior: smooth && !still() ? 'smooth' : 'auto' });
    if (blockId) setTimeout(() => { const n = el.querySelector(`[data-block="${blockId}"]`); if (n) { const r = n.getBoundingClientRect(), r0 = el.getBoundingClientRect(); el.scrollTop += r.top - r0.top - 24; n.classList.remove('ct-hit'); void n.offsetWidth; n.classList.add('ct-hit'); } }, smooth ? 420 : 60);
  }, [off]);
  const toBlock = useCallback((id, smooth = true) => {
    const i = messages.findIndex(m => m.id === id || (m.blocks || []).some(b => b.id === id));
    if (i >= 0) toIndex(i, messages[i].id === id ? null : id, smooth);
  }, [messages, toIndex]);
  const toEnd = useCallback((smooth = true) => { const el = sc.current; if (el) { bottom.current = true; el.scrollTo({ top: el.scrollHeight, behavior: smooth && !still() ? 'smooth' : 'auto' }); } }, []);
  useImperativeHandle(ref, () => ({ scrollToBlock: toBlock, scrollToEnd: toEnd, element: sc.current }), [toBlock, toEnd]);
  useEffect(() => { if (DOM && /^#ct-/.test(location.hash)) toBlock(location.hash.slice(4), false); }, []);

  const waits = useMemo(() => waitingIn(messages), [messages]);
  const waitBelow = waits.filter(([i]) => off[i] > vp.top + vp.h - 80);

  return h(Ctx.Provider, { value: ctx },
    h('div', { className: cx('ct', className), 'data-theme': th, style: { '--a': accent, '--cw': width + 'px', ...style } },
      h('div', { className: 'ct-sc', ref: sc, onScroll, role: 'log', 'aria-live': 'polite', 'aria-relevant': 'additions' },
        messages.length === 0 && (empty || h('div', { className: 'ct-empty' }, h(CapMark, { s: 48 }), h('span', null, `Tell the ${name} what to build.`))),
        h('div', { className: 'ct-in', style: { paddingTop: off[a], paddingBottom: total - off[z] } },
          h('div', { ref: inner, className: 'ct-rows' }, messages.slice(a, z).map(m => { const sk = skim && !full.current.has(m.id); return h(Row, { key: m.id, m, name, fresh: fresh.current.has(m.id), skim: sk, hh: sk ? (hs.current.get(m.id) || EST(m)) : undefined }); })))),
      h('div', { className: 'ct-float' },
        waitBelow.length > 0 && h('button', { className: 'ct-chip acc', type: 'button', onClick: () => { const [i, id] = waitBelow[waitBelow.length - 1]; toIndex(i, id, true); } }, h(StateGlyph, { s: 'waiting' }), `${waitBelow.length} needs you`),
        away && h('button', { className: 'ct-chip', type: 'button', onClick: () => toEnd(true) }, h(Ic, { i: 'down', s: 12 }), unseen > 0 ? `${unseen} new` : 'Jump to latest'))));
});

/* ---------- css ---------- */
function useMedia(q) {
  const [m, set] = useState(() => DOM && matchMedia(q).matches);
  useEffect(() => { const l = matchMedia(q), f = () => set(l.matches); f(); l.addEventListener('change', f); return () => l.removeEventListener('change', f); }, [q]);
  return m;
}
let injected = false;
function useCss() { useLE(() => { if (injected || !DOM || document.getElementById('ct-css')) { injected = true; return; } const s = document.createElement('style'); s.id = 'ct-css'; s.textContent = CSS; document.head.appendChild(s); injected = true; }, []); }

/* Three sizes (12, 14, 20), two weights (400, 550), a 4px grid. One accent, for what needs you. */
export const CSS = `
.ct{--bg:#FAFAF9;--card:#fff;--ink:#171717;--i2:#6F6F6D;--i3:#A2A2A0;--ln:rgba(0,0,0,.07);--hv:rgba(0,0,0,.045);--wl:rgba(0,0,0,.04);--ws:inset 0 1px 2px rgba(0,0,0,.08),inset 0 0 0 .5px rgba(0,0,0,.07);--sh:0 0 0 .5px rgba(0,0,0,.08),0 1px 2px rgba(0,0,0,.04),0 12px 32px -16px rgba(0,0,0,.16);--tip:#141414;--inv:#fff;--g:#1E8A4C;--r:#D1432F;--ga:rgba(30,138,76,.09);--ra:rgba(209,67,47,.08);--term:#141414;--at:var(--a);
--k:#6B4BD6;--s:#1E7A45;--n:#B54708;--t:#2E5BFF;--f:#0E6E78;--p:#8A4B9E;
position:relative;height:100%;min-height:0;background:var(--bg);color:var(--ink);font:400 14px/20px var(--ct-font,Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif);letter-spacing:-.006em;-webkit-font-smoothing:antialiased;font-feature-settings:'cv11','ss01','tnum';box-sizing:border-box}
.ct[data-theme=dark]{--bg:#141415;--card:#1C1C1D;--ink:#EDEDEB;--i2:#9D9D9A;--i3:#62625F;--ln:rgba(255,255,255,.07);--hv:rgba(255,255,255,.05);--wl:rgba(0,0,0,.28);--ws:inset 0 1px 2px rgba(0,0,0,.5),inset 0 0 0 .5px rgba(255,255,255,.06);--sh:0 0 0 .5px rgba(255,255,255,.08),0 12px 40px -16px rgba(0,0,0,.7);--tip:#000;--inv:#111;--g:#4CC38A;--r:#F0604B;--ga:rgba(76,195,138,.1);--ra:rgba(240,96,75,.1);--term:#0B0B0C;--at:color-mix(in oklab,var(--a) 72%,#fff);
--k:#A991F7;--s:#62C98F;--n:#E8964A;--t:#7C9BFF;--f:#4FC1C9;--p:#D08AE0}
:where(.ct) *,:where(.ct) *::before,:where(.ct) *::after{box-sizing:border-box}
:where(.ct) :where(button,input){font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;outline:none;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
:where(.ct) :where(p,pre){margin:0}
:where(.ct) svg{flex:none;fill:currentColor}
.ct code,.ct pre,.ct kbd{font-family:var(--ct-mono,'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace);font-size:12px;line-height:20px;letter-spacing:0;font-variant-ligatures:none}
.ct kbd{color:var(--i3)}
.ct b{font-weight:550}
.ct-dim{color:var(--i3)}.ct-acc{color:var(--at)}
.ct-sc{position:absolute;inset:0;overflow-y:auto;overflow-anchor:none;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--ln) transparent}
.ct-in{max-width:var(--cw);margin:0 auto;padding-left:24px;padding-right:24px}
.ct-rows{display:flow-root}
.ct-row{padding:12px 0;contain:layout style}
.ct-empty{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:16px;color:var(--i3)}

/* your turn: a sunken well on the right */
.ct-you{display:flex;flex-direction:column;align-items:flex-end;gap:4px;padding-left:15%}
.ct-you-b{padding:8px 12px;border-radius:10px;background:var(--wl);box-shadow:var(--ws);max-width:100%;overflow-wrap:anywhere}
.ct-you-n{color:var(--i3);font-size:12px;line-height:16px}

/* the Captain's turn */
.ct-th{display:flex;align-items:center;gap:12px;height:32px;margin-bottom:12px}
.ct-th .n{font-weight:550}
.ct-th .w{display:inline-flex;align-items:center;gap:8px;color:var(--i2)}
.ct-th .w .ct-num{color:var(--i3)}
.ct-cap{display:grid;place-items:center;width:32px;height:32px;color:var(--ink)}
.ct-tb{display:flex;flex-direction:column;gap:16px;padding-left:44px}
.ct-mk .p1{opacity:0}
.ct-mk.work .p0{animation:ct-d0 .5s steps(1) infinite}.ct-mk.work .p1{animation:ct-d1 .5s steps(1) infinite}
@keyframes ct-d0{50%{opacity:0}}@keyframes ct-d1{0%{opacity:0}50%{opacity:1}}
.ct-ev{display:flex;align-items:center;justify-content:center;gap:8px;color:var(--i3);font-size:12px;line-height:16px;padding:4px 0}
.ct-turn .ct-ev{margin-top:16px;padding-left:44px}
.ct-ev.bad{color:var(--r)}
.ct-sg{color:currentColor}
.ct-sg[data-s=waiting]{color:var(--at)}

/* prose */
.ct-prose p+p{margin-top:12px}
.ct-prose,.ct-think-t,.ct-you-b{overflow-wrap:anywhere}
.ct :where(.ct-prose,.ct-you-b,.ct-think-t) code{padding:1px 4px;border-radius:4px;background:var(--wl);box-shadow:var(--ws)}
.ct a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--i3);text-underline-offset:3px}
.ct-ref{color:var(--t)}
.ct-nw{animation:ct-nw .38s cubic-bezier(.3,.8,.2,1) both}
@keyframes ct-nw{from{opacity:0;filter:blur(2px)}}
.ct-caret{display:inline-block;width:8px;height:16px;margin-left:2px;vertical-align:-3px;background:var(--ink);animation:ct-blink 1s steps(1) infinite}
.ct-caret.t{background:#EDEDEB;height:14px;vertical-align:-2px}
@keyframes ct-blink{50%{opacity:0}}

/* thinking */
.ct-think-h{display:inline-flex;align-items:center;gap:8px;height:24px;color:var(--i3);border-radius:6px;transition:color .15s}
button.ct-think-h:hover{color:var(--ink)}
.ct-think.live .ct-think-h{color:var(--i2)}
.ct-think.live .ct-think-h .ct-num{color:var(--i3)}
.ct-think-t{color:var(--i3);margin-top:4px}
.ct-think.live .ct-think-t{max-height:60px;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 24px);mask-image:linear-gradient(transparent,#000 24px)}
.ct-think-t.open{padding-left:12px;box-shadow:inset .5px 0 0 var(--ln);animation:ct-in .24s both}
.ct-chev{display:inline-grid;transition:transform .2s cubic-bezier(.3,.8,.2,1);transform:rotate(-90deg);color:var(--i3)}
.ct-chev.open{transform:none}

/* block shell */
.ct-blk{position:relative;border-radius:10px}
.new .ct-blk{animation:ct-in .32s cubic-bezier(.3,.8,.2,1) both}
.ct-skim{display:flex;flex-direction:column;gap:12px;padding-top:24px;overflow:hidden}.ct-skim i{display:block;height:12px;border-radius:3px;background:var(--wl);width:60%}.ct-skim i:nth-child(2){width:84%}.ct-skim i:nth-child(3){width:40%}
@keyframes ct-in{from{opacity:0;transform:translateY(4px)}}
.ct-blk.ct-hit{animation:ct-hit 1.6s ease-out}
@keyframes ct-hit{0%,30%{box-shadow:0 0 0 4px color-mix(in oklab,var(--a) 22%,transparent)}}
.ct-bh{display:flex;align-items:center;gap:8px;height:32px;margin-bottom:8px}
.ct-bt{display:inline-flex;align-items:center;gap:8px;min-width:0;height:32px;margin-left:-8px;padding:0 8px;border-radius:6px;transition:background .15s}
.ct-bt:hover{background:var(--hv)}
.ct-bt .n{font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ct-bt .w{color:var(--i3);white-space:nowrap}
.ct-bt .ct-chev{opacity:0;transition:opacity .15s,transform .2s}
.ct-bt:hover .ct-chev,.ct-bt[aria-expanded=false] .ct-chev{opacity:1}
.ct-by{display:inline-flex;align-items:center;gap:4px;color:var(--i2);font-size:12px}
.ct-byi{display:inline-flex;align-items:center;gap:8px;animation:ct-pop .42s var(--d) cubic-bezier(.2,1.4,.4,1) both}
.ct-byi+.ct-byi{margin-left:-6px}
@keyframes ct-pop{from{opacity:0;transform:translateX(-12px) scale(.6)}}
.ct-tools{display:inline-flex;gap:0;margin-left:auto;opacity:0;transition:opacity .15s}
.ct-blk:hover .ct-tools,.ct-blk:focus-within .ct-tools{opacity:1}
.ct-tools.float{position:absolute;right:0;top:-4px;margin:0}
.ct-ib{position:relative;display:grid;place-items:center;width:28px;height:28px;border-radius:6px;color:var(--i3);transition:background .15s,color .15s,transform .12s}
.ct-ib:hover,.ct-ib:focus-visible{background:var(--hv);color:var(--ink)}
.ct-ib:active,.ct-b:active{transform:scale(.96)}
.ct-bb{position:relative}
.ct-bb.draft>*{animation:ct-write 1.4s cubic-bezier(.3,.8,.2,1) both;opacity:.6}
@keyframes ct-write{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
.ct-bb.scan::after{content:'';position:absolute;left:0;right:0;top:0;height:48px;pointer-events:none;background:linear-gradient(transparent,color-mix(in oklab,var(--t) 10%,transparent),transparent);animation:ct-scan 2.4s cubic-bezier(.45,0,.55,1) infinite}
@keyframes ct-scan{from{transform:translateY(-48px)}to{transform:translateY(calc(var(--sh-h,320px)))}}
.is-reviewing .ct-bb{--sh-h:360px}

/* actions */
.ct-acts{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:12px}
.ct-b{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 12px;border-radius:6px;color:var(--ink);background:var(--wl);box-shadow:var(--ws);white-space:nowrap;transition:transform .12s,filter .15s,background .15s}
.ct-b:hover{background:var(--hv)}
.ct-b kbd{font-size:12px}
.ct-b-ink{background:var(--ink);color:var(--inv);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 1px 2px rgba(0,0,0,.18)}
.ct-b-ink:hover{background:var(--ink);filter:brightness(1.2)}
.ct-b-ink kbd{color:color-mix(in oklab,var(--inv) 55%,var(--ink))}
.ct-b:disabled{opacity:.4;cursor:default}

/* ghost */
.ct-gh{display:flex;flex-direction:column;gap:8px;padding:4px 0}
.ct-gh i,.ct-gh b{display:block;border-radius:3px;background:linear-gradient(90deg,var(--wl) 30%,var(--hv) 50%,var(--wl) 70%) 0 0/300% 100%;animation:ct-sh 1.6s linear infinite}
@keyframes ct-sh{from{background-position:100% 0}to{background-position:-200% 0}}
.ct-gl{height:12px}.ct-gl.gh{height:16px}.ct-gl.gbig{height:24px}.ct-gl.gbar{height:8px}
.ct-gcells{display:flex;gap:4px}.ct-gcells i{width:24px;height:24px}
.ct-gcode{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:8px;background:var(--wl);box-shadow:var(--ws)}.ct-gcode i{height:8px}
.ct-gbars{display:flex;flex-direction:column;gap:12px}.ct-gbars i{height:8px}
.ct-gwin{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px;border-radius:8px;box-shadow:var(--sh);background:var(--card);aspect-ratio:16/8}.ct-gwin i{grid-column:1/-1;height:16px}
.ct-gtwo{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ct-gnodes{display:flex;justify-content:space-around;align-items:center;height:160px}.ct-gnodes i{width:112px;height:36px}.ct-gnodes i:nth-child(2n){margin-top:64px}

/* plan */
.ct-plan{border-radius:10px;background:var(--card);box-shadow:var(--sh);padding:4px}
.ct-plan-l{display:flex;flex-direction:column}
.ct-step{position:relative;display:flex;align-items:center;gap:8px;min-height:40px;padding:4px 8px;border-radius:6px;background:var(--card);transition:transform .22s cubic-bezier(.3,.8,.2,1),box-shadow .2s,background .15s}
.new .ct-step{animation:ct-in .32s var(--d) cubic-bezier(.3,.8,.2,1) both}
.dragging .ct-step{transition:transform .22s cubic-bezier(.3,.8,.2,1)}
.ct-step.lift{z-index:2;transition:none;box-shadow:0 0 0 .5px var(--ln),0 12px 28px -8px rgba(0,0,0,.25);cursor:grabbing}
.ct-plan.live .ct-step:hover{background:var(--hv)}
.ct-grip{display:grid;place-items:center;width:24px;height:32px;color:var(--i3);cursor:grab;touch-action:none;border-radius:4px}
.ct-grip:hover{color:var(--ink)}
.ct-tick{display:grid;place-items:center;width:24px;height:32px;color:var(--g)}
.ct-tick i{width:8px;height:8px;border-radius:2px;box-shadow:inset 0 0 0 1.5px var(--i3)}
.ct-step-t{flex:1;min-width:0;padding:4px 0}
.ct-plan.live .ct-step-t{cursor:text}
.ct-step-in{flex:1;min-width:0;height:32px;margin:0 -8px;padding:0 8px;border-radius:6px;background:var(--wl);box-shadow:var(--ws);cursor:text}
.ct-step-a{display:inline-flex;align-items:center;gap:4px;color:var(--i3);font-size:12px}
.ct-x{min-width:20px}
.ct-step-rm{display:grid;place-items:center;width:24px;height:24px;border-radius:4px;color:var(--i3);opacity:0;transition:opacity .15s}
.ct-step:hover .ct-step-rm{opacity:1}.ct-step-rm:hover{color:var(--r)}
.ct-plan .ct-acts{margin:4px 4px 4px;padding-top:8px;box-shadow:0 -.5px 0 var(--ln)}
.is-delegating .ct-step-a .ct-mk{animation:ct-pop .42s calc(var(--d) + 200ms) cubic-bezier(.2,1.4,.4,1) both}
.is-reviewing .ct-tick i{box-shadow:none;background:var(--g)}

/* swarm: empty wells fill with colour while agents work, and turn solid when they finish */
.ct-swarm{display:flex;flex-direction:column;gap:4px}
.ct-lane{display:flex;flex-wrap:wrap;align-items:center;column-gap:16px;min-height:40px}
.ct-lane-t{flex:1;min-width:160px;color:var(--i2)}
.ct-cells{flex:none;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px;max-width:62%}
.ct-cell{--h:#888;position:relative;display:grid;place-items:center;width:32px;height:32px;border-radius:6px;background:var(--wl);box-shadow:var(--ws);color:var(--i3);transition:background .35s,color .35s,transform .15s,box-shadow .35s}
.ct-cell:hover{transform:translateY(-1px)}
.ct-cell.queued .ct-mk{opacity:.3}
.ct-cell.working{background:color-mix(in oklab,var(--h) 16%,var(--card));box-shadow:inset 0 0 0 .5px color-mix(in oklab,var(--h) 45%,transparent);color:var(--h)}
.ct-cell.done{background:var(--ink);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 1px 2px rgba(0,0,0,.16);color:var(--inv)}
.ct-cell.needs{background:var(--at);box-shadow:0 0 0 3px color-mix(in oklab,var(--a) 20%,transparent);color:#fff}
.ct-cell.failed{box-shadow:inset 0 0 0 1.5px var(--r);color:var(--r);background:var(--ra)}
.ct-cell.sel{box-shadow:0 0 0 1.5px var(--bg),0 0 0 3px var(--ink)}
.fan .ct-cell{animation:ct-fan .5s var(--d) cubic-bezier(.2,1.3,.4,1) both}
@keyframes ct-fan{from{opacity:0;transform:translateX(-32px) scale(.4)}}
.ct-swarm.big .ct-cell{width:8px;height:8px;border-radius:2px}
.ct-agent-line{flex-basis:100%;display:flex;align-items:center;gap:8px;padding:4px 0 8px;color:var(--i2);animation:ct-in .2s both}
.ct-agent-line b{color:var(--ink)}
.ct-ask{margin-top:8px;padding:12px;border-radius:8px;background:color-mix(in oklab,var(--a) 7%,var(--card));box-shadow:inset 0 0 0 .5px color-mix(in oklab,var(--a) 28%,transparent)}
.ct-ask-q{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ct-ask .ct-acts{margin-top:12px}

/* tree and code */
.ct-well{border-radius:8px;background:var(--wl);box-shadow:var(--ws);padding:4px}
.ct-tree{display:flex;flex-direction:column;padding:4px 0}
.ct-tr{display:flex;align-items:center;gap:8px;height:28px;padding-right:8px;border-radius:4px;color:var(--i2);font-size:12px;white-space:nowrap}
.ct-tr.dir{color:var(--i3)}
button.ct-tr:hover{background:var(--hv);color:var(--ink)}
.ct-tr.sel{background:var(--card);box-shadow:var(--sh);color:var(--ink)}
.ct-tr .n{overflow:hidden;text-overflow:ellipsis}
.ct-pm{display:inline-flex;gap:8px;margin-left:auto;font-size:12px}
.ct-pm i{font-style:normal}.ct-pm .a{color:var(--g)}.ct-pm .d{color:var(--r)}
.ct-bt .ct-pm{margin-left:0}
.ct-diff{display:grid;gap:8px}
.ct-diff.two{grid-template-columns:minmax(160px,30%) 1fr;align-items:start}
.ct-diff .ct-tree{position:sticky;top:8px}
.ct-code{min-width:0;border-radius:8px;background:var(--card);box-shadow:var(--sh);overflow:hidden}
.ct-code-h{display:flex;align-items:center;gap:8px;height:36px;padding:0 12px;color:var(--i2);font-size:12px;box-shadow:inset 0 -.5px 0 var(--ln)}
.ct-code-b{padding:4px 0;overflow-x:auto}
.ct-ln{display:grid;grid-template-columns:36px 36px 16px 1fr;min-height:20px}
.ct-ln .o{padding-right:8px;text-align:right;color:var(--i3);font:inherit;font-family:var(--ct-mono,'JetBrains Mono',ui-monospace,monospace);font-size:12px;line-height:20px;user-select:none;opacity:.8}
.ct-ln .sg{color:var(--i3);font-family:var(--ct-mono,'JetBrains Mono',ui-monospace,monospace);font-size:12px;line-height:20px;user-select:none}
.ct-ln code{white-space:pre;padding-right:16px}
.ct-ln.add{background:var(--ga)}.ct-ln.add .sg{color:var(--g)}
.ct-ln.del{background:var(--ra)}.ct-ln.del .sg{color:var(--r)}
.ct-skip{display:flex;align-items:center;gap:8px;height:28px;padding-left:44px;color:var(--i3);font-size:12px;background:var(--wl)}
.ct-more{display:block;width:100%;height:32px;color:var(--i2);font-size:12px;text-align:center;box-shadow:inset 0 .5px 0 var(--ln);transition:background .15s}
.ct-more:hover{background:var(--hv);color:var(--ink)}
.ct-note{display:flex;align-items:center;gap:8px;margin:4px 12px 4px 88px;padding:8px 12px;border-radius:8px;background:var(--card);box-shadow:var(--sh);font-size:12px;line-height:16px;color:var(--i2);animation:ct-pop .4s .6s cubic-bezier(.2,1.2,.4,1) both}
.ct-note b{color:var(--ink);white-space:nowrap}
.kc{color:var(--i3)}.ks{color:var(--s)}.kk{color:var(--k)}.kn{color:var(--n)}.kt{color:var(--t)}.kf{color:var(--f)}.kp{color:var(--p)}

/* terminal: the one dark slab, in both themes */
.ct-term{border-radius:8px;background:var(--term);color:#D6D6D3;box-shadow:0 0 0 .5px rgba(0,0,0,.2),0 12px 32px -16px rgba(0,0,0,.4);overflow:hidden}
.ct-term-c{display:flex;gap:8px;padding:12px 16px 4px;color:#EDEDEB}
.ct-term-c code{white-space:pre-wrap;overflow-wrap:anywhere}
.ct-pr{font-family:var(--ct-mono,'JetBrains Mono',ui-monospace,monospace);font-size:12px;line-height:20px;color:#7C7C79}
.ct-term .kk{color:#B9A6FF}.ct-term .ks{color:#7FD4A6}.ct-term .kn{color:#F0A868}.ct-term .kc{color:#6A6A67}.ct-term .kf{color:#7FD0D6}.ct-term .kt{color:#94AEFF}
.ct-term-o{padding:0 16px 8px 32px;color:#9D9D9A;white-space:pre-wrap;overflow-wrap:anywhere}
.ct-term-o .g{color:#7FD4A6}.ct-term-o .e{color:#FF8A78}
.ct-term-more{display:block;margin:0 0 4px 32px;color:#7C7C79;font-size:12px;height:24px}
.ct-term-more:hover{color:#EDEDEB}
.ct-term-f{display:flex;gap:12px;padding:8px 16px;color:#7C7C79;font-size:12px;line-height:16px;box-shadow:inset 0 .5px 0 rgba(255,255,255,.07)}
.ct-term-f .g{color:#7FD4A6}.ct-term-f .e{color:#FF8A78}

/* preview */
.ct-win{border-radius:10px;background:var(--card);box-shadow:var(--sh);overflow:hidden}
.ct-win-h{display:flex;align-items:center;justify-content:center;height:36px;box-shadow:inset 0 -.5px 0 var(--ln)}
.ct-url{padding:0 12px;height:24px;line-height:24px;border-radius:6px;background:var(--wl);box-shadow:var(--ws);color:var(--i2);font-size:12px;max-width:70%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ct-win-b{position:relative;overflow:hidden;user-select:none;container-type:inline-size}
.ct-shot{position:absolute;inset:0}
.ct-shot>*{width:100%;height:100%}
.ct-shot img{display:block;object-fit:cover}
.ct-split{position:absolute;top:0;bottom:0;width:0;cursor:ew-resize;touch-action:none;z-index:2}
.ct-split::before{content:'';position:absolute;top:0;bottom:0;left:-.75px;width:1.5px;background:#fff;box-shadow:0 0 0 .5px rgba(0,0,0,.25)}
.ct-split::after{content:'';position:absolute;top:0;bottom:0;left:-16px;width:32px}
.ct-split i{position:absolute;top:50%;left:-20px;display:grid;place-items:center;width:40px;height:40px;margin-top:-20px;border-radius:20px;background:#fff;color:#171717;box-shadow:0 0 0 .5px rgba(0,0,0,.15),0 8px 24px -6px rgba(0,0,0,.35);transition:transform .15s;z-index:1}
.ct-split:hover i,.ct-split:active i{transform:scale(1.06)}
.ct-lab{position:absolute;bottom:12px;padding:0 8px;height:24px;line-height:24px;border-radius:4px;background:rgba(20,20,20,.72);color:#fff;font-size:12px;transition:opacity .2s;pointer-events:none;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.ct-lab.l{left:12px}.ct-lab.r{right:12px}

/* tests */
.ct-big{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.ct-big b{font-size:20px;line-height:24px;letter-spacing:-.02em}
.ct-big span{color:var(--i2)}
.ct-tests{display:flex;flex-direction:column;gap:12px}
.ct-strip{display:flex;flex-wrap:wrap;gap:2px}
.ct-strip i{width:8px;height:8px;border-radius:2px;background:var(--g);opacity:.85;transition:background .2s}
.ct-strip i.f{background:var(--r);opacity:1}.ct-strip i.s{background:var(--i3);opacity:.5}.ct-strip i.r{background:var(--wl);box-shadow:var(--ws);opacity:1}
.ct-fail{padding:8px 12px;border-radius:8px;background:var(--ra)}
.ct-fail-t{display:flex;align-items:center;gap:8px;color:var(--r)}
.ct-fail-t span:first-of-type{color:var(--ink)}
.ct-fail-t .ct-dim{margin-left:auto;font-size:12px}
.ct-fail code{display:block;margin-top:4px;padding-left:20px;color:var(--i2);white-space:pre-wrap}

/* timeline */
.ct-tl{display:flex;flex-direction:column;gap:4px;padding:12px 16px;border-radius:8px;background:var(--wl);box-shadow:var(--ws)}
.ct-tl-r{display:grid;grid-template-columns:120px 1fr;align-items:center;gap:12px;height:28px}
.ct-tl-a{display:inline-flex;align-items:center;gap:8px;color:var(--i2);font-size:12px;white-space:nowrap;overflow:hidden}
.ct-tl-t{position:relative;display:block;height:100%}
.ct-tl-t i{position:absolute;top:8px;height:12px;border-radius:3px;background:var(--h);opacity:.85;transform-origin:left}
.new .ct-tl-t i{animation:ct-grow .6s var(--d) cubic-bezier(.3,.8,.2,1) both}
.ct-tl-t i.failed{background:var(--r)}.ct-tl-t i.waiting{background:var(--at)}.ct-tl-t i.idle{opacity:.25}
@keyframes ct-grow{from{transform:scaleX(0)}}
.ct-tl-r.ax{height:20px}
.ct-tl-t em{position:absolute;top:2px;transform:translateX(-50%);font-style:normal;font-size:12px;line-height:16px;color:var(--i3)}
.ct-tl-t em:first-child{transform:none}
.ct-now{position:absolute;top:0;bottom:0;width:1.5px;margin-left:-.75px;background:var(--ink)}

/* conflict */
.ct-vs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ct-side{min-width:0;padding:12px;border-radius:8px;background:var(--card);box-shadow:var(--sh);transition:opacity .3s,box-shadow .3s}
.ct-side.won{box-shadow:0 0 0 1.5px var(--ink),var(--sh)}.ct-side.lost{opacity:.45}
.ct-side-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.ct-side-h span{color:var(--i2)}
.ct-snip{padding:8px 12px;border-radius:6px;background:var(--wl);box-shadow:var(--ws);white-space:pre;overflow-x:auto}
.ct-q{margin-top:12px}
.ct-choice .ct-q{margin:0 0 8px}

/* choice */
.ct-choice{display:flex;flex-direction:column;gap:4px}
.ct-opt{display:flex;align-items:center;gap:12px;min-height:44px;padding:8px 12px;border-radius:8px;background:var(--card);box-shadow:var(--sh);transition:transform .12s,opacity .2s,box-shadow .2s}
.ct-opt:not(:disabled):hover{transform:translateY(-1px)}
.ct-opt kbd{display:grid;place-items:center;width:20px;height:20px;border-radius:4px;background:var(--wl);box-shadow:var(--ws)}
.ct-opt-t{flex:1;min-width:0;display:flex;gap:8px;flex-wrap:wrap}
.ct-opt-t span{color:var(--i2)}
.ct-opt.on{box-shadow:0 0 0 1.5px var(--ink),var(--sh)}.ct-opt.off{opacity:.4}
.ct-opt:disabled{cursor:default}

/* cost */
.ct-cost{display:flex;flex-direction:column;gap:12px}
.ct-track{height:8px;border-radius:4px;background:var(--wl);box-shadow:var(--ws);overflow:hidden}
.ct-bar{display:flex;gap:2px;height:100%}
.ct-bar i{height:100%;background:var(--h);transform-origin:left}
.new .ct-bar i{animation:ct-grow .7s cubic-bezier(.3,.8,.2,1) both}
.ct-legend{display:flex;flex-wrap:wrap;gap:4px 16px;color:var(--i2);font-size:12px}
.ct-legend>span{display:inline-flex;align-items:center;gap:4px}
.ct-legend .ct-dim{margin-left:4px}

/* diagram */
.ct-dia{border-radius:10px;background:var(--card);box-shadow:var(--sh);padding:8px}
.ct-dia svg{display:block;width:100%;height:auto;overflow:visible}
.ct-n rect{fill:var(--bg);stroke:var(--ln);stroke-width:1}
.ct-n text{fill:var(--ink);font-size:13px;text-anchor:middle;font-weight:550}
.ct-n.new rect{fill:color-mix(in oklab,var(--g) 10%,var(--card));stroke:color-mix(in oklab,var(--g) 50%,transparent)}
.ct-n.you rect{fill:var(--ink)}.ct-n.you text{fill:var(--inv)}
.ct-e{fill:none;stroke:var(--i3);stroke-width:1.5}
.ct-e.hot{stroke:var(--ink)}
.flow .ct-e.hot{stroke-dasharray:4 6;animation:ct-flow 1s linear infinite}
@keyframes ct-flow{to{stroke-dashoffset:-20}}
.ct-ah{fill:var(--i3)}
.ct-el{fill:var(--i3);font-size:12px;text-anchor:middle}

/* floating chips */
.ct-float{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:center;gap:8px;pointer-events:none}
.ct-chip{pointer-events:auto;display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 12px;border-radius:8px;background:var(--card);box-shadow:var(--sh);color:var(--ink);font-size:12px;animation:ct-in .24s both;transition:transform .12s}
.ct-chip:hover{transform:translateY(-1px)}.ct-chip:active{transform:scale(.97)}
.ct-chip.acc{color:var(--at)}

/* tooltips */
:where(.ct [data-tip]){position:relative}
.ct [data-tip]:hover::after{content:attr(data-tip);position:absolute;z-index:40;left:50%;bottom:calc(100% + 6px);transform:translateX(-50%);pointer-events:none;white-space:nowrap;padding:4px 8px;border-radius:6px;background:var(--tip);color:#fff;font:400 12px/16px var(--ct-font,Inter,ui-sans-serif,system-ui,sans-serif);letter-spacing:0;animation:ct-tip .14s .3s both}
@keyframes ct-tip{from{opacity:0}}

@media (max-width:560px){
  .ct-cells{max-width:none;justify-content:flex-start}
  .ct-in{padding-left:16px;padding-right:16px}
  .ct-tb{padding-left:0}.ct-turn .ct-ev{padding-left:0}
  .ct-diff.two{grid-template-columns:1fr}.ct-diff .ct-tree{position:static}
  .ct-vs{grid-template-columns:1fr}
  .ct-tl-r{grid-template-columns:88px 1fr}
  .ct-tools{opacity:1}
}
@media (prefers-reduced-motion:reduce){.ct *,.ct *::before,.ct *::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
`;

export default CaptainTranscript;
