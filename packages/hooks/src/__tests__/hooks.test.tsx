import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useControllableState, useCopyToClipboard, useDisclosure, useMergedRefs } from '../index';

describe('@heyomyui/hooks', () => {
  it('supports uncontrolled and controlled state in useControllableState', () => {
    const { result } = renderHook(() => useControllableState({ defaultValue: 'initial' }));
    expect(result.current[0]).toBe('initial');

    act(() => {
      result.current[1]('updated');
    });
    expect(result.current[0]).toBe('updated');

    const onChange = vi.fn();
    const controlled = renderHook(
      ({ value }) => useControllableState({ value, defaultValue: 'a', onChange }),
      { initialProps: { value: 'a' } },
    );

    act(() => {
      controlled.result.current[1]('b');
    });
    expect(onChange).toHaveBeenCalledWith('b');
    expect(controlled.result.current[0]).toBe('a');
  });

  it('toggles open state in useDisclosure', () => {
    const { result } = renderHook(() => useDisclosure({ defaultOpen: false }));
    expect(result.current.isOpen).toBe(false);

    act(() => result.current.open());
    expect(result.current.isOpen).toBe(true);

    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(false);
  });

  it('merges object and callback refs', () => {
    const callbackRef = vi.fn();
    const objectRef = { current: null as string | null };
    const { result } = renderHook(() => useMergedRefs(callbackRef, objectRef));

    result.current('node-value');
    expect(callbackRef).toHaveBeenCalledWith('node-value');
    expect(objectRef.current).toBe('node-value');
  });

  it('copies text via navigator.clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    const { result } = renderHook(() => useCopyToClipboard({ timeout: 500 }));
    await act(async () => {
      const ok = await result.current.copy('hello');
      expect(ok).toBe(true);
    });
    expect(writeText).toHaveBeenCalledWith('hello');
    expect(result.current.copied).toBe(true);
  });
});
