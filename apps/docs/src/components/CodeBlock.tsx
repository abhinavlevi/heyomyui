import type { ReactNode } from 'react';
import { CopyButton } from './CopyButton';

export interface CodeBlockProps {
  code: string;
  language?: 'tsx' | 'bash' | 'css' | 'md' | 'json' | 'python';
  /** Shown instead of the language, such as a file name. */
  title?: string;
}

const TOKENS =
  /(\/\/.*$|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9]*|\b(?:import|from|export|default|function|const|let|return|type|interface|async|await|for|of|if|new|switch|case|true|false|null|undefined|pnpm|add|npm|npx)\b)/gm;

function tokenClass(token: string): string {
  if (token.startsWith('//') || token.startsWith('/*')) return 'hy-tok-comment';
  if (/^['"`]/.test(token)) return 'hy-tok-str';
  return token.startsWith('<') ? 'hy-tok-tag' : 'hy-tok-kw';
}

function highlight(code: string): ReactNode[] {
  // The capture group makes split() return the tokens at every odd position.
  return code.split(TOKENS).map((part, index) =>
    index % 2 ? (
      <span key={index} className={tokenClass(part)}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** Renders on the server, so highlighting adds no JavaScript to the page. */
export function CodeBlock({ code, language = 'tsx', title }: CodeBlockProps) {
  return (
    <div className="hy-code-block">
      <div className="hy-code-block__header">
        <span className={title ? 'hy-code-block__file' : 'hy-code-block__lang'}>
          {title ?? language}
        </span>
        <CopyButton code={code} />
      </div>
      {/* Focusable, so long lines can be scrolled with the keyboard in every browser. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <pre className="hy-code-block__pre" tabIndex={0} aria-label={title ?? `${language} code`}>
        <code>{language === 'md' ? code : highlight(code)}</code>
      </pre>
    </div>
  );
}
