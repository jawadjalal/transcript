# Captain transcript

## Now in Captain UI

The transcript now lives in Captain UI, and this registry item installs that version. Install line is unchanged: `npx shadcn@latest add https://captain-transcript.vercel.app/r/captain-transcript.json`. The item is a pointer to https://captain-ui.vercel.app/r/transcript.json. The previous version is still available as `captain-transcript-legacy` at https://captain-transcript.vercel.app/r/captain-transcript-legacy.json, for anyone who wants the old look.

A chat transcript for coding with a Captain: one agent you talk to, which plans the work and runs swarms of agents for you. The Captain's turns are drawn, not just written:

- a plan you can drag, edit and approve
- a swarm you can watch fan out, fill and finish
- diffs with a file tree, and a terminal that folds
- the running app, with a before and after you drag between
- tests, a timeline of what each agent did, a merge conflict that asks one question
- small pieces of UI the Captain hands you: a choice, a cost, a diagram

Live playground: https://captain-transcript.vercel.app · Docs: https://captain-transcript.vercel.app/docs

Typed React, no other dependency. MIT. It sits above [composer](https://github.com/jawadjalal/composer) and beside the [Captain sidebar](https://github.com/jawadjalal/sidebar), and it shares their vocabulary: the same Captain mark, states, agent types and pixel marks.

![The plan, approved, and the swarm it started](media/still-swarm.jpg)

![The running app, before and after](media/still-preview.jpg)

![Dark, a reviewer's note on the diff](media/still-dark.png)

Watch the 16:9 film: [captain-transcript-16x9.mp4](media/captain-transcript-16x9.mp4)

## The blocks

A Captain turn is a list of blocks. Each block has its own design, not a shared card:

| Block | What it draws |
|---|---|
| `thinking` | Dim text with a live timer, which folds to "Thought for 12s" |
| `text` | Prose that streams in a word at a time. `code`, **bold**, `#212` and links come through |
| `plan` | Steps on a raised sheet. Drag one to reorder it, click a title to edit it, remove or add steps, then approve |
| `swarm` | One cell per agent, grouped by the step it is on. Wells fill with the agent's colour while it works and turn solid when it finishes. An agent's question shows under its swarm, with the answers as buttons |
| `diff` | A file tree with counts beside the code, with syntax colour, line numbers and folded unchanged lines. A reviewer's note sits on the line it is about |
| `files` | The tree on its own |
| `terminal` | The one dark slab. It shows the last five lines, with the rest one click away, plus the exit code and time |
| `preview` | The running app in a window. Give it a before and an after and a slider sits between them (drag it, or use the arrow keys) |
| `tests` | The pass count, large, over one square per test, and each failure with its message |
| `timeline` | One lane per agent on a time axis, with failures and waits marked |
| `conflict` | Two agents' answers side by side, and one question |
| `choice` | Numbered options, answered by click or digit key |
| `cost` | Spend against the cap, split by agent type |
| `diagram` | Nodes and curved edges. They flow while the Captain works |

Every block has a state, and each state is designed:
- **thinking:** a ghost shaped like the block that is coming
- **planning:** the block writes itself in
- **delegating:** the agents taking it on fly into its header
- **working:** live counts and timers
- **waiting** (on you): its buttons, in the one accent colour
- **reviewing:** a scan passes over it
- **done:** quiet, foldable

Every block also has a copy action (it copies the block as plain text, so a diff comes out as a unified diff) and a permalink (`#ct-<id>`, which scrolls to the block and marks it).

## Reading a long thread

- Only what is on screen is in the DOM. Heights are measured as rows render, and your place holds when something above you changes height.
- At the bottom, it follows new messages. Scroll up and it stays put; a "Jump to latest" chip counts what arrived.
- A "1 needs you" chip appears when a block that is waiting on you is below the screen.

## Install

**shadcn** (the source lands in your components folder, so you own it):

```sh
npx shadcn@latest add https://captain-transcript.vercel.app/r/captain-transcript.json
```

Add `captain-transcript-fixtures.json` for the demo data and `captain-tokens.json` for the shared `--captain-*` stylesheet. The copied source passes `strict`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax` and `checkJs`, the settings create-t3-app ships with.

**From GitHub** (not on npm; the built `dist/` is committed):

```sh
npm i github:jawadjalal/transcript
```

**No build step:** `dist/index.js` is one ES module whose only import is React. Map `react`, `react/jsx-runtime` and `react-dom/client` in an import map and load it from jsDelivr (the playground's HTML export writes this).

Docs, with every part's props: https://captain-transcript.vercel.app/docs

## Use it

```tsx
'use client';
import { CaptainTranscript, type Message } from '@/components/captain-transcript';

<div style={{ height: 600 }}>
  <CaptainTranscript
    messages={messages}            // or defaultMessages, plus ref.append / ref.update
    onAction={e => captain.act(e)} // { block, type, action, value }: approve, answer, pick, accept, run, ship…
  />
</div>
```

Or arrange the parts yourself:

```tsx
<Transcript.Root messages={messages} onAction={onAction} theme="dark">
  <Transcript.Viewport />
  <Transcript.Float><Transcript.NeedsYou /><Transcript.JumpToLatest /></Transcript.Float>
  <Transcript.Announcer />
</Transcript.Root>
```

- `captain-transcript/headless`: the state with no markup: `useTranscriptList` (the virtual list), `useAnnouncements`, `toText`, `describe`, `highlight`.
- `captain-transcript/ai-sdk`: `fromUIMessages(messages, { status })` draws `useChat` messages, with tool calls as blocks; `toolOutputFor(e, messages)` answers a waiting tool block through `addToolOutput`.
- `blocks={{ 'x-deploy': Deploy }}` renders your own block kinds inside the same shell (header, copy, permalink, folding, keys).

## With the Vercel AI SDK

```tsx
const { messages, status, addToolOutput } = useChat({ sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls });
<CaptainTranscript
  messages={fromUIMessages(messages, { status })}
  onAction={e => { const out = toolOutputFor(e, messages); if (out) addToolOutput(out); }}
/>
```

A tool named after a block (`plan`, `swarm`, `diff`, `terminal`, `tests`, `choice`…) draws as that block, with its input as the block's data and its output merged over it. A tool with no `execute` waits for you; an `async *execute` streams progress, so a swarm's cells fill live. Any other tool draws as a call with its result. [`examples/t3`](examples/t3) is a full Captain chat on create-t3-app, with Morph or a scripted model.

## Theming

Every value is a `--captain-*` variable from the shared token set ([TOKENS.md](https://github.com/jawadjalal/composer/blob/main/TOKENS.md)), the same one composer and the sidebar read. Rules sit at zero specificity under `.ct`. Derived values (sink, blur, inner radii, accent tints) are declared again on the transcript's root, so `--captain-depth`, `--captain-glass`, `--captain-radius` and `--captain-accent` set on one transcript reshape that transcript. Dark follows `.dark` or `[data-theme]` on any ancestor, or the `theme` prop. For server rendering with no flash, `import 'captain-transcript/styles.css'` and pass `injectStyles={false}`.

## Accessibility

- The thread is an ARIA `feed` of `article`s with positions; PageDown and PageUp move between messages.
- A visually hidden `role="log"` reads the Captain's state changes, blocks that start waiting on you (with the question and the answers), test results, and each reply once it has finished streaming. Never word by word.
- Plan steps reorder with the arrow keys on their handle and say where they landed. The before and after is a `slider` with arrows, Home and End.
- Right to left mirrors the layout (code, the timeline and previews stay left to right). Reduced motion stops every loop.
- **axe: 0 violations** (WCAG 2.2 AA and best practice) in Playwright on the gallery in light and dark, every block waiting, working, reviewing and delegating, right to left, and a live run mid-swarm and at the end. Also in jsdom on three thread shapes.

## Try it

`index.html` is the playground: pick the data (the live run, every block, one block in one state, 10,000 messages, empty), set the theme, column width and accent, then copy the code for React or plain HTML. The real composer sits under it. Everything in the playground is a scripted simulation; no model is called.

## Data

```ts
type Message =
  | { id, role: 'you', text }
  | { id, role: 'captain', state?, since?, blocks: Block[], ms?, agents?, cost? }
  | { id, role: 'event', text, tone? };

// a block: { id, type, state?, since?, title?, by?, to?, ...the kind's own fields }
{ id: 'plan', type: 'plan', state: 'waiting', steps: [{ id, title, type: 'build', agents: 3 }] }
{ id: 'sw', type: 'swarm', lanes: [{ id, title, agents: [{ id: 'tests-02', type: 'tests', state: 'working' }] }] }
{ id: 'd', type: 'diff', files: [{ path, add, del, hunks: [{ at: [12, 12], lines: [['+', 'code'], ['-', 'old'], [' ', 'same']] }] }] }
{ id: 'p', type: 'preview', url, before: '/before.png', after: <App /> }
```

Agent types are `review`, `tests`, `build`, `research`, `security`, `docs`, `design` and `ship`, each with its own mark and colour, the same as in composer and the sidebar. Any other string gets a stable mark, and reads `--captain-type-<name>` if you set it.

Give a message a new object only when something in it changes. Rows are memoised by message, so a live swarm re-renders one row, not the thread.

## Every state is a fixture

```js
import { fixture, gallery, bigThread, createSim, BLOCK_TYPES, BLOCK_STATES } from 'captain-transcript/fixtures';

<CaptainTranscript messages={fixture('swarm', 'waiting')} />   // 14 blocks × 7 states
<CaptainTranscript messages={gallery()} />                     // every block in one turn
<CaptainTranscript messages={bigThread(10000)} />              // a long, deterministic thread

const sim = createSim();                 // the whole passkeys run, scripted
sim.subscribe(setMessages); sim.start(); // pass onAction={e => sim.act(e)} to answer it yourself
```

## Keys

| | |
|---|---|
| 1 to 9 | Answer a waiting block: plan, swarm question, conflict, choice |
| Enter | A waiting block's main action |
| ← → Home End | Move the before/after slider |
| ↑ ↓ on a step's handle | Reorder a plan |
| PageDown, PageUp | Next or previous message |

## On create-t3-app

[`examples/t3`](examples/t3) is a fresh create-t3-app (Next.js 15 App Router, Tailwind v4) with the transcript added from the shadcn registry and a Captain chat on the Vercel AI SDK. With `MORPH_API_KEY` set the Captain is a real model; without it, a scripted model plays the same run through the real `streamText` tool loop.

![The T3 example: the plan approved, the swarm finished, the tests and the reply](media/t3-example.jpg)

Measured on a 2 vCPU Linux box, 29 Nov 2026:

- **Clean clone to a working chat: 50 s.** Clone 0.7 s, `npm ci` with an empty cache 22.6 s, `npm run dev` serving 10.2 s, then a full run with the plan approved to the final reply 15.8 s.
- **A new app from nothing: 100 s.** `create-t3-app` 28.8 s, `shadcn init` 23.9 s, `shadcn add` 3.5 s, `npm i ai` 3.2 s, four files copied in, dev serving, then the chat. `tsc` is clean under T3's settings.
- **With Morph:** a real five-step plan, approved, a swarm of ten agents, tests and the reply in 11.5 to 15 s, with no console errors.
- `next build`: the page is 76.3 kB, 179 kB first load.

## Tested

- **153 unit tests** (Vitest, jsdom): every block in every state, axe on each, actions, announcements, controlled and uncontrolled, custom blocks, the AI SDK adapter (including that it never writes into useChat's messages), the list maths.
- **17 end-to-end tests** (Playwright, Chromium), with **zero axe violations** (WCAG 2.0, 2.1, 2.2 A and AA, and best practice) on: the gallery in light and dark, every block waiting in light and dark, every block working, reviewing and delegating, right to left, and a live run mid-swarm and at the end. They also drive the plan from the keyboard and by dragging, the before and after slider, jump to latest, reduced motion and the dark tokens.
- **An independent review** (a second model reading the source cold) found ten bugs: scroll anchoring over unmeasured rows, rows not re-observed after a remount, the adapter writing into useChat's messages, a stopped run stuck as working, the live log re-reading itself, plan focus and drag slips, a denied call showing exit 0, PageDown stolen from code, and Copy saying it copied when it didn't. All ten are fixed, with tests where jsdom can reach.
- **CI** runs on every push and pull request: the token check against composer, typecheck, unit tests, build (and that the committed `dist` matches it), the size budget, the registry build (and that `r/` matches it), the end-to-end tests, and a `next build` of the T3 example.

## Performance, measured

Measured on 29 Nov 2026 in headless Chromium on a 2 vCPU Linux box with no GPU, so everything is drawn in software. Each run is 10 seconds of real time against `perf.html`, which renders `bigThread(n)` from the built `dist`: every kind of block, finished. The script is `demo/perf.mjs`.

| 10,000 messages | fps | p95 frame | Frames over 20 ms | Rows in the DOM |
|---|---|---|---|---|
| Empty page (the box's ceiling) | 60.2 | 16.7 ms | 0 of 602 | |
| Still | 60.2 | 16.8 ms | 0 of 602 | 3 |
| Reading scroll, 40 px a frame | 60.2 | 16.8 ms | 0 of 602 | up to 11 |
| Fast wheel, 200 px a frame | 60.0 | 16.8 ms | 2 of 600 | up to 13 |
| Fling, 2,400 px a frame | 60.2 | 16.7 ms | 0 of 602 | up to 14 |
| A random jump every 100 ms | 60.1 | 16.7 ms | 1 of 601 | up to 17 |
| The live run streaming in under 10,000 messages | 59.8 | 16.7 ms | 2 of 598 | 4 |

- **No long tasks** in any run. 10,000 messages build in 30 to 56 ms and mount in 127 to 233 ms; the first frame is drawn about 0.3 s after load. The thread is 3.3 million px tall, with 40 to 1,300 DOM nodes.
- **Flings and jumps:** rows that weren't on screen mount as light skeletons while you fling or jump, and become full rows 140 ms after you stop. Rows that were already drawn stay full.
- **Animation only where it's new:** only messages that arrive at the end of the thread animate in. Rows that scroll into view don't.
- **100,000 messages:** a fast wheel runs at 57.8 fps and a fling at 60.0. But the thread reaches Chromium's limit for one element's height, 33,554,432 px, so the last messages can't be scrolled to. 10,000 is the size this is built and measured for.
- **A bug these numbers caught:** the TypeScript port measured the scroller before its injected CSS landed, saw a box as tall as the whole thread, and mounted all 10,000 rows once: 32 s before the first frame. The viewport is now never taken as taller than the window, and a unit test fakes an unbounded scroller to keep it that way.

## Size

Built with tsup, ES modules only, React the only import.

| File | Minified | gzip | brotli |
|---|---|---|---|
| `dist/index.js`, everything: all blocks, the CSS, the tokens, the pixel marks, syntax colour and the virtual list | 94 KB | 26.1 KB | 23.3 KB |
| `dist/headless.js`, the core with no styles | 18 KB | 6.8 KB | 6.3 KB |
| `dist/ai-sdk.js`, the adapter | 4.5 KB | 1.9 KB | 1.7 KB |
| `dist/fixtures.js`, demo data | 22 KB | 8.1 KB | 7.2 KB |
| `dist/styles.css`, if you'd rather link the CSS | 43 KB | 8.0 KB | 7.0 KB |

CI fails a pull request that grows past the budgets (size-limit, brotli, tree-shaken): 26 kB for the whole transcript (now 23.3), 4 kB for the headless hooks (3.8) and 2 kB for the adapter (1.7).

## Not done yet

- **npm.** It installs through the shadcn registry or from GitHub. It isn't published to npm yet; the changeset for 1.0.0 is ready.
- **Real agents in the example.** In `examples/t3` the model, the streaming, the tool calls and your approvals are real; the agents the swarm runs and the test results are made-up progress from the tools.
- **About 100,000 messages or more in one list.** Past that, the browser's element-height limit cuts off the end. Paging older history out would fix it; that isn't built.
- **A phone.** The layout folds at 560px (tree above code, conflict sides stacked, lanes wrapping), and the tests run at desktop size. It hasn't been tried on a real phone or with a phone screen reader.
- **Screen readers by hand.** axe passes and the log and feed are wired to the ARIA patterns, but nobody has listened to a run with VoiceOver or NVDA yet.
- **Syntax colour is a small tokenizer**, not a grammar. It covers TS, TSX, JS, CSS, JSON and shell well enough for diffs. Pass pre-coloured code if you need more.
- **Firefox and Safari** aren't in the end-to-end run; it is Chromium only.

## Built with

The component itself imports only React. These open-source projects build, test, ship and film it:

- [React](https://github.com/facebook/react) (MIT): the one runtime dependency.
- [tsup](https://github.com/egoist/tsup) (MIT) builds `dist/`; [TypeScript](https://github.com/microsoft/TypeScript) (Apache-2.0) types it.
- [Vitest](https://github.com/vitest-dev/vitest) (MIT), [Testing Library](https://github.com/testing-library/react-testing-library) (MIT) and [jsdom](https://github.com/jsdom/jsdom) (MIT) run the unit tests; [Playwright](https://github.com/microsoft/playwright) (Apache-2.0) runs the end-to-end tests and records the film; [axe-core](https://github.com/dequelabs/axe-core) (MPL-2.0) checks accessibility.
- [shadcn/ui](https://github.com/shadcn-ui/ui) (MIT) builds and serves the registry; [Changesets](https://github.com/changesets/changesets) (MIT) versions it; [size-limit](https://github.com/ai/size-limit) (MIT) holds the size budget.
- The [Vercel AI SDK](https://github.com/vercel/ai) (Apache-2.0) and [create-t3-app](https://github.com/t3-oss/create-t3-app) (MIT) run the example.
- [FFmpeg](https://ffmpeg.org) (LGPL/GPL, via [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)) encodes the film; [Instrument Sans](https://github.com/Instrument/instrument-sans) (OFL) is the type.

## License

MIT
