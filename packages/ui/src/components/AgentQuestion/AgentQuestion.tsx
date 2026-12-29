'use client';

import { CornerDownRight } from 'lucide-react';
import {
  forwardRef,
  useId,
  useState,
  type FormEvent,
  type FormHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';

export interface AgentQuestionOption {
  value: string;
  label: string;
  description?: ReactNode;
  /** Marks the answer the agent would pick. */
  recommended?: boolean;
}

export interface AgentQuestionAnswer {
  /** Chosen option values, in the order they are shown. */
  values: string[];
  /** Text typed under "Something else". */
  other?: string;
}

export interface AgentQuestionProps extends Omit<
  FormHTMLAttributes<HTMLFormElement>,
  'onSubmit' | 'children'
> {
  question: string;
  /** Why the agent is asking. */
  detail?: ReactNode;
  options: AgentQuestionOption[];
  /** Lets people choose more than one option. */
  multiple?: boolean;
  /** Adds a free text answer. */
  allowOther?: boolean;
  /** Folds the question into one line that shows this answer. */
  answer?: AgentQuestionAnswer | null;
  onAnswer: (answer: AgentQuestionAnswer) => void;
  /** Adds a Skip button. */
  onSkip?: () => void;
  submitLabel?: string;
}

const OTHER = '__other__';

export const AgentQuestion = forwardRef<HTMLFormElement, AgentQuestionProps>(
  (
    {
      className,
      question,
      detail,
      options,
      multiple = false,
      allowOther = false,
      answer,
      onAnswer,
      onSkip,
      submitLabel = 'Answer',
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const id = useId();
    const [chosen, setChosen] = useState<string[]>([]);
    const [other, setOther] = useState('');

    const choices = allowOther
      ? [...options, { value: OTHER, label: 'Something else' } as AgentQuestionOption]
      : options;
    const usesOther = chosen.includes(OTHER);
    const ready = chosen.length > 0 && (!usesOther || other.trim() !== '');

    if (answer) {
      const labels = options
        .filter((option) => answer.values.includes(option.value))
        .map((option) => option.label);
      const text = [...labels, ...(answer.other ? [answer.other] : [])].join(', ');
      return (
        <form ref={ref} className={cx('hy-agent-question', className)} data-answered="" {...props}>
          <p className="hy-agent-question__title">{question}</p>
          <p className="hy-agent-question__answer">
            <CornerDownRight size={14} aria-hidden="true" />
            <span className="hy-sr-only">Your answer: </span>
            {text || 'Skipped'}
          </p>
        </form>
      );
    }

    const choose = (value: string) =>
      setChosen((current) => {
        if (!multiple) return [value];
        return current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value];
      });

    const submit = (event: FormEvent) => {
      event.preventDefault();
      if (!ready) return;
      onAnswer({
        values: options.map((option) => option.value).filter((value) => chosen.includes(value)),
        ...(usesOther && { other: other.trim() }),
      });
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
      onKeyDown?.(event);
      const target = event.target as HTMLInputElement;
      const typing = target.tagName === 'INPUT' && target.type === 'text';
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
      const choice = choices[Number(event.key) - 1];
      if (!choice) return;
      event.preventDefault();
      choose(choice.value);
      const inputs = event.currentTarget.querySelectorAll<HTMLInputElement>('[data-choice]');
      inputs[choices.indexOf(choice)]?.focus();
    };

    return (
      // Number keys are a shortcut. Every option also works as a normal radio or checkbox.
      // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
      <form
        ref={ref}
        className={cx('hy-agent-question', className)}
        onSubmit={submit}
        onKeyDown={handleKeyDown}
        {...props}
      >
        <fieldset aria-describedby={detail ? `${id}-detail` : undefined}>
          <legend className="hy-agent-question__title">{question}</legend>
          {detail ? (
            <p id={`${id}-detail`} className="hy-agent-question__detail">
              {detail}
            </p>
          ) : null}
          <div className="hy-agent-question__options">
            {choices.map((option, index) => (
              <label key={option.value} className="hy-agent-question__option">
                <input
                  data-choice=""
                  className="hy-sr-only"
                  type={multiple ? 'checkbox' : 'radio'}
                  name={id}
                  value={option.value}
                  checked={chosen.includes(option.value)}
                  onChange={() => choose(option.value)}
                  aria-describedby={option.description ? `${id}-${index}` : undefined}
                />
                <span className="hy-agent-question__key" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="hy-agent-question__text">
                  <span className="hy-agent-question__label">
                    {option.label}
                    {option.recommended ? (
                      <Badge size="sm" variant="accent">
                        Recommended
                      </Badge>
                    ) : null}
                  </span>
                  {option.description ? (
                    <span id={`${id}-${index}`} className="hy-agent-question__description">
                      {option.description}
                    </span>
                  ) : null}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {usesOther ? (
          <Input
            type="text"
            aria-label="Your answer"
            placeholder="Type your answer"
            value={other}
            onChange={(event) => setOther(event.target.value)}
          />
        ) : null}
        <div className="hy-agent-question__actions">
          <Button type="submit" size="sm" disabled={!ready}>
            {submitLabel}
          </Button>
          {onSkip ? (
            <Button size="sm" variant="ghost" onClick={onSkip}>
              Skip
            </Button>
          ) : null}
        </div>
      </form>
    );
  },
);
AgentQuestion.displayName = 'AgentQuestion';
