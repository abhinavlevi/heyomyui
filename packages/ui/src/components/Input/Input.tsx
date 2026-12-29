'use client';

import { useIsomorphicLayoutEffect } from '@heyomyui/hooks';
import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { useField, type FieldProps } from '../Field/Field';

export const inputVariants = cva('hy-input', {
  variants: {
    size: {
      sm: 'hy-input--sm',
      md: 'hy-input--md',
      lg: 'hy-input--lg',
    },
    invalid: {
      true: 'hy-input--invalid',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface InputProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants>,
    FieldProps {
  fullWidth?: boolean;
  /** Icon, text or control inside the start of the input. */
  leftElement?: ReactNode;
  /** Icon, text or control inside the end of the input, such as a clear button. */
  rightElement?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      size,
      invalid,
      fullWidth = true,
      leftElement,
      rightElement,
      type = 'text',
      label,
      description,
      error,
      ...props
    },
    ref,
  ) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const hasLeft = Boolean(leftElement);
    const hasRight = Boolean(rightElement);
    const { controlProps, isInvalid, renderField } = useField({
      ...props,
      label,
      description,
      error,
      invalid,
      fullWidth,
    });

    // Text starts after the adornment, however wide it is.
    useIsomorphicLayoutEffect(() => {
      const wrap = wrapRef.current;
      if (!wrap || typeof ResizeObserver === 'undefined') return;
      const measure = () => {
        for (const side of ['left', 'right']) {
          const width = wrap.querySelector<HTMLElement>(
            `:scope > .hy-input__adornment--${side}`,
          )?.offsetWidth;
          if (width) wrap.style.setProperty(`--hy-input-${side}`, `${width}px`);
        }
      };
      measure();
      const observer = new ResizeObserver(measure);
      wrap
        .querySelectorAll(':scope > .hy-input__adornment')
        .forEach((element) => observer.observe(element));
      return () => observer.disconnect();
    }, [hasLeft, hasRight]);

    return renderField(
      <div ref={wrapRef} className={cx('hy-input-wrap', fullWidth && 'hy-input-wrap--full')}>
        {leftElement ? (
          <span className="hy-input__adornment hy-input__adornment--left">{leftElement}</span>
        ) : null}
        <input
          ref={ref}
          type={type}
          className={cx(
            inputVariants({ size, invalid: isInvalid }),
            leftElement ? 'hy-input--has-left' : undefined,
            rightElement ? 'hy-input--has-right' : undefined,
            className,
          )}
          {...props}
          {...controlProps}
        />
        {rightElement ? (
          <span className="hy-input__adornment hy-input__adornment--right">{rightElement}</span>
        ) : null}
      </div>,
    );
  },
);

Input.displayName = 'Input';
