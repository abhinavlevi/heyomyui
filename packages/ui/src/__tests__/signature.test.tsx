import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { layoutGraph } from '../components/AgentGraph/layoutGraph';
import { buildTree } from '../components/FileTree/buildTree';
import { parseAnsi } from '../components/Terminal/parseAnsi';
import {
  AgentGraph,
  AgentQuestion,
  DotChart,
  FileTree,
  formatDuration,
  ModelPicker,
  RunTimeline,
  Terminal,
  VoiceWave,
} from '../index';
import { expectNoA11yViolations } from '../test/a11y';

afterEach(() => vi.useRealTimers());

describe('AgentGraph', () => {
  const nodes = [
    { id: 'lead', label: 'Lead', state: 'thinking' as const },
    { id: 'search', label: 'Search', state: 'searching' as const },
    { id: 'write', label: 'Writer', state: 'idle' as const },
  ];
  const edges = [
    { from: 'lead', to: 'search', active: true },
    { from: 'search', to: 'write' },
    { from: 'lead', to: 'write' },
  ];

  it('puts each agent after everything that feeds it, and survives loops', () => {
    const { positions, columns } = layoutGraph(nodes, edges);
    expect(columns).toBe(3);
    expect(positions.get('write')!.x).toBeGreaterThan(positions.get('search')!.x);

    const loop = layoutGraph(nodes, [...edges, { from: 'write', to: 'lead' }]);
    expect(loop.positions.size).toBe(3);
    const values = [...loop.positions.values()].flatMap(({ x, y }) => [x, y]);
    expect(values.every(Number.isFinite)).toBe(true);
    expect(layoutGraph([], []).rows).toBe(1);
  });

  it('selects an agent and says where its work goes', async () => {
    const onSelect = vi.fn();
    const { container } = render(<AgentGraph nodes={nodes} edges={edges} onSelect={onSelect} />);
    const lead = screen.getByRole('button', { name: /Lead.*passes work to Search and Writer/ });
    await userEvent.click(lead);
    expect(onSelect).toHaveBeenCalledWith('lead');
    await expectNoA11yViolations(container);
  });
});

