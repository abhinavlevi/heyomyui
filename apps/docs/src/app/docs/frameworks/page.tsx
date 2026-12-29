import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Supported frameworks: Next.js, Vite and React versions',
  description:
    'heyomyui works with React 18.2 and newer in Next.js, Vite and other React setups, with any backend language. See what is tested and what is not supported.',
  path: '/docs/frameworks',
});

export default function FrameworksPage() {
  return (
    <DocPage
      href="/docs/frameworks"
      title="Frameworks and languages"
      lead="The components are for React. What runs behind them can be anything."
    >
      <DocHeading>What works</DocHeading>
      <div className="hy-table-wrap">
        <table className="hy-table">
          <thead>
            <tr>
              <th scope="col">Setup</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['React 18.2 and newer, React 19', 'Tested'],
              ['Next.js App Router, with server rendering', 'Tested. This site runs on it.'],
              ['Vite', 'Tested'],
              ['npm and pnpm', 'Tested'],
              ['TypeScript and JavaScript', 'Types are included. JavaScript works without them.'],
              [
                'Other React frameworks, such as React Router, Remix, Astro or Electron',
                'Should work, but we do not test them yet.',
              ],
              ['Vue, Svelte, Angular, React Native', 'Not supported'],
            ].map(([setup, status]) => (
              <tr key={setup}>
                <td>{setup}</td>
                <td>{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DocHeading>Vite</DocHeading>
      <div className="hy-preview-card">
        <CodeBlock
          title="src/main.tsx"
          code={`import '@heyomyui/themes/css';
import '@heyomyui/ui/styles.css';
import { ThemeProvider } from '@heyomyui/themes';
import { Toaster } from '@heyomyui/ui';
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="system">
    <App />
    <Toaster />
  </ThemeProvider>,
);`}
        />
      </div>

      <DocHeading>Next.js</DocHeading>
      <p className="hy-doc-text">
        Follow the installation guide, and add this line so unused components are left out.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          title="next.config.mjs"
          code={`const nextConfig = {
  experimental: { optimizePackageImports: ['@heyomyui/ui'] },
};

export default nextConfig;`}
        />
      </div>

      <DocHeading>Any backend language</DocHeading>
      <p className="hy-doc-text">
        Components only draw the state they are given, so your agent can be written in Python, Go,
        Java or anything that can send a response. This Python server streams one event per line,
        the format used in the “Connect an agent” guide.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          title="server.py"
          language="python"
          code={`import json
from fastapi import FastAPI
from fastapi.responses import StreamingResponse

app = FastAPI()

@app.post("/api/agent")
async def agent():
    async def events():
        async for event in run_agent():  # your agent
            yield json.dumps(event) + "\\n"

    return StreamingResponse(events(), media_type="application/x-ndjson")`}
        />
      </div>
    </DocPage>
  );
}
