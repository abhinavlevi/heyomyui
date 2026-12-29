'use client';

import { useIsomorphicLayoutEffect, useMergedRefs } from '@heyomyui/hooks';
import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, useCallback, useRef, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { useField, type FieldProps } from '../Field/Field';

export const textareaVariants = cva('hy-textarea', {
  variants: {
    size: {
      sm: 'hy-textarea--sm',
      md: 'hy-textarea--md',
      lg: 'hy-textarea--lg',
    },
    invalid: {
      true: 'hy-textarea--invalid',
    },
    resize: {
      none: 'hy-textarea--resize-none',
      vertical: 'hy-textarea--resize-vertical',
      both: 'hy-textarea--resize-both',
    },
  },
  defaultVariants: {
    size: 'md',
    resize: 'vertical',
  },
});

export interface TextareaProps
  extends
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants>,
    FieldProps {
  /** Grows with its content. Set a CSS `max-height` to cap it. */
  autoResize?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      size,
      invalid,
      resize,
      autoResize = false,
      label,
      description,
      error,
      onInput,
      ...props
    },
    ref,
  ) => {
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const mergedRef = useMergedRefs(ref, textareaRef);
    const { controlProps, isInvalid, renderField } = useField({
      ...props,
      label,
      description,
      error,
      invalid,
    });

    const fit = useCallback(() => {
      const node = textareaRef.current;
      if (!autoResize || !node) return;
      node.style.height = 'auto';
      // Zero while hidden, for example inside a closed tab.
      if (node.scrollHeight === 0) return;
      node.style.height = `${node.scrollHeight + node.offsetHeight - node.clientHeight}px`;
    }, [autoResize]);

    useIsomorphicLayoutEffect(fit, [fit, props.value]);

    return renderField(
      <textarea
        ref={mergedRef}
        className={cx(
          textareaVariants({
            size,
            invalid: isInvalid,
            resize: resize ?? (autoResize ? 'none' : undefined),
          }),
          className,
        )}
        onInput={(event) => {
          onInput?.(event);
          fit();
        }}
        {...props}
        {...controlProps}
      />,
    );
  },
);

Textarea.displayName = 'Textarea';
