'use client';

import { useCopyToClipboard } from '@heyomyui/hooks';
import { Button } from '@heyomyui/ui';
import { Check, Copy } from 'lucide-react';

export function CopyButton({ code }: { code: string }) {
  const { copied, copy } = useCopyToClipboard();
  return (
    <Button
      aria-label={copied ? 'Copied code' : 'Copy code'}
      size="sm"
      variant="ghost"
      leftIcon={copied ? <Check size={13} /> : <Copy size={13} />}
      onClick={() => copy(code)}
      className="hy-code-block__copy"
    >
      {copied ? 'Copied' : 'Copy'}
    </Button>
  );
}
