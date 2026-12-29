import * as SeparatorPrimitive from '@radix-ui/react-separator';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

export interface SeparatorProps extends ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root> {
  label?: ReactNode;
}

export const Separator = forwardRef<ElementRef<typeof SeparatorPrimitive.Root>, SeparatorProps>(
  ({ className, orientation = 'horizontal', decorative = true, label, ...props }, ref) => {
    if (label && orientation === 'horizontal') {
      return (
        <div
          role={decorative ? 'none' : 'separator'}
          aria-orientation={decorative ? undefined : 'horizontal'}
          className={cx('hy-separator-labeled', className)}
        >
          <span className="hy-separator-labeled__line" aria-hidden="true" />
          <span className="hy-separator-labeled__text">{label}</span>
          <span className="hy-separator-labeled__line" aria-hidden="true" />
        </div>
      );
    }

    return (
      <SeparatorPrimitive.Root
        ref={ref}
        decorative={decorative}
        orientation={orientation}
        className={cx('hy-separator', className)}
        {...props}
      />
    );
  },
);

Separator.displayName = 'Separator';
