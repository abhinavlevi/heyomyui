'use client';

import { Button, type AgentState } from '@heyomyui/ui';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { AgentWorkspace } from './AgentWorkspace';
import { DotField } from './DotField';
import { InstallCommandPill } from './InstallCommandPill';

export function HomeHero({ componentCount }: { componentCount: number }) {
  const [state, setState] = useState<AgentState>('thinking');

  return (
    <>
      <section className="hy-hero hy-band">
        <DotField state={state} />
        <div className="hy-hero__inner">
          <h1 className="hy-hero__title">Interfaces for agents that do real work</h1>
          <p className="hy-hero__subtitle">
            heyomyui is an open-source React library with {componentCount} accessible components:
            the plans, approvals, diffs and streams agent products need, and the everyday parts
            around them.
          </p>
          <div className="hy-hero__actions">
            <Button asChild size="lg">
              <Link href="/components">
                Browse components <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Button>
            <InstallCommandPill />
          </div>
        </div>
      </section>
      <div className="hy-home-container hy-hero__demo">
        <AgentWorkspace onStateChange={setState} />
        <p className="hy-hero__caption">
          Scripted demo, no model is called. Everything in it is a heyomyui component.
        </p>
      </div>
    </>
  );
}
