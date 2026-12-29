'use client';

import { useCopyToClipboard } from '@heyomyui/hooks';
import { IconButton } from '@heyomyui/ui';
import { Check, Copy } from 'lucide-react';

const COMMAND = 'npm install @heyomyui/ui @heyomyui/themes';

export function InstallCommandPill() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <div className="hy-install-pill">
      <code>{COMMAND}</code>
      <IconButton
        aria-label={copied ? 'Copied installation command' : 'Copy installation command'}
        size="xs"
        variant="ghost"
        icon={copied ? <Check size={13} /> : <Copy size={13} />}
        onClick={() => copy(COMMAND)}
      />
    </div>
  );
}
