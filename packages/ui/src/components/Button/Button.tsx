'use client';

import { Slot, Slottable } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { blockEvent } from '../../utils/blockEvent';
import { cx } from '../../utils/cx';

export const buttonVariants = cva('hy-btn', {
  variants: {
    variant: {
      primary: 'hy-btn--primary',
      secondary: 'hy-btn--secondary',
      outline: 'hy-btn--outline',
      ghost: 'hy-btn--ghost',
      danger: 'hy-btn--danger',
    },
    size: {
      sm: 'hy-btn--sm',
      md: 'hy-btn--md',
      lg: 'hy-btn--lg',
    },
    fullWidth: {
      true: 'hy-btn--full',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Shows a spinner and ignores activation. The button keeps focus, unlike `disabled`. */
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      asChild = false,
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      children,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    // Links have no `disabled`, so they are blocked the same way as a loading button.
    const blocked = loading || (asChild && Boolean(disabled));
    // The spinner takes the place of an existing icon, so the width does not jump.
    const spinnerAtEnd = Boolean(rightIcon && !leftIcon);
    const spinner = <Loader2 size={16} className="hy-animate-spin" />;
    const start = loading && !spinnerAtEnd ? spinner : leftIcon;
    const end = loading && spinnerAtEnd ? spinner : rightIcon;

    const shared = {
      className: cx(buttonVariants({ variant, size, fullWidth }), className),
      ...props,
      ...(blocked && { 'aria-disabled': true, onClickCapture: blockEvent }),
      ...(loading && { 'aria-busy': true }),
    };
    const startSlot = start ? (
      <span className="hy-btn__icon" aria-hidden="true">
        {start}
      </span>
    ) : null;
    const endSlot = end ? (
      <span className="hy-btn__icon" aria-hidden="true">
        {end}
      </span>
    ) : null;

    if (asChild) {
      return (
        <Slot ref={ref} {...shared} tabIndex={disabled ? -1 : props.tabIndex}>
          {startSlot}
          <Slottable>{children}</Slottable>
          {endSlot}
        </Slot>
      );
    }

    return (
      <button ref={ref} type={type} disabled={disabled} {...shared}>
        {startSlot}
        <span>{children}</span>
        {endSlot}
      </button>
    );
  },
);

Button.displayName = 'Button';
