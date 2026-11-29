// Seeded demo data: every block in every state, a scripted Captain you can watch, and a long thread.
// Nothing here calls a model. The data lives in fixtures-impl.js; this file gives it types.
import type { ComponentType } from 'react';
import type { ActionEvent, Block, BlockType, Message, PlanStep, State } from './captain-transcript-types';
import * as data from './captain-transcript-fixtures-data';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const F = data as unknown as Record<string, any>;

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
export const BLOCK_TYPES: BlockType[] = F.BLOCK_TYPES;
export const PLAN: PlanStep[] = F.PLAN;
/** One block of this kind in this state, with demo data. */
export const block: (type: BlockType, state?: State, id?: string) => Block = F.block;
/** A two-message thread: you ask, the Captain answers with one block in this state. */
export const fixture: (type: BlockType, state?: State) => Message[] = F.fixture;
/** Every kind of block, finished, in one Captain turn. */
export const gallery: () => Message[] = F.gallery;
/** A long deterministic thread for scrolling tests. */
export const bigThread: (n?: number) => Message[] = F.bigThread;
/** A scripted Captain: the whole passkeys run in about 40 seconds. With auto, it answers its own questions after a pause. */
export const createSim: (opts?: { auto?: boolean; speed?: number; seed?: number }) => Sim = F.createSim;
/** The demo app's sign-in screen, before and after. */
export const SignIn: ComponentType<{ after?: boolean }> = F.SignIn;
