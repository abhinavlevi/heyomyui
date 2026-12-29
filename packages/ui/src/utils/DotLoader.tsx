/** Eight dots that light up in a circle. Sized to stand in for an icon. */
const RING = [
  [0, 0],
  [1, 0],
  [2, 0],
  [2, 1],
  [2, 2],
  [1, 2],
  [0, 2],
  [0, 1],
] as const;

export function DotLoader({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className="hy-dot-loader"
    >
      {RING.map(([x, y], step) => (
        <rect
          key={step}
          x={1.5 + x * 5}
          y={1.5 + y * 5}
          width={3}
          height={3}
          rx={0.8}
          style={{ animationDelay: `${step * 0.12 - 0.96}s` }}
        />
      ))}
    </svg>
  );
}
