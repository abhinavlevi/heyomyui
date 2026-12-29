/** The 3x3 agent glyph with an H lit up. Unlit cells stay faintly visible. */
export const MARK_CELLS = [1, 0, 1, 1, 1, 1, 1, 0, 1] as const;

export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="hy-logo-mark">
      <rect width="32" height="32" rx="7" fill="var(--hy-accent)" />
      {MARK_CELLS.map((lit, index) => (
        <rect
          key={index}
          x={5 + (index % 3) * 8}
          y={5 + Math.floor(index / 3) * 8}
          width="6"
          height="6"
          rx="1.5"
          fill="var(--hy-accent-fg)"
          opacity={lit ? 1 : 0.2}
        />
      ))}
    </svg>
  );
}

export function Logo({ size = 24 }: { size?: number }) {
  return (
    <span className="hy-logo" style={{ fontSize: size * 0.83 }}>
      <LogoMark size={size} />
      heyomyui
    </span>
  );
}
