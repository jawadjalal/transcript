// The headless core: state, the virtual list, keyboard-free helpers and screen-reader sentences. No styles, no markup.
export { useTranscriptList, useAnnouncements, toText, describe, highlight, langOf, tree, estimate, offsets, rowAt, waitingIn, copyText, onTick, reducedMotion, STATES, BLOCKS, BLOCK_STATES, TITLES, WORDS, stateWord, dur, clock, money, plural } from './captain-transcript-core';
export type { ListRow, UseTranscriptList, TreeRow, TokenClass } from './captain-transcript-core';
export { TYPES, typeOf, hue, cells, paths, MARKS, ICONS } from './captain-transcript-marks';
export * from './captain-transcript-types';
