'use client';

import { useEffect, useRef } from 'react';

export interface DotGrid {
  cols: number;
  rows: number;
  /** Rendered width of the canvas in CSS pixels. */
  width: number;
}

export interface DotCanvasProps {
  /** Brightness of one dot from 0 to 1, at `time` seconds. */
  level: (x: number, y: number, time: number, grid: DotGrid) => number;
  /** Overall opacity of one dot from 0 to 1. */
  fade?: (x: number, y: number, grid: DotGrid) => number;
  /** Dot spacing in pixels. Ignored when `cols` is set. */
  cell?: number;
  /** Fits exactly this many columns across the canvas. */
  cols?: number;
  className?: string;
}

const RIPPLE_SECONDS = 1.5;

/** Decorative dot matrix. Dots take the CSS `color` of the canvas and light up near the pointer. */
export function DotCanvas({ level, fade, cell = 24, cols, className }: DotCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const patternRef = useRef({ level, fade });
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    patternRef.current = { level, fade };
    redrawRef.current();
  }, [level, fade]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let levels = new Float32Array(0);
    let pointer: { x: number; y: number } | null = null;
    let ripples: Array<{ x: number; y: number; start: number }> = [];
    let frame = 0;
    let visible = true;

    const draw = (time: number, still: boolean) => {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (width === 0 || height === 0) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(width * ratio)) canvas.width = Math.round(width * ratio);
      if (canvas.height !== Math.round(height * ratio)) canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      context.fillStyle = getComputedStyle(canvas).color;

      const step = cols ? width / cols : cell;
      const grid = { cols: cols ?? Math.ceil(width / step), rows: Math.ceil(height / step), width };
      if (levels.length !== grid.cols * grid.rows) {
        levels = new Float32Array(grid.cols * grid.rows);
      }
      ripples = ripples.filter((ripple) => time - ripple.start < RIPPLE_SECONDS);
      const rect = !still && (pointer || ripples.length) ? canvas.getBoundingClientRect() : null;
      const px = rect && pointer ? (pointer.x - rect.left) / step : -99;
      const py = rect && pointer ? (pointer.y - rect.top) / step : -99;

      for (let y = 0; y < grid.rows; y++) {
        for (let x = 0; x < grid.cols; x++) {
          const opacity = patternRef.current.fade?.(x, y, grid) ?? 1;
          let near = Math.max(0, 1 - Math.hypot(x + 0.5 - px, y + 0.5 - py) / 5);
          for (const ripple of rect ? ripples : []) {
            const age = time - ripple.start;
            const distance = Math.hypot(
              x + 0.5 - (ripple.x - rect!.left) / step,
              y + 0.5 - (ripple.y - rect!.top) / step,
            );
            const ring = 1 - Math.abs(distance - age * 20) / 2.2;
            near = Math.max(near, ring * (1 - age / RIPPLE_SECONDS) * 1.4);
          }
          const target = Math.min(
            1,
            Math.max(0.05, patternRef.current.level(x, y, time, grid)) + near * 0.8,
          );
          const index = y * grid.cols + x;
          levels[index] = still ? target : levels[index]! + (target - levels[index]!) * 0.14;
          const value = levels[index]!;
          const size = step * (0.18 + value * 0.52);
          context.globalAlpha = (0.14 + value * 0.86) * Math.min(1, opacity + near * 0.4);
          context.beginPath();
          context.roundRect(
            x * step + (step - size) / 2,
            y * step + (step - size) / 2,
            size,
            size,
            size * 0.25,
          );
          context.fill();
        }
      }
    };

    const loop = (now: number) => {
      draw(now / 1000, false);
      frame = requestAnimationFrame(loop);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (reducedMotion.matches) draw(2, true);
      else frame = requestAnimationFrame(loop);
    };
    redrawRef.current = () => {
      if (reducedMotion.matches) draw(2, true);
    };
    const onPointer = (event: PointerEvent) => {
      pointer = event.pointerType === 'mouse' ? { x: event.clientX, y: event.clientY } : null;
    };

    const onPress = (event: PointerEvent) => {
      ripples.push({ x: event.clientX, y: event.clientY, start: performance.now() / 1000 });
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      restart();
    });
    const redraw = () => redrawRef.current();
    const resize = new ResizeObserver(redraw);
    const themeChange = new MutationObserver(redraw);
    intersection.observe(canvas);
    resize.observe(canvas);
    themeChange.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    reducedMotion.addEventListener('change', restart);
    window.addEventListener('pointermove', onPointer, { passive: true });
    // Presses anywhere on the surrounding band send a ring through the dots.
    const band = canvas.parentElement;
    band?.addEventListener('pointerdown', onPress, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resize.disconnect();
      themeChange.disconnect();
      reducedMotion.removeEventListener('change', restart);
      window.removeEventListener('pointermove', onPointer);
      band?.removeEventListener('pointerdown', onPress);
    };
  }, [cell, cols]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
