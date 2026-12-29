'use client';

import { ChevronRight } from 'lucide-react';
import { forwardRef, useEffect, useId, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export interface ReasoningProps extends HTMLAttributes<HTMLDivElement> {
  /** True while the model is still thinking. Opens the panel, then folds it when done. */
  streaming?: boolean;
  /** Thinking time in seconds, shown once streaming ends. */
  duration?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const Reasoning = forwardRef<HTMLDivElement, ReasoningProps>(
  (
    {
      className,
      streaming = false,
      duration,
      open: controlledOpen,
      defaultOpen,
      onOpenChange,
      children,
      ...props
    },
    ref,
  ) => {
    const contentId = useId();
    const [internalOpen, setInternalOpen] = useState(defaultOpen ?? streaming);
    const open = controlledOpen ?? internalOpen;
    // Once someone opens or closes the panel, stop moving it for them.
    const touchedRef = useRef(false);
    const wasStreamingRef = useRef(streaming);

    useEffect(() => {
      if (wasStreamingRef.current === streaming) return;
      wasStreamingRef.current = streaming;
      if (!touchedRef.current) setInternalOpen(streaming);
    }, [streaming]);

    const label = streaming
      ? 'Thinking'
      : duration === undefined
        ? 'Reasoning'
        : `Thought for ${Math.max(1, Math.round(duration))}s`;

    return (
      <div ref={ref} className={cx('hy-reasoning', className)} {...props}>
        <button
          type="button"
          className="hy-reasoning__trigger"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => {
            touchedRef.current = true;
            setInternalOpen(!open);
            onOpenChange?.(!open);
          }}
        >
          <ChevronRight size={14} className="hy-reasoning__chevron" aria-hidden="true" />
          <span className={cx(streaming && 'hy-reasoning__label--streaming')}>{label}</span>
        </button>
        <div id={contentId} hidden={!open} className="hy-reasoning__content">
          {children}
        </div>
      </div>
    );
  },
);
Reasoning.displayName = 'Reasoning';
