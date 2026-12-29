'use client';

import { useControllableState, useIsomorphicLayoutEffect, useMergedRefs } from '@heyomyui/hooks';
import { ArrowUp, Square } from 'lucide-react';
import {
  forwardRef,
  useRef,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { cx } from '../../utils/cx';
import { IconButton } from '../IconButton/IconButton';

export interface PromptInputProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'value' | 'defaultValue' | 'onSubmit' | 'children'
> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Receives the trimmed prompt. The field clears afterwards. */
  onSubmit?: (prompt: string) => void;
  /** True while a reply is being generated. Swaps Send for Stop. */
  streaming?: boolean;
  onStop?: () => void;
  /** Rendered above the text, for files and other context. */
  attachments?: ReactNode;
  /** Rendered beside the send button, for model pickers and toggles. */
  toolbar?: ReactNode;
}

/** Auto-growing prompt field. Enter sends, Shift+Enter adds a line. */
export const PromptInput = forwardRef<HTMLTextAreaElement, PromptInputProps>(
  (
    {
      className,
      value,
      defaultValue = '',
      onValueChange,
      onSubmit,
      streaming = false,
      onStop,
      attachments,
      toolbar,
      disabled = false,
      onChange,
      onKeyDown,
      placeholder = 'Ask anything',
      'aria-label': ariaLabel = 'Prompt',
      ...props
    },
    ref,
  ) => {
    const [prompt, setPrompt] = useControllableState({
      value,
      defaultValue,
      onChange: onValueChange,
    });
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const mergedRef = useMergedRefs(ref, textareaRef);
    const canSend = !disabled && !streaming && prompt.trim() !== '';

    useIsomorphicLayoutEffect(() => {
      const node = textareaRef.current;
      if (!node) return;
      node.style.height = 'auto';
      node.style.height = `${node.scrollHeight}px`;
    }, [prompt]);

    const submit = () => {
      if (!canSend) return;
      onSubmit?.(prompt.trim());
      setPrompt('');
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || event.key !== 'Enter' || event.shiftKey) return;
      // Enter also confirms a candidate while composing Japanese, Chinese or Korean text.
      if (event.nativeEvent.isComposing || event.keyCode === 229) return;
      event.preventDefault();
      submit();
    };

    return (
      <form
        className={cx('hy-prompt-input', className)}
        data-disabled={disabled || undefined}
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          submit();
        }}
      >
        {attachments ? <div className="hy-prompt-input__attachments">{attachments}</div> : null}
        <textarea
          ref={mergedRef}
          rows={1}
          value={prompt}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={ariaLabel}
          className="hy-prompt-input__field"
          onChange={(event) => {
            onChange?.(event);
            setPrompt(event.target.value);
          }}
          onKeyDown={handleKeyDown}
          {...props}
        />
        <div className="hy-prompt-input__footer">
          <div className="hy-prompt-input__toolbar">{toolbar}</div>
          {streaming && onStop ? (
            <IconButton
              aria-label="Stop generating"
              variant="secondary"
              size="sm"
              icon={<Square size={12} fill="currentColor" aria-hidden="true" />}
              onClick={onStop}
            />
          ) : (
            <IconButton
              type="submit"
              aria-label="Send prompt"
              variant="primary"
              size="sm"
              disabled={!canSend}
              icon={<ArrowUp size={16} aria-hidden="true" />}
            />
          )}
        </div>
      </form>
    );
  },
);
PromptInput.displayName = 'PromptInput';
