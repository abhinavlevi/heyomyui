'use client';

import {
  AgentStatus,
  Button,
  Citation,
  ContextMeter,
  StreamingText,
  type AgentState,
} from '@heyomyui/ui';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { TO_ISO_STRING_SOURCE } from '@/data/demo-content';

const STATES: AgentState[] = ['thinking', 'searching', 'writing', 'waiting', 'done', 'error'];

function Tile({
  slug,
  title,
  detail,
  className = '',
  dark = false,
  children,
}: {
  slug: string;
  title: string;
  detail: string;
  className?: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <article className={`hy-tile ${className}`} data-theme={dark ? 'dark' : undefined}>
      <div className="hy-tile__text">
        <h3>
          <Link href={`/components/${slug}`}>
            {title}
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </h3>
        <p>{detail}</p>
      </div>
      <div className="hy-tile__stage">{children}</div>
    </article>
  );
}

function StatusTile() {
  const [state, setState] = useState<AgentState>('searching');
  return (
    <Tile
      slug="agent-status"
      title="What is it doing right now?"
      detail="Nine dots, and a different movement for every state."
      className="hy-tile--wide hy-band"
    >
      <AgentStatus
        state={state}
        className="hy-tile__glyph"
        style={{ '--hy-glyph-color': 'var(--band-dot)' } as CSSProperties}
      />
      <div className="hy-choice-row" role="group" aria-label="Agent state">
        {STATES.map((item) => (
          <button
            key={item}
            type="button"
            className="hy-filter-pill"
            aria-pressed={item === state}
            onClick={() => setState(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </Tile>
  );
}

function ContextTile() {
  const [conversation, setConversation] = useState(96_000);
  return (
    <Tile
      slug="context-meter"
      title="Is it about to forget?"
      detail="Drag to fill the context window. It warns before it is full."
    >
      <div className="hy-tile__fill">
        <ContextMeter
          limit={200_000}
          segments={[
            { label: 'Instructions', tokens: 6_000 },
            { label: 'Files', tokens: 58_000 },
            { label: 'Conversation', tokens: conversation },
          ]}
        />
        <label className="hy-range">
          <span>Conversation length</span>
          <input
            type="range"
            min={0}
            max={136_000}
            step={1_000}
            value={conversation}
            onChange={(event) => setConversation(Number(event.target.value))}
          />
        </label>
      </div>
    </Tile>
  );
}

function StreamingTile() {
  const [run, setRun] = useState(0);
  return (
    <Tile
      slug="streaming-text"
      title="Is it still writing?"
      detail="Uneven token bursts become a steady reveal."
      className="hy-tile--wide"
      dark
    >
      <p className="hy-tile__quote">
        <StreamingText
          key={run}
          speed={45}
          text="Tokens arrive in bursts. People read at a steady pace. This sits between the two."
        />
      </p>
      <Button
        size="sm"
        variant="outline"
        leftIcon={<RotateCcw size={14} />}
        onClick={() => setRun((value) => value + 1)}
      >
        Replay
      </Button>
    </Tile>
  );
}

export function PartsShowcase() {
  return (
    <section className="hy-home-section">
      <div className="hy-section-intro">
        <h2 className="hy-section-title">People should always know what the agent is doing</h2>
        <p>Each part answers one question, and works on its own in any React app.</p>
      </div>
      <div className="hy-tiles">
        <StatusTile />
        <ContextTile />
        <Tile
          slug="citation"
          title="Where did that come from?"
          detail="Check the source without losing your place."
        >
          <p className="hy-tile__claim">
            toISOString always returns UTC, so a morning in Auckland prints as the day before.
            <Citation index={1} source={TO_ISO_STRING_SOURCE} />
          </p>
        </Tile>
        <StreamingTile />
      </div>
    </section>
  );
}
