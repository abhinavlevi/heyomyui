'use client';

import { Switch } from '@heyomyui/ui';
import { useState } from 'react';

/** Settings | Use a switch when the change applies right away. | 360 */
export function Settings() {
  const [ask, setAsk] = useState(true);

  return (
    <>
      <Switch
        label="Ask before running tools"
        description={ask ? 'The agent waits for you.' : 'The agent acts on its own.'}
        checked={ask}
        onCheckedChange={setAsk}
      />
      <Switch label="Weekly summary" description="Sent on Mondays." />
      <Switch label="Audit log" description="Always on for this plan." disabled defaultChecked />
    </>
  );
}

/** Sizes | Small fits dense tables and toolbars. */
export function Sizes() {
  return (
    <>
      <Switch size="sm" label="Small" defaultChecked />
      <Switch size="md" label="Medium" defaultChecked />
      <Switch size="lg" label="Large" defaultChecked />
    </>
  );
}
