'use client';

import { useCopyToClipboard, useIsomorphicLayoutEffect } from '@heyomyui/hooks';
import { Check, Copy } from 'lucide-react';
import { forwardRef, useMemo, useRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { IconButton } from '../IconButton/IconButton';
import { formatDuration } from '../RunTimeline/RunTimeline';
import { parseAnsi } from './parseAnsi';

export interface TerminalProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  command: string;
  /** Everything printed so far. Basic ANSI colors are shown. */
  output?: string;
  running?: boolean;
  /** Set once the command ends. Zero means it worked. */
  exitCode?: number;
  /** Milliseconds the command took. */
  duration?: number;
  /** Folder the command ran in. */
  cwd?: string;
  /** Height at which the output starts to scroll. */
  maxHeight?: number | string;
}

export const Terminal = forwardRef<HTMLDivElement, TerminalProps>(
  (
    {
      className,
      command,
      output = '',
      running = false,
      exitCode,
      duration,
      cwd,
      maxHeight = 320,
      ...props
    },
    ref,
  ) => {
    const { copied, copy } = useCopyToClipboard();
    const scrollRef = useRef<HTMLDivElement>(null);
    const followRef = useRef(true);
    const parts = useMemo(() => parseAnsi(output), [output]);
    const failed = !running && exitCode !== undefined && exitCode !== 0;

    // Follows new output until the reader scrolls up.
    useIsomorphicLayoutEffect(() => {
      const node = scrollRef.current;
      if (node && followRef.current) node.scrollTop = node.scrollHeight;
    }, [output]);

    let status: string | null = null;
    if (running) status = 'Running';
    else if (exitCode !== undefined) status = failed ? `Exit code ${exitCode}` : 'Done';

    return (
      <div
        ref={ref}
        data-theme="dark"
        data-status={running ? 'running' : failed ? 'failed' : undefined}
        className={cx('hy-terminal', className)}
        {...props}
      >
        <div className="hy-terminal__bar">
          <span className="hy-terminal__cwd">{cwd ?? 'Terminal'}</span>
          <span role="status" className="hy-terminal__status">
            {status}
            {status && !running && duration !== undefined ? ` in ${formatDuration(duration)}` : ''}
          </span>
          <IconButton
            size="xs"
            icon={copied ? <Check size={14} /> : <Copy size={14} />}
            aria-label={copied ? 'Copied' : 'Copy command'}
            onClick={() => void copy(command)}
          />
        </div>
        <div
          ref={scrollRef}
          role="region"
          aria-label={`Output of ${command}`}
          // The keyboard needs a way to scroll the output.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          className="hy-terminal__screen"
          style={{ maxHeight }}
          onScroll={({ currentTarget: node }) => {
            followRef.current = node.scrollHeight - node.scrollTop - node.clientHeight < 24;
          }}
        >
          <pre>
            <span className="hy-terminal__prompt" aria-hidden="true">
              ${' '}
            </span>
            <span className="hy-terminal__command">{command}</span>
            {'\n'}
            {parts.map(({ text, color, bold, dim }, index) =>
              color || bold || dim ? (
                <span
                  key={index}
                  data-color={color}
                  data-bold={bold || undefined}
                  data-dim={dim || undefined}
                >
                  {text}
                </span>
              ) : (
                text
              ),
            )}
            {running ? <span className="hy-terminal__cursor" aria-hidden="true" /> : null}
          </pre>
        </div>
      </div>
    );
  },
);
Terminal.displayName = 'Terminal';
