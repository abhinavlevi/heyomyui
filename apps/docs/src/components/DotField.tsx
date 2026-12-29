'use client';

import type { AgentState } from '@heyomyui/ui';
import { useCallback } from 'react';
import { DotCanvas, type DotGrid } from './DotCanvas';

/** Below this width the field sits under the headline instead of behind it. */
const STACKED_BELOW = 900;

type Point = [number, number];

function distanceToSegment(x: number, y: number, [ax, ay]: Point, [bx, by]: Point): number {
  const dx = bx - ax;
  const dy = by - ay;
  const along = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - ax - along * dx, y - ay - along * dy);
}

const stroke = (distance: number) => Math.max(0.1, 1 - Math.max(0, distance - 0.7) * 0.75);

/** Every agent state is a different pattern, centered on the open side of the hero. */
function brightness(state: AgentState, x: number, y: number, t: number, grid: DotGrid): number {
  const stacked = grid.width < STACKED_BELOW;
  const dx = x - Math.round(grid.cols * (stacked ? 0.5 : 0.77));
  const dy = y - Math.round(grid.rows * (stacked ? 0.5 : 0.4));
  const scale = stacked ? 0.62 : 1;
  const radius = Math.hypot(dx, dy) / scale;

  switch (state) {
    case 'thinking':
      return (
        0.45 +
        0.5 * Math.sin(x * 0.45 + t * 1.6) * Math.sin(y * 0.6 - t * 1.2) +
        0.25 * Math.sin((x + y) * 0.35 - t * 2.1)
      );
    case 'searching':
      return 0.1 + 0.9 * Math.max(0, Math.cos(radius * 0.6 - t * 4)) ** 3;
    case 'writing': {
      // Lines of uneven length, filling left to right like text.
      const left = dx / scale + 11;
      const line = Math.floor(dy / scale / 2) + 4;
      if (Math.abs(dy) % 2 === 1 || line < 0 || line > 7 || left < 0) return 0.08;
      const length = 22 * (0.55 + 0.45 * Math.abs(Math.sin(line * 2.4 + 1)));
      const head = ((t * 0.32) % 1.25) * 8 - line;
      return left < length && left < head * length ? 0.95 : 0.1;
    }
    case 'waiting':
      return 0.1 + 0.9 * Math.max(0, 1 - Math.abs(radius - 5.5 - Math.sin(t * 2.4)) * 0.6);
    case 'done':
      return stroke(
        Math.min(
          distanceToSegment(dx / scale, dy / scale, [-6, 0.5], [-2, 4.5]),
          distanceToSegment(dx / scale, dy / scale, [-2, 4.5], [7, -4.5]),
        ),
      );
    case 'error':
      return stroke(
        Math.min(
          distanceToSegment(dx / scale, dy / scale, [-5, -5], [5, 5]),
          distanceToSegment(dx / scale, dy / scale, [5, -5], [-5, 5]),
        ),
      );
    default:
      return 0.2 + 0.18 * Math.sin((x + y) * 0.35 - t);
  }
}

/** Keeps dots faint behind the headline, and full strength beside it. */
function heroFade(x: number, _y: number, grid: DotGrid): number {
  if (grid.width < STACKED_BELOW) return 1;
  return Math.min(1, Math.max(0.12, (x / grid.cols - 0.46) * 7));
}

export function DotField({ state }: { state: AgentState }) {
  const level = useCallback(
    (x: number, y: number, time: number, grid: DotGrid) => brightness(state, x, y, time, grid),
    [state],
  );
  return <DotCanvas level={level} fade={heroFade} className="hy-hero__field" />;
}
