'use client';

import { DotChart } from '@heyomyui/ui';

const RUNS = [
  { label: 'Dec 1', value: 120 },
  { label: 'Dec 2', value: 186 },
  { label: 'Dec 3', value: 241 },
  { label: 'Dec 4', value: 205 },
  { label: 'Dec 5', value: 312 },
  { label: 'Dec 6', value: 96 },
  { label: 'Dec 7', value: 88 },
  { label: 'Dec 8', value: 264 },
  { label: 'Dec 9', value: 351 },
  { label: 'Dec 10', value: 402 },
  { label: 'Dec 11', value: 377 },
  { label: 'Dec 12', value: 448 },
];

/** Runs per day | Point at a bar, or focus the chart and use the arrow keys, to read each value. | 480 */
export function Runs() {
  return <DotChart label="Agent runs" data={RUNS} />;
}

/** Money and limits | formatValue writes the numbers. max fixes the top, so charts can be compared. | 480 */
export function Cost() {
  return (
    <DotChart
      label="Model cost"
      rows={6}
      max={10}
      formatValue={(value) => `$${value.toFixed(2)}`}
      data={[
        { label: 'Mon', value: 2.1 },
        { label: 'Tue', value: 4.35 },
        { label: 'Wed', value: 3.8 },
        { label: 'Thu', value: 6.9 },
        { label: 'Fri', value: 5.2 },
      ]}
    />
  );
}
