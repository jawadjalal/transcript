import { ReactNode, CSSProperties } from 'react';

/** What the Captain, or one block, is doing right now. */
type State = 'thinking' | 'planning' | 'delegating' | 'working' | 'waiting' | 'reviewing' | 'done';
/** The agent kinds shared with the composer and the sidebar. Any other string gets a stable mark and colour. */
type AgentType = 'review' | 'tests' | 'build' | 'research' | 'security' | 'docs' | 'design' | 'ship' | (string & {});
interface AgentRef {
    id: string;
    type: AgentType;
}
type AgentState = 'queued' | 'working' | 'needs' | 'failed' | 'done';
interface BlockBase {
    id: string;
    /** Leave it out, or 'done', for a finished block. */
    state?: State;
    /** When this state began (ms since epoch). Live states show a timer. */
    since?: number;
    /** A title for the block's header. Each kind has a default. */
    title?: string;
    /** The agent that made it, shown in the header. */
    by?: AgentRef | AgentRef[] | null;
    /** While delegating: who it is being handed to. */
    to?: AgentRef | AgentRef[];
    /** Start folded to its header. */
    folded?: boolean;
}
interface TextBlock extends BlockBase {
    type: 'text';
    text: string;
    streaming?: boolean;
}
interface ThinkingBlock extends BlockBase {
    type: 'thinking';
    text: string;
    ms?: number;
}
interface PlanStep {
    id: string;
    title: string;
    type: AgentType;
    agents?: number;
}
interface PlanBlock extends BlockBase {
    type: 'plan';
    steps: PlanStep[];
}
interface SwarmAgent extends AgentRef {
    state: AgentState;
    step?: string;
    ms?: number;
}
interface SwarmLane {
    id: string;
    title: string;
    agents: SwarmAgent[];
}
interface SwarmAsk {
    from: AgentRef;
    text: string;
    options: string[];
}
interface SwarmBlock extends BlockBase {
    type: 'swarm';
    lanes: SwarmLane[];
    ask?: SwarmAsk | null;
}
type DiffLine = [' ' | '+' | '-', string];
interface DiffHunk {
    at?: [number, number];
    skip?: number;
    lines: DiffLine[];
}
interface DiffFile {
    path: string;
    add?: number;
    del?: number;
    by?: AgentRef;
    hunks: DiffHunk[];
}
interface DiffNote {
    line: number;
    by: AgentRef;
    text: string;
}
interface DiffBlock extends BlockBase {
    type: 'diff';
    files: DiffFile[];
    note?: DiffNote;
}
interface FilesBlock extends BlockBase {
    type: 'files';
    files: Array<Pick<DiffFile, 'path' | 'add' | 'del' | 'by'>>;
}
interface TerminalBlock extends BlockBase {
    type: 'terminal';
    cmd: string;
    lines?: string[];
    exit?: number | null;
    ms?: number | null;
}
interface PreviewBlock extends BlockBase {
    type: 'preview';
    url?: string;
    /** An image URL or any React node. With both, a slider sits between them. */
    before?: string | ReactNode;
    after?: string | ReactNode;
    /** 0 to 1: where the slider starts. Controlled when it changes. */
    split?: number;
    /** CSS aspect-ratio of the shot. Default '16 / 10'. */
    ratio?: string;
}
interface TestFailure {
    name: string;
    at?: string;
    message?: string;
}
interface TestsBlock extends BlockBase {
    type: 'tests';
    passed?: number;
    failed?: number;
    skipped?: number;
    ms?: number | null;
    /** One letter per test: p passed, f failed, s skipped, r not run yet. */
    cases?: string;
    failures?: TestFailure[];
}
interface TimelineSpan {
    t0: number;
    t1: number;
    label?: string;
    state?: 'failed' | 'waiting' | 'idle';
}
interface TimelineBlock extends BlockBase {
    type: 'timeline';
    ms: number;
    now?: number;
    lanes: Array<{
        agent: AgentRef;
        spans: TimelineSpan[];
    }>;
}
interface ConflictSide {
    agent: AgentRef;
    title: string;
    code?: string;
    lang?: string;
}
interface ConflictBlock extends BlockBase {
    type: 'conflict';
    question: string;
    a: ConflictSide;
    b: ConflictSide;
    options?: string[];
    picked?: 'a' | 'b' | (string & {}) | null;
}
interface ChoiceOption {
    id: string;
    label: string;
    detail?: string;
    cost?: string;
}
interface ChoiceBlock extends BlockBase {
    type: 'choice';
    question?: string;
    options: ChoiceOption[];
    picked?: string | null;
}
interface CostBlock extends BlockBase {
    type: 'cost';
    spent?: number;
    cap?: number;
    tokens?: number;
    agents?: number;
    items: Array<{
        type: AgentType;
        cost: number;
    }>;
}
interface DiagramNode {
    id: string;
    label: string;
    x: number;
    y: number;
    kind?: 'you' | 'new';
}
interface DiagramEdge {
    from: string;
    to: string;
    label?: string;
    hot?: boolean | number;
}
/** Nodes on a 0 to 100 grid. */
interface DiagramBlock extends BlockBase {
    type: 'diagram';
    h?: number;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
}
/** Your own block kind: render it with the `blocks` prop. */
interface CustomBlock extends BlockBase {
    type: `x-${string}`;
    [key: string]: unknown;
}
type Block = TextBlock | ThinkingBlock | PlanBlock | SwarmBlock | DiffBlock | FilesBlock | TerminalBlock | PreviewBlock | TestsBlock | TimelineBlock | ConflictBlock | ChoiceBlock | CostBlock | DiagramBlock | CustomBlock;
type BlockType = Block['type'];
type BuiltinBlockType = Exclude<BlockType, `x-${string}`>;
interface YouMessage {
    id: string;
    role: 'you';
    text: string;
    note?: string;
}
interface CaptainMessage {
    id: string;
    role: 'captain';
    state?: State;
    since?: number;
    name?: string;
    blocks: Block[];
    /** For a finished turn: how long it took, how many agents, what it cost. */
    ms?: number | null;
    agents?: number;
    cost?: number;
}
interface EventMessage {
    id: string;
    role: 'event';
    text: string;
    tone?: 'bad';
}
type Message = YouMessage | CaptainMessage | EventMessage;
interface ActionEvent {
    /** The block's id. */
    block: string;
    type: BlockType;
    /**
     * plan: approve, reorder, edit · swarm: answer · diff: accept, changes · terminal: run, always, deny ·
     * preview: ship, revert, split · tests: fix, ignore · conflict: pick · choice: pick · cost: raise, stop · diagram: approve, changes
     */
    action: string;
    value?: unknown;
}
/** Props every block body gets. */
interface BlockProps<B extends Block = Block> {
    block: B;
    /** The block's state, resolved (never undefined). */
    state: State;
    /** The state of the turn it sits in. */
    turn: State;
    act: (action: string, value?: unknown) => void;
}
type Theme = 'light' | 'dark' | 'system';
interface TranscriptProps {
    /** Controlled: the whole conversation. Give a message a new object only when it changes. */
    messages?: Message[];
    /** Uncontrolled: the first messages. Add more with the ref handle's append and update. */
    defaultMessages?: Message[];
    onAction?: (e: ActionEvent) => void;
    /** Leave it out to follow the page (.dark or [data-theme] on an ancestor). 'system' follows the OS. */
    theme?: Theme;
    /** Sets --captain-accent on this transcript. */
    accent?: string;
    /** The Captain's name in its turns. */
    name?: string;
    /** Reading column in px. Default 760. */
    width?: number;
    /** Extra px drawn above and below the screen. Default 800. */
    overscan?: number;
    /** Render your own block kinds, or replace a built-in one. */
    blocks?: Partial<Record<string, React.ComponentType<BlockProps<any>>>>;
    /** Called when someone copies a block's permalink. */
    onLink?: (blockId: string) => void;
    /** What to show with no messages. */
    empty?: ReactNode;
    /** Label for the conversation, read by screen readers. Default 'Conversation with the Captain'. */
    label?: string;
    dir?: 'ltr' | 'rtl';
    /**
     * Put the stylesheet (and the --captain-* tokens, if the page has none) in a <style> tag on mount. Default true.
     * Set false when you import 'captain-transcript/styles.css' yourself, for server rendering without a flash.
     */
    injectStyles?: boolean;
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
interface TranscriptHandle {
    scrollToBlock(id: string, smooth?: boolean): void;
    scrollToEnd(smooth?: boolean): void;
    /** Uncontrolled only: add messages at the end. */
    append(...m: Message[]): void;
    /** Uncontrolled only: change one message by id. */
    update(id: string, patch: Partial<Message> | ((m: Message) => Message)): void;
    readonly messages: Message[];
    readonly element: HTMLDivElement | null;
}

export type { ActionEvent as A, BlockType as B, ChoiceBlock as C, DiagramBlock as D, EventMessage as E, FilesBlock as F, PreviewBlock as G, SwarmAgent as H, SwarmBlock as I, SwarmLane as J, TestFailure as K, TextBlock as L, Message as M, Theme as N, ThinkingBlock as O, PlanStep as P, TimelineSpan as Q, SwarmAsk as S, TerminalBlock as T, YouMessage as Y, State as a, ConflictBlock as b, CostBlock as c, DiffFile as d, DiffNote as e, TestsBlock as f, TimelineBlock as g, Block as h, TranscriptProps as i, TranscriptHandle as j, BlockProps as k, CaptainMessage as l, AgentRef as m, AgentState as n, AgentType as o, BlockBase as p, BuiltinBlockType as q, ChoiceOption as r, ConflictSide as s, CustomBlock as t, DiagramEdge as u, DiagramNode as v, DiffBlock as w, DiffHunk as x, DiffLine as y, PlanBlock as z };
