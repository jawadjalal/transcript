import { fromUIMessages, toolOutputFor, toolState } from '../src/captain-transcript-ai-sdk';
import type { UIMessageLike } from '../src/captain-transcript-ai-sdk';
import type { CaptainMessage, PlanBlock, TerminalBlock } from '../src/captain-transcript-types';

const ui = (parts: UIMessageLike['parts']): UIMessageLike[] => [{ id: 'u1', role: 'user', parts: [{ type: 'text', text: 'Add passkeys.' }] }, { id: 'a1', role: 'assistant', parts }];

describe('fromUIMessages', () => {
  it('maps user text, assistant text and reasoning', () => {
    const m = fromUIMessages(ui([{ type: 'step-start' }, { type: 'reasoning', text: 'Four places.', state: 'done' }, { type: 'text', text: 'On it', state: 'streaming' }]), { status: 'streaming' });
    expect(m[0]).toEqual({ id: 'u1', role: 'you', text: 'Add passkeys.' });
    const c = m[1] as CaptainMessage;
    expect(c.state).toBe('working');
    expect(c.blocks.map(b => b.type)).toEqual(['thinking', 'text']);
    expect(c.blocks[1]).toMatchObject({ text: 'On it', streaming: true });
  });
  it('draws a plan tool call as a plan block waiting on you', () => {
    const m = fromUIMessages(ui([{ type: 'tool-plan', toolCallId: 'call_1', state: 'input-available', input: { title: 'Passkeys', steps: [{ title: 'Routes', type: 'build', agents: 2 }] } }]), { status: 'ready' });
    const c = m[1] as CaptainMessage, b = c.blocks[0] as PlanBlock;
    expect(c.state).toBe('waiting');
    expect(b).toMatchObject({ id: 'call_1', type: 'plan', state: 'waiting', title: 'Passkeys' });
    expect(b.steps[0]).toMatchObject({ id: 's0', title: 'Routes', type: 'build' });
  });
  it('shows a half-streamed tool input as a ghost, with arrays filled in', () => {
    const m = fromUIMessages(ui([{ type: 'tool-swarm', toolCallId: 'c2', state: 'input-streaming', input: { lanes: [{ title: 'Routes' }] } }]), { status: 'streaming' });
    const b = (m[1] as CaptainMessage).blocks[0]!;
    expect(b.state).toBe('thinking');
    expect(b).toMatchObject({ lanes: [{ id: 'l0', title: 'Routes', agents: [] }] });
  });
  it('folds an answer back into the block', () => {
    const steps = [{ id: 'b', title: 'B', type: 'tests' }, { id: 'a', title: 'A', type: 'build' }];
    const m = fromUIMessages(ui([{ type: 'tool-plan', toolCallId: 'c', state: 'output-available', input: { steps: steps.slice().reverse() }, output: { action: 'approve', value: steps } }]));
    const b = (m[1] as CaptainMessage).blocks[0] as PlanBlock;
    expect(b.state).toBe('done');
    expect(b.steps.map(s => s.id)).toEqual(['b', 'a']);
  });
  it('draws an unknown tool as a call with its result', () => {
    const m = fromUIMessages(ui([{ type: 'dynamic-tool', toolName: 'search_docs', toolCallId: 'd', state: 'output-available', input: { q: 'passkeys' }, output: { hits: 3 } }]));
    const b = (m[1] as CaptainMessage).blocks[0] as TerminalBlock;
    expect(b).toMatchObject({ type: 'terminal', title: 'search_docs', cmd: 'search_docs({ "q": "passkeys" })', exit: 0, state: 'done' });
    expect(b.lines!.join('\n')).toContain('"hits": 3');
  });
  it('says when a tool failed', () => {
    const m = fromUIMessages(ui([{ type: 'tool-tests', toolCallId: 't', state: 'output-error', input: { passed: 1 }, errorText: 'runner crashed' }]));
    const blocks = (m[1] as CaptainMessage).blocks;
    expect(blocks[1]).toMatchObject({ type: 'text', text: '**tests failed:** runner crashed' });
  });
  it('maps data parts to blocks and lets you map tools yourself', () => {
    const m = fromUIMessages(ui([{ type: 'data-cost', id: 'cost1', data: { spent: 1.2, items: [] } }, { type: 'tool-weather', toolCallId: 'w', state: 'output-available', output: { c: 4 } }]), {
      tools: { weather: c => ({ id: c.id, type: 'x-weather', temp: (c.output as { c: number }).c }) },
    });
    const blocks = (m[1] as CaptainMessage).blocks;
    expect(blocks[0]).toMatchObject({ id: 'cost1', type: 'cost', spent: 1.2, state: 'done' });
    expect(blocks[1]).toEqual({ id: 'w', type: 'x-weather', temp: 4 });
  });
  it('shows the Captain thinking after you send', () => {
    const m = fromUIMessages([{ id: 'u', role: 'user', parts: [{ type: 'text', text: 'Go' }] }], { status: 'submitted' });
    expect(m[1]).toMatchObject({ role: 'captain', state: 'thinking', blocks: [] });
  });
  it('maps tool states', () => {
    expect(toolState('input-streaming', false)).toBe('thinking');
    expect(toolState('input-available', true)).toBe('waiting');
    expect(toolState('input-available', false)).toBe('working');
    expect(toolState('output-available', true)).toBe('done');
    expect(toolState('output-available', false, true)).toBe('working');
    expect(toolState('approval-responded', false)).toBe('working');
  });
});

