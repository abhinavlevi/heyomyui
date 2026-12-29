import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export type KbdProps = HTMLAttributes<HTMLElement>;

export const Kbd = forwardRef<HTMLElement, KbdProps>(({ className, ...props }, ref) => (
  <kbd ref={ref} className={cx('hy-kbd', className)} {...props} />
));
Kbd.displayName = 'Kbd';
