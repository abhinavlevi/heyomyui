'use client';

import { Badge, Button, PromptInput, toast } from '@heyomyui/ui';
import { FileText, Paperclip } from 'lucide-react';
import { useState } from 'react';

/** Send and stop | Send turns into Stop while the agent works. | 520 */
export function SendAndStop() {
  const [streaming, setStreaming] = useState(false);

  return (
    <PromptInput
      placeholder="Ask about this repository"
      streaming={streaming}
      onSubmit={() => setStreaming(true)}
      onStop={() => setStreaming(false)}
    />
  );
}

/** Attachments and tools | Both slots take any content. | 520 */
export function WithAttachments() {
  const [files, setFiles] = useState(['invoice.ts']);

  return (
    <PromptInput
      placeholder="Ask about these files"
      onSubmit={(prompt) => toast(prompt)}
      attachments={
        files.length > 0
          ? files.map((file) => (
              <Badge key={file} variant="outline">
                <FileText size={12} aria-hidden="true" /> {file}
              </Badge>
            ))
          : null
      }
      toolbar={
        <Button
          size="sm"
          variant="ghost"
          leftIcon={<Paperclip size={14} />}
          onClick={() => setFiles([...files, `file-${files.length + 1}.ts`])}
        >
          Attach
        </Button>
      }
    />
  );
}
