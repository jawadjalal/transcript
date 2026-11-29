import type { Message, Block, BlockType, State, PlanStep, ActionEvent } from './captain-transcript';

export declare const BLOCK_TYPES: BlockType[];
export declare const BLOCK_STATES: State[];
export declare const PLAN: PlanStep[];
/** One block of this kind in this state, with demo data. */
export declare function block(type: BlockType, state?: State, id?: string): Block;
/** A two-message thread: you ask, the Captain answers with one block in this state. */
export declare function fixture(type: BlockType, state?: State): Message[];
/** Every kind of block, finished, in one Captain turn. */
export declare function gallery(): Message[];
/** A long deterministic thread for scrolling tests. */
export declare function bigThread(n?: number): Message[];
export interface Sim {
  readonly messages: Message[];
  subscribe(fn: (messages: Message[]) => void): () => void;
  start(): Sim;
  stop(): void;
  /** Answer what the Captain waits on: 'plan', 'ask' or 'conf'. */
  answer(gate: 'plan' | 'ask' | 'conf', value?: unknown): void;
  /** Pass the transcript's onAction events straight in. */
  act(e: ActionEvent): void;
}
/** A scripted Captain: the whole passkeys run in about 40 seconds. With auto, it answers its own questions after a pause. */
export declare function createSim(opts?: { auto?: boolean; speed?: number; seed?: number }): Sim;
/** The demo app's sign-in screen, before and after. */
export declare function SignIn(props: { after?: boolean }): import('react').ReactElement;
