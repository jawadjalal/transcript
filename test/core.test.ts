import { describe as group, expect, it } from 'vitest';
import { highlight, tree, toText, describe, offsets, rowAt, waitingIn, estimate, stateWord, dur, clock, money } from '../src/captain-transcript-core';
import { cells, typeOf, paths, MARKS } from '../src/captain-transcript-marks';
import { block, bigThread, BLOCK_TYPES } from '../src/captain-transcript-fixtures';
import type { Message, State } from '../src/captain-transcript-types';

const STATES: State[] = ['thinking', 'planning', 'delegating', 'working', 'waiting', 'reviewing', 'done'];

group('formatting', () => {
  it('formats durations, clocks and money', () => {
    expect(dur(0)).toBe('0s'); expect(dur(61_000)).toBe('1m 1s'); expect(dur(3_720_000)).toBe('1h 2m');
    expect(clock(125_000)).toBe('2:05');
    expect(money(3.841)).toBe('$3.84');
  });
});

group('highlight', () => {
  it('keeps every character and colours keywords, strings and comments', () => {
    const src = "const a = 'x'; // note\nexport function f(n: number) { return n + 1 }";
    const t = highlight(src, 'ts');
    expect(t.map(x => x[1]).join('')).toBe(src);
    expect(t).toContainEqual(['k', 'const']);
    expect(t).toContainEqual(['s', "'x'"]);
    expect(t).toContainEqual(['c', '// note']);
    expect(t).toContainEqual(['f', 'f']);
  });
  it('handles shell and css', () => {
    expect(highlight('pnpm vitest run --reporter=dot', 'sh').map(x => x[1]).join('')).toBe('pnpm vitest run --reporter=dot');
    expect(highlight('a { color: #fff; }', 'css')).toContainEqual(['n', '#fff']);
  });
});

group('tree', () => {
  it('folds single-child folders and keeps file order', () => {
    const rows = tree([{ path: 'app/api/auth/passkey/route.ts', add: 3 }, { path: 'app/api/auth/session.ts' }, { path: 'README.md' }]);
    expect(rows[0]).toMatchObject({ dir: true, name: 'app/api/auth', depth: 0 });
    expect(rows.find(r => r.name === 'route.ts')).toMatchObject({ depth: 2, add: 3, i: 0 });
    expect(rows[rows.length - 1]).toMatchObject({ name: 'README.md', depth: 0 });
  });
});

group('toText', () => {
  it('writes a diff as a unified diff', () => {
    const t = toText(block('diff'));
    expect(t).toMatch(/^--- a\//); expect(t).toMatch(/\n\+\+\+ b\//); expect(t).toMatch(/\n@@ -\d+ \+\d+ @@\n/);
  });
  it('has text for every built-in block', () => {
    for (const ty of BLOCK_TYPES) expect(toText(block(ty)).length, ty).toBeGreaterThan(0);
  });
});

group('describe', () => {
  it('reads a waiting question with its answers', () => {
    expect(describe(block('choice', 'waiting'), 'waiting')).toMatch(/Who gets passkeys first\?: .+, .+/);
    expect(describe(block('swarm', 'waiting'), 'waiting')).toMatch(/tests-02 asks: .+ Answers: Fix it here, File it for later\./);
  });
  it('reads every block in every state without throwing', () => {
    for (const ty of BLOCK_TYPES) for (const s of STATES) expect(typeof describe(block(ty, s), s)).toBe('string');
  });
});

group('virtual list maths', () => {
  const msgs = bigThread(10_000);
  it('builds 10,000 offsets fast and finds rows by binary search', () => {
    const t0 = performance.now();
    const o = offsets(msgs, new Map());
    const ms = performance.now() - t0;
    expect(o.length).toBe(10_001);
    expect(ms).toBeLessThan(200);
    for (const i of [0, 1, 500, 9_999]) expect(rowAt(o, o[i]! + 1)).toBe(i);
    expect(rowAt(o, -50)).toBe(0);
  });
  it('uses measured heights over estimates', () => {
    const m = msgs.slice(0, 3) as [Message, Message, Message];
    const o = offsets(m, new Map([[m[1].id, 999]]));
    expect(o[2]! - o[1]!).toBe(999);
    expect(o[1]).toBe(estimate(m[0]));
  });
  it('finds blocks waiting on you, newest first', () => {
    const t: Message[] = [
      { id: 'a', role: 'captain', state: 'waiting', blocks: [block('plan', 'waiting', 'p1')] },
      { id: 'b', role: 'you', text: 'hi' },
      { id: 'c', role: 'captain', state: 'waiting', blocks: [block('choice', 'waiting', 'c1'), block('text', 'done', 't1')] },
      { id: 'd', role: 'captain', state: 'done', blocks: [block('plan', 'waiting', 'old')] },
    ];
    expect(waitingIn(t)).toEqual([[2, 'c1'], [0, 'p1']]);
  });
});

group('marks', () => {
  it('every state animates to a path inside 12 by 12', () => {
    for (const s of STATES) for (const t of [30, 450, 1200, 9000]) {
      const d = cells(s, t); expect(d.length).toBeGreaterThan(0);
      for (const m of d.matchAll(/M(\d+) (\d+)/g)) { expect(+m[1]!).toBeLessThan(12); expect(+m[2]!).toBeLessThan(12); }
    }
  });
  it('gives unknown agent types a stable mark and a token colour', () => {
    expect(typeOf('legal')).toEqual(typeOf('legal'));
    expect(typeOf('legal')[2]).toMatch(/^var\(--captain-type-legal, #/);
    expect(typeOf('review')[2]).toBe('var(--captain-type-review, #2E5BFF)');
  });
  it('draws marks from rows', () => { expect(paths(MARKS.captain!, 0)[0]).toMatch(/^M7 0h2v1h-2z/); });
  it('names state words per block', () => { expect(stateWord(block('terminal', 'working'), 'working')).toBe('Running'); expect(stateWord(block('plan', 'working'), 'working')).toBe('Agents working'); });
});
