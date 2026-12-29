'use client';

import { useControllableState, useIsomorphicLayoutEffect, useMergedRefs } from '@heyomyui/hooks';
import { Search } from 'lucide-react';
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';
import { getTextContent } from '../../utils/getTextContent';
import { Dialog, DialogContent, DialogTitle } from '../Dialog/Dialog';

interface CommandContextValue {
  search: string;
  setSearch: (value: string) => void;
  shouldFilter: boolean;
  activeId: string | undefined;
  setActiveId: (id: string) => void;
  /** Counts a visible item until the returned cleanup runs. */
  countItem: () => () => void;
  isEmpty: boolean;
  listId: string;
}

const CommandContext = createContext<CommandContextValue | null>(null);

function useCommandContext() {
  const ctx = useContext(CommandContext);
  if (!ctx) {
    throw new Error('Command subcomponents must be used within <Command>');
  }
  return ctx;
}

export interface CommandProps extends HTMLAttributes<HTMLDivElement> {
  /** Search text. */
  value?: string;
  onValueChange?: (value: string) => void;
  /** Set to false when you filter the items yourself, for example on a server. */
  shouldFilter?: boolean;
}

export const Command = forwardRef<HTMLDivElement, CommandProps>(
  (
    { className, children, value, onValueChange, shouldFilter = true, onKeyDown, ...props },
    ref,
  ) => {
    const [search, setSearch] = useControllableState({
      value,
      defaultValue: '',
      onChange: onValueChange,
    });
    const [activeId, setActiveId] = useState<string>();
    const [itemCount, setItemCount] = useState(0);
    const [mounted, setMounted] = useState(false);
    const rootRef = useRef<HTMLDivElement | null>(null);
    const mergedRef = useMergedRefs(ref, rootRef);
    const lastSearch = useRef(search);
    const listId = useId();

    const countItem = useCallback(() => {
      setItemCount((count) => count + 1);
      return () => setItemCount((count) => count - 1);
    }, []);

    // The DOM is the only reliable source of item order when items come and go.
    const getOptions = () =>
      Array.from(
        rootRef.current?.querySelectorAll<HTMLElement>('[role="option"]:not(:disabled)') ?? [],
      );

    useIsomorphicLayoutEffect(() => setMounted(true), []);

    // Runs after every render: a new search, or losing the active item, selects the first match.
    useIsomorphicLayoutEffect(() => {
      const options = getOptions();
      const searchChanged = lastSearch.current !== search;
      lastSearch.current = search;
      if (searchChanged) {
        rootRef.current?.querySelector('[role="listbox"]')?.scrollTo?.({ top: 0 });
      }
      if (searchChanged || !options.some((option) => option.id === activeId)) {
        setActiveId(options[0]?.id);
      }
    });

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      // Enter confirms text composition (Japanese, Chinese, Korean) before it selects.
      if (event.defaultPrevented || event.nativeEvent.isComposing) return;

      const options = getOptions();
      const index = options.findIndex((option) => option.id === activeId);

      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        if (options.length === 0) return;
        event.preventDefault();
        const step = event.key === 'ArrowDown' ? 1 : -1;
        const from = index === -1 && step === -1 ? 0 : index;
        const next = options[(from + step + options.length) % options.length];
        if (!next) return;
        setActiveId(next.id);
        next.scrollIntoView({ block: 'nearest' });
      } else if (event.key === 'Enter' && event.target instanceof HTMLInputElement) {
        const active = options[index];
        if (!active) return;
        event.preventDefault();
        active.click();
      }
    };

    const isEmpty = mounted && itemCount === 0;
    const ctx = useMemo<CommandContextValue>(
      () => ({
        search,
        setSearch,
        shouldFilter,
        activeId,
        setActiveId,
        countItem,
        isEmpty,
        listId,
      }),
      [search, setSearch, shouldFilter, activeId, countItem, isEmpty, listId],
    );

    return (
      <CommandContext.Provider value={ctx}>
        {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
        <div
          ref={mergedRef}
          className={cx('hy-command', className)}
          {...props}
          onKeyDown={handleKeyDown}
        >
          {children}
        </div>
      </CommandContext.Provider>
    );
  },
);
Command.displayName = 'Command';

export interface CommandDialogProps extends Pick<
  CommandProps,
  'value' | 'onValueChange' | 'shouldFilter'
> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  children: ReactNode;
}

