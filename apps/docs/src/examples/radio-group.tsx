'use client';

import { RadioGroup, RadioGroupItem } from '@heyomyui/ui';

/** With descriptions | Good when people need to compare before choosing. | 360 */
export function WithDescriptions() {
  return (
    <RadioGroup defaultValue="ask" aria-label="Agent permissions">
      <RadioGroupItem
        value="ask"
        label="Ask every time"
        description="Safest. You approve it all."
      />
      <RadioGroupItem
        value="risky"
        label="Ask for risky actions"
        description="Reads run freely. Writes wait for you."
      />
      <RadioGroupItem value="never" label="Never ask" description="For sandboxes only." />
    </RadioGroup>
  );
}

/** Horizontal | For two to four short options. */
export function Horizontal() {
  return (
    <RadioGroup defaultValue="week" orientation="horizontal" aria-label="Period">
      <RadioGroupItem value="day" label="Day" />
      <RadioGroupItem value="week" label="Week" />
      <RadioGroupItem value="month" label="Month" />
    </RadioGroup>
  );
}
