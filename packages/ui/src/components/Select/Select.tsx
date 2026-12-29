'use client';

import * as SelectPrimitive from '@radix-ui/react-select';
import { cva, type VariantProps } from 'class-variance-authority';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { cx } from '../../utils/cx';
import { useField, type FieldProps } from '../Field/Field';

export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export const selectTriggerVariants = cva('hy-select-trigger', {
  variants: {
    size: {
      sm: 'hy-select-trigger--sm',
      md: 'hy-select-trigger--md',
      lg: 'hy-select-trigger--lg',
    },
    invalid: {
      true: 'hy-select-trigger--invalid',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface SelectTriggerProps
  extends
    ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>,
    VariantProps<typeof selectTriggerVariants>,
    FieldProps {}

export const SelectTrigger = forwardRef<
  ElementRef<typeof SelectPrimitive.Trigger>,
  SelectTriggerProps
>(({ className, size, invalid, label, description, error, children, ...props }, ref) => {
  const { controlProps, isInvalid, renderField } = useField({
    ...props,
    label,
    description,
    error,
    invalid,
  });

  return renderField(
    <SelectPrimitive.Trigger
      ref={ref}
      className={cx(selectTriggerVariants({ size, invalid: isInvalid }), className)}
      {...props}
      {...controlProps}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown size={16} style={{ opacity: 0.65, flexShrink: 0 }} aria-hidden="true" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>,
  );
});
SelectTrigger.displayName = 'SelectTrigger';

export const SelectContent = forwardRef<
  ElementRef<typeof SelectPrimitive.Content>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', sideOffset = 4, ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      position={position}
      sideOffset={sideOffset}
      className={cx('hy-select-content', className)}
      {...props}
    >
      <SelectPrimitive.ScrollUpButton className="hy-select-scroll">
        <ChevronUp size={14} aria-hidden="true" />
      </SelectPrimitive.ScrollUpButton>
      <SelectPrimitive.Viewport className="hy-select-viewport">{children}</SelectPrimitive.Viewport>
      <SelectPrimitive.ScrollDownButton className="hy-select-scroll">
        <ChevronDown size={14} aria-hidden="true" />
      </SelectPrimitive.ScrollDownButton>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = 'SelectContent';

export const SelectLabel = forwardRef<
  ElementRef<typeof SelectPrimitive.Label>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label ref={ref} className={cx('hy-select-label', className)} {...props} />
));
SelectLabel.displayName = 'SelectLabel';

export const SelectItem = forwardRef<
  ElementRef<typeof SelectPrimitive.Item>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item ref={ref} className={cx('hy-select-item', className)} {...props}>
    <span className="hy-select-item__indicator">
      <SelectPrimitive.ItemIndicator>
        <Check size={14} aria-hidden="true" />
      </SelectPrimitive.ItemIndicator>
    </span>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = 'SelectItem';

export const SelectSeparator = forwardRef<
  ElementRef<typeof SelectPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cx('hy-select-separator', className)}
    {...props}
  />
));
SelectSeparator.displayName = 'SelectSeparator';
