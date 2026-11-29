import type { CSSProperties, ReactNode, ForwardRefExoticComponent, RefAttributes } from 'react';

/** What the Captain, or one block, is doing right now. */
export type State = 'thinking' | 'planning' | 'delegating' | 'working' | 'waiting' | 'reviewing' | 'done';
/** The eight agent kinds shared with composer and the sidebar. Any other string gets a stable mark and colour. */
export type AgentType = 'review' | 'tests' | 'build' | 'research' | 'security' | 'docs' | 'design' | 'ship' | (string & {});
export interface AgentRef { id: string; type: AgentType }
export type AgentState = 'queued' | 'working' | 'needs' | 'failed' | 'done';

interface BlockBase {
  id: string;
  /** Leave it out, or 'done', for a finished block. */
  state?: State;
  /** When this state began (ms since epoch); live states show a timer. */
  since?: number;
  /** A title in the block's header. Each kind has a default. */
  title?: string;
  /** The agent that made it, shown in the header. */
  by?: AgentRef | AgentRef[] | null;
  /** While delegating: who it is being handed to. */
  to?: AgentRef | AgentRef[];
  /** Start folded to its header. */
  folded?: boolean;
}
export interface TextBlock extends BlockBase { type: 'text'; text: string; streaming?: boolean }
export interface ThinkingBlock extends BlockBase { type: 'thinking'; text: string; ms?: number }
export interface PlanStep { id: string; title: string; type: AgentType; agents?: number }
export interface PlanBlock extends BlockBase { type: 'plan'; steps: PlanStep[] }
export interface SwarmAgent extends AgentRef { state: AgentState; step?: string; ms?: number }
export interface SwarmBlock extends BlockBase {
  type: 'swarm';
  lanes: Array<{ id: string; title: string; agents: SwarmAgent[] }>;
  /** A question one agent is asking, shown when the block is waiting. */
  ask?: { from: AgentRef; text: string; options: string[] } | null;
}
export type DiffLine = [' ' | '+' | '-', string];
export interface DiffFile { path: string; add?: number; del?: number; by?: AgentRef; hunks: Array<{ at?: [number, number]; skip?: number; lines: DiffLine[] }> }
export interface DiffBlock extends BlockBase { type: 'diff'; files: DiffFile[]; note?: { line: number; by: AgentRef; text: string } }
export interface FilesBlock extends BlockBase { type: 'files'; files: Array<Pick<DiffFile, 'path' | 'add' | 'del' | 'by'>> }
export interface TerminalBlock extends BlockBase { type: 'terminal'; cmd: string; lines?: string[]; exit?: number | null; ms?: number | null }
export interface PreviewBlock extends BlockBase {
  type: 'preview'; url?: string;
  /** An image URL or any React node. With both before and after, a slider sits between them. */
  before?: string | ReactNode; after?: string | ReactNode;
  /** 0 to 1, where the slider sits. */
  split?: number; ratio?: string;
}
export interface TestsBlock extends BlockBase {
  type: 'tests'; passed?: number; failed?: number; skipped?: number; ms?: number | null;
  /** One letter per test: p passed, f failed, s skipped, r not run yet. */
  cases?: string;
  failures?: Array<{ name: string; at?: string; message?: string }>;
}
export interface TimelineBlock extends BlockBase {
  type: 'timeline'; ms: number; now?: number;
  lanes: Array<{ agent: AgentRef; spans: Array<{ t0: number; t1: number; label?: string; state?: 'failed' | 'waiting' | 'idle' }> }>;
}
export interface ConflictSide { agent: AgentRef; title: string; code?: string; lang?: string }
export interface ConflictBlock extends BlockBase { type: 'conflict'; question: string; a: ConflictSide; b: ConflictSide; options?: string[]; picked?: 'a' | 'b' | string | null }
export interface ChoiceBlock extends BlockBase { type: 'choice'; question?: string; options: Array<{ id: string; label: string; detail?: string; cost?: string }>; picked?: string | null }
export interface CostBlock extends BlockBase { type: 'cost'; spent?: number; cap?: number; tokens?: number; agents?: number; items: Array<{ type: AgentType; cost: number }> }
export interface DiagramBlock extends BlockBase {
  type: 'diagram'; h?: number;
  /** x and y on a 0 to 100 grid. kind 'you' is ink, 'new' is green. */
  nodes: Array<{ id: string; label: string; x: number; y: number; kind?: 'you' | 'new' }>;
  edges: Array<{ from: string; to: string; label?: string; hot?: boolean | number }>;
}
export type Block = TextBlock | ThinkingBlock | PlanBlock | SwarmBlock | DiffBlock | FilesBlock | TerminalBlock | PreviewBlock | TestsBlock | TimelineBlock | ConflictBlock | ChoiceBlock | CostBlock | DiagramBlock;
export type BlockType = Block['type'];

export type Message =
  | { id: string; role: 'you'; text: string; note?: string }
  | { id: string; role: 'captain'; state?: State; since?: number; blocks: Block[]; name?: string; /** for a finished turn: */ ms?: number | null; agents?: number; cost?: number }
  | { id: string; role: 'event'; text: string; tone?: 'bad' };

export interface ActionEvent {
  block: string; type: BlockType;
  /** approve, reorder, edit (plan) · answer (swarm) · accept, changes (diff) · run, always, deny (terminal) · ship, revert (preview) · fix, ignore (tests) · pick (conflict, choice) · raise, stop (cost) · approve, changes (diagram) */
  action: string;
  value?: unknown;
}

export interface CaptainTranscriptProps {
  messages: Message[];
  onAction?: (e: ActionEvent) => void;
  theme?: 'light' | 'dark' | 'auto';
  /** The one colour, for what needs you. */
  accent?: string;
  /** The Captain's name in its turns. */
  name?: string;
  /** Reading column in px. Default 760. */
  width?: number;
  /** Extra px drawn above and below the screen. Default 800. */
  overscan?: number;
  /** Called when someone copies a block's permalink. */
  onLink?: (blockId: string) => void;
  /** What to show with no messages. */
  empty?: ReactNode;
  className?: string;
  style?: CSSProperties;
}
export interface CaptainTranscriptHandle {
  scrollToBlock(id: string, smooth?: boolean): void;
  scrollToEnd(smooth?: boolean): void;
  element: HTMLDivElement | null;
}
export declare const CaptainTranscript: ForwardRefExoticComponent<CaptainTranscriptProps & RefAttributes<CaptainTranscriptHandle>>;
export default CaptainTranscript;
export declare const STATES: Record<State, string>;
export declare const BLOCKS: BlockType[];
export declare const TYPES: Record<string, [label: string, mark: string, colour: string]>;
/** The block as plain text: what the copy action puts on the clipboard. */
export declare function toText(b: Block): string;
/** The stylesheet. It is added to the page on first render; export it if you render on the server. */
export declare const CSS: string;
