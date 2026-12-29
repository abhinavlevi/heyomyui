'use client';

import { Ban, Check, ChevronRight, CircleAlert, Clock, Hand } from 'lucide-react';
import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { DotLoader } from '../../utils/DotLoader';
import { Button } from '../Button/Button';

export type ToolCallStatus =
  'pending' | 'running' | 'awaiting-approval' | 'success' | 'error' | 'denied';

const STATUS: Record<ToolCallStatus, { text: string; icon: ReactNode }> = {
  pending: { text: 'Queued', icon: <Clock size={14} /> },
  running: { text: 'Running', icon: <DotLoader size={14} /> },
  'awaiting-approval': { text: 'Needs approval', icon: <Hand size={14} /> },
  success: { text: 'Done', icon: <Check size={14} /> },
  error: { text: 'Failed', icon: <CircleAlert size={14} /> },
  denied: { text: 'Denied', icon: <Ban size={14} /> },
};

function formatPayload(value: unknown): string {
  if (typeof value === 'string') return value;
  try {
    return JSON.stringify(value, null, 2) ?? String(value);
  } catch {
    return String(value);
  }
}

function Payload({ label, value }: { label: string; value: unknown }) {
  return (
    <div className="hy-tool-call__payload">
      <span className="hy-tool-call__payload-label">{label}</span>
      {/* Long payloads scroll, so the region has to be reachable by keyboard. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <pre role="region" aria-label={label} tabIndex={0}>
        {formatPayload(value)}
      </pre>
    </div>
  );
}

export interface ToolCallProps extends HTMLAttributes<HTMLDivElement> {
  /** Tool identifier, shown in monospace. */
  name: string;
  status: ToolCallStatus;
  /** Plain-language summary of what this call does. */
  summary?: ReactNode;
  /** Arguments sent to the tool. Objects are rendered as JSON. */
  input?: unknown;
  /** Result returned by the tool. Objects are rendered as JSON. */
  output?: unknown;
  /** Run time in milliseconds. */
  duration?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onApprove?: () => void;
  onDeny?: () => void;
  approveLabel?: string;
  denyLabel?: string;
}

export const ToolCall = forwardRef<HTMLDivElement, ToolCallProps>(
  (
    {
      className,
      name,
      status,
      summary,
      input,
      output,
      duration,
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      onApprove,
      onDeny,
      approveLabel = 'Approve',
      denyLabel = 'Deny',
      children,
      ...props
    },
    ref,
  ) => {
    const contentId = useId();
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const awaiting = status === 'awaiting-approval';
    // Nobody should approve arguments they cannot see, so a pending approval stays open.
    const open = awaiting || (controlledOpen ?? internalOpen);
    const { text, icon } = STATUS[status];

    return (
      <div
        ref={ref}
        role="group"
        aria-label={`Tool call: ${name}`}
        data-status={status}
        className={cx('hy-tool-call', className)}
        {...props}
      >
        <button
          type="button"
          className="hy-tool-call__header"
          aria-expanded={open}
          aria-controls={contentId}
          aria-disabled={awaiting || undefined}
          onClick={() => {
            if (awaiting) return;
            setInternalOpen(!open);
            onOpenChange?.(!open);
          }}
        >
          <ChevronRight size={14} className="hy-tool-call__chevron" aria-hidden="true" />
          <span className="hy-tool-call__name">{name}</span>
          {summary ? <span className="hy-tool-call__summary">{summary}</span> : null}
        </button>
        <span className="hy-tool-call__status" role="status">
          <span className="hy-tool-call__status-icon" aria-hidden="true">
            {icon}
          </span>
          {text}
          {duration !== undefined ? (
            <span className="hy-tool-call__duration">
              {duration < 1000 ? `${Math.round(duration)}ms` : `${(duration / 1000).toFixed(1)}s`}
            </span>
          ) : null}
        </span>
        <div id={contentId} hidden={!open} className="hy-tool-call__content">
          {input !== undefined ? <Payload label="Input" value={input} /> : null}
          {output !== undefined ? (
            <Payload label={status === 'error' ? 'Error' : 'Output'} value={output} />
          ) : null}
          {children}
        </div>
        {awaiting && (onApprove || onDeny) ? (
          <div className="hy-tool-call__approval">
            {onDeny ? (
              <Button size="sm" variant="outline" onClick={onDeny}>
                {denyLabel}
              </Button>
            ) : null}
            {onApprove ? (
              <Button size="sm" onClick={onApprove}>
                {approveLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  },
);
ToolCall.displayName = 'ToolCall';
