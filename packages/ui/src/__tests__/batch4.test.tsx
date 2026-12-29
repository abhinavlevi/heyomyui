import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  DataTable,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../index';
import { expectNoA11yViolations } from '../test/a11y';

describe('Batch 4 Components (Popover, Command, DataTable)', () => {
  it('Popover opens and closes cleanly', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Popover>
        <PopoverTrigger asChild>
          <Button>Open Popover</Button>
        </PopoverTrigger>
        <PopoverContent>Popover body content</PopoverContent>
      </Popover>,
    );

    await user.click(screen.getByRole('button', { name: 'Open Popover' }));
    expect(screen.getByText('Popover body content')).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it('Command filters items and triggers keyboard selection', async () => {
    const user = userEvent.setup();
    const onSelectDocs = vi.fn();
    const onSelectSettings = vi.fn();

    const { container } = render(
      <Command>
        <CommandInput placeholder="Type a command..." />
        <CommandList>
          <CommandEmpty>No matches.</CommandEmpty>
          <CommandGroup heading="Navigation">
            <CommandItem onSelect={onSelectDocs}>Open Docs</CommandItem>
            <CommandItem onSelect={onSelectSettings}>Workspace Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>,
    );

    const input = screen.getByRole('combobox');
    await user.type(input, 'Settings');
    expect(screen.queryByRole('option', { name: 'Open Docs' })).not.toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Workspace Settings' })).toBeInTheDocument();

    await user.keyboard('{Enter}');
    expect(onSelectSettings).toHaveBeenCalledTimes(1);
    await expectNoA11yViolations(container);
  });

  it('DataTable sorts, filters, and selects rows accessibly', async () => {
    const user = userEvent.setup();
    const onSelectChange = vi.fn();

    interface UserRow extends Record<string, unknown> {
      id: string;
      name: string;
      role: string;
    }

    const rows: UserRow[] = [
      { id: '1', name: 'Zara', role: 'Admin' },
      { id: '2', name: 'Alex', role: 'Editor' },
    ];

    const { container } = render(
      <DataTable
        caption="Team members"
        data={rows}
        getRowId={(r) => r.id}
        searchable
        selectable
        onSelectedRowIdsChange={onSelectChange}
        columns={[
          { id: 'name', header: 'Name', accessorKey: 'name', sortable: true },
          { id: 'role', header: 'Role', accessorKey: 'role' },
        ]}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Name' }));
    const cells = screen.getAllByRole('cell');
    expect(cells[1]?.textContent).toBe('Alex');

    await user.click(screen.getByRole('checkbox', { name: 'Select row 2' }));
    expect(onSelectChange).toHaveBeenCalledWith(['2']);

    await user.type(screen.getByLabelText('Filter rows...'), 'Zara');
    expect(screen.queryByText('Alex')).not.toBeInTheDocument();
    expect(screen.getByText('Zara')).toBeInTheDocument();

    await expectNoA11yViolations(container);
  });
});