describe('toolOutputFor', () => {
  it('turns an action on a tool block into a tool output', () => {
    const msgs = ui([{ type: 'tool-choice', toolCallId: 'k', state: 'input-available', input: { options: [{ id: 'web', label: 'Web' }] } }]);
    expect(toolOutputFor({ block: 'k', type: 'choice', action: 'pick', value: 'web' }, msgs)).toEqual({ tool: 'choice', toolCallId: 'k', output: { action: 'pick', value: 'web' } });
    expect(toolOutputFor({ block: 'nope', type: 'choice', action: 'pick' }, msgs)).toBeNull();
    expect(toolOutputFor({ block: 'k', type: 'plan', action: 'reorder', value: [] }, msgs)).toBeNull();
  });
});

describe('caching', () => {
  it('keeps finished turns as the same objects across calls', () => {
    const msgs = ui([{ type: 'text', text: 'Done.' }]);
    const a = fromUIMessages(msgs, { status: 'ready' }), b = fromUIMessages(msgs, { status: 'ready' });
    expect(b[1]).toBe(a[1]);
    const c = fromUIMessages([...msgs, { id: 'u2', role: 'user', parts: [{ type: 'text', text: 'More' }] }], { status: 'submitted' });
    expect(c[1]).toBe(a[1]);
    expect(c.at(-1)).toMatchObject({ role: 'captain', state: 'thinking' });
  });
  it('maps the streaming message again when it changes', () => {
    const m1 = ui([{ type: 'text', text: 'On', state: 'streaming' }]);
    const a = fromUIMessages(m1, { status: 'streaming' });
    const m2: UIMessageLike[] = [m1[0]!, { ...m1[1]!, parts: [{ type: 'text', text: 'On it', state: 'streaming' }] }];
    const b = fromUIMessages(m2, { status: 'streaming' });
    expect((b[1] as CaptainMessage).blocks[0]).toMatchObject({ text: 'On it' });
    expect(b[0]).toBe(a[0]);
  });
});

describe('found in review', () => {
  const freeze = <T,>(o: T): T => { if (o && typeof o === 'object') { Object.values(o).forEach(freeze); Object.freeze(o); } return o; };
  it("never writes into useChat's messages", () => {
    const parts = freeze([
      { type: 'tool-swarm', toolCallId: 's', state: 'input-available', input: { lanes: [{ title: 'Routes', type: 'build', agents: 3 }] } },
      { type: 'tool-plan', toolCallId: 'p', state: 'input-streaming', input: { steps: [{ title: 'A' }] } },
      { type: 'tool-conflict', toolCallId: 'c', state: 'input-available', input: { a: { title: 'Left' }, b: {} } },
    ]) as UIMessageLike['parts'];
    const m = fromUIMessages(ui(parts), { status: 'streaming' });
    expect((m[1] as CaptainMessage).blocks).toHaveLength(3);
    expect((parts![0] as { input: { lanes: Array<{ agents: unknown }> } }).input.lanes[0]!.agents).toBe(3);
  });
  it('a stopped run stops looking busy once another turn follows', () => {
    const msgs = ui([{ type: 'tool-swarm', toolCallId: 's', state: 'input-available', input: { lanes: [] } }]);
    expect((fromUIMessages(msgs, { status: 'ready' })[1] as CaptainMessage).state).toBe('working');
    const next = [...msgs, { id: 'u2', role: 'user' as const, parts: [{ type: 'text', text: 'Again.' }] }];
    expect((fromUIMessages(next, { status: 'submitted' })[1] as CaptainMessage).state).toBe('done');
  });
  it('a denied or still-streaming call is not exit 0', () => {
    const at = (p: Record<string, unknown>) => (fromUIMessages(ui([{ type: 'dynamic-tool', toolName: 'deploy', toolCallId: 'd', input: {}, ...p } as NonNullable<UIMessageLike['parts']>[number]]))[1] as CaptainMessage).blocks[0] as TerminalBlock;
    expect(at({ state: 'output-denied' })).toMatchObject({ exit: 1, lines: ['denied'] });
    expect(at({ state: 'output-available', preliminary: true, output: { n: 1 } }).exit).toBeNull();
    expect(at({ state: 'output-available', output: { n: 2 } }).exit).toBe(0);
  });
});
