import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Fade, ScaleFade, motionPresets, springs } from '../index';

describe('@heyomyui/animations', () => {
  it('exposes spring and preset definitions', () => {
    expect(springs.snappy.type).toBe('spring');
    expect(motionPresets.dialog.initial.opacity).toBe(0);
  });

  it('renders Fade and ScaleFade when show is true and hides when false', () => {
    const { rerender } = render(
      <Fade show>
        <span>Visible Fade</span>
      </Fade>,
    );
    expect(screen.getByText('Visible Fade')).toBeDefined();

    rerender(
      <ScaleFade show={false}>
        <span>Hidden ScaleFade</span>
      </ScaleFade>,
    );
    expect(screen.queryByText('Hidden ScaleFade')).toBeNull();
  });
});
