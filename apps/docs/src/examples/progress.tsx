'use client';

import { Button, Progress } from '@heyomyui/ui';
import { useState } from 'react';

/** Known and unknown | Pass null when you cannot tell how long it will take. | 380 */
export function KnownAndUnknown() {
  const [value, setValue] = useState(40);

  return (
    <>
      <Progress label="Uploading" value={value} showLabel />
      <Progress label="Indexing files" value={null} showLabel />
      <div>
        <Button size="sm" variant="outline" onClick={() => setValue(value >= 100 ? 0 : value + 20)}>
          {value >= 100 ? 'Start over' : 'Add 20%'}
        </Button>
      </div>
    </>
  );
}

/** Tones | Color backs up the number. It never replaces it. | 380 */
export function Tones() {
  return (
    <>
      <Progress label="Tests passed" value={100} tone="success" showLabel />
      <Progress label="Storage used" value={82} tone="warning" showLabel />
      <Progress label="Error budget used" value={96} tone="danger" size="sm" showLabel />
    </>
  );
}

/** Made of dots | look="dots" splits the bar into cells. It suits wide spaces. | 420 */
export function Dots() {
  return (
    <>
      <Progress look="dots" label="Training" value={64} showLabel />
      <Progress look="dots" tone="success" label="Evaluation" value={92} showLabel />
    </>
  );
}
