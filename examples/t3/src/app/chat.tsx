"use client";

import { useChat } from "@ai-sdk/react";
import { lastAssistantMessageIsCompleteWithToolCalls } from "ai";
import { useMemo, useState } from "react";
import { CaptainTranscript, CaptainMark } from "~/components/captain-transcript";
import { fromUIMessages, toolOutputFor } from "~/components/captain-transcript-ai-sdk";

export function Chat({ live }: { live: boolean }) {
  const { messages, status, sendMessage, addToolOutput, stop } = useChat({
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
  });
  const [text, setText] = useState("");
  const view = useMemo(() => fromUIMessages(messages, { status }), [messages, status]);
  const busy = status === "submitted" || status === "streaming";
  const send = (t: string) => {
    if (!t.trim() || busy) return;
    void sendMessage({ text: t.trim() });
    setText("");
  };
  return (
    <div className="captain-page">
      <header className="captain-top">
        <CaptainMark s={24} />
        <b>Captain</b>
        <span className="captain-status">{live ? "Morph, streaming" : "Scripted model, no key set"}</span>
      </header>
      <div className="captain-thread">
        <CaptainTranscript
          messages={view}
          onAction={(e) => {
            const out = toolOutputFor(e, messages);
            if (out) void addToolOutput(out as Parameters<typeof addToolOutput>[0]);
          }}
          empty={
            <div className="captain-empty">
              <CaptainMark s={48} />
              <button type="button" onClick={() => send("Add passkeys to sign-in. Keep passwords as a fallback.")}>
                Add passkeys to sign-in
              </button>
            </div>
          }
        />
      </div>
      <form className="captain-ask" onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <label className="sr-only" htmlFor="ask">Message the Captain</label>
        <textarea
          id="ask"
          rows={1}
          value={text}
          placeholder="Ask the Captain"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(text); } }}
        />
        {busy ? <button type="button" onClick={() => void stop()}>Stop</button> : <button type="submit" disabled={!text.trim()}>Send</button>}
      </form>
    </div>
  );
}
