import { useSyncExternalStore, type ReactNode } from 'react';

export interface ToastMessage {
  id: string;
  title?: ReactNode;
  description?: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'loading';
  /** Milliseconds on screen. Defaults to 4000, or 8000 with an action. */
  duration?: number;
  /** One follow-up, such as Undo. The toast closes after it runs. */
  action?: { label: string; onClick: () => void };
  /** False while the toast animates out. */
  open?: boolean;
}

/** Pass the `id` of a visible toast to replace its content. */
export type ToastInput = Omit<ToastMessage, 'id' | 'open'> & { id?: string };
type ToastOptions = Omit<ToastInput, 'title' | 'variant'>;

interface ToastHandle {
  id: string;
  dismiss: () => void;
}

export interface ToastPromiseMessages<T> {
  loading: ReactNode;
  success: ReactNode | ((value: T) => ReactNode);
  error: ReactNode | ((reason: unknown) => ReactNode);
}

const MAX_OPEN = 5;
const EXIT_MS = 400;
const EMPTY: ToastMessage[] = [];

let toasts = EMPTY;
let counter = 0;
const listeners = new Set<() => void>();

function update(next: ToastMessage[]) {
  toasts = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Closes one toast, or every toast when called without an id. */
export function dismissToast(id?: string): void {
  const closes = (item: ToastMessage) => item.open !== false && (!id || item.id === id);
  if (!toasts.some(closes)) return;
  update(toasts.map((item) => (closes(item) ? { ...item, open: false } : item)));
  // Keep it mounted long enough to animate out.
  setTimeout(() => {
    const isDone = (item: ToastMessage) => item.open === false && (!id || item.id === id);
    if (toasts.some(isDone)) update(toasts.filter((item) => !isDone(item)));
  }, EXIT_MS);
}

/** `toast('Saved')` for a plain message, or an object for everything else. */
function show(message: string, options?: ToastOptions): ToastHandle;
function show(input: ToastInput): ToastHandle;
function show(first: string | ToastInput, options?: ToastOptions): ToastHandle {
  const input: ToastInput = typeof first === 'string' ? { ...options, title: first } : first;
  const id = input.id ?? `hy-toast-${++counter}`;
  const message: ToastMessage = { ...input, id, open: true };

  if (toasts.some((item) => item.id === id)) {
    update(toasts.map((item) => (item.id === id ? message : item)));
  } else {
    update([...toasts, message]);
    const open = toasts.filter((item) => item.open !== false);
    if (open.length > MAX_OPEN && open[0]) dismissToast(open[0].id);
  }

  return { id, dismiss: () => dismissToast(id) };
}

const showVariant =
  (variant: ToastMessage['variant'], defaults?: ToastOptions) =>
  (title: ReactNode, options?: ToastOptions) =>
    show({ ...defaults, ...options, title, variant });

/** Follows a promise from loading to its result in one toast. Returns the same promise. */
function showPromise<T>(promise: Promise<T>, messages: ToastPromiseMessages<T>): Promise<T> {
  const { loading, success, error } = messages;
  const { id } = show({ title: loading, variant: 'loading', duration: Infinity });
  promise.then(
    (value) =>
      show({
        id,
        title: typeof success === 'function' ? success(value) : success,
        variant: 'success',
      }),
    (reason: unknown) =>
      show({ id, title: typeof error === 'function' ? error(reason) : error, variant: 'danger' }),
  );
  return promise;
}

export const toast = Object.assign(show, {
  success: showVariant('success'),
  warning: showVariant('warning'),
  error: showVariant('danger'),
  loading: showVariant('loading', { duration: Infinity }),
  promise: showPromise,
  dismiss: dismissToast,
});

export function useToast() {
  const current = useSyncExternalStore(
    subscribe,
    () => toasts,
    () => EMPTY,
  );
  return { toasts: current, toast, dismiss: dismissToast };
}
