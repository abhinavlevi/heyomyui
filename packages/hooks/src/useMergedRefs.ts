import { type Ref, type RefCallback, useCallback } from 'react';

export function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (!ref) return;
  if (typeof ref === 'function') {
    ref(value);
  } else {
    (ref as { current: T | null }).current = value;
  }
}

export function useMergedRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T> {
  return useCallback(
    (node: T | null) => {
      for (const ref of refs) {
        assignRef(ref, node);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    refs,
  );
}
