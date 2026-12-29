'use client';

import {
  Button,
  Checkbox,
  Input,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  toast,
} from '@heyomyui/ui';
import { useState, type FormEvent } from 'react';

type Errors = Partial<Record<'name' | 'model' | 'instructions', string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!String(data.get('name')).trim()) errors.name = 'Give the agent a name.';
  if (!data.get('model')) errors.model = 'Choose a model.';
  if (String(data.get('instructions')).trim().length < 20) {
    errors.instructions = 'Write at least 20 characters, so it knows what to do.';
  }
  return errors;
}

export function CreateAgentForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);

    const [first] = Object.keys(found);
    if (first) {
      form.querySelector<HTMLElement>(`#agent-${first}`)?.focus();
      return;
    }

    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 900)); // Your request goes here.
    setSaving(false);
    toast.success(`Created ${String(data.get('name'))}`);
  }

  return (
    <form noValidate onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.25rem' }}>
      <Input id="agent-name" name="name" label="Name" placeholder="Scout" error={errors.name} />

      <Select name="model">
        <SelectTrigger id="agent-model" label="Model" error={errors.model}>
          <SelectValue placeholder="Choose a model" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="fast">Fast</SelectItem>
          <SelectItem value="balanced">Balanced</SelectItem>
          <SelectItem value="careful">Careful</SelectItem>
        </SelectContent>
      </Select>

      <Textarea
        id="agent-instructions"
        name="instructions"
        label="Instructions"
        description="What should it do, and what should it leave alone?"
        error={errors.instructions}
        autoResize
      />

      <RadioGroup name="permissions" defaultValue="ask" aria-label="Permissions">
        <RadioGroupItem value="ask" label="Ask before every action" />
        <RadioGroupItem value="risky" label="Ask before risky actions" />
      </RadioGroup>

      <Checkbox name="notify" label="Email me when a run finishes" defaultChecked />

      <div>
        <Button type="submit" loading={saving}>
          Create agent
        </Button>
      </div>
    </form>
  );
}
