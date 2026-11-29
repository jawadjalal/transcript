import { useEffect, useMemo, useState } from 'react';
import { CaptainTranscript, type Message } from 'captain-transcript';
import { createSim } from 'captain-transcript/fixtures';

export default function App() {
  const sim = useMemo(() => createSim({ auto: true }), []);
  const [messages, setMessages] = useState<Message[]>([]);
  useEffect(() => {
    const off = sim.subscribe(setMessages);
    sim.start();
    return () => { off(); sim.stop(); };
  }, [sim]);
  return (
    <div style={{ height: '100vh' }}>
      <CaptainTranscript messages={messages} theme="light" accent="#2E5BFF" width={760} onAction={e => sim.act(e)} />
    </div>
  );
}
