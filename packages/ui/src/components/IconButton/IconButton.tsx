'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { blockEvent } from '../../utils/blockEvent';
import { cx } from '../../utils/cx';
import { DotLoader } from '../../utils/DotLoader';
import { buttonVariants } from '../Button/Button';

export const iconButtonSizeVariants = cva('hy-icon-btn', {
  variants: {
    size: {
      xs: 'hy-icon-btn--xs',
      sm: 'hy-icon-btn--sm',
      md: 'hy-icon-btn--md',
      lg: 'hy-icon-btn--lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface IconButtonProps
  extends
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    VariantProps<typeof iconButtonSizeVariants> {
  'aria-label': string;
  icon: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  loading?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      variant = 'ghost',
      size = 'md',
      loading = false,
      disabled,
      icon,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        aria-busy={loading || undefined}
        className={cx(buttonVariants({ variant }), iconButtonSizeVariants({ size }), className)}
        {...props}
        {...(loading && { 'aria-disabled': true, onClickCapture: blockEvent })}
      >
        <span className="hy-btn__icon" aria-hidden="true">
          {loading ? <DotLoader /> : icon}
        </span>
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';
