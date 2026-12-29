'use client';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@heyomyui/ui';
import { useState } from 'react';

/** Label and help | Field text goes on the trigger. | 300 */
export function WithLabel() {
  return (
    <Select defaultValue="editor">
      <SelectTrigger label="Role" description="You can change this later.">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="viewer">Viewer</SelectItem>
        <SelectItem value="editor">Editor</SelectItem>
        <SelectItem value="owner">Owner</SelectItem>
      </SelectContent>
    </Select>
  );
}

const REGIONS = {
  Americas: ['Chicago', 'Los Angeles', 'New York', 'São Paulo'],
  Europe: ['Berlin', 'Dublin', 'London', 'Madrid', 'Stockholm'],
  'Asia Pacific': ['Auckland', 'Mumbai', 'Seoul', 'Singapore', 'Sydney', 'Tokyo'],
};

/** Long, grouped list | It scrolls inside the menu. Type a letter to jump. | 300 */
export function Grouped() {
  return (
    <Select>
      <SelectTrigger aria-label="Region">
        <SelectValue placeholder="Choose a region" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(REGIONS).map(([area, cities]) => (
          <SelectGroup key={area}>
            <SelectLabel>{area}</SelectLabel>
            {cities.map((city) => (
              <SelectItem key={city} value={city}>
                {city}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}

/** Required choice | An error works the same way as on Input. | 300 */
export function WithError() {
  const [plan, setPlan] = useState('');

  return (
    <Select value={plan} onValueChange={setPlan}>
      <SelectTrigger label="Plan" error={plan ? undefined : 'Choose a plan to continue.'}>
        <SelectValue placeholder="Choose a plan" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="free">Free</SelectItem>
        <SelectItem value="team">Team</SelectItem>
      </SelectContent>
    </Select>
  );
}
