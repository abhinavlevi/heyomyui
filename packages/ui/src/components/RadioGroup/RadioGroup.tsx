'use client';

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';

export type RadioGroupProps = ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>;

export const RadioGroup = forwardRef<ElementRef<typeof RadioGroupPrimitive.Root>, RadioGroupProps>(
  ({ className, orientation = 'vertical', ...props }, ref) => (
    <RadioGroupPrimitive.Root
      ref={ref}
      orientation={orientation}
      className={cx(
        'hy-radio-group',
        orientation === 'horizontal' && 'hy-radio-group--horizontal',
        className,
      )}
      {...props}
    />
  ),
);
RadioGroup.displayName = 'RadioGroup';

export interface RadioGroupItemProps extends ComponentPropsWithoutRef<
  typeof RadioGroupPrimitive.Item
> {
  label?: ReactNode;
  description?: ReactNode;
}

export const RadioGroupItem = forwardRef<
  ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(({ className, label, description, id, ...props }, ref) => {
  const generatedId = useId();
  const itemId = id ?? generatedId;

  const descriptionId = `${generatedId}-description`;

  const radio = (
    <RadioGroupPrimitive.Item
      ref={ref}
      id={itemId}
      className={cx('hy-radio', !label && !description && className)}
      {...props}
      aria-describedby={
        [props['aria-describedby'], description && descriptionId].filter(Boolean).join(' ') ||
        undefined
      }
    >
      <RadioGroupPrimitive.Indicator className="hy-radio__indicator" />
    </RadioGroupPrimitive.Item>
  );

  if (!label && !description) return radio;

  return (
    <div className={cx('hy-radio-item-wrap', className)}>
      {radio}
      <div className="hy-radio__text">
        {label ? (
          <label htmlFor={itemId} className="hy-radio__label">
            {label}
          </label>
        ) : null}
        {description ? (
          <span id={descriptionId} className="hy-radio__description">
            {description}
          </span>
        ) : null}
      </div>
    </div>
  );
});
RadioGroupItem.displayName = 'RadioGroupItem';
