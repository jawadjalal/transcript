import { ComponentType } from 'react';
import { S as SwarmAsk, a as State, B as BlockType, C as ChoiceBlock, b as ConflictBlock, c as CostBlock, D as DiagramBlock, d as DiffFile, e as DiffNote, P as PlanStep, M as Message, A as ActionEvent, T as TerminalBlock, f as TestsBlock, g as TimelineBlock, h as Block } from './captain-transcript-types-DZxWAwVj.js';

interface Sim {
    readonly messages: Message[];
    subscribe(fn: (messages: Message[]) => void): () => void;
    start(): Sim;
    stop(): void;
    /** Answer what the Captain waits on: 'plan', 'ask' or 'conf'. */
    answer(gate: 'plan' | 'ask' | 'conf', value?: unknown): void;
    /** Pass the transcript's onAction events straight in. */
    act(e: ActionEvent): void;
}
declare const BLOCK_TYPES: BlockType[];
declare const BLOCK_STATES: State[];
declare const PLAN: PlanStep[];
declare const ASK: SwarmAsk;
declare const DIFF: DiffFile[];
declare const NOTE: DiffNote;
declare const TERM: Pick<TerminalBlock, 'cmd' | 'lines' | 'exit' | 'ms'>;
declare const TESTS: Omit<TestsBlock, 'id' | 'type'>;
declare const TESTS_FAIL: Omit<TestsBlock, 'id' | 'type'>;
declare const TIMELINE: Omit<TimelineBlock, 'id' | 'type'>;
declare const CONFLICT: Omit<ConflictBlock, 'id' | 'type'>;
declare const CHOICE: Omit<ChoiceBlock, 'id' | 'type'>;
declare const COST: Omit<CostBlock, 'id' | 'type'>;
declare const COST_NEAR: Omit<CostBlock, 'id' | 'type'>;
declare const DIAGRAM: Omit<DiagramBlock, 'id' | 'type'>;
declare const THINK: string;
declare const INTRO: string;
declare const OUTRO: string;
/** One block of this kind in this state, with demo data. */
declare const block: (type: BlockType, state?: State, id?: string) => Block;
/** A two-message thread: you ask, the Captain answers with one block in this state. */
declare const fixture: (type: BlockType, state?: State) => Message[];
/** Every kind of block, finished, in one Captain turn. */
declare const gallery: () => Message[];
/** A long deterministic thread for scrolling tests. */
declare const bigThread: (n?: number) => Message[];
/** A scripted Captain: the whole passkeys run in about 40 seconds. With auto, it answers its own questions after a pause. */
declare const createSim: (opts?: {
    auto?: boolean;
    speed?: number;
    seed?: number;
}) => Sim;
/** The demo app's sign-in screen, before and after. */
declare const SignIn: ComponentType<{
    after?: boolean;
}>;

export { ASK, BLOCK_STATES, BLOCK_TYPES, CHOICE, CONFLICT, COST, COST_NEAR, DIAGRAM, DIFF, INTRO, NOTE, OUTRO, PLAN, SignIn, type Sim, TERM, TESTS, TESTS_FAIL, THINK, TIMELINE, bigThread, block, createSim, fixture, gallery };
