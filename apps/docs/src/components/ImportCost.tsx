'use client';

import { useState } from 'react';

const CHOICES = [
  ['button', 'Button'],
  ['badge', 'Badge'],
  ['input', 'Input'],
  ['tool-call', 'ToolCall'],
  ['agent-status', 'AgentStatus'],
  ['agent-plan', 'AgentPlan'],
  ['streaming-text', 'StreamingText'],
  ['conversation', 'Conversation'],
  ['prompt-input', 'PromptInput'],
  ['diff-view', 'DiffView'],
  ['data-table', 'DataTable'],
  ['dialog', 'Dialog'],
] as const;

/** One dot per kilobyte of the whole library, lit up as you add components. */
export function ImportCost({ sizes, total }: { sizes: Record<string, number>; total: number }) {
  const [chosen, setChosen] = useState<string[]>(['button', 'tool-call', 'streaming-text']);
  const cost = Math.min(
    chosen.reduce((sum, slug) => sum + (sizes[slug] ?? 0), 0),
    total,
  );

  return (
    <div className="hy-cost">
      <div className="hy-cost__pick">
        <p id="hy-cost-label">I need</p>
        <div className="hy-choice-row" role="group" aria-labelledby="hy-cost-label">
          {CHOICES.map(([slug, name]) => (
            <button
              key={slug}
              type="button"
              className="hy-filter-pill"
              aria-pressed={chosen.includes(slug)}
              onClick={() =>
                setChosen(
                  chosen.includes(slug)
                    ? chosen.filter((item) => item !== slug)
                    : [...chosen, slug],
                )
              }
            >
              {name}
            </button>
          ))}
        </div>
        <p className="hy-cost__note">
          Minified and gzipped, without React. Shared code is counted more than once here, so your
          real number is the same or lower.
        </p>
      </div>
      <div className="hy-cost__result">
        <p role="status">
          <strong>{(cost / 1000).toFixed(1)} kB</strong> at most, out of {(total / 1000).toFixed(0)}{' '}
          kB for the whole library
        </p>
        <div className="hy-cost__dots" aria-hidden="true">
          {Array.from({ length: Math.ceil(total / 1000) }, (_, index) => (
            <span key={index} data-lit={index * 1000 < cost || undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}
