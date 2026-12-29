'use client';

import {
  AgentPlan,
  Badge,
  Button,
  Input,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToolCall,
} from '@heyomyui/ui';
import { useTheme } from '@heyomyui/themes';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildTheme, contrast, themeToCss, type StudioSettings } from '@/lib/theme-studio';
import { CodeBlock } from './CodeBlock';

const STYLE_ID = 'hy-studio-theme';
const DEFAULTS: StudioSettings = { accent: '#2337ff', radius: 6 };
const ACCENTS = [
  { name: 'Ultramarine', value: '#2337ff' },
  { name: 'Violet', value: '#6d3bea' },
  { name: 'Pine', value: '#0f766e' },
  { name: 'Moss', value: '#4d7c0f' },
  { name: 'Marigold', value: '#f5a524' },
  { name: 'Vermilion', value: '#d9381e' },
  { name: 'Orchid', value: '#b4239a' },
  { name: 'Ink', value: '#1f2433' },
];

function setSiteTheme(css: string | null) {
  const existing = document.getElementById(STYLE_ID);
  if (css === null) {
    existing?.remove();
    return;
  }
  const style = existing ?? document.head.appendChild(document.createElement('style'));
  style.id = STYLE_ID;
  style.textContent = css;
}

export function ThemeStudio() {
  const [settings, setSettings] = useState(DEFAULTS);
  const { resolvedTheme } = useTheme();
  // Follows the site until someone picks a side.
  const [chosen, setChosen] = useState<'light' | 'dark' | null>(null);
  const appearance = chosen ?? resolvedTheme;
  const [applied, setApplied] = useState(false);

  // The site keeps a theme applied earlier, even after moving between pages.
  useEffect(() => setApplied(document.getElementById(STYLE_ID) !== null), []);

  const css = themeToCss(settings);
  const theme = buildTheme(settings);
  const vars = { ...theme.radius, ...theme[appearance] };
  const ratio = contrast(vars['--hy-accent']!, vars['--hy-accent-fg']!);

  const update = (next: Partial<StudioSettings>) => {
    const merged = { ...settings, ...next };
    setSettings(merged);
    if (applied) setSiteTheme(themeToCss(merged));
  };

  return (
    <div className="hy-studio">
      <div className="hy-studio__controls">
        <fieldset>
          <legend>Accent</legend>
          <div className="hy-studio__swatches">
            {ACCENTS.map((accent) => (
              <button
                key={accent.value}
                type="button"
                aria-label={accent.name}
                aria-pressed={settings.accent === accent.value}
                style={{ backgroundColor: accent.value }}
                onClick={() => update({ accent: accent.value })}
              />
            ))}
          </div>
          <label className="hy-studio__custom">
            <input
              type="color"
              value={settings.accent}
              onChange={(event) => update({ accent: event.target.value })}
            />
            <span>Custom</span>
            <code>{settings.accent}</code>
          </label>
        </fieldset>

        <label className="hy-range">
          <span>
            Corner radius <output>{settings.radius}px</output>
          </span>
          <input
            type="range"
            min={0}
            max={14}
            value={settings.radius}
            onChange={(event) => update({ radius: Number(event.target.value) })}
          />
        </label>

        <p className="hy-studio__contrast">
          Text on your accent has a contrast of <strong>{ratio.toFixed(1)}:1</strong>. WCAG AA asks
          for 4.5:1, so label color switches between white and ink to stay above it.
        </p>

        <Switch
          size="sm"
          label="Use this theme across the site"
          checked={applied}
          onCheckedChange={(next) => {
            setApplied(next);
            setSiteTheme(next ? css : null);
          }}
        />
      </div>

      <Tabs defaultValue="preview" className="hy-studio__output">
        <div className="hy-studio__tabs">
          <TabsList variant="pill">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="css">CSS</TabsTrigger>
          </TabsList>
          <Button
            size="sm"
            variant="ghost"
            leftIcon={appearance === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            onClick={() => setChosen(appearance === 'dark' ? 'light' : 'dark')}
          >
            {appearance === 'dark' ? 'Preview light' : 'Preview dark'}
          </Button>
        </div>
        <TabsContent value="preview">
          <div className="hy-studio__preview" data-theme={appearance} style={vars}>
            <div className="hy-studio__column">
              <div className="hy-choice-row">
                <Button size="sm">Publish</Button>
                <Button size="sm" variant="secondary">
                  Save draft
                </Button>
                <Badge variant="accent">Beta</Badge>
              </div>
              <Input aria-label="Workspace name" defaultValue="Northwind" />
              <Switch label="Ask before running tools" defaultChecked />
            </div>
            <div className="hy-studio__column">
              <AgentPlan
                title="Release 2.4"
                steps={[
                  { id: 'notes', title: 'Draft the release notes', status: 'complete' },
                  { id: 'check', title: 'Check for breaking changes', status: 'active' },
                  { id: 'publish', title: 'Publish', status: 'pending' },
                ]}
              />
              <ToolCall name="compare_api" status="running" summary="2.3 to 2.4" />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="css">
          <div className="hy-studio__css">
            <CodeBlock language="css" code={css} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
