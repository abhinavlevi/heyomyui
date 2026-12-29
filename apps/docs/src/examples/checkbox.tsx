'use client';

import { Checkbox } from '@heyomyui/ui';
import { useState } from 'react';

const TOOLS = ['Read files', 'Run commands', 'Open pull requests'];

/** Select all | The parent shows a dash while only some are chosen. | 320 */
export function SelectAll() {
  const [allowed, setAllowed] = useState(['Read files']);
  const all = allowed.length === TOOLS.length;

  return (
    <>
      <Checkbox
        label="Allow every tool"
        checked={all || (allowed.length > 0 && 'indeterminate')}
        onCheckedChange={() => setAllowed(all ? [] : TOOLS)}
      />
      <div style={{ display: 'grid', gap: '0.75rem', paddingLeft: '1.75rem' }}>
        {TOOLS.map((tool) => (
          <Checkbox
            key={tool}
            label={tool}
            checked={allowed.includes(tool)}
            onCheckedChange={(checked) =>
              setAllowed(checked ? [...allowed, tool] : allowed.filter((item) => item !== tool))
            }
          />
        ))}
      </div>
    </>
  );
}

/** Descriptions and states | Help text is read out with the checkbox. | 360 */
export function States() {
  return (
    <>
      <Checkbox
        label="Email me when a run finishes"
        description="At most one message an hour."
        defaultChecked
      />
      <Checkbox label="I agree to the terms" invalid />
      <Checkbox label="Managed by your admin" disabled defaultChecked />
    </>
  );
}
