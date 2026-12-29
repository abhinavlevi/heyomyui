'use client';

import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { cva, type VariantProps } from 'class-variance-authority';
import { Check, Minus } from 'lucide-react';
import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';

export const checkboxVariants = cva('hy-checkbox', {
  variants: {
    size: {
      sm: 'hy-checkbox--sm',
      md: 'hy-checkbox--md',
    },
    invalid: {
      true: 'hy-checkbox--invalid',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface CheckboxProps
  extends
    ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
    VariantProps<typeof checkboxVariants> {
  label?: ReactNode;
  description?: ReactNode;
}

export const Checkbox = forwardRef<ElementRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
  ({ className, size, invalid, label, description, id, ...props }, ref) => {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const descriptionId = `${generatedId}-description`;
    const iconSize = size === 'sm' ? 12 : 14;

    const control = (
      <CheckboxPrimitive.Root
        ref={ref}
        id={controlId}
        aria-invalid={invalid || undefined}
        className={cx(checkboxVariants({ size, invalid }), !label && !description && className)}
        {...props}
        aria-describedby={
          [props['aria-describedby'], description && descriptionId].filter(Boolean).join(' ') ||
          undefined
        }
      >
        <CheckboxPrimitive.Indicator className="hy-checkbox__indicator">
          {/* CSS shows the one that matches, so uncontrolled checkboxes are right too. */}
          <Minus
            size={iconSize}
            strokeWidth={2.5}
            className="hy-checkbox__dash"
            aria-hidden="true"
          />
          <Check
            size={iconSize}
            strokeWidth={2.5}
            className="hy-checkbox__check"
            aria-hidden="true"
          />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );

    if (!label && !description) {
      return control;
    }

    return (
      <div className={cx('hy-checkbox-field', className)}>
        {control}
        <div className="hy-checkbox__text">
          {label ? (
            <label htmlFor={controlId} className="hy-checkbox__label">
              {label}
            </label>
          ) : null}
          {description ? (
            <span id={descriptionId} className="hy-checkbox__description">
              {description}
            </span>
          ) : null}
        </div>
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';
