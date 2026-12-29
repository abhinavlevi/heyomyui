'use client';

import { useId, type AriaAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

export interface FieldProps {
  /** Visible label, linked to the control. */
  label?: ReactNode;
  /** Help text, announced with the control. */
  description?: ReactNode;
  /** Error message. Marks the control invalid and is announced when it appears. */
  error?: ReactNode;
}

interface UseFieldOptions extends FieldProps {
  id?: string;
  invalid?: boolean | null;
  required?: boolean;
  fullWidth?: boolean;
  'aria-describedby'?: string;
  'aria-invalid'?: AriaAttributes['aria-invalid'];
}

/** Shared label, help and error wiring for Input, Textarea and SelectTrigger. */
export function useField({
  id,
  label,
  description,
  error,
  invalid,
  required,
  fullWidth = true,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
}: UseFieldOptions) {
  const generatedId = useId();
  const hasField = Boolean(label || description || error);
  const controlId = id ?? (hasField ? generatedId : undefined);
  const descriptionId = `${generatedId}-description`;
  const errorId = `${generatedId}-error`;
  const isInvalid = Boolean(invalid || error || (ariaInvalid && ariaInvalid !== 'false'));

  return {
    isInvalid,
    controlProps: {
      id: controlId,
      'aria-invalid': isInvalid || undefined,
      'aria-describedby':
        [describedBy, description && descriptionId, error && errorId].filter(Boolean).join(' ') ||
        undefined,
    },
    // The wrapper always renders, so an error appearing never remounts a focused control.
    // Without field text it is `display: contents` and does not affect layout.
    renderField: (control: ReactNode) => (
      <div
        className={cx('hy-field', hasField && 'hy-field--active', fullWidth && 'hy-field--full')}
      >
        {label ? (
          <label htmlFor={controlId} className="hy-field__label">
            {label}
            {required ? (
              <span className="hy-field__required" aria-hidden="true">
                *
              </span>
            ) : null}
          </label>
        ) : null}
        {control}
        {description ? (
          <p id={descriptionId} className="hy-field__description">
            {description}
          </p>
        ) : null}
        {error ? (
          <p id={errorId} className="hy-field__error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    ),
  };
}
