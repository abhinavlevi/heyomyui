'use client';

import { ModelPicker, PromptInput, toast, type ModelOption } from '@heyomyui/ui';
import { useState } from 'react';

const MODELS: ModelOption[] = [
  {
    id: 'swift',
    name: 'Swift',
    description: 'Quick answers and simple edits',
    quality: 3,
    speed: 5,
    facts: ['200K context'],
  },
  {
    id: 'balanced',
    name: 'Balanced',
    description: 'A good default for most work',
    quality: 4,
    speed: 4,
    facts: ['200K context'],
    badge: 'Default',
  },
  {
    id: 'deep',
    name: 'Deep',
    description: 'Long tasks with many steps',
    quality: 5,
    speed: 2,
    facts: ['1M context'],
  },
  { id: 'lab', name: 'Lab', unavailable: 'Ask an admin to turn this on' },
];

/** Compare before choosing | Dots show quality and speed. Give a reason when a model cannot be used. */
export function Basic() {
  const [model, setModel] = useState('balanced');

  return (
    <ModelPicker
      models={MODELS}
      value={model}
      onValueChange={setModel}
      footer="Applies to the next message"
    />
  );
}

/** In the prompt | It fits in the toolbar of PromptInput. | 480 */
export function InPrompt() {
  const [model, setModel] = useState('swift');

  return (
    <PromptInput
      placeholder="Ask about this repository"
      toolbar={<ModelPicker models={MODELS} value={model} onValueChange={setModel} />}
      onSubmit={(prompt) => toast(`Sent to ${model}: ${prompt}`)}
    />
  );
}
