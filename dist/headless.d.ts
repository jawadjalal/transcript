import { a as State, M as Message, d as DiffFile, h as Block, o as AgentType } from './captain-transcript-types-DZxWAwVj.js';
export { A as ActionEvent, m as AgentRef, n as AgentState, p as BlockBase, k as BlockProps, B as BlockType, q as BuiltinBlockType, l as CaptainMessage, C as ChoiceBlock, r as ChoiceOption, b as ConflictBlock, s as ConflictSide, c as CostBlock, t as CustomBlock, D as DiagramBlock, u as DiagramEdge, v as DiagramNode, w as DiffBlock, x as DiffHunk, y as DiffLine, e as DiffNote, E as EventMessage, F as FilesBlock, z as PlanBlock, P as PlanStep, G as PreviewBlock, H as SwarmAgent, S as SwarmAsk, I as SwarmBlock, J as SwarmLane, T as TerminalBlock, K as TestFailure, f as TestsBlock, L as TextBlock, N as Theme, O as ThinkingBlock, g as TimelineBlock, Q as TimelineSpan, j as TranscriptHandle, i as TranscriptProps, Y as YouMessage } from './captain-transcript-types-DZxWAwVj.js';
import 'react';

declare const reducedMotion: () => boolean;
declare function onTick(f: (t: number) => void): () => void;
declare const money: (v?: number) => string;
declare const dur: (ms: number) => string;
declare const clock: (ms: number) => string;
declare const plural: (n: number, w: string) => string;
declare const STATES: Record<State, string>;
declare const BLOCKS: readonly ["text", "thinking", "plan", "swarm", "diff", "files", "terminal", "preview", "tests", "timeline", "conflict", "choice", "cost", "diagram"];
declare const BLOCK_STATES: State[];
/** Some kinds say their live state in their own words. */
declare const WORDS: Partial<Record<string, Partial<Record<State, string>>>>;
declare const TITLES: Record<string, string>;
declare const stateWord: (b: Block, st: State) => string;
type TokenClass = 0 | 'c' | 's' | 'k' | 'n' | 't' | 'f' | 'p';
/** Split code into coloured tokens. Cached. */
declare function highlight(code: string, lang: string): Array<[TokenClass, string]>;
declare const langOf: (p?: string) => string;
interface TreeRow {
    dir?: boolean;
    name: string;
    depth: number;
    i?: number;
    path?: string;
    add?: number;
    del?: number;
    by?: DiffFile['by'];
}
/** Files as rows of a folder tree; single-child folders collapse into one row ("app/(auth)/sign-in"). */
declare function tree(files: Array<Pick<DiffFile, 'path' | 'add' | 'del' | 'by'>>): TreeRow[];
/** The block as plain text: what the copy action puts on the clipboard. A diff comes out as a unified diff. */
declare function toText(b: Block): string;
/** A short sentence about a block, for screen readers. */
declare function describe(b: Block, st: State, name?: string): string;
/** A first guess at a row's height, before it has been measured. Cached per message object. */
declare const estimate: (m: Message) => number;
/** Offsets of every row: o[i] is the top of row i, o[n] the total height. O(n). */
declare function offsets(messages: Message[], measured: Map<string, number>): Float64Array;
/** The row at height y, by binary search. */
declare function rowAt(o: Float64Array, y: number): number;
/** Blocks waiting on you, newest first: [row index, block id]. Looks at live turns only. */
declare function waitingIn(messages: Message[], limit?: number): Array<[number, string]>;
interface ListRow {
    message: Message;
    fresh: boolean;
    skim: boolean;
    height?: number;
}
interface UseTranscriptList {
    /** Put on the scrolling element. */
    scrollRef: React.RefObject<HTMLDivElement | null>;
    onScroll: () => void;
    /** Put on the element whose children are the rows. */
    rowsRef: React.RefObject<HTMLDivElement | null>;
    padTop: number;
    padBottom: number;
    /** Index of the first rendered row. */
    start: number;
    rows: ListRow[];
    atBottom: boolean;
    /** Messages that arrived while the reader was scrolled up. */
    unseen: number;
    /** Waiting blocks below the screen. */
    waitingBelow: Array<[number, string]>;
    scrollToIndex(i: number, blockId?: string | null, smooth?: boolean): void;
    scrollToBlock(id: string, smooth?: boolean): void;
    scrollToEnd(smooth?: boolean): void;
}
/**
 * Virtualises a thread: only rows near the screen are rendered, heights are measured as rows render,
 * the reader's place holds when something above changes height, and the list follows new messages while
 * the reader is at the bottom. While flinging, rows that were not drawn yet come back as skims (cheap
 * stand-ins) until scrolling settles. Rows appended at the end are marked fresh, so only they animate in.
 */
declare function useTranscriptList(messages: Message[], overscan?: number): UseTranscriptList;
/**
 * Watches the thread and returns the latest sentence worth announcing: the Captain's state changes,
 * a block that starts waiting on you, a reply that finished streaming, and tests that finished.
 * Streaming words are never announced one by one; a reply is read once, when it is complete.
 */
/** One sentence for the live log. `id` never changes, so a list keyed by it only ever adds nodes. */
interface Announcement {
    id: number;
    text: string;
}
declare function useAnnouncements(messages: Message[], name?: string): Announcement[];
/** Copy text to the clipboard; resolves false when the browser refuses. */
declare function copyText(s: string): Promise<boolean>;

declare function paths(rows: string[], ph: number): [string, string];
declare const ICONS: Record<string, string[]>;
declare const MARKS: Record<string, string[]>;
/** The built-in agent types: label, mark, and the --captain-type-* token for its colour (with the spec's value as fallback). */
declare const TYPES: Record<string, [label: string, mark: string, colour: string]>;
/** An agent type's label, mark and colour. Unknown types get a stable mark, and read --captain-type-<name> if the app sets it. */
declare const typeOf: (t: AgentType) => [string, string, string];
declare const hue: (t: AgentType) => string;
/** The Captain's state as twelve pixels of motion: a pure function of state and time, returned as an SVG path. */
declare function cells(s: string, t: number): string;

export { AgentType, BLOCKS, BLOCK_STATES, Block, DiffFile, ICONS, type ListRow, MARKS, Message, STATES, State, TITLES, TYPES, type TokenClass, type TreeRow, type UseTranscriptList, WORDS, cells, clock, copyText, describe, dur, estimate, highlight, hue, langOf, money, offsets, onTick, paths, plural, reducedMotion, rowAt, stateWord, toText, tree, typeOf, useAnnouncements, useTranscriptList, waitingIn };