describe('RunTimeline', () => {
  const spans = [
    { id: 'run', name: 'Refund', kind: 'agent' as const, start: 0, end: 4000 },
    { id: 'plan', parentId: 'run', name: 'plan', kind: 'model' as const, start: 0, end: 900 },
    { id: 'pay', parentId: 'run', name: 'issue_refund', kind: 'tool' as const, start: 900 },
  ];

  it('nests spans, folds them, and describes each one', async () => {
    const { container } = render(<RunTimeline spans={spans} now={5000} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(container).toHaveTextContent('issue_refund, Tool call, started at 900ms, running for');
    await expectNoA11yViolations(container);

    await userEvent.click(screen.getByRole('button', { name: 'Steps in Refund' }));
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });

  it('formats durations and handles an empty run', () => {
    expect([999, 1000, 59_960, 125_000].map(formatDuration)).toEqual([
      '999ms',
      '1.0s',
      '1m 0s',
      '2m 5s',
    ]);
    render(<RunTimeline spans={[]} />);
    expect(screen.getByRole('group', { name: 'Run timeline' })).toBeInTheDocument();
  });
});

describe('VoiceWave', () => {
  it('draws the level it reads and ignores bad values', async () => {
    vi.useFakeTimers();
    let level = 0.5;
    const { container, rerender } = render(
      <VoiceWave state="listening" columns={5} getLevel={() => level} />,
    );
    const bars = container.querySelectorAll<HTMLElement>('.hy-voice-wave__dots > span');
    const read = () => Array.from(bars, (bar) => bar.style.getPropertyValue('--hy-level'));
    act(() => vi.advanceTimersByTime(60));
    expect(read()).toEqual(['0', '0', '0.5', '0', '0']);
    level = Number.NaN;
    act(() => vi.advanceTimersByTime(60));
    expect(read()).toEqual(['0', '0.5', '0', '0.5', '0']);

    rerender(<VoiceWave state="idle" columns={5} getLevel={() => level} />);
    expect(read()).toEqual(['', '', '', '', '']);
    expect(screen.getByRole('status')).toHaveTextContent('Microphone off');
    vi.useRealTimers();
    await expectNoA11yViolations(container);
  });
});

describe('AgentQuestion', () => {
  const options = [
    { value: 'staging', label: 'Staging', recommended: true },
    { value: 'production', label: 'Production', description: 'Live right away' },
  ];

  it('answers with the number keys', async () => {
    const user = userEvent.setup();
    const onAnswer = vi.fn();
    const { container } = render(
      <AgentQuestion question="Where to?" options={options} onAnswer={onAnswer} />,
    );
    expect(screen.getByRole('button', { name: 'Answer' })).toBeDisabled();
    await user.tab();
    await user.keyboard('2');
    expect(screen.getByRole('radio', { name: /Production/ })).toBeChecked();
    await expectNoA11yViolations(container);
    await user.click(screen.getByRole('button', { name: 'Answer' }));
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith({ values: ['production'] });
  });

  it('takes several answers and free text, where digits are just text', async () => {
    const user = userEvent.setup();
    const onAnswer = vi.fn();
    render(
      <AgentQuestion multiple allowOther question="Q" options={options} onAnswer={onAnswer} />,
    );
    await user.click(screen.getByRole('checkbox', { name: /Production/ }));
    await user.click(screen.getByRole('checkbox', { name: /Something else/ }));
    expect(screen.getByRole('button', { name: 'Answer' })).toBeDisabled();
    await user.type(screen.getByRole('textbox', { name: 'Your answer' }), 'Region 1{Enter}');
    expect(onAnswer).toHaveBeenCalledWith({ values: ['production'], other: 'Region 1' });
  });

  it('folds once answered', () => {
    render(
      <AgentQuestion
        question="Where to?"
        options={options}
        answer={{ values: ['staging'] }}
        onAnswer={() => {}}
      />,
    );
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    expect(screen.getByText('Staging')).toBeInTheDocument();
  });
});

describe('ModelPicker', () => {
  it('describes and switches models from the keyboard', async () => {
    const user = userEvent.setup();
    function Demo() {
      const [model, setModel] = useState('fast');
      return (
        <ModelPicker
          value={model}
          onValueChange={setModel}
          models={[
            { id: 'fast', name: 'Fast', speed: 5 },
            { id: 'deep', name: 'Deep', quality: 4 },
            { id: 'max', name: 'Max', unavailable: 'Upgrade to use it' },
          ]}
        />
      );
    }
    render(<Demo />);
    await user.click(screen.getByRole('button', { name: 'Model: Fast' }));
    expect(screen.getByRole('menuitemradio', { name: /Deep.*Quality 4 of 5/ })).toBeInTheDocument();
    expect(screen.getByRole('menuitemradio', { name: /Max/ })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    await user.keyboard('d{Enter}');
    expect(await screen.findByRole('button', { name: 'Model: Deep' })).toBeInTheDocument();
  });
});

describe('Terminal', () => {
  it('reads colors and drops other control codes', () => {
    expect(parseAnsi('\u001b[1;32mok\u001b[0m done\u001b[2K')).toEqual([
      { text: 'ok', bold: true, color: 'green' },
      { text: ' done' },
    ]);
    expect(parseAnsi('\u001b[38;5;31mx')).toEqual([{ text: 'x' }]);
    expect(parseAnsi('')).toEqual([]);
  });

  it('reports how the command ended', async () => {
    const { container, rerender } = render(<Terminal command="pnpm test" running />);
    expect(screen.getByRole('status')).toHaveTextContent('Running');
    rerender(<Terminal command="pnpm test" output="1 failed" exitCode={1} duration={2100} />);
    expect(screen.getByRole('status')).toHaveTextContent('Exit code 1 in 2.1s');
    await expectNoA11yViolations(container);
  });
});

describe('FileTree', () => {
  const files = [
    { path: 'src/lib/dates/format.ts', status: 'modified' as const, additions: 3, deletions: 1 },
    { path: 'src/lib/dates/zone.ts', status: 'added' as const },
    { path: 'README.md' },
  ];

  it('joins folders that hold a single folder, and lists folders first', () => {
    const tree = buildTree(files);
    expect(tree.map((node) => node.name)).toEqual(['src/lib/dates', 'README.md']);
    expect(tree[0]!.children.map((node) => node.name)).toEqual(['format.ts', 'zone.ts']);
  });

  it('follows the tree keyboard pattern', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { container } = render(<FileTree files={files} onValueChange={onValueChange} />);
    await expectNoA11yViolations(container);
    await user.tab();
    const folder = screen.getByRole('treeitem', { name: /dates/ });
    expect(folder).toHaveFocus();
    await user.keyboard('{ArrowRight}{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('src/lib/dates/format.ts');
    await user.keyboard('{ArrowLeft}');
    expect(folder).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(folder).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getAllByRole('treeitem')).toHaveLength(2);
    await user.keyboard('{End}');
    expect(screen.getByRole('treeitem', { name: /README/ })).toHaveFocus();
  });
});

describe('DotChart', () => {
  it('is read one point at a time', async () => {
    const data = [
      { label: 'Mon', value: 4 },
      { label: 'Tue', value: 0 },
      { label: 'Wed', value: 1200 },
    ];
    const { container } = render(<DotChart label="Runs per day" data={data} />);
    const chart = screen.getByRole('slider', { name: 'Runs per day' });
    expect(chart).toHaveAttribute('aria-valuetext', 'Wed: 1,200');
    fireEvent.keyDown(chart, { key: 'ArrowLeft' });
    expect(chart).toHaveAttribute('aria-valuetext', 'Tue: 0');
    fireEvent.keyDown(chart, { key: 'Home' });
    expect(chart).toHaveAttribute('aria-valuetext', 'Mon: 4');

    const lit = Array.from(container.querySelectorAll('g'), (group) => {
      return group.querySelectorAll('[data-lit]').length > 0;
    });
    expect(lit).toEqual([true, false, true]);
    await expectNoA11yViolations(container);
  });

  it('renders without data', () => {
    const { container } = render(<DotChart label="Runs" data={[]} />);
    expect(within(container).queryByRole('slider')).not.toBeInTheDocument();
  });
});
