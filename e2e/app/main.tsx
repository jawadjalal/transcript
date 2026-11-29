import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CaptainTranscript } from '../../src/captain-transcript';
import type { ActionEvent, Message, State, Theme, BlockType } from '../../src/captain-transcript';
import { bigThread, block, createSim, fixture, gallery, BLOCK_TYPES } from '../../src/captain-transcript-fixtures';

const q = new URLSearchParams(location.search);
const f = q.get('f') || 'gallery';
function initial(): Message[] {
  if (f === 'gallery') return gallery();
  if (f === 'big') return bigThread(+(q.get('n') || 2000));
  if (f === 'block') return fixture((q.get('type') || 'plan') as BlockType, (q.get('state') || 'done') as State);
  if (f === 'all') { const s = (q.get('state') || 'waiting') as State; return [{ id: 'y', role: 'you', text: 'Go.' }, { id: 'c', role: 'captain', state: s, since: Date.now(), blocks: BLOCK_TYPES.map(t => block(t, s, 'a-' + t)) }]; }
  return [];
}
(window as unknown as { actions: ActionEvent[] }).actions = [];
function App() {
  const [m, setM] = useState<Message[]>(initial);
  const [sim] = useState(() => (f === 'live' ? createSim({ auto: true, speed: +(q.get('speed') || 3) }) : null));
  useEffect(() => { if (!sim) return; const off = sim.subscribe(setM); sim.start(); return () => { off(); sim.stop(); }; }, [sim]);
  const on = (e: ActionEvent) => { (window as unknown as { actions: ActionEvent[] }).actions.push(e); sim && sim.act(e); };
  return <main><CaptainTranscript messages={m} onAction={on} theme={(q.get('theme') || undefined) as Theme | undefined} dir={(q.get('dir') || undefined) as 'rtl' | undefined} /></main>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
