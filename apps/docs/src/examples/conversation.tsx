'use client';

import {
  Avatar,
  Button,
  Conversation,
  IconButton,
  Message,
  MessageActions,
  toast,
} from '@heyomyui/ui';
import { Copy, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const REPLIES = [
  'The build failed because a test timed out after 5 seconds.',
  'It waits on a network call that the test never mocks.',
  'Mocking the rates endpoint fixes it. The other 212 tests pass.',
];

/** Follows new messages | Scroll up, then add one. It leaves you where you are. | 520 */
export function Following() {
  const [count, setCount] = useState(2);

  return (
    <>
      <Conversation style={{ height: 240 }}>
        <Message from="user">Why did the build fail?</Message>
        {Array.from({ length: count }, (_, index) => (
          <Message key={index} from="assistant" author="Scout">
            <p>{REPLIES[index % REPLIES.length]}</p>
          </Message>
        ))}
      </Conversation>
      <div>
        <Button size="sm" variant="outline" onClick={() => setCount(count + 1)}>
          Add a message
        </Button>
      </div>
    </>
  );
}

/** Avatars and actions | Actions sit under the message they belong to. | 520 */
export function WithActions() {
  return (
    <Conversation>
      <Message from="system">Scout joined</Message>
      <Message from="assistant" author="Scout" avatar={<Avatar size="sm" name="Scout" />}>
        <p>The failing test is fixed.</p>
        <MessageActions>
          <IconButton
            size="xs"
            aria-label="Copy message"
            icon={<Copy size={14} />}
            onClick={() => toast('Copied')}
          />
          <IconButton size="xs" aria-label="Try again" icon={<RotateCcw size={14} />} />
        </MessageActions>
      </Message>
    </Conversation>
  );
}
