import { simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";

// The fallback when MORPH_API_KEY is not set: a scripted model that streams the same run a real one would,
// text, reasoning and tool calls, through the real streamText and tool loop.

type Part = Record<string, unknown>;
const usage = { inputTokens: { total: 0, noCache: 0, cacheRead: undefined, cacheWrite: undefined }, outputTokens: { total: 0, text: 0, reasoning: undefined } };
const words = (id: string, s: string, kind: "text" | "reasoning"): Part[] => [
  { type: `${kind}-start`, id },
  ...s.split(/(?<=\s)/).map((delta) => ({ type: `${kind}-delta`, id, delta })),
  { type: `${kind}-end`, id },
];
const call = (id: string, toolName: string, input: unknown): Part[] => {
  const json = JSON.stringify(input);
  return [
    { type: "tool-input-start", id, toolName },
    ...(json.match(/.{1,24}/g) ?? []).map((delta) => ({ type: "tool-input-delta", id, delta })),
    { type: "tool-input-end", id },
    { type: "tool-call", toolCallId: id, toolName, input: json },
  ];
};
const finish = (reason: "stop" | "tool-calls"): Part => ({ type: "finish", finishReason: { unified: reason, raw: undefined }, usage });

const STEPS = [
  { title: "Passkey routes on the server", type: "build", agents: 3 },
  { title: "Sign-in screen with a passkey button", type: "design", agents: 2 },
  { title: "Keep ?next through the iOS deep link", type: "build", agents: 2 },
  { title: "Tests for sign-in and the deep link", type: "tests", agents: 3 },
  { title: "Review the session handling", type: "review", agents: 2 },
];

function script(prompt: Array<{ role: string; content: unknown }>): Part[] {
  const done = new Set<string>();
  let approved: unknown = null;
  for (const m of prompt) {
    if (m.role !== "tool" || !Array.isArray(m.content)) continue;
    for (const p of m.content as Array<{ type: string; toolName?: string; output?: { type: string; value: unknown } }>) {
      if (p.type !== "tool-result" || !p.toolName) continue;
      done.add(p.toolName);
      if (p.toolName === "plan") approved = (p.output?.value as { value?: unknown } | undefined)?.value ?? null;
    }
  }
  const n = Date.now().toString(36);
  if (!done.has("plan"))
    return [
      ...words("r" + n, "Passkeys touch the auth routes, the sign-in screen and the iOS deep link that carries ?next. Password stays as the fallback. I will split it five ways.", "reasoning"),
      ...words("t" + n, "Here is the plan. Change anything, then approve it.", "text"),
      ...call("plan_" + n, "plan", { title: "Add passkeys to sign-in", steps: STEPS }),
      finish("tool-calls"),
    ];
  if (!done.has("swarm")) {
    const lanes = Array.isArray(approved) ? approved.map((s: { title: string; type: string; agents?: number }) => ({ title: s.title, type: s.type, agents: s.agents ?? 1 })) : STEPS;
    return [...words("t" + n, `Starting ${lanes.reduce((k, l) => k + l.agents, 0)} agents.`, "text"), ...call("swarm_" + n, "swarm", { lanes }), finish("tool-calls")];
  }
  if (!done.has("tests")) return [...call("tests_" + n, "tests", { suite: "auth" }), finish("tool-calls")];
  return [...words("t" + n, "Passkeys are in, with password kept as the fallback. 94 tests pass and 2 are skipped; check the iOS deep link on a real phone before you ship.", "text"), finish("stop")];
}

export const scriptedModel = new MockLanguageModelV4({
  provider: "scripted",
  modelId: "captain-script",
  doStream: async (options) => ({
    stream: simulateReadableStream({ chunks: script(options.prompt as never) as never[], initialDelayInMs: 300, chunkDelayInMs: 28 }),
  }),
});
