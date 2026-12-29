'use client';

import { Check, X } from 'lucide-react';
import { Fragment, forwardRef, useMemo, useState, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';
import { diffLines, type DiffLine } from './diffLines';

export type DiffViewStatus = 'pending' | 'accepted' | 'rejected';

export interface DiffViewProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  fileName: string;
  before: string;
  after: string;
  /** Unchanged lines kept around each change. Longer runs fold. */
  contextLines?: number;
  status?: DiffViewStatus;
  onAccept?: () => void;
  onReject?: () => void;
}

type Block = { kind: 'lines' | 'fold'; key: number; lines: DiffLine[] };

function toBlocks(lines: DiffLine[], contextLines: number): Block[] {
  const visible = new Array<boolean>(lines.length).fill(false);
  lines.forEach((line, index) => {
    if (line.type === 'context') return;
    const from = Math.max(0, index - contextLines);
    const to = Math.min(lines.length - 1, index + contextLines);
    for (let i = from; i <= to; i++) visible[i] = true;
  });

  const blocks: Block[] = [];
  lines.forEach((line, index) => {
    const kind = visible[index] ? 'lines' : 'fold';
    const last = blocks[blocks.length - 1];
    if (last?.kind === kind) last.lines.push(line);
    else blocks.push({ kind, key: index, lines: [line] });
  });
  return blocks;
}

const SIGN = { add: '+', remove: '-', context: '' } as const;
const SPOKEN = { add: 'Added: ', remove: 'Removed: ', context: '' } as const;

export const DiffView = forwardRef<HTMLDivElement, DiffViewProps>(
  (
    {
      className,
      fileName,
      before,
      after,
      contextLines = 3,
      status = 'pending',
      onAccept,
      onReject,
      ...props
    },
    ref,
  ) => {
    const lines = useMemo(() => diffLines(before, after), [before, after]);
    const blocks = useMemo(() => toBlocks(lines, contextLines), [lines, contextLines]);
    const [expanded, setExpanded] = useState<ReadonlySet<number>>(() => new Set());

    const added = lines.filter((line) => line.type === 'add').length;
    const removed = lines.filter((line) => line.type === 'remove').length;

    return (
      <div ref={ref} data-status={status} className={cx('hy-diff', className)} {...props}>
        <div className="hy-diff__header">
          <span className="hy-diff__file">{fileName}</span>
          <span className="hy-diff__stats">
            <span className="hy-diff__added">
              +{added}
              <span className="hy-sr-only"> lines added</span>
            </span>
            <span className="hy-diff__removed">
              -{removed}
              <span className="hy-sr-only"> lines removed</span>
            </span>
          </span>
          {status === 'pending' ? (
            onAccept || onReject ? (
              <span className="hy-diff__actions">
                {onReject ? (
                  <Button size="sm" variant="ghost" onClick={onReject}>
                    Reject
                  </Button>
                ) : null}
                {onAccept ? (
                  <Button size="sm" variant="secondary" onClick={onAccept}>
                    Accept
                  </Button>
                ) : null}
              </span>
            ) : null
          ) : (
            <span className="hy-diff__outcome" role="status">
              {status === 'accepted' ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <X size={14} aria-hidden="true" />
              )}
              {status === 'accepted' ? 'Accepted' : 'Rejected'}
            </span>
          )}
        </div>
        {/* Wide lines scroll, so the region has to be reachable by keyboard. */}
        <div
          role="region"
          aria-label={`Changes to ${fileName}`}
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          className="hy-diff__body"
        >
          <table>
            <tbody>
              {blocks.map((block) =>
                block.kind === 'fold' && !expanded.has(block.key) ? (
                  <tr key={block.key} className="hy-diff__fold">
                    <td colSpan={4}>
                      <button
                        type="button"
                        onClick={() => setExpanded((prev) => new Set(prev).add(block.key))}
                      >
                        Show {block.lines.length} unchanged{' '}
                        {block.lines.length === 1 ? 'line' : 'lines'}
                      </button>
                    </td>
                  </tr>
                ) : (
                  <Fragment key={block.key}>
                    {block.lines.map((line) => (
                      <tr
                        key={`${line.oldNumber ?? ''}:${line.newNumber ?? ''}`}
                        data-type={line.type}
                      >
                        <td className="hy-diff__number">{line.oldNumber}</td>
                        <td className="hy-diff__number">{line.newNumber}</td>
                        <td className="hy-diff__sign" aria-hidden="true">
                          {SIGN[line.type]}
                        </td>
                        <td className="hy-diff__code">
                          {SPOKEN[line.type] ? (
                            <span className="hy-sr-only">{SPOKEN[line.type]}</span>
                          ) : null}
                          {line.content}
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ),
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  },
);
DiffView.displayName = 'DiffView';
