import { darkSemanticTokens, lightSemanticTokens } from '@heyomyui/tokens';

export interface StudioSettings {
  /** Six-digit hex color. */
  accent: string;
  /** Base corner radius in pixels. */
  radius: number;
}

export type TokenVars = Record<string, string>;

const WHITE = '#ffffff';
const INK = '#0c0c0e';
const AA_TEXT = 4.5;

function channels(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

/** Moves `from` toward `to` by `amount`, between 0 and 1. */
export function mix(from: string, to: string, amount: number): string {
  const target = channels(to);
  return `#${channels(from)
    .map((value, i) =>
      Math.round(value + (target[i]! - value) * amount)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

function luminance(hex: string): number {
  const [r, g, b] = channels(hex)
    .map((value) => value / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

export function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light! + 0.05) / (dark! + 0.05);
}

function shiftUntilReadable(color: string, background: string, toward: string, ratio: number) {
  for (let amount = 0; amount <= 1; amount += 0.04) {
    const candidate = mix(color, toward, amount);
    if (contrast(candidate, background) >= ratio) return candidate;
  }
  return toward;
}

function accentVars(accent: string, canvas: string, dark: boolean): TokenVars {
  const foreground = contrast(accent, WHITE) >= AA_TEXT ? WHITE : INK;
  // Hover and active move away from the label color, so contrast only ever goes up.
  const away = foreground === WHITE ? '#000000' : WHITE;
  const ring = mix(accent, WHITE, dark ? 0.45 : 0.3);

  return {
    '--hy-accent': accent,
    '--hy-accent-hover': mix(accent, away, 0.14),
    '--hy-accent-active': mix(accent, away, 0.28),
    '--hy-accent-fg': foreground,
    '--hy-accent-text': shiftUntilReadable(accent, canvas, dark ? WHITE : INK, 5.5),
    '--hy-accent-soft': mix(canvas, accent, dark ? 0.24 : 0.11),
    '--hy-accent-soft-hover': mix(canvas, accent, dark ? 0.34 : 0.19),
    '--hy-focus-ring': ring,
    '--hy-shadow-focus': `0 0 0 2px ${canvas}, 0 0 0 4px ${ring}`,
  };
}

function radiusVars(radius: number): TokenVars {
  const scale = { xs: 1 / 3, sm: 2 / 3, md: 1, lg: 4 / 3, xl: 2, '2xl': 8 / 3 };
  return Object.fromEntries(
    Object.entries(scale).map(([name, factor]) => [
      `--hy-radius-${name}`,
      `${Math.round(radius * factor)}px`,
    ]),
  );
}

export function buildTheme({ accent, radius }: StudioSettings) {
  const lightCanvas = lightSemanticTokens['bg-canvas'];
  const darkCanvas = darkSemanticTokens['bg-canvas'];
  return {
    radius: radiusVars(radius),
    light: accentVars(accent, lightCanvas, false),
    // Very dark accents would disappear into the dark canvas.
    dark: accentVars(shiftUntilReadable(accent, darkCanvas, WHITE, 3), darkCanvas, true),
  };
}

export function themeToCss(settings: StudioSettings): string {
  const theme = buildTheme(settings);
  const block = (selector: string, vars: TokenVars) =>
    `${selector} {\n${Object.entries(vars)
      .map(([name, value]) => `  ${name}: ${value};`)
      .join('\n')}\n}`;

  return [
    block(':root', { ...theme.radius, ...theme.light }),
    block("[data-theme='dark']", theme.dark),
  ].join('\n\n');
}
