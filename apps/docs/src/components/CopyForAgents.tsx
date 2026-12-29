'use client';

import { useCopyToClipboard } from '@heyomyui/hooks';
import { Button } from '@heyomyui/ui';
import { Check, Copy } from 'lucide-react';

export function CopyForAgents({ markdown }: { markdown: string }) {
  const { copied, copy } = useCopyToClipboard();
  return (
    <Button
      size="sm"
      variant="outline"
      leftIcon={copied ? <Check size={14} /> : <Copy size={14} />}
      onClick={() => copy(markdown)}
    >
      {copied ? 'Copied' : 'Copy as Markdown'}
    </Button>
  );
}
