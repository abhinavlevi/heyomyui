import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export const badgeVariants = cva('hy-badge', {
  variants: {
    variant: {
      neutral: 'hy-badge--neutral',
      accent: 'hy-badge--accent',
      success: 'hy-badge--success',
      warning: 'hy-badge--warning',
      danger: 'hy-badge--danger',
      info: 'hy-badge--info',
      outline: 'hy-badge--outline',
    },
    size: {
      sm: 'hy-badge--sm',
      md: 'hy-badge--md',
    },
  },
  defaultVariants: {
    variant: 'neutral',
    size: 'md',
  },
});

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, dot = false, children, ...props }, ref) => {
    return (
      <span ref={ref} className={cx(badgeVariants({ variant, size }), className)} {...props}>
        {dot ? <span className="hy-badge__dot" aria-hidden="true" /> : null}
        {children}
      </span>
    );
  },
);

Badge.displayName = 'Badge';
