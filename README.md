# Captain transcript

A chat transcript for coding with a Captain: one agent you talk to, which plans the work and runs swarms of agents for you. The Captain's turns are drawn, not just written:

- a plan you can drag, edit and approve
- a swarm you can watch fan out, fill and finish
- diffs with a file tree, and a terminal that folds
- the running app, with a before and after you drag between
- tests, a timeline of what each agent did, a merge conflict that asks one question
- small pieces of UI the Captain hands you: a choice, a cost, a diagram

Live playground: https://captain-transcript.vercel.app

One file, React only. MIT. It sits above [composer](https://github.com/jawadjalal/composer) and beside the [Captain sidebar](https://github.com/jawadjalal/sidebar), and it shares their vocabulary: the same Captain mark, states, agent types and pixel marks.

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

## Try it

```sh
git clone https://github.com/jawadjalal/transcript
cd transcript
npx serve .
```

`index.html` is the playground. Pick the data (the live run, every block, one block in one state, 10,000 messages, empty), set the theme, column width and accent, then copy the code for React or plain HTML. The real composer sits under it. Everything in the playground is a scripted simulation. No model is called.

## Install

From GitHub (it is not on npm):

```sh
npm i github:jawadjalal/transcript
```

```tsx
import { CaptainTranscript } from 'captain-transcript';

<CaptainTranscript
  messages={messages}
  theme="auto"
  accent="#2E5BFF"
  onAction={e => captain.act(e)}   // { block, type, action, value }: approve, answer, pick, accept, run, ship…
/>
```

Give it a parent with a height; it scrolls inside. Types are in `captain-transcript.d.ts`. You can also load it with no build step from jsDelivr with an import map (the playground's HTML export writes this):

```html
<script type="importmap">{"imports": {
  "react": "https://esm.sh/react@18.3.1",
  "react-dom/client": "https://esm.sh/react-dom@18.3.1/client",
  "captain-transcript": "https://cdn.jsdelivr.net/gh/jawadjalal/transcript@main/captain-transcript.js"
}}</script>
```

## Data

The transcript is controlled: you pass what happened, and it calls you back when someone acts.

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

Agent types are `review`, `tests`, `build`, `research`, `security`, `docs`, `design` and `ship`, each with its own mark and colour, the same as in composer and the sidebar. Any other string gets a stable mark and colour from its name.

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
| ← → | Move the before/after slider |

## Performance, measured

Measured on 29 Nov 2026 in headless Chromium on a 2 vCPU Linux box with no GPU, so everything is drawn in software. Each run is 10 seconds of real time against the deployed `perf.html`, which renders `bigThread(n)`: every kind of block, finished, about 334 px per message. The script is `demo/perf.mjs`.

| 10,000 messages | fps | p95 frame | Frames over 20 ms | Rows in the DOM |
|---|---|---|---|---|
| Empty page (the box's ceiling) | 60.3 | 16.8 ms | 0 of 603 | |
| Still | 60.2 | 16.7 ms | 0 of 602 | 3 |
| Reading scroll, 40 px a frame | 60.0 | 16.8 ms | 2 of 600 | up to 11 |
| Fast wheel, 200 px a frame | 59.0 | 16.8 ms | 11 of 590 | up to 13 |
| Fling, 2,400 px a frame | 60.2 | 16.7 ms | 0 of 602 | up to 14 |
| A random jump every 100 ms | 60.2 | 16.8 ms | 0 of 602 | up to 14 |
| The live run streaming in under 10,000 messages | 60.0 | 16.8 ms | 1 of 600 | 4 |

- **10,000 messages** build in 27 to 57 ms and mount in 114 to 202 ms. The thread is 3.3 million px tall, with about 500 to 900 DOM nodes.
- **Flings and jumps:** rows that weren't on screen mount as light skeletons while you fling or jump, and become full rows 140 ms after you stop. That is how the fling and jump runs hold 60 fps; without it the same fling ran at 33.7 fps and the jumps at 38.6. Rows that were already drawn stay full.
- **Animation only where it's new:** only messages that arrive at the end of the thread animate in. Rows that scroll into view don't.
- **100,000 messages:** a fast wheel runs at 54.6 fps and a fling at 60.2. But the thread reaches Chromium's limit for one element's height, 33,554,432 px (its measured height was clamped at exactly that), so the last messages can't be scrolled to. 10,000 is the size this is built and measured for.

**Every fixture:** `demo/fixtures-check.mjs` opened all 14 blocks in all 7 states, in light and in dark (196 pages), and each one rendered with no errors.

**The export builds:** the playground's React code, both the live run and a single fixture, was put in a fresh Vite React TypeScript app installed from GitHub. `tsc -b` and `vite build` pass with React 19.3.1 and with React 18.3.1 (`demo/export-check.sh`).

**Size:** `captain-transcript.js` is 80 KB of source, 64 KB minified (esbuild), **20.1 KB gzipped** and 18.3 KB with brotli. That includes the CSS, the pixel icons, the syntax colouring and the list virtualisation. Its only import is React (18 or 19). The fixtures are a separate 7.8 KB gzipped file.

## Not done yet

- **Real agents.** All data here is a scripted simulation. Connecting a real Captain's event stream is up to you: messages and blocks are plain objects.
- **About 100,000 messages or more in one list.** Past that, the browser's element-height limit cuts off the end. Paging older history out would fix it; that isn't built.
- **A phone measurement.** The layout folds at 560px (tree above code, conflict sides stacked, lanes wrapping), but it was only checked in a desktop browser.
- **Syntax colour is a small tokenizer**, not a grammar. It covers TS, TSX, JS, CSS, JSON and shell well enough for diffs. Pass pre-coloured code if you need more.
- **Keyboard:** waiting blocks take digits and Enter, and the slider takes arrows. Moving between blocks with the arrow keys isn't built.
- **npm.** It installs from GitHub, like composer and the sidebar.

## License

MIT
