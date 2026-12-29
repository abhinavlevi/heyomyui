import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export const progressVariants = cva('hy-progress', {
  variants: {
    size: { sm: 'hy-progress--sm', md: 'hy-progress--md' },
    tone: {
      accent: 'hy-progress--accent',
      success: 'hy-progress--success',
      warning: 'hy-progress--warning',
      danger: 'hy-progress--danger',
    },
    /** `dots` splits the bar into cells, which reads well at larger widths. */
    look: { solid: '', dots: 'hy-progress--dots' },
  },
  defaultVariants: { size: 'md', tone: 'accent', look: 'solid' },
});

export interface ProgressProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'>, VariantProps<typeof progressVariants> {
  /** Accessible name for the progress bar. */
  label: string;
  /** Current value. Pass `null` while the total is unknown. */
  value: number | null;
  max?: number;
  /** Renders the label and percentage above the track. */
  showLabel?: boolean;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, label, value, max = 100, size, tone, look, showLabel = false, ...props }, ref) => {
    const indeterminate = value === null;
    const safeMax = max > 0 ? max : 100;
    const clamped = indeterminate ? 0 : Math.min(Math.max(value, 0), safeMax);
    const percent = Math.round((clamped / safeMax) * 100);

    return (
      <div ref={ref} className={cx(progressVariants({ size, tone, look }), className)} {...props}>
        {showLabel ? (
          <div className="hy-progress__header" aria-hidden="true">
            <span>{label}</span>
            {indeterminate ? null : <span className="hy-progress__value">{percent}%</span>}
          </div>
        ) : null}
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={safeMax}
          aria-valuenow={indeterminate ? undefined : clamped}
          className="hy-progress__track"
        >
          <div
            className={cx('hy-progress__bar', indeterminate && 'hy-progress__bar--indeterminate')}
            style={indeterminate ? undefined : { transform: `scaleX(${clamped / safeMax})` }}
          />
        </div>
      </div>
    );
  },
);
Progress.displayName = 'Progress';
