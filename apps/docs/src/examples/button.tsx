'use client';

import { Button, toast } from '@heyomyui/ui';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { useState } from 'react';

/** Variants | One primary action per view. Everything else steps back. */
export function Variants() {
  return (
    <>
      <Button>Deploy</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="outline">View logs</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="danger">Delete</Button>
    </>
  );
}

/** Saving | While loading, the button ignores clicks and keeps keyboard focus. */
export function Saving() {
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1600));
    setSaving(false);
    toast.success('Saved');
  }

  return (
    <Button loading={saving} leftIcon={<Check size={16} />} onClick={save}>
      {saving ? 'Saving' : 'Save changes'}
    </Button>
  );
}

/** Sizes and icons | Icons are decorative, so the label still has to say what happens. */
export function SizesAndIcons() {
  return (
    <>
      <Button size="sm" variant="outline" leftIcon={<Plus size={14} />}>
        Add file
      </Button>
      <Button variant="outline" leftIcon={<Plus size={16} />}>
        Add file
      </Button>
      <Button size="lg" variant="outline" leftIcon={<Plus size={16} />}>
        Add file
      </Button>
    </>
  );
}

/** As a link | Use asChild when the action goes somewhere, so it can open in a new tab. */
export function AsLink() {
  return (
    <Button asChild rightIcon={<ArrowRight size={16} />}>
      <a href="/docs/installation">Read the guide</a>
    </Button>
  );
}
