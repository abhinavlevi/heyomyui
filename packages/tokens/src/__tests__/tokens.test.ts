import { describe, expect, it } from 'vitest';
import { darkSemanticTokens, generateTokensCss, lightSemanticTokens, tokens } from '../index';

describe('@heyomyui/tokens', () => {
  it('maintains key parity between light and dark semantic tokens', () => {
    const lightKeys = Object.keys(lightSemanticTokens).sort();
    const darkKeys = Object.keys(darkSemanticTokens).sort();
    expect(darkKeys).toEqual(lightKeys);
  });

  it('generates valid CSS custom properties for light and dark themes', () => {
    const css = generateTokensCss();
    expect(css).toContain(':root, [data-theme="light"]');
    expect(css).toContain('[data-theme="dark"], .dark');
    expect(css).toContain(`--hy-accent: ${lightSemanticTokens.accent};`);
    expect(css).toContain('--hy-space-4: 1rem;');
    expect(css).toContain('--hy-radius-md: 0.375rem;');
  });

  it('keeps text on accent surfaces at WCAG AA contrast in both themes', () => {
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5]
        .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
        .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    const contrast = (a: string, b: string) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (hi! + 0.05) / (lo! + 0.05);
    };

    for (const theme of [lightSemanticTokens, darkSemanticTokens]) {
      for (const key of ['accent', 'accent-hover', 'accent-active'] as const) {
        expect(contrast(theme[key], theme['accent-fg'])).toBeGreaterThanOrEqual(4.5);
      }
      expect(contrast(theme['accent-text'], theme['bg-canvas'])).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('exposes structured foundation scales', () => {
    expect(tokens.breakpoints.md).toBe('768px');
    expect(tokens.motion.duration.fast).toBe('150ms');
  });
});
