import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  Avatar,
  Button,
  Card,
  Checkbox,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  DataTable,
  IconButton,
  Input,
  Select,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
} from '../index';
import { expectNoA11yViolations } from '../test/a11y';

describe('Button', () => {
  it('keeps icons with asChild and blocks a disabled link', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    const link = (disabled: boolean) => (
      <Button asChild disabled={disabled} leftIcon={<svg data-testid="icon" />}>
        <a href="/docs" onClick={onClick}>
          Docs
        </a>
      </Button>
    );
    const { rerender } = render(link(false));
    const anchor = screen.getByRole('link', { name: 'Docs' });
    expect(within(anchor).getByTestId('icon')).toBeInTheDocument();
    await user.click(anchor);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(link(true));
    expect(fireEvent.click(anchor)).toBe(false);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not submit a form while loading', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Input label="Name" />
        <Button type="submit" loading>
          Save
        </Button>
      </form>,
    );
    await user.type(screen.getByLabelText('Name'), 'Ada{Enter}');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe('Fields', () => {
  it('links label, help and error, and keeps focus when an error appears', async () => {
    const user = userEvent.setup();
    function Form() {
      const [value, setValue] = useState('');
      return (
        <Input
          label="Email"
          description="We never share it."
          error={value === 'x' ? 'Enter a full address.' : undefined}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      );
    }
    const { container } = render(<Form />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAccessibleDescription('We never share it.');
    await user.type(input, 'x');
    expect(input).toHaveFocus();
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription('We never share it. Enter a full address.');
    await expectNoA11yViolations(container);
  });

  it('keeps focus when an error is the first field text to appear', () => {
    const { rerender } = render(<Input aria-label="Code" />);
    const input = screen.getByLabelText('Code');
    input.focus();
    rerender(<Input aria-label="Code" error="Too short" />);
    expect(screen.getByLabelText('Code')).toBe(input);
    expect(input).toHaveFocus();
  });

  it('respects attributes passed directly', () => {
    render(<Input id="own" aria-label="Own" aria-invalid="true" aria-describedby="hint" />);
    const input = screen.getByLabelText('Own');
    expect(input).toHaveAttribute('id', 'own');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'hint');
  });

  it('exposes controls placed inside an input', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    render(
      <Input
        aria-label="Search"
        rightElement={<IconButton aria-label="Clear" icon={<svg />} onClick={onClear} />}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('labels Textarea and SelectTrigger, and describes toggles', async () => {
    const { container } = render(
      <div>
        <Textarea label="Notes" autoResize error="Required" />
        <Select>
          <SelectTrigger label="Region" description="Where data is stored.">
            <SelectValue placeholder="Choose" />
          </SelectTrigger>
        </Select>
        <Checkbox label="Updates" description="Monthly." />
        <Switch label="Beta" description="May change." />
      </div>,
    );
    expect(screen.getByLabelText('Notes')).toBeInvalid();
    expect(screen.getByRole('combobox', { name: 'Region' })).toHaveAccessibleDescription(
      'Where data is stored.',
    );
    expect(screen.getByRole('checkbox')).toHaveAccessibleDescription('Monthly.');
    expect(screen.getByRole('switch')).toHaveAccessibleDescription('May change.');
    await expectNoA11yViolations(container);
  });
});

describe('Command', () => {
  function Palette({ extra = false, onPick = () => {} }) {
    return (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>Nothing</CommandEmpty>
          <CommandGroup heading="Go">
            <CommandItem>First</CommandItem>
            {extra ? <CommandItem>Second</CommandItem> : null}
            <CommandItem disabled>Locked</CommandItem>
            <CommandItem onSelect={onPick} keywords={['preferences']}>
              <span>Workspace</span> <b>Settings</b>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    );
  }
  const active = () => document.querySelector('[role="option"][aria-selected="true"]');

  it('follows screen order when items appear later, scrolls, and skips disabled items', async () => {
    const user = userEvent.setup();
    const scroll = vi.spyOn(Element.prototype, 'scrollIntoView');
    const { rerender } = render(<Palette />);
    rerender(<Palette extra />);
    await user.click(screen.getByRole('combobox'));
    expect(active()).toHaveTextContent('First');
    await user.keyboard('{ArrowDown}');
    expect(active()).toHaveTextContent('Second');
    await user.keyboard('{ArrowDown}');
    expect(active()).toHaveTextContent('Workspace Settings');
    expect(scroll).toHaveBeenCalledTimes(2);
    await user.keyboard('{ArrowDown}');
    expect(active()).toHaveTextContent('First');
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-activedescendant', active()?.id);
    scroll.mockRestore();
  });

  it('matches rich content, several words and keywords', async () => {
    const user = userEvent.setup();
    const onPick = vi.fn();
    render(<Palette onPick={onPick} />);
    const input = screen.getByRole('combobox');
    await user.type(input, 'set work');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    await user.clear(input);
    await user.type(input, 'prefer{Enter}');
    expect(onPick).toHaveBeenCalledTimes(1);
    await user.clear(input);
    await user.type(input, 'zzz');
    expect(screen.getByText('Nothing')).toBeInTheDocument();
  });

  it('ignores Enter while composing text', () => {
    const onPick = vi.fn();
    render(
      <Command>
        <CommandInput />
        <CommandList>
          <CommandItem onSelect={onPick}>Only</CommandItem>
        </CommandList>
      </Command>,
    );
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter', isComposing: true });
    expect(onPick).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });
    expect(onPick).toHaveBeenCalledTimes(1);
  });
});

describe('Toast', () => {
  it('runs an action, updates in place and dismisses', async () => {
    const user = userEvent.setup();
    const onUndo = vi.fn();
    render(<Toaster />);
    act(() => {
      toast({ id: 'save', title: 'Archived', action: { label: 'Undo', onClick: onUndo } });
    });
    act(() => {
      toast.success('Restored', { id: 'save', action: { label: 'Undo', onClick: onUndo } });
    });
    expect(screen.queryByText('Archived')).not.toBeInTheDocument();
    expect(screen.getByText('Restored')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onUndo).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByText('Restored')).not.toBeInTheDocument());
  });

  it('follows a promise to success or failure', async () => {
    render(<Toaster />);
    await act(async () => {
      await toast.promise(Promise.resolve(3), {
        loading: 'Uploading',
        success: (count) => `Uploaded ${count} files`,
        error: 'Failed',
      });
    });
    expect(screen.getByText('Uploaded 3 files')).toBeInTheDocument();
    await act(async () => {
      await toast
        .promise(Promise.reject(new Error('Offline')), {
          loading: 'Saving',
          success: 'Saved',
          error: (reason) => (reason as Error).message,
        })
        .catch(() => {});
    });
    expect(screen.getByText('Offline')).toBeInTheDocument();
    act(() => toast.dismiss());
  });

  it('shows toasts sent before the Toaster mounted and keeps at most five open', async () => {
    toast('Early');
    render(<Toaster />);
    expect(screen.getByText('Early')).toBeInTheDocument();
    act(() => {
      for (let i = 1; i <= 5; i++) toast({ title: `Toast ${i}` });
    });
    await waitFor(() => expect(screen.queryByText('Early')).not.toBeInTheDocument());
    expect(screen.getByText('Toast 5')).toBeInTheDocument();
    act(() => toast.dismiss());
  });
});

