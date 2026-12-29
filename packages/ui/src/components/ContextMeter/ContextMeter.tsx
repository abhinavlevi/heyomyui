import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export interface ContextSegment {
  label: string;
  tokens: number;
}

export interface ContextMeterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Size of the model's context window, in tokens. */
  limit: number;
  /** What is filling the window. The total is the sum of the segments. */
  segments: ContextSegment[];
  label?: string;
  /** Hides the legend and keeps only the bar and total. */
  compact?: boolean;
  /** Fraction of the window at which the meter turns to a warning. */
  warnAt?: number;
  /** Fraction of the window at which the meter turns critical. */
  criticalAt?: number;
}

export function formatTokenCount(tokens: number): string {
  if (tokens < 1000) return String(Math.round(tokens));
  const [value, unit] = tokens < 999_950 ? [tokens / 1000, 'K'] : [tokens / 1_000_000, 'M'];
  return `${value.toFixed(1).replace(/\.0$/, '')}${unit}`;
}

export const ContextMeter = forwardRef<HTMLDivElement, ContextMeterProps>(
  (
    {
      className,
      limit,
      segments,
      label = 'Context window',
      compact = false,
      warnAt = 0.75,
      criticalAt = 0.9,
      ...props
    },
    ref,
  ) => {
    const used = segments.reduce((sum, segment) => sum + Math.max(segment.tokens, 0), 0);
    const ratio = limit > 0 ? used / limit : 0;
    const percent = Math.round(ratio * 100);
    const level = ratio >= criticalAt ? 'critical' : ratio >= warnAt ? 'warning' : 'normal';
    // Segments are drawn against whichever is larger, so an overfull window never overflows.
    const scale = Math.max(limit, used, 1);

    return (
      <div
        ref={ref}
        data-level={level}
        className={cx('hy-context-meter', compact && 'hy-context-meter--compact', className)}
        {...props}
      >
        <div className="hy-context-meter__header" aria-hidden="true">
          <span className="hy-context-meter__label">{label}</span>
          <span className="hy-context-meter__total">
            {formatTokenCount(used)} / {formatTokenCount(limit)}
          </span>
        </div>
        <div
          role="meter"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={limit}
          aria-valuenow={Math.min(used, limit)}
          aria-valuetext={`${percent}% used, ${formatTokenCount(used)} of ${formatTokenCount(limit)} tokens`}
          className="hy-context-meter__track"
        >
          {segments.map((segment, index) => (
            <span
              key={segment.label}
              data-segment={index % 4}
              className="hy-context-meter__segment"
              style={{ width: `${(Math.max(segment.tokens, 0) / scale) * 100}%` }}
            />
          ))}
        </div>
        {compact ? null : (
          <ul className="hy-context-meter__legend">
            {segments.map((segment, index) => (
              <li key={segment.label}>
                <span
                  data-segment={index % 4}
                  className="hy-context-meter__swatch"
                  aria-hidden="true"
                />
                {segment.label}
                <span className="hy-context-meter__tokens">{formatTokenCount(segment.tokens)}</span>
              </li>
            ))}
          </ul>
        )}
        {level === 'normal' || compact ? null : (
          <p className="hy-context-meter__notice">
            {level === 'critical'
              ? `${percent}% used. Summarize or start a new thread.`
              : `${percent}% used. Older turns may be dropped soon.`}
          </p>
        )}
      </div>
    );
  },
);
ContextMeter.displayName = 'ContextMeter';
