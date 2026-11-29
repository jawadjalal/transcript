import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { convertToModelMessages, createUIMessageStreamResponse, isStepCount, streamText, toUIMessageStream, type UIMessage } from "ai";
import { env } from "~/env";
import { scriptedModel } from "~/server/scripted-model";
import { SYSTEM, tools } from "~/server/captain-tools";

export const maxDuration = 60;

// Morph when the key is set (server-side only), the scripted model otherwise.
const model = () =>
  env.MORPH_API_KEY
    ? createOpenAICompatible({ name: "morph", baseURL: "https://api.morphllm.com/v1", apiKey: env.MORPH_API_KEY }).chatModel("morph-dsv41flash-1017")
    : scriptedModel;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  const result = streamText({
    model: model(),
    system: SYSTEM,
    messages: await convertToModelMessages(messages),
    tools,
    stopWhen: isStepCount(6),
  });
  return createUIMessageStreamResponse({ stream: toUIMessageStream({ stream: result.stream, originalMessages: messages }) });
}
