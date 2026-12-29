'use client';

import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';

export const switchVariants = cva('hy-switch', {
  variants: {
    size: {
      sm: 'hy-switch--sm',
      md: 'hy-switch--md',
      lg: 'hy-switch--lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface SwitchProps
  extends
    ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>,
    VariantProps<typeof switchVariants> {
  label?: ReactNode;
  description?: ReactNode;
}

export const Switch = forwardRef<ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  ({ className, size, label, description, id, ...props }, ref) => {
    const generatedId = useId();
    const controlId = id ?? generatedId;

    const descriptionId = `${generatedId}-description`;

    const control = (
      <SwitchPrimitive.Root
        ref={ref}
        id={controlId}
        className={cx(switchVariants({ size }), !label && !description && className)}
        {...props}
        aria-describedby={
          [props['aria-describedby'], description && descriptionId].filter(Boolean).join(' ') ||
          undefined
        }
      >
        <SwitchPrimitive.Thumb className="hy-switch__thumb" />
      </SwitchPrimitive.Root>
    );

    if (!label && !description) return control;

    return (
      <div className={cx('hy-switch-field', className)}>
        {control}
        <div className="hy-switch__text">
          {label ? (
            <label htmlFor={controlId} className="hy-switch__label">
              {label}
            </label>
          ) : null}
          {description ? (
            <span id={descriptionId} className="hy-switch__description">
              {description}
            </span>
          ) : null}
        </div>
      </div>
    );
  },
);

Switch.displayName = 'Switch';
