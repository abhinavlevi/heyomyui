'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@heyomyui/ui';
import { CodeBlock } from './CodeBlock';

const PACKAGES = '@heyomyui/ui @heyomyui/themes';
const COMMANDS = {
  pnpm: `pnpm add ${PACKAGES}`,
  npm: `npm install ${PACKAGES}`,
  yarn: `yarn add ${PACKAGES}`,
  bun: `bun add ${PACKAGES}`,
};

export function InstallTabs() {
  return (
    <Tabs defaultValue="pnpm">
      <TabsList variant="pill">
        {Object.keys(COMMANDS).map((name) => (
          <TabsTrigger key={name} value={name}>
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {Object.entries(COMMANDS).map(([name, code]) => (
        <TabsContent key={name} value={name} className="hy-preview-tab">
          <div className="hy-preview-card">
            <CodeBlock language="bash" code={code} />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
