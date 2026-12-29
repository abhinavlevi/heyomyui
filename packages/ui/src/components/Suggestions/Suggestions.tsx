'use client';

import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

export interface SuggestionsProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name for the group of prompts. */
  label?: string;
}

export const Suggestions = forwardRef<HTMLDivElement, SuggestionsProps>(
  ({ className, label = 'Suggested prompts', ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cx('hy-suggestions', className)}
      {...props}
    />
  ),
);
Suggestions.displayName = 'Suggestions';

export interface SuggestionProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'onSelect'
> {
  /** Prompt passed to `onSelect`. */
  value: string;
  onSelect?: (value: string) => void;
  icon?: ReactNode;
}

export const Suggestion = forwardRef<HTMLButtonElement, SuggestionProps>(
  ({ className, value, onSelect, onClick, icon, children, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cx('hy-suggestion', className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onSelect?.(value);
      }}
      {...props}
    >
      {icon ? (
        <span className="hy-suggestion__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children ?? value}
    </button>
  ),
);
Suggestion.displayName = 'Suggestion';