export function CommandDialog({
  open,
  onOpenChange,
  title = 'Command Menu',
  children,
  ...commandProps
}: CommandDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="hy-command-dialog-content"
        showCloseButton={false}
        aria-describedby={undefined}
      >
        <DialogTitle className="hy-sr-only">{title}</DialogTitle>
        <Command {...commandProps}>{children}</Command>
      </DialogContent>
    </Dialog>
  );
}

export type CommandInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>;

export const CommandInput = forwardRef<HTMLInputElement, CommandInputProps>(
  ({ className, placeholder = 'Type a command or search...', ...props }, ref) => {
    const { search, setSearch, listId, activeId } = useCommandContext();

    return (
      <div className="hy-command-input-wrap">
        <Search size={16} className="hy-command-input-icon" aria-hidden="true" />
        <input
          ref={ref}
          type="text"
          autoComplete="off"
          spellCheck={false}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={activeId}
          aria-autocomplete="list"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={placeholder}
          className={cx('hy-command-input', className)}
          {...props}
        />
      </div>
    );
  },
);
CommandInput.displayName = 'CommandInput';

export const CommandList = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    const { listId } = useCommandContext();
    return (
      <div
        ref={ref}
        id={listId}
        role="listbox"
        className={cx('hy-command-list', className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);
CommandList.displayName = 'CommandList';

export const CommandEmpty = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children = 'No results found.', ...props }, ref) => {
    const { isEmpty } = useCommandContext();
    if (!isEmpty) return null;

    return (
      <div ref={ref} className={cx('hy-command-empty', className)} {...props}>
        {children}
      </div>
    );
  },
);
CommandEmpty.displayName = 'CommandEmpty';

export interface CommandGroupProps extends HTMLAttributes<HTMLDivElement> {
  heading?: ReactNode;
}

export const CommandGroup = forwardRef<HTMLDivElement, CommandGroupProps>(
  ({ className, heading, children, ...props }, ref) => {
    const headingId = useId();
    return (
      <div
        ref={ref}
        role="group"
        aria-labelledby={heading ? headingId : undefined}
        className={cx('hy-command-group', className)}
        {...props}
      >
        {heading ? (
          <div id={headingId} className="hy-command-group__heading">
            {heading}
          </div>
        ) : null}
        {children}
      </div>
    );
  },
);
CommandGroup.displayName = 'CommandGroup';

export interface CommandItemProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'onSelect'> {
  /** Text to match. Defaults to the visible text. */
  value?: string;
  /** Extra words that find this item. */
  keywords?: string[];
  onSelect?: () => void;
  disabled?: boolean;
}

export const CommandItem = forwardRef<HTMLButtonElement, CommandItemProps>(
  (
    { className, value, keywords, onSelect, disabled, children, onClick, onPointerMove, ...props },
    ref,
  ) => {
    const id = useId();
    const { search, shouldFilter, activeId, setActiveId, countItem } = useCommandContext();

    const text = [value ?? getTextContent(children), ...(keywords ?? [])].join(' ').toLowerCase();
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    const visible = !shouldFilter || words.every((word) => text.includes(word));
    const isActive = activeId === id;

    useIsomorphicLayoutEffect(() => (visible ? countItem() : undefined), [visible, countItem]);

    if (!visible) return null;

    return (
      <button
        ref={ref}
        type="button"
        role="option"
        // Focus stays in the input, which points here with aria-activedescendant.
        tabIndex={-1}
        aria-selected={isActive}
        data-active={isActive || undefined}
        disabled={disabled}
        className={cx('hy-command-item', className)}
        {...props}
        id={id}
        onMouseDown={(event) => {
          props.onMouseDown?.(event);
          event.preventDefault();
        }}
        // Move, not enter: scrolling the list under a still pointer must not change the selection.
        onPointerMove={(event) => {
          onPointerMove?.(event);
          if (!disabled && !isActive) setActiveId(id);
        }}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) onSelect?.();
        }}
      >
        {children}
      </button>
    );
  },
);
CommandItem.displayName = 'CommandItem';

export function CommandSeparator({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const { search, shouldFilter } = useCommandContext();
  if (shouldFilter && search.trim()) return null;
  // Hidden, because a listbox may only contain options and groups.
  return <div aria-hidden="true" className={cx('hy-command-separator', className)} {...props} />;
}

export function CommandShortcut({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx('hy-command-shortcut', className)} {...props} />;
}
