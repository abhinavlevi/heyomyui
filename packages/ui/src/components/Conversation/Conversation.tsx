'use client';

import { useMergedRefs } from '@heyomyui/hooks';
import { ArrowDown } from 'lucide-react';
import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';

/** How close to the end, in pixels, still counts as reading the latest message. */
const STICK_THRESHOLD = 32;

export interface ConversationProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name for the message log. */
  label?: string;
  /** True while a reply is being generated. */
  busy?: boolean;
}

/**
 * Scrolling message log. Follows new content while the reader is at the end, and stays put
 * as soon as they scroll up. The ref points at the scrolling element.
 */
export const Conversation = forwardRef<HTMLDivElement, ConversationProps>(
  ({ className, label = 'Conversation', busy = false, children, ...props }, ref) => {
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const contentRef = useRef<HTMLDivElement | null>(null);
    const stickRef = useRef(true);
    const [detached, setDetached] = useState(false);
    const mergedRef = useMergedRefs(ref, scrollRef);

    const scrollToEnd = useCallback(() => {
      const node = scrollRef.current;
      if (!node) return;
      stickRef.current = true;
      node.scrollTop = node.scrollHeight;
      setDetached(false);
    }, []);

    useEffect(() => {
      const node = scrollRef.current;
      const content = contentRef.current;
      if (!node || !content) return;

      scrollToEnd();
      const onScroll = () => {
        const distance = node.scrollHeight - node.scrollTop - node.clientHeight;
        stickRef.current = distance <= STICK_THRESHOLD;
        setDetached(!stickRef.current);
      };
      node.addEventListener('scroll', onScroll, { passive: true });

      const observer =
        typeof ResizeObserver === 'undefined'
          ? null
          : new ResizeObserver(() => {
              if (stickRef.current) node.scrollTop = node.scrollHeight;
            });
      observer?.observe(content);
      observer?.observe(node);

      return () => {
        node.removeEventListener('scroll', onScroll);
        observer?.disconnect();
      };
    }, [scrollToEnd]);

    return (
      <div className={cx('hy-conversation', className)} {...props}>
        <div
          ref={mergedRef}
          role="log"
          aria-label={label}
          aria-busy={busy || undefined}
          // The log scrolls, so it has to be reachable by keyboard.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          className="hy-conversation__scroll"
        >
          <div ref={contentRef} className="hy-conversation__content">
            {children}
          </div>
        </div>
        {detached ? (
          <Button
            size="sm"
            variant="secondary"
            className="hy-conversation__jump"
            leftIcon={<ArrowDown size={14} />}
            onClick={scrollToEnd}
          >
            Jump to latest
          </Button>
        ) : null}
      </div>
    );
  },
);
Conversation.displayName = 'Conversation';

export interface MessageProps extends HTMLAttributes<HTMLDivElement> {
  from: 'user' | 'assistant' | 'system';
  /** Sender name for assistive technology. Defaults to the role. */
  author?: string;
  avatar?: ReactNode;
}

const AUTHOR = { user: 'You', assistant: 'Assistant', system: 'System' } as const;

export const Message = forwardRef<HTMLDivElement, MessageProps>(
  ({ className, from, author, avatar, children, ...props }, ref) => (
    <div ref={ref} data-from={from} className={cx('hy-message', className)} {...props}>
      {avatar ? <div className="hy-message__avatar">{avatar}</div> : null}
      <div className="hy-message__body">
        <span className="hy-sr-only">{author ?? AUTHOR[from]}: </span>
        {children}
      </div>
    </div>
  ),
);
Message.displayName = 'Message';

export const MessageActions = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cx('hy-message__actions', className)} {...props} />
  ),
);
MessageActions.displayName = 'MessageActions';
