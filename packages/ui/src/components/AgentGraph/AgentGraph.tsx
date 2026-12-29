'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { AgentStatus, type AgentState } from '../AgentStatus/AgentStatus';
import { layoutGraph } from './layoutGraph';

export interface AgentGraphNode {
  id: string;
  label: string;
  /** One short line, such as the current task. */
  detail?: ReactNode;
  state: AgentState;
}

export interface AgentGraphEdge {
  from: string;
  to: string;
  /** Shows work moving along the line. */
  active?: boolean;
}

export interface AgentGraphProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  nodes: AgentGraphNode[];
  edges: AgentGraphEdge[];
  /** Accessible name of the graph. */
  label?: string;
  /** Id of the highlighted agent. */
  selected?: string | null;
  /** Makes every agent a button. */
  onSelect?: (id: string) => void;
}

export const AgentGraph = forwardRef<HTMLDivElement, AgentGraphProps>(
  ({ className, nodes, edges, label = 'Agents', selected, onSelect, style, ...props }, ref) => {
    const { positions, columns, rows } = layoutGraph(nodes, edges);
    const nameOf = new Map(nodes.map((node) => [node.id, node.label]));

    return (
      <div
        ref={ref}
        role="group"
        aria-label={label}
        // The graph can be wider than the page, so the keyboard needs a way to scroll it.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className={cx('hy-agent-graph', className)}
        style={style}
        {...props}
      >
        <div
          className="hy-agent-graph__canvas"
          style={{ minWidth: `${columns * 12.5}rem`, height: `${rows * 5.75}rem` }}
        >
          <svg
            className="hy-agent-graph__lines"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {edges.map(({ from, to, active }) => {
              const start = positions.get(from);
              const end = positions.get(to);
              if (!start || !end) return null;
              const middle = (start.x + end.x) / 2;
              const path = `M${start.x} ${start.y} C${middle} ${start.y} ${middle} ${end.y} ${end.x} ${end.y}`;
              return (
                <g key={`${from}-${to}`} data-active={active || undefined}>
                  <path className="hy-agent-graph__line" d={path} />
                  {active ? <path className="hy-agent-graph__flow" d={path} /> : null}
                </g>
              );
            })}
          </svg>
          <ul className="hy-agent-graph__nodes">
            {nodes.map((node) => {
              const { x, y } = positions.get(node.id)!;
              const targets = edges
                .filter((edge) => edge.from === node.id && nameOf.has(edge.to))
                .map((edge) => nameOf.get(edge.to));
              const body = (
                <>
                  <span className="hy-agent-graph__name">{node.label}</span>
                  <AgentStatus size="sm" state={node.state} role={undefined} hideLabel />
                  {node.detail ? (
                    <span className="hy-agent-graph__detail">{node.detail}</span>
                  ) : null}
                  {targets.length > 0 ? (
                    <span className="hy-sr-only">, passes work to {targets.join(' and ')}</span>
                  ) : null}
                </>
              );
              return (
                <li key={node.id} style={{ left: `${x}%`, top: `${y}%` }}>
                  {onSelect ? (
                    <button
                      type="button"
                      className="hy-agent-graph__node"
                      data-state={node.state}
                      aria-pressed={selected === node.id}
                      onClick={() => onSelect(node.id)}
                    >
                      {body}
                    </button>
                  ) : (
                    <div
                      className="hy-agent-graph__node"
                      data-state={node.state}
                      data-selected={selected === node.id || undefined}
                    >
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  },
);
AgentGraph.displayName = 'AgentGraph';
