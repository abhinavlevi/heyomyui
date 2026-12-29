'use client';

import { Button, toast, VoiceWave, type VoiceState } from '@heyomyui/ui';
import { useEffect, useRef, useState } from 'react';

const STATES: VoiceState[] = ['idle', 'listening', 'thinking', 'speaking'];

/** Four states | Without sound to follow, listening and speaking play a stand-in animation. | 440 */
export function States() {
  const [state, setState] = useState<VoiceState>('speaking');

  return (
    <>
      <VoiceWave state={state} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {STATES.map((item) => (
          <Button
            key={item}
            size="sm"
            variant={item === state ? 'primary' : 'outline'}
            aria-pressed={item === state}
            onClick={() => setState(item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </>
  );
}

/** Follow your microphone | getLevel is read about 16 times a second without rendering again. Nothing is recorded or sent. | 440 */
export function Microphone() {
  const [stop, setStop] = useState<(() => void) | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const samples = useRef(new Uint8Array(256));

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const context = new AudioContext();
      analyser.current = context.createAnalyser();
      context.createMediaStreamSource(stream).connect(analyser.current);
      setStop(() => () => {
        stream.getTracks().forEach((track) => track.stop());
        void context.close();
        setStop(null);
      });
    } catch {
      toast.error('No microphone', { description: 'Allow access in your browser, then retry.' });
    }
  };

  useEffect(() => () => stop?.(), [stop]);

  const getLevel = () => {
    analyser.current?.getByteTimeDomainData(samples.current);
    const loudest = Math.max(...samples.current.map((sample) => Math.abs(sample - 128)));
    return Math.min(1, loudest / 64);
  };

  return (
    <>
      <VoiceWave state={stop ? 'listening' : 'idle'} getLevel={getLevel} />
      <Button size="sm" variant="outline" onClick={stop ?? start}>
        {stop ? 'Stop listening' : 'Use my microphone'}
      </Button>
    </>
  );
}
