'use client';

import { Button, Terminal } from '@heyomyui/ui';
import { useEffect, useState } from 'react';

const LINES = [
  '\u001b[2m> vitest run\u001b[0m\n',
  '\u001b[32m✓\u001b[0m format-date.test.ts \u001b[2m(6 tests)\u001b[0m\n',
  '\u001b[32m✓\u001b[0m invoices.test.ts \u001b[2m(12 tests)\u001b[0m\n',
  '\u001b[32m✓\u001b[0m customers.test.ts \u001b[2m(9 tests)\u001b[0m\n',
  '\n\u001b[1;32m27 passed\u001b[0m\n',
];

/** Stream a command | Append output as it arrives. It keeps to the last line until someone scrolls up. | 560 */
export function Streaming() {
  const [shown, setShown] = useState(0);
  const running = shown < LINES.length;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setShown(shown + 1), 600);
    return () => clearTimeout(timer);
  }, [running, shown]);

  return (
    <>
      <Terminal
        cwd="~/invoices"
        command="pnpm test"
        output={LINES.slice(0, shown).join('')}
        running={running}
        exitCode={running ? undefined : 0}
        duration={3000}
      />
      <Button size="sm" variant="outline" disabled={running} onClick={() => setShown(0)}>
        Run again
      </Button>
    </>
  );
}

/** When it fails | A non-zero exit code is shown in the bar, in words as well as color. | 560 */
export function Failed() {
  return (
    <Terminal
      cwd="~/invoices"
      command="pnpm build"
      exitCode={2}
      duration={4200}
      output={
        '\u001b[31merror\u001b[0m src/format-date.ts:4:25\nProperty \u001b[1mtimeZone\u001b[0m does not exist on type Customer.\n'
      }
    />
  );
}
