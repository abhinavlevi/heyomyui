import { useCallback, useRef, useState } from 'react';

export interface UseControllableStateOptions<T> {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
}

export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>): [T, (next: T | ((prev: T) => T)) => void] {
  const [internalValue, setInternalValue] = useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const currentValueRef = useRef(currentValue);
  currentValueRef.current = currentValue;

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const nextValue =
        typeof next === 'function' ? (next as (prev: T) => T)(currentValueRef.current) : next;

      if (!isControlled) {
        setInternalValue(nextValue);
      }

      if (!Object.is(nextValue, currentValueRef.current)) {
        onChangeRef.current?.(nextValue);
      }
    },
    [isControlled],
  );

  return [currentValue, setValue];
}
