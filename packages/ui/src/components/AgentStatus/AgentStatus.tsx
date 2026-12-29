import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export type AgentState =
  'idle' | 'thinking' | 'searching' | 'writing' | 'waiting' | 'done' | 'error';

const DEFAULT_LABELS: Record<AgentState, string> = {
  idle: 'Ready',
  thinking: 'Thinking',
  searching: 'Searching',
  writing: 'Writing',
  waiting: 'Waiting for you',
  done: 'Done',
  error: 'Stopped',
};

/**
 * One step per cell of the 3x3 glyph, row by row. Cells sharing a step light together,
 * and `null` cells stay dim. Each state reads as a different movement.
 */
const PATTERNS: Record<AgentState, Array<number | null>> = {
  idle: [null, null, null, null, 0, null, null, null, null],
  thinking: [0, 5, 2, 7, 4, 1, 3, 8, 6],
  searching: [0, 1, 2, 7, null, 3, 6, 5, 4],
  writing: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  waiting: [null, 0, null, 0, 0, 0, null, 0, null],
  done: [null, null, 0, 0, null, 0, null, 0, null],
  error: [0, null, 0, null, 0, null, 0, null, 0],
};

export const agentStatusVariants = cva('hy-agent-status', {
  variants: {
    size: { sm: 'hy-agent-status--sm', md: 'hy-agent-status--md', lg: 'hy-agent-status--lg' },
  },
  defaultVariants: { size: 'md' },
});

export interface AgentStatusProps
  extends
    Omit<HTMLAttributes<HTMLSpanElement>, 'children'>,
    VariantProps<typeof agentStatusVariants> {
  state: AgentState;
  /** Overrides the default text for the state. */
  label?: string;
  /** Shows only the glyph. The label is still announced. */
  hideLabel?: boolean;
}

export const AgentStatus = forwardRef<HTMLSpanElement, AgentStatusProps>(
  ({ className, state, size, label, hideLabel = false, ...props }, ref) => (
    <span
      ref={ref}
      role="status"
      data-state={state}
      className={cx(agentStatusVariants({ size }), className)}
      {...props}
    >
      <span className="hy-agent-status__glyph" aria-hidden="true">
        {PATTERNS[state].map((step, index) => (
          <span
            key={index}
            data-lit={step === null ? undefined : ''}
            style={{ '--hy-step': step ?? 0 } as CSSProperties}
          />
        ))}
      </span>
      <span className={hideLabel ? 'hy-sr-only' : undefined}>{label ?? DEFAULT_LABELS[state]}</span>
    </span>
  ),
);
AgentStatus.displayName = 'AgentStatus';
