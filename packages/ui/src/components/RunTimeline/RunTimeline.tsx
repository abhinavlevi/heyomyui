'use client';

import { ChevronRight } from 'lucide-react';
import { forwardRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export type RunSpanKind = 'agent' | 'model' | 'tool';
export type RunSpanStatus = 'running' | 'complete' | 'error';

export interface RunSpan {
  id: string;
  /** Id of the span this one ran inside. */
  parentId?: string;
  name: string;
  kind: RunSpanKind;
  /** Milliseconds since the run began. */
  start: number;
  /** Milliseconds since the run began. Leave it out while the span is running. */
  end?: number;
  status?: RunSpanStatus;
}

export interface RunTimelineProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  spans: RunSpan[];
  /** Accessible name of the timeline. */
  label?: string;
  /** Milliseconds since the run began, so running spans grow. Defaults to the latest known time. */
  now?: number;
  /** Id of the highlighted span. */
  selected?: string | null;
  /** Makes every span a button. */
  onSelect?: (id: string) => void;
}

const KIND_TEXT: Record<RunSpanKind, string> = {
  agent: 'Agent',
  model: 'Model call',
  tool: 'Tool call',
};

export function formatDuration(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  // Rounded first, so 59.96 seconds becomes a minute and not "60.0s".
  const tenths = Math.round(ms / 100);
  if (tenths < 600) return `${(tenths / 10).toFixed(1)}s`;
  const seconds = Math.round(ms / 1000);
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

/** Largest round step that still gives at least three marks. */
function getTicks(total: number): number[] {
  const magnitude = 10 ** Math.floor(Math.log10(total));
  const step = [5, 2, 1, 0.5, 0.2].map((n) => n * magnitude).find((n) => total / n >= 3)!;
  return Array.from({ length: Math.floor(total / step) + 1 }, (_, index) => index * step);
}

/** Puts children under their parent and drops the ones inside a closed span. */
function getRows(spans: RunSpan[], closed: Set<string>) {
  const ids = new Set(spans.map((span) => span.id));
  const children = new Map<string | undefined, RunSpan[]>();
  for (const span of spans) {
    const parent = span.parentId && ids.has(span.parentId) ? span.parentId : undefined;
    children.set(parent, [...(children.get(parent) ?? []), span]);
  }
  const rows: Array<{ span: RunSpan; depth: number; hasChildren: boolean }> = [];
  const add = (parent: string | undefined, depth: number) => {
    const group = [...(children.get(parent) ?? [])].sort((a, b) => a.start - b.start);
    for (const span of group) {
      rows.push({ span, depth, hasChildren: children.has(span.id) });
      if (!closed.has(span.id)) add(span.id, depth + 1);
    }
  };
  add(undefined, 0);
  return rows;
}

export const RunTimeline = forwardRef<HTMLDivElement, RunTimelineProps>(
  ({ className, spans, label = 'Run timeline', now, selected, onSelect, ...props }, ref) => {
    const [closed, setClosed] = useState<Set<string>>(() => new Set());
    const total = Math.max(1, now ?? 0, ...spans.map((span) => span.end ?? span.start));
    const rows = getRows(spans, closed);
    const percent = (ms: number) => `${(ms / total) * 100}%`;

    const toggle = (id: string) =>
      setClosed((current) => {
        const next = new Set(current);
        if (!next.delete(id)) next.add(id);
        return next;
      });

    return (
      <div
        ref={ref}
        role="group"
        aria-label={label}
        className={cx('hy-run-timeline', className)}
        {...props}
      >
        <div className="hy-run-timeline__axis" aria-hidden="true">
          <span>Step</span>
          <div>
            {getTicks(total).map((tick) => (
              <span key={tick} style={{ left: percent(tick) }}>
                {tick === 0 ? '0' : formatDuration(tick)}
              </span>
            ))}
          </div>
        </div>
        <ol className="hy-run-timeline__rows">
          {rows.map(({ span, depth, hasChildren }) => {
            const running = span.end === undefined && span.status !== 'error';
            const status = span.status ?? (running ? 'running' : 'complete');
            const end = span.end ?? total;
            const duration = formatDuration(end - span.start);
            const body = (
              <>
                <span className="hy-run-timeline__name">{span.name}</span>
                <span className="hy-sr-only">
                  , {KIND_TEXT[span.kind]}, started at {formatDuration(span.start)},
                  {status === 'error' ? ' failed after ' : running ? ' running for ' : ' took '}
                </span>
                <span className="hy-run-timeline__track">
                  <span
                    className="hy-run-timeline__bar"
                    style={{ left: percent(span.start), width: percent(end - span.start) }}
                  />
                </span>
                <span className="hy-run-timeline__time">{duration}</span>
              </>
            );
            return (
              <li
                key={span.id}
                data-kind={span.kind}
                data-status={status}
                data-selected={selected === span.id || undefined}
                style={{ '--hy-depth': depth } as CSSProperties}
              >
                {hasChildren ? (
                  <button
                    type="button"
                    className="hy-run-timeline__toggle"
                    aria-expanded={!closed.has(span.id)}
                    aria-label={`Steps in ${span.name}`}
                    onClick={() => toggle(span.id)}
                  >
                    <ChevronRight size={14} aria-hidden="true" />
                  </button>
                ) : null}
                {onSelect ? (
                  <button
                    type="button"
                    className="hy-run-timeline__row"
                    aria-pressed={selected === span.id}
                    onClick={() => onSelect(span.id)}
                  >
                    {body}
                  </button>
                ) : (
                  <div className="hy-run-timeline__row">{body}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    );
  },
);
RunTimeline.displayName = 'RunTimeline';
