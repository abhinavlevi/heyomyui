'use client';

import { usePrefersReducedMotion } from '@heyomyui/hooks';
import { forwardRef, useEffect, useMemo, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export interface StreamingTextProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Full text received so far. Append to it as tokens arrive. */
  text: string;
  /** True while more text is still expected. Keeps the caret visible. */
  streaming?: boolean;
  /** Reveal speed, in characters per second. */
  speed?: number;
  /** Set to false to render the text immediately. */
  animate?: boolean;
  /** Called once the text is fully revealed and `streaming` is false. */
  onComplete?: () => void;
}

/**
 * Smooths bursty token streams into an even reveal. Assistive technology reads the
 * received text directly, never the partial reveal.
 */
export const StreamingText = forwardRef<HTMLSpanElement, StreamingTextProps>(
  (
    { className, text, streaming = false, speed = 120, animate = true, onComplete, ...props },
    ref,
  ) => {
    const prefersReducedMotion = usePrefersReducedMotion();
    const instant = !animate || prefersReducedMotion;
    // Split by code point so an emoji is never cut in half.
    const characters = useMemo(() => Array.from(text), [text]);
    const [revealed, setRevealed] = useState(animate ? 0 : characters.length);

    const revealedRef = useRef(revealed);
    const previousRef = useRef(characters);
    const completedTextRef = useRef<string | null>(null);
    const onCompleteRef = useRef(onComplete);
    onCompleteRef.current = onComplete;

    useEffect(() => {
      const update = (next: number) => {
        revealedRef.current = next;
        setRevealed(next);
      };

      const shown = previousRef.current.slice(0, revealedRef.current).join('');
      previousRef.current = characters;
      if (instant) {
        update(characters.length);
        return;
      }
      // Text that was replaced, not appended to, starts over.
      if (!text.startsWith(shown)) update(0);
      if (revealedRef.current >= characters.length) return;

      let frame = 0;
      let last = performance.now();
      let progress = revealedRef.current;
      const tick = (now: number) => {
        progress += (Math.max(now - last, 0) / 1000) * speed;
        last = now;
        const next = Math.min(Math.floor(progress), characters.length);
        if (next !== revealedRef.current) update(next);
        if (next < characters.length) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    }, [characters, instant, speed, text]);

    const done = !streaming && revealed >= characters.length;

    useEffect(() => {
      if (!done || text === '' || completedTextRef.current === text) return;
      completedTextRef.current = text;
      onCompleteRef.current?.();
    }, [done, text]);

    return (
      <span ref={ref} className={cx('hy-streaming-text', className)} {...props}>
        <span className="hy-sr-only">{text}</span>
        <span aria-hidden="true">
          {characters.slice(0, revealed).join('')}
          {done ? null : <span className="hy-streaming-text__caret" />}
        </span>
      </span>
    );
  },
);
StreamingText.displayName = 'StreamingText';
