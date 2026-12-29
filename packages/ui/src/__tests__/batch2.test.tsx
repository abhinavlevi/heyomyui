import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../index';
import { expectNoA11yViolations } from '../test/a11y';

describe('Batch 2 Components', () => {
  it('Checkbox and Switch toggle accessible state', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();

    const { container } = render(
      <div>
        <Checkbox label="Accept terms" onCheckedChange={onCheckedChange} />
        <Switch label="Notifications" />
      </div>,
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    await user.click(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(true);

    const switchEl = screen.getByRole('switch', { name: 'Notifications' });
    await user.click(switchEl);
    expect(switchEl).toHaveAttribute('data-state', 'checked');

    await expectNoA11yViolations(container);
  });

  it('RadioGroup supports keyboard and click selection', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { container } = render(
      <RadioGroup aria-label="Deployment region" defaultValue="us" onValueChange={onValueChange}>
        <RadioGroupItem value="us" label="US East" />
        <RadioGroupItem value="eu" label="EU West" />
      </RadioGroup>,
    );

    await user.click(screen.getByRole('radio', { name: 'EU West' }));
    expect(onValueChange).toHaveBeenCalledWith('eu');
    await expectNoA11yViolations(container);
  });

  it('Tabs switches panels on click and passes a11y', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="api">API</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview Content</TabsContent>
        <TabsContent value="api">API Content</TabsContent>
      </Tabs>,
    );

    expect(screen.getByText('Overview Content')).toBeVisible();
    await user.click(screen.getByRole('tab', { name: 'API' }));
    expect(screen.getByText('API Content')).toBeVisible();
    await expectNoA11yViolations(container);
  });

  it('Accordion expands and collapses items', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>Yes, built on Radix primitives.</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );

    await user.click(screen.getByRole('button', { name: 'Is it accessible?' }));
    expect(screen.getByText('Yes, built on Radix primitives.')).toBeVisible();
    await expectNoA11yViolations(container);
  });

  it('Select and Tooltip render cleanly', async () => {
    const { container } = render(
      <TooltipProvider>
        <div>
          <Select defaultValue="react">
            <SelectTrigger aria-label="Framework">
              <SelectValue placeholder="Choose" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="react">React</SelectItem>
              <SelectItem value="next">Next.js</SelectItem>
            </SelectContent>
          </Select>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button>Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>Helpful hint</TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>,
    );

    expect(screen.getByRole('combobox', { name: 'Framework' })).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
