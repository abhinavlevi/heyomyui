'use client';

import { forwardRef, useState, type HTMLAttributes, type KeyboardEvent } from 'react';
import { cx } from '../../utils/cx';

export interface DotChartPoint {
  label: string;
  value: number;
}

export interface DotChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What is measured, such as "Runs per day". */
  label: string;
  data: DotChartPoint[];
  /** Value at the top of the chart. Defaults to the largest value. */
  max?: number;
  /** Number of dots from bottom to top. */
  rows?: number;
  formatValue?: (value: number) => string;
}

const formatNumber = (value: number) => value.toLocaleString('en-US');

export const DotChart = forwardRef<HTMLDivElement, DotChartProps>(
  ({ className, label, data, max, rows = 9, formatValue = formatNumber, ...props }, ref) => {
    const [active, setActive] = useState<number | null>(null);
    const last = data.length - 1;
    const index = Math.min(active ?? last, last);
    const point = data[index];
    const top = max && max > 0 ? max : Math.max(1, ...data.map((item) => item.value));

    // A few points get wide bars, so the chart keeps about the same shape.
    const width = Math.max(1, Math.floor(38 / Math.max(data.length, 1)) - 1);
    const step = data.length > 38 ? 1 : width + 1;
    const total = Math.max(1, data.length * step - (step > width ? 1 : 0));

    const onKeyDown = (event: KeyboardEvent) => {
      const next = {
        ArrowLeft: index - 1,
        ArrowDown: index - 1,
        ArrowRight: index + 1,
        ArrowUp: index + 1,
        Home: 0,
        End: last,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      setActive(Math.min(Math.max(next, 0), last));
    };

    return (
      <div ref={ref} className={cx('hy-dot-chart', className)} {...props}>
        <div className="hy-dot-chart__header" aria-hidden="true">
          <span>{label}</span>
          {point ? (
            <span className="hy-dot-chart__readout">
              <strong>{formatValue(point.value)}</strong> {point.label}
            </span>
          ) : null}
        </div>
        {point ? (
          <div
            role="slider"
            tabIndex={0}
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={last}
            aria-valuenow={index}
            aria-valuetext={`${point.label}: ${formatValue(point.value)}`}
            className="hy-dot-chart__plot"
            onKeyDown={onKeyDown}
            onPointerLeave={() => setActive(null)}
            onBlur={() => setActive(null)}
          >
            <svg viewBox={`0 0 ${total} ${rows}`} aria-hidden="true">
              {data.map((item, column) => {
                const share = Math.min(Math.max(item.value / top, 0), 1);
                // Anything above zero gets at least one dot, so it never looks like nothing.
                const lit = item.value > 0 ? Math.max(1, Math.round(share * rows)) : 0;
                return (
                  <g
                    key={`${column}-${item.label}`}
                    data-active={column === index || undefined}
                    onPointerEnter={() => setActive(column)}
                    onPointerDown={() => setActive(column)}
                  >
                    <rect
                      className="hy-dot-chart__target"
                      x={column * step - (step - width) / 2}
                      width={step}
                      height={rows}
                    />
                    {Array.from({ length: rows * width }, (_, cell) => {
                      const row = Math.floor(cell / width);
                      return (
                        <rect
                          key={cell}
                          className="hy-dot-chart__dot"
                          data-lit={row < lit || undefined}
                          x={column * step + (cell % width) + 0.16}
                          y={rows - row - 1 + 0.16}
                          width={0.68}
                          height={0.68}
                          rx={0.18}
                        />
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
        ) : null}
        {data.length > 1 ? (
          <div className="hy-dot-chart__ends" aria-hidden="true">
            <span>{data[0]!.label}</span>
            <span>{data[last]!.label}</span>
          </div>
        ) : null}
      </div>
    );
  },
);
DotChart.displayName = 'DotChart';
