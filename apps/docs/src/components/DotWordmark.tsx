'use client';

import { DotCanvas } from './DotCanvas';

const LETTERS: Record<string, string[]> = {
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
};
const LINES = Array.from({ length: 7 }, (_, row) =>
  [...'HEYOMYUI'].map((letter) => LETTERS[letter]![row]).join('0'),
);
const MARGIN = 2;

function wordmarkLevel(x: number, y: number, time: number): number {
  const lit = LINES[y - MARGIN]?.[x - MARGIN] === '1';
  const shimmer = Math.max(0, Math.sin(x * 0.18 - y * 0.12 - time * 1.4));
  return lit ? 0.78 + 0.22 * shimmer : 0.05 + 0.1 * shimmer;
}

export function DotWordmark() {
  return (
    <DotCanvas
      level={wordmarkLevel}
      cols={LINES[0]!.length + MARGIN * 2}
      className="hy-dot-wordmark"
    />
  );
}
