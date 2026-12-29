import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export const skeletonVariants = cva('hy-skeleton', {
  variants: {
    shape: {
      text: 'hy-skeleton--text',
      rect: 'hy-skeleton--rect',
      circle: 'hy-skeleton--circle',
    },
  },
  defaultVariants: { shape: 'text' },
});

export interface SkeletonProps
  extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof skeletonVariants> {
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
}

/** Decorative placeholder. Announce loading on the surrounding region with `aria-busy`. */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, shape, width, height, style, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx(skeletonVariants({ shape }), className)}
      style={{ width, height, ...style }}
      {...props}
    />
  ),
);
Skeleton.displayName = 'Skeleton';
