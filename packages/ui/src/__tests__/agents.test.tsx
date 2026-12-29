import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  AgentPlan,
  AgentStatus,
  Citation,
  ContextMeter,
  Conversation,
  DiffView,
  Input,
  Kbd,
  Message,
  Progress,
  PromptInput,
  Reasoning,
  Skeleton,
  SourceList,
  StreamingText,
  Suggestion,
  Suggestions,
  ToolCall,
  diffLines,
  formatTokenCount,
} from '../index';
import { expectNoA11yViolations } from '../test/a11y';

describe('PromptInput', () => {
  it('sends on Enter, adds a line on Shift+Enter, and clears', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const { container } = render(<PromptInput onSubmit={onSubmit} />);
    const field = screen.getByRole('textbox', { name: 'Prompt' });

    expect(screen.getByRole('button', { name: 'Send prompt' })).toBeDisabled();
    await user.type(field, 'First{Shift>}{Enter}{/Shift}Second{Enter}');

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('First\nSecond');
    expect(field).toHaveValue('');
    await expectNoA11yViolations(container);
  });

  it('ignores blank prompts and Enter during text composition', () => {
    const onSubmit = vi.fn();
    render(<PromptInput onSubmit={onSubmit} />);
    const field = screen.getByRole('textbox');

    fireEvent.change(field, { target: { value: '   ' } });
    fireEvent.keyDown(field, { key: 'Enter' });
    fireEvent.change(field, { target: { value: 'にほん' } });
    fireEvent.keyDown(field, { key: 'Enter', isComposing: true });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('offers Stop and blocks sending while streaming', async () => {
    const user = userEvent.setup();
    const onStop = vi.fn();
    const onSubmit = vi.fn();
    render(<PromptInput streaming onStop={onStop} onSubmit={onSubmit} defaultValue="Next" />);

    await user.type(screen.getByRole('textbox'), '{Enter}');
    await user.click(screen.getByRole('button', { name: 'Stop generating' }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(onStop).toHaveBeenCalledTimes(1);
  });
});

describe('StreamingText', () => {
  it('exposes the full text at once and completes exactly once', async () => {
    const onComplete = vi.fn();
    const { rerender, container } = render(
      <StreamingText text="Hello" streaming speed={5000} onComplete={onComplete} />,
    );
    expect(container.querySelector('.hy-sr-only')).toHaveTextContent('Hello');
    await waitFor(() =>
      expect(container.querySelector('[aria-hidden]')).toHaveTextContent('Hello'),
    );
    expect(onComplete).not.toHaveBeenCalled();

    rerender(<StreamingText text="Hello 👋 there" speed={5000} onComplete={onComplete} />);
    await waitFor(() => expect(onComplete).toHaveBeenCalledTimes(1));
    expect(container.querySelector('[aria-hidden]')).toHaveTextContent('Hello 👋 there');
  });

  it('renders immediately when animation is off', () => {
    const { container } = render(<StreamingText text="Instant" animate={false} />);
    expect(container.querySelector('[aria-hidden]')).toHaveTextContent('Instant');
  });
});

describe('Reasoning', () => {
  it('opens while streaming and folds when done', async () => {
    const { rerender, container } = render(<Reasoning streaming>Checking dates</Reasoning>);
    expect(screen.getByText('Checking dates')).toBeVisible();

    rerender(<Reasoning duration={4.2}>Checking dates</Reasoning>);
    expect(screen.getByRole('button', { name: 'Thought for 4s' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.getByText('Checking dates')).not.toBeVisible();
    await expectNoA11yViolations(container);
  });

  it('leaves the panel alone once the reader has toggled it', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Reasoning streaming>Notes</Reasoning>);
    await user.click(screen.getByRole('button'));
    await user.click(screen.getByRole('button'));
    rerender(<Reasoning>Notes</Reasoning>);
    expect(screen.getByText('Notes')).toBeVisible();
  });
});

describe('ToolCall', () => {
  it('keeps the arguments visible while approval is pending', async () => {
    const user = userEvent.setup();
    const onApprove = vi.fn();
    const onDeny = vi.fn();
    const { container } = render(
      <ToolCall
        name="send_email"
        status="awaiting-approval"
        input={{ to: 'ops' }}
        onApprove={onApprove}
        onDeny={onDeny}
      />,
    );

    await user.click(screen.getByRole('button', { name: /send_email/ }));
    expect(screen.getByRole('region', { name: 'Input' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Approve' }));
    await user.click(screen.getByRole('button', { name: 'Deny' }));
    expect(onApprove).toHaveBeenCalledTimes(1);
    expect(onDeny).toHaveBeenCalledTimes(1);
    await expectNoA11yViolations(container);
  });

  it('toggles its payload and survives values JSON cannot represent', async () => {
    const user = userEvent.setup();
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    render(<ToolCall name="run" status="success" output={circular} duration={1840} />);

    expect(screen.getByRole('status')).toHaveTextContent('Done1.8s');
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'run' }));
    expect(screen.getByRole('region', { name: 'Output' })).toHaveTextContent('[object Object]');
  });
});

describe('DiffView', () => {
  it('computes a minimal line diff', () => {
    const summary = diffLines('a\nb\nc\n', 'a\nx\nc\nd\n').map((l) => `${l.type}:${l.content}`);
    expect(summary).toEqual(['context:a', 'remove:b', 'add:x', 'context:c', 'add:d']);
    expect(diffLines('', 'a')).toEqual([{ type: 'add', content: 'a', newNumber: 1 }]);
    expect(diffLines('same', 'same').every((line) => line.type === 'context')).toBe(true);
  });

  it('folds unchanged lines, expands them, and reports decisions', async () => {
    const user = userEvent.setup();
    const onAccept = vi.fn();
    const before = Array.from({ length: 12 }, (_, i) => `line ${i + 1}`).join('\n');
    const props = { fileName: 'a.ts', before, after: before.replace('line 12', 'changed') };
    const { container, rerender } = render(<DiffView {...props} onAccept={onAccept} />);

    expect(screen.queryByText('line 1')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Show 8 unchanged lines' }));
    expect(screen.getByText('line 1')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Accept' }));
    expect(onAccept).toHaveBeenCalledTimes(1);
    await expectNoA11yViolations(container);

    rerender(<DiffView {...props} onAccept={onAccept} status="accepted" />);
    expect(screen.getByRole('status')).toHaveTextContent('Accepted');
    expect(screen.queryByRole('button', { name: 'Accept' })).not.toBeInTheDocument();
  });
});

describe('Conversation', () => {
  it('stops following when the reader scrolls up, and can jump back', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Conversation>
        <Message from="user">Hi</Message>
        <Message from="assistant" author="Scout">
          Hello
        </Message>
      </Conversation>,
    );
    const log = screen.getByRole('log');
    Object.defineProperties(log, {
      scrollHeight: { value: 1000, configurable: true },
      clientHeight: { value: 200, configurable: true },
    });

    log.scrollTop = 100;
    act(() => void log.dispatchEvent(new Event('scroll')));
    await user.click(screen.getByRole('button', { name: 'Jump to latest' }));
    expect(log.scrollTop).toBe(1000);
    expect(screen.queryByRole('button', { name: 'Jump to latest' })).not.toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});

describe('Citation', () => {
  it('links web sources and never links other protocols', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <>
        <Citation index={1} source={{ title: 'MDN', url: 'https://developer.mozilla.org/x' }} />
        <SourceList sources={[{ title: 'Unsafe', url: 'javascript:alert(1)' }]} />
      </>,
    );
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    await expectNoA11yViolations(container);

    await user.click(screen.getByRole('button', { name: 'Source 1: MDN' }));
    expect(screen.getByRole('link', { name: 'MDN' })).toHaveAttribute(
      'href',
      'https://developer.mozilla.org/x',
    );
  });
});

describe('ContextMeter', () => {
  it('formats tokens and escalates as the window fills', async () => {
    expect([999, 1000, 48200, 999_950, 1_000_000].map(formatTokenCount)).toEqual([
      '999',
      '1K',
      '48.2K',
      '1M',
      '1M',
    ]);

    const { container, rerender } = render(
      <ContextMeter limit={1000} segments={[{ label: 'Files', tokens: 500 }]} />,
    );
    expect(screen.getByRole('meter')).toHaveAttribute(
      'aria-valuetext',
      '50% used, 500 of 1K tokens',
    );
    await expectNoA11yViolations(container);

    rerender(<ContextMeter limit={1000} segments={[{ label: 'Files', tokens: 1200 }]} />);
    expect(container.firstElementChild).toHaveAttribute('data-level', 'critical');
    expect(screen.getByRole('meter')).toHaveAttribute('aria-valuenow', '1000');
  });
});

describe('Status and feedback primitives', () => {
  it('renders the plan, status, progress and helpers accessibly', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { container } = render(
      <>
        <AgentPlan
          steps={[
            { id: '1', title: 'Read', status: 'complete' },
            { id: '2', title: 'Write', status: 'active' },
          ]}
        />
        <AgentStatus state="waiting" />
        <Progress label="Upload" value={150} showLabel />
        <Progress label="Unknown" value={null} />
        <Skeleton shape="circle" />
        <Kbd>K</Kbd>
        <Suggestions>
          <Suggestion value="Explain this" onSelect={onSelect} />
        </Suggestions>
      </>,
    );

    expect(screen.getByText('1 of 2 done')).toBeInTheDocument();
    expect(screen.getByText('Write').closest('li')).toHaveAttribute('aria-current', 'step');
    expect(screen.getByRole('status')).toHaveTextContent('Waiting for you');
    expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveAttribute(
      'aria-valuenow',
      '100',
    );
    expect(screen.getByRole('progressbar', { name: 'Unknown' })).not.toHaveAttribute(
      'aria-valuenow',
    );
    await user.click(screen.getByRole('button', { name: 'Explain this' }));
    expect(onSelect).toHaveBeenCalledWith('Explain this');
    await expectNoA11yViolations(container);
  });
});

describe('Input adornments', () => {
  it('applies the classes that position leading and trailing elements', () => {
    render(<Input aria-label="Search" leftElement="L" rightElement="R" />);
    expect(screen.getByText('L')).toHaveClass('hy-input__adornment--left');
    expect(screen.getByText('R')).toHaveClass('hy-input__adornment--right');
  });
});
