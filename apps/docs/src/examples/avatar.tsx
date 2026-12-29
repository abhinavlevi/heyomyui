'use client';

import { Avatar } from '@heyomyui/ui';

/** Initials | Pass a name. The first and last initials are worked out for you. */
export function Initials() {
  return (
    <>
      <Avatar size="xs" name="Hana Sato" />
      <Avatar size="sm" name="Priya Nair" />
      <Avatar size="md" name="Tomás Rivera" />
      <Avatar size="lg" name="Amara Okafor" />
      <Avatar size="xl" name="Scout" />
    </>
  );
}

/** Image | Initials show while it loads, and stay if it fails, like the second one. */
export function WithImage() {
  return (
    <>
      <Avatar size="lg" name="heyomyui" src="/icon-192.png" />
      <Avatar size="lg" name="Missing Photo" src="/does-not-exist.png" />
    </>
  );
}
