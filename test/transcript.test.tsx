import { act, createRef } from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import axe from 'axe-core';
import { CaptainTranscript, Transcript } from '../src/captain-transcript';
import type { ActionEvent, Message, State, TranscriptHandle, BlockProps } from '../src/captain-transcript';
import { fixture, gallery, block, bigThread, BLOCK_TYPES } from '../src/captain-transcript-fixtures';

const STATES: State[] = ['thinking', 'planning', 'delegating', 'working', 'waiting', 'reviewing', 'done'];
const AXE = { rules: { 'color-contrast': { enabled: false } } }; // jsdom has no layout; e2e checks contrast in Chromium

async function violations(el: Element) {
  const r = await axe.run(el, AXE);
  return r.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(', ')}`);
}

describe('every block in every state', () => {
  for (const type of BLOCK_TYPES) for (const st of STATES) {
    it(`${type} · ${st}`, () => {
      const errs: unknown[] = []; const spy = vi.spyOn(console, 'error').mockImplementation((...a) => { errs.push(a); });
      const { container, unmount } = render(<div style={{ height: 800 }}><CaptainTranscript messages={fixture(type, st)} /></div>);
      const blk = container.querySelector(`[data-block="fx-${type}"]`);
      expect(blk).not.toBeNull();
      expect(blk!.getAttribute('data-state')).toBe(st);
      expect(errs).toEqual([]);
      spy.mockRestore(); unmount();
    });
  }
});

describe('accessibility (axe, jsdom)', () => {
  it('has no violations on the gallery', async () => {
    const { container } = render(<CaptainTranscript messages={gallery()} />);
    expect(await violations(container)).toEqual([]);
  });
  it('has no violations with every block waiting on you', async () => {
    const msgs: Message[] = [{ id: 'y', role: 'you', text: 'Go.' }, { id: 'c', role: 'captain', state: 'waiting', blocks: BLOCK_TYPES.map(t => block(t, 'waiting', 'w-' + t)) }];
    const { container } = render(<CaptainTranscript messages={msgs} />);
    expect(await violations(container)).toEqual([]);
  });
  it('has no violations mid-run, in the dark and right to left', async () => {
    const msgs: Message[] = [{ id: 'y', role: 'you', text: 'Go.' }, { id: 'c', role: 'captain', state: 'working', since: Date.now(), blocks: BLOCK_TYPES.map(t => block(t, 'working', 'k-' + t)) }];
    const { container } = render(<CaptainTranscript messages={msgs} theme="dark" dir="rtl" />);
    expect(await violations(container)).toEqual([]);
  });
  it('is a feed of articles with positions', () => {
    render(<CaptainTranscript messages={gallery()} label="Thread" />);
    const feed = screen.getByRole('feed', { name: 'Thread' });
    const arts = within(feed).getAllByRole('article');
    expect(arts).toHaveLength(2);
    expect(arts[1]).toHaveAttribute('aria-posinset', '2');
    expect(arts[1]).toHaveAttribute('aria-setsize', '2');
    expect(arts[1]).toHaveAccessibleName('Captain');
  });
  it('PageDown moves focus to the next message', () => {
    render(<CaptainTranscript messages={gallery()} />);
    const arts = screen.getAllByRole('article');
    arts[0]!.focus();
    fireEvent.keyDown(arts[0]!, { key: 'PageDown' });
    expect(document.activeElement).toBe(arts[1]);
  });
});

describe('actions', () => {
  it('approves a plan with Enter on the block and with the button', () => {
    const on = vi.fn<(e: ActionEvent) => void>();
    const { container } = render(<CaptainTranscript messages={fixture('plan', 'waiting')} onAction={on} />);
    const blk = container.querySelector<HTMLElement>('[data-block="fx-plan"]')!;
    expect(blk.tabIndex).toBe(0);
    fireEvent.keyDown(blk, { key: 'Enter' });
    expect(on).toHaveBeenLastCalledWith(expect.objectContaining({ block: 'fx-plan', type: 'plan', action: 'approve' }));
    fireEvent.click(screen.getByRole('button', { name: /Approve and start/ }));
    expect(on).toHaveBeenCalledTimes(2);
  });
  it('reorders plan steps from the keyboard and keeps focus on the moved step', () => {
    const on = vi.fn<(e: ActionEvent) => void>();
    render(<CaptainTranscript messages={fixture('plan', 'waiting')} onAction={on} />);
    const grips = screen.getAllByRole('button', { name: /^Move / });
    const first = grips[0]!.getAttribute('aria-label')!.split('.')[0]!;
    fireEvent.keyDown(grips[0]!, { key: 'ArrowDown' });
    const ev = on.mock.calls.at(-1)![0];
    expect(ev.action).toBe('reorder');
    expect((ev.value as Array<{ title: string }>)[1]!.title).toBe(first.replace(/^Move /, ''));
    expect(document.activeElement?.getAttribute('aria-label')).toMatch(/Step 2 of/);
  });
  it('edits a step title', () => {
    const on = vi.fn<(e: ActionEvent) => void>();
    render(<CaptainTranscript messages={fixture('plan', 'waiting')} onAction={on} />);
    fireEvent.click(screen.getAllByRole('button', { name: /\. Edit$/ })[0]!);
    const input = screen.getByRole('textbox', { name: 'Step title' });
    fireEvent.change(input, { target: { value: 'Passkeys on the server' } });
    fireEvent.blur(input);
    expect(on.mock.calls.at(-1)![0]).toMatchObject({ action: 'edit' });
    expect(screen.getByText('Passkeys on the server')).toBeInTheDocument();
  });
  it('answers with digit keys', () => {
    const on = vi.fn<(e: ActionEvent) => void>();
    const { container } = render(<CaptainTranscript messages={fixture('choice', 'waiting')} onAction={on} />);
    fireEvent.keyDown(container.querySelector('[data-block="fx-choice"]')!, { key: '2' });
    expect(on).toHaveBeenLastCalledWith(expect.objectContaining({ action: 'pick', value: 'web' }));
    expect(screen.getAllByRole('radio')[1]).toHaveAttribute('aria-checked', 'true');
  });
  it('moves the before and after slider with arrow keys and says where it is', () => {
    render(<CaptainTranscript messages={fixture('preview', 'waiting')} />);
    const s = screen.getByRole('slider', { name: 'Before and after' });
    expect(s).toHaveAttribute('aria-valuenow', '50');
    fireEvent.keyDown(s, { key: 'ArrowRight' });
    expect(s).toHaveAttribute('aria-valuenow', '55');
    fireEvent.keyDown(s, { key: 'End' });
    expect(s).toHaveAttribute('aria-valuetext', 'All before');
  });
  it('copies a block as text', async () => {
    render(<CaptainTranscript messages={fixture('terminal', 'done')} />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(expect.stringMatching(/^\$ pnpm vitest/));
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeInTheDocument();
  });
  it('folds a block from its header', () => {
    const { container } = render(<CaptainTranscript messages={fixture('diff', 'done')} />);
    const head = screen.getByRole('button', { name: /Changes/, expanded: true });
    fireEvent.click(head);
    expect(head).toHaveAttribute('aria-expanded', 'false');
    expect(container.querySelector('.ct-code')).toBeNull();
  });
});

describe('streaming and announcements', () => {
  it('announces a finished reply once, not word by word', () => {
    const base: Message[] = [{ id: 'y', role: 'you', text: 'Hi' }];
    const turn = (text: string, streaming: boolean, state: State): Message => ({ id: 'c', role: 'captain', state, blocks: [{ id: 't', type: 'text', text, streaming }] });
    const { rerender } = render(<CaptainTranscript messages={base} />);
    const log = screen.getByRole('log');
    rerender(<CaptainTranscript messages={[...base, turn('Hel', true, 'working')]} />);
    rerender(<CaptainTranscript messages={[...base, turn('Hello the', true, 'working')]} />);
    expect(log.textContent).not.toMatch(/Hel/);
    rerender(<CaptainTranscript messages={[...base, turn('Hello there.', false, 'done')]} />);
    expect(log.textContent).toMatch(/Captain: Hello there\./);
    expect(log.textContent!.match(/Hello there/g)).toHaveLength(1);
  });
  it('announces a block that starts waiting on you', () => {
    const { rerender } = render(<CaptainTranscript messages={fixture('choice', 'working')} />);
    rerender(<CaptainTranscript messages={fixture('choice', 'waiting')} />);
    expect(screen.getByRole('log').textContent).toMatch(/Who gets passkeys first\?/);
  });
  it('adds to the log without re-mounting earlier lines', () => {
    const base: Message[] = [{ id: 'y', role: 'you', text: 'Hi' }];
    const turn = (state: State, text = 'Done.'): Message => ({ id: 'c', role: 'captain', state, blocks: [{ id: 't', type: 'text', text, streaming: false }] });
    const { rerender } = render(<CaptainTranscript messages={base} />);
    rerender(<CaptainTranscript messages={[...base, turn('working', 'One.')]} />);
    const first = screen.getByRole('log').querySelector('p');
    expect(first).not.toBeNull();
    rerender(<CaptainTranscript messages={[...base, { id: 'c', role: 'captain', state: 'reviewing', blocks: [{ id: 't2', type: 'text', text: 'Two.', streaming: false }] }]} />);
    expect(screen.getByRole('log').querySelectorAll('p').length).toBeGreaterThan(1);
    expect(screen.getByRole('log').querySelector('p')).toBe(first);
  });
  it('PageDown inside a code region leaves the page alone', () => {
    const { container } = render(<div style={{ height: 800 }}><CaptainTranscript messages={fixture('diff', 'done')} /></div>);
    const code = container.querySelector<HTMLElement>('.ct-code-b')!;
    code.focus();
    const ev = fireEvent.keyDown(code, { key: 'PageDown' });
    expect(ev).toBe(true); // not prevented
    expect(document.activeElement).toBe(code);
  });
  it('does not read the history on mount', () => {
    render(<CaptainTranscript messages={gallery()} />);
    expect(screen.getByRole('log').textContent).toBe('');
  });
  it('fades in only the new words while streaming', () => {
    const m = (text: string): Message[] => [{ id: 'c', role: 'captain', state: 'working', blocks: [{ id: 't', type: 'text', text, streaming: true }] }];
    const { container, rerender } = render(<CaptainTranscript messages={m('one two')} />);
    rerender(<CaptainTranscript messages={m('one two three')} />);
    const fresh = [...container.querySelectorAll('.ct-prose .ct-nw')].map(n => n.textContent);
    expect(fresh).toEqual(['three']);
  });
  it('never renders unsafe link schemes', () => {
    render(<CaptainTranscript messages={[{ id: 'c', role: 'captain', blocks: [{ id: 't', type: 'text', text: '[ok](https://a.dev) [bad](javascript:alert(1))' }] }]} />);
    expect(screen.getByRole('link', { name: 'ok' })).toHaveAttribute('href', 'https://a.dev');
    expect(screen.queryByRole('link', { name: 'bad' })).toBeNull();
  });
});

describe('controlled and uncontrolled', () => {
  it('appends and updates through the handle when uncontrolled', () => {
    const ref = createRef<TranscriptHandle>();
    render(<CaptainTranscript ref={ref} defaultMessages={[{ id: 'y', role: 'you', text: 'First' }]} />);
    act(() => ref.current!.append({ id: 'y2', role: 'you', text: 'Second' }));
    expect(screen.getByText('Second')).toBeInTheDocument();
    act(() => ref.current!.update('y2', { text: 'Second, edited' } as Partial<Message>));
    expect(screen.getByText('Second, edited')).toBeInTheDocument();
    expect(ref.current!.messages).toHaveLength(2);
  });
  it('ignores append when controlled, with a warning', () => {
    const ref = createRef<TranscriptHandle>();
    const w = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<CaptainTranscript ref={ref} messages={[{ id: 'y', role: 'you', text: 'Only' }]} />);
    act(() => ref.current!.append({ id: 'z', role: 'you', text: 'Nope' }));
    expect(screen.queryByText('Nope')).toBeNull();
    expect(w).toHaveBeenCalled();
    w.mockRestore();
  });
});

describe('custom blocks and parts', () => {
  it('renders your own block kind through the blocks prop', () => {
    function Weather({ block, act }: BlockProps<{ id: string; type: `x-${string}`; city?: unknown }>) { return <button onClick={() => act('refresh')}>Weather in {String(block.city)}</button>; }
    const on = vi.fn();
    render(<CaptainTranscript onAction={on} blocks={{ 'x-weather': Weather }} messages={[{ id: 'c', role: 'captain', blocks: [{ id: 'w', type: 'x-weather', city: 'Oslo' }] }]} />);
    fireEvent.click(screen.getByRole('button', { name: 'Weather in Oslo' }));
    expect(on).toHaveBeenCalledWith({ block: 'w', type: 'x-weather', action: 'refresh', value: undefined });
  });
  it('composes from parts, with theme, accent and direction on the root', () => {
    const { container } = render(
      <Transcript.Root messages={gallery()} theme="dark" accent="#E5484D" dir="rtl">
        <Transcript.Viewport />
        <Transcript.Announcer />
      </Transcript.Root>,
    );
    const root = container.querySelector<HTMLElement>('.ct')!;
    expect(root).toHaveAttribute('data-theme', 'dark');
    expect(root).toHaveAttribute('dir', 'rtl');
    expect(root.style.getPropertyValue('--captain-accent')).toBe('#E5484D');
  });
  it('injects the stylesheet and tokens once', () => {
    render(<><CaptainTranscript messages={[]} /><CaptainTranscript messages={[]} /></>);
    expect(document.querySelectorAll('#captain-transcript-css')).toHaveLength(1);
    expect(document.querySelectorAll('#captain-tokens-css')).toHaveLength(1);
  });
});

describe('a long thread', () => {
  it('mounts a window of rows even when the scroller reports the whole thread height', () => {
    // regression: measured before its CSS landed, the scroller was 3.9M px tall and all 10,000 rows mounted (32 s to settle)
    const d = Object.getOwnPropertyDescriptor(Element.prototype, 'clientHeight')!;
    Object.defineProperty(Element.prototype, 'clientHeight', { configurable: true, get() { return 4_000_000; } });
    try {
      const { container, unmount } = render(<CaptainTranscript messages={bigThread(3000)} />);
      expect(container.querySelectorAll('.ct-row').length).toBeLessThan(60);
      unmount();
    } finally { Object.defineProperty(Element.prototype, 'clientHeight', d); }
  });
});
