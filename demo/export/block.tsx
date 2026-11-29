import { useMemo } from 'react';
import { CaptainTranscript } from 'captain-transcript';
import { fixture } from 'captain-transcript/fixtures';

export default function App() {
  const messages = useMemo(() => fixture('plan', 'waiting'), []);
  return (
    <div style={{ height: '100vh' }}>
      <CaptainTranscript messages={messages} theme="light" accent="#2E5BFF" width={760} onAction={e => console.log(e)} />
    </div>
  );
}
