# Captain chat on create-t3-app

A fresh `create-t3-app` (Next.js App Router and Tailwind v4) with the Captain transcript installed from the shadcn registry, chatting through the Vercel AI SDK.

```bash
git clone https://github.com/jawadjalal/transcript
cd transcript/examples/t3
npm ci
npm run dev
```

Open http://localhost:3000 and press **Add passkeys to sign-in**. The Captain thinks, shows a plan you can reorder, edit and approve, runs a swarm whose cells fill as agents work, runs the tests, and replies.

## Real model or scripted

- **With `MORPH_API_KEY`** in `.env.local`, the Captain is a real model (Morph, through `@ai-sdk/openai-compatible`). The key is read on the server only.
- **Without it**, a scripted model plays the same run through the real `streamText` and tool loop: text, reasoning and tool calls stream exactly as a model's would.

Either way the agents are simulated: the `swarm` and `tests` tools stream made-up progress. The model, the streaming, the tool calls and your approvals are real.

## How it was made

```bash
npx create-t3-app@7.40.0 t3 --CI --tailwind --appRouter --noGit
cd t3
npx shadcn@latest init -d
npx shadcn@latest add https://captain-transcript.vercel.app/r/captain-transcript.json
npm i ai @ai-sdk/react @ai-sdk/openai-compatible
```

Then four files of our own:

| File | What it does |
|---|---|
| `src/server/captain-tools.ts` | The tools. `plan` and `choice` have no `execute`, so they wait for you; `swarm` and `tests` stream progress. Tools named after a block draw as that block. |
| `src/server/scripted-model.ts` | The no-key fallback: `MockLanguageModelV4` streaming a scripted run. |
| `src/app/api/chat/route.ts` | `streamText` with the tools, sent back as a UI message stream. |
| `src/app/chat.tsx` | `useChat`, `fromUIMessages` to draw the turns, and `toolOutputFor` to answer a waiting block. |

`fromUIMessages` turns `useChat` messages into transcript turns; approving the plan sends `{ action: 'approve', value: steps }` back as the plan tool's output, and `sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls` continues the run.
