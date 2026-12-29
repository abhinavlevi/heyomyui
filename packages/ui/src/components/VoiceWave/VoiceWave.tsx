'use client';

import {
  forwardRef,
  useEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type MutableRefObject,
} from 'react';
import { cx } from '../../utils/cx';

export type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking';

const STATE_TEXT: Record<VoiceState, string> = {
  idle: 'Microphone off',
  listening: 'Listening',
  thinking: 'Thinking',
  speaking: 'Speaking',
};

const SAMPLE_MS = 60;

export interface VoiceWaveProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  state: VoiceState;
  /**
   * Returns the current loudness from 0 to 1. It is read while listening or speaking, without
   * rendering again. Without it, the wave plays a stand-in animation.
   */
  getLevel?: () => number;
  /** Number of columns. */
  columns?: number;
  /** Overrides the default text for the state. */
  label?: string;
  /** Hides the text. It is still announced. */
  hideLabel?: boolean;
}

export const VoiceWave = forwardRef<HTMLDivElement, VoiceWaveProps>(
  (
    { className, state, getLevel, columns = 25, label, hideLabel = false, style, ...props },
    ref,
  ) => {
    const barsRef = useRef<HTMLSpanElement>(null);
    const getLevelRef: MutableRefObject<typeof getLevel> = useRef(getLevel);
    useEffect(() => {
      getLevelRef.current = getLevel;
    });

    const live = Boolean(getLevel) && (state === 'listening' || state === 'speaking');

    useEffect(() => {
      const bars = barsRef.current;
      if (!live || !bars) return;
      // New sound starts in the middle and travels out to both sides.
      const middle = (columns - 1) / 2;
      const history = new Array<number>(Math.floor(middle) + 1).fill(0);
      const sample = () => {
        const level = getLevelRef.current?.() ?? 0;
        history.pop();
        const safe = Number.isFinite(level) ? Math.min(Math.max(level, 0), 1) : 0;
        // Quarters, because the wave grows by one dot on each side at a time.
        history.unshift(Math.round(safe * 4) / 4);
        Array.from(bars.children).forEach((bar, index) => {
          const distance = Math.floor(Math.abs(index - middle));
          (bar as HTMLElement).style.setProperty('--hy-level', String(history[distance] ?? 0));
        });
      };
      const timer = setInterval(sample, SAMPLE_MS);
      return () => {
        clearInterval(timer);
        for (const bar of Array.from(bars.children)) {
          (bar as HTMLElement).style.removeProperty('--hy-level');
        }
      };
    }, [live, columns]);

    return (
      <div
        ref={ref}
        data-state={state}
        data-live={live || undefined}
        className={cx('hy-voice-wave', className)}
        style={{ '--hy-columns': columns, ...style } as CSSProperties}
        {...props}
      >
        <span ref={barsRef} className="hy-voice-wave__dots" aria-hidden="true">
          {Array.from({ length: columns }, (_, index) => (
            <span
              key={index}
              style={{ '--hy-offset': Math.abs(index - (columns - 1) / 2) } as CSSProperties}
            />
          ))}
        </span>
        <span role="status" className={hideLabel ? 'hy-sr-only' : 'hy-voice-wave__label'}>
          {label ?? STATE_TEXT[state]}
        </span>
      </div>
    );
  },
);
VoiceWave.displayName = 'VoiceWave';