describe('DataTable', () => {
  // A plain interface: it must not need an index signature.
  interface Build {
    id: string;
    name: string;
    at: Date;
    size: number;
  }
  const BUILDS: Build[] = [
    { id: 'a', name: 'build-10', at: new Date('2026-04-01'), size: 3 },
    { id: 'b', name: 'build-2', at: new Date('2026-12-01'), size: 1 },
    { id: 'c', name: 'build-1', at: new Date('2025-08-01'), size: 2 },
  ];
  const names = () => screen.getAllByText(/^build-/).map((cell) => cell.textContent);

  it('sorts dates by time, names naturally and computed columns', async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        data={BUILDS}
        defaultSort={{ columnId: 'at', direction: 'desc' }}
        columns={[
          { id: 'name', header: 'Name', accessorKey: 'name', sortable: true },
          { id: 'at', header: 'Date', sortable: true, accessorKey: 'at', cell: () => 'date' },
          { id: 'cost', header: 'Cost', sortable: true, sortValue: (row) => row.size * 2 },
        ]}
      />,
    );
    expect(names()).toEqual(['build-2', 'build-10', 'build-1']);
    await user.click(screen.getByRole('button', { name: 'Name' }));
    expect(names()).toEqual(['build-1', 'build-2', 'build-10']);
    await user.click(screen.getByRole('button', { name: 'Cost' }));
    expect(names()).toEqual(['build-2', 'build-1', 'build-10']);
  });

  it('shows partial selection, loading rows and a way out of an empty search', async () => {
    const user = userEvent.setup();
    const columns = [{ id: 'name', header: 'Name', accessorKey: 'name' as const }];
    const { rerender, container } = render(
      <DataTable data={[] as Build[]} columns={columns} loading searchable selectable />,
    );
    expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true');
    expect(screen.queryByText('No records found.')).not.toBeInTheDocument();

    rerender(
      <DataTable data={BUILDS} getRowId={(r) => r.id} columns={columns} searchable selectable />,
    );
    await user.click(screen.getByRole('checkbox', { name: 'Select row a' }));
    expect(screen.getByRole('checkbox', { name: 'Select all rows' })).toBePartiallyChecked();
    expect(screen.getByText('1 of 3 selected')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Filter rows...'), 'nope');
    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(names()).toHaveLength(3);
    await expectNoA11yViolations(container);
  });
});

describe('Small pieces', () => {
  it('Tooltip works without a provider', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip>
        <TooltipTrigger>Info</TooltipTrigger>
        <TooltipContent>Details</TooltipContent>
      </Tooltip>,
    );
    await user.tab();
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Details');
  });

  it('Avatar derives initials and Card can be a link', async () => {
    const { container } = render(
      <Card asChild interactive>
        <a href="/team">
          <Avatar name="Priya Rao Nair" />
        </a>
      </Card>,
    );
    expect(screen.getByRole('img', { name: 'Priya Rao Nair' })).toHaveTextContent('PN');
    expect(screen.getByRole('link')).toHaveClass('hy-card--interactive');
    await expectNoA11yViolations(container);
  });
});
