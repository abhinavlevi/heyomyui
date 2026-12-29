import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Search, Settings } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  IconButton,
  Input,
  Separator,
  Textarea,
} from '../index';
import { expectNoA11yViolations } from '../test/a11y';

describe('Batch 1 Components', () => {
  it('Button handles clicks, loading, disabled, and asChild', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    const { container, rerender } = render(
      <Button onClick={onClick} variant="primary">
        Save Changes
      </Button>,
    );

    const btn = screen.getByRole('button', { name: 'Save Changes' });
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
    await expectNoA11yViolations(container);

    rerender(
      <Button onClick={onClick} loading>
        Saving
      </Button>,
    );
    const loadingBtn = screen.getByRole('button', { name: 'Saving' });
    // Blocked with aria-disabled, not `disabled`, so keyboard focus is not lost.
    expect(loadingBtn).toHaveAttribute('aria-disabled', 'true');
    expect(loadingBtn).toHaveFocus();
    expect(loadingBtn).toHaveAttribute('aria-busy', 'true');
    await user.click(loadingBtn);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button asChild variant="outline">
        <a href="/docs">Read Docs</a>
      </Button>,
    );
    expect(screen.getByRole('link', { name: 'Read Docs' })).toHaveClass('hy-btn--outline');
  });

  it('IconButton requires accessible label and passes a11y', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container } = render(
      <IconButton aria-label="Open settings" icon={<Settings size={16} />} onClick={onClick} />,
    );

    await user.click(screen.getByRole('button', { name: 'Open settings' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    await expectNoA11yViolations(container);
  });

  it('Input & Textarea support typing, invalid state, and adornments', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <div>
        <label htmlFor="search-input">Search</label>
        <Input
          id="search-input"
          placeholder="Search components..."
          leftElement={<Search size={14} />}
          invalid
        />
        <label htmlFor="notes-input">Notes</label>
        <Textarea id="notes-input" placeholder="Enter notes" />
      </div>,
    );

    const input = screen.getByLabelText('Search');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    await user.type(input, 'button');
    expect(input).toHaveValue('button');

    const textarea = screen.getByLabelText('Notes');
    await user.type(textarea, 'hello');
    expect(textarea).toHaveValue('hello');

    await expectNoA11yViolations(container);
  });

  it('Badge, Avatar, Card, and Separator render semantically without a11y issues', async () => {
    const { container } = render(
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Release 1.0</CardTitle>
          <CardDescription>Production component library</CardDescription>
        </CardHeader>
        <CardContent>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Separator label="Author" />
          <Avatar size="md">
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
        </CardContent>
        <CardFooter>
          <Button size="sm">View</Button>
        </CardFooter>
      </Card>,
    );

    expect(screen.getByText('Release 1.0')).toBeInTheDocument();
    expect(screen.getByText('Stable')).toBeInTheDocument();
    expect(screen.getByText('AD')).toBeInTheDocument();
    expect(screen.getByText('Author')).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
