import { ComponentType } from 'react';
import { B as BlockType, P as PlanStep, M as Message, A as ActionEvent, S as State, a as Block } from './captain-transcript-types-BHqphJgM.js';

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
declare const PLAN: PlanStep[];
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

export { BLOCK_TYPES, PLAN, SignIn, type Sim, bigThread, block, createSim, fixture, gallery };
