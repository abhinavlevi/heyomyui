'use client';

import { Suggestion, Suggestions, toast } from '@heyomyui/ui';
import { BookOpen, FlaskConical } from 'lucide-react';

const PROMPTS = ['Summarize this thread', 'Draft a reply', 'List open questions'];

/** Starting points | Three or four specific prompts work better than ten vague ones. */
export function Basic() {
  return (
    <Suggestions>
      {PROMPTS.map((prompt) => (
        <Suggestion key={prompt} value={prompt} onSelect={(value) => toast(value)} />
      ))}
    </Suggestions>
  );
}

/** Short label, full prompt | Show a few words and send the detailed version. */
export function ShortLabels() {
  return (
    <Suggestions label="Follow-ups">
      <Suggestion
        icon={<FlaskConical size={14} />}
        value="Write unit tests for the date formatter, including time zones ahead of UTC"
        onSelect={(value) => toast(value)}
      >
        Add tests
      </Suggestion>
      <Suggestion
        icon={<BookOpen size={14} />}
        value="Explain this change to someone new to the codebase"
        onSelect={(value) => toast(value)}
      >
        Explain
      </Suggestion>
    </Suggestions>
  );
}
