'use client';

import * as MenuPrimitive from '@radix-ui/react-dropdown-menu';
import { Check, ChevronDown } from 'lucide-react';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Badge } from '../Badge/Badge';

export interface ModelOption {
  id: string;
  name: string;
  description?: string;
  /** From 1 to 5. */
  quality?: number;
  /** From 1 to 5. */
  speed?: number;
  /** Short facts, such as the context window or price. */
  facts?: string[];
  /** Short label, such as "New". */
  badge?: string;
  /** Why it cannot be chosen. Also disables it. */
  unavailable?: string;
}

export interface ModelPickerProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'children'
> {
  models: ModelOption[];
  value: string;
  onValueChange: (id: string) => void;
  /** Accessible name of the picker. */
  label?: string;
  /** Content below the list, such as a link to compare plans. */
  footer?: ReactNode;
}

function Rating({ label, value }: { label: string; value: number }) {
  const filled = Math.min(Math.max(Math.round(value), 0), 5);
  return (
    <span className="hy-model-picker__rating">
      {label}
      <span className="hy-sr-only"> {filled} of 5</span>
      <span aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <i key={index} data-filled={index < filled || undefined} />
        ))}
      </span>
    </span>
  );
}

export const ModelPicker = forwardRef<HTMLButtonElement, ModelPickerProps>(
  (
    { className, models, value, onValueChange, label = 'Model', footer, type = 'button', ...props },
    ref,
  ) => {
    const current = models.find((model) => model.id === value);

    return (
      <MenuPrimitive.Root>
        <MenuPrimitive.Trigger asChild>
          <button
            ref={ref}
            type={type}
            className={cx('hy-model-picker__trigger', className)}
            {...props}
          >
            <span className="hy-sr-only">{label}: </span>
            {current?.name ?? 'Choose a model'}
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </MenuPrimitive.Trigger>
        <MenuPrimitive.Portal>
          <MenuPrimitive.Content
            align="start"
            sideOffset={6}
            collisionPadding={16}
            className="hy-menu-content hy-model-picker"
          >
            <MenuPrimitive.RadioGroup value={value} onValueChange={onValueChange}>
              {models.map((model) => (
                <MenuPrimitive.RadioItem
                  key={model.id}
                  value={model.id}
                  textValue={model.name}
                  disabled={Boolean(model.unavailable)}
                  className="hy-model-picker__model"
                >
                  <span className="hy-model-picker__name">
                    {model.name}
                    {model.badge ? (
                      <Badge size="sm" variant="accent">
                        {model.badge}
                      </Badge>
                    ) : null}
                  </span>
                  <MenuPrimitive.ItemIndicator className="hy-model-picker__check">
                    <Check size={16} aria-hidden="true" />
                  </MenuPrimitive.ItemIndicator>
                  {model.description ? (
                    <span className="hy-model-picker__description">{model.description}</span>
                  ) : null}
                  {model.unavailable ? (
                    <span className="hy-model-picker__description">{model.unavailable}</span>
                  ) : (
                    <span className="hy-model-picker__facts">
                      {model.quality === undefined ? null : (
                        <Rating label="Quality" value={model.quality} />
                      )}
                      {model.speed === undefined ? null : (
                        <Rating label="Speed" value={model.speed} />
                      )}
                      {model.facts?.map((fact) => (
                        <span key={fact}>{fact}</span>
                      ))}
                    </span>
                  )}
                </MenuPrimitive.RadioItem>
              ))}
            </MenuPrimitive.RadioGroup>
            {footer ? <div className="hy-model-picker__footer">{footer}</div> : null}
          </MenuPrimitive.Content>
        </MenuPrimitive.Portal>
      </MenuPrimitive.Root>
    );
  },
);
ModelPicker.displayName = 'ModelPicker';
