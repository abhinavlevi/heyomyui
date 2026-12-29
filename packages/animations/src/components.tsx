'use client';

import { usePrefersReducedMotion } from '@heyomyui/hooks';
import { AnimatePresence, MotionConfig, motion, type HTMLMotionProps } from 'motion/react';
import { type ReactNode } from 'react';
import { motionPresets } from './presets';

export interface HeyomyMotionConfigProps {
  children: ReactNode;
  reducedMotion?: 'user' | 'always' | 'never';
}

export function HeyomyMotionConfig({ children, reducedMotion = 'user' }: HeyomyMotionConfigProps) {
  return <MotionConfig reducedMotion={reducedMotion}>{children}</MotionConfig>;
}

export interface AnimatedPresenceProps extends HTMLMotionProps<'div'> {
  show?: boolean;
  children: ReactNode;
}

export function Fade({ show = true, children, ...props }: AnimatedPresenceProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {show ? (
        <motion.div
          initial={prefersReducedMotion ? false : motionPresets.fade.initial}
          animate={motionPresets.fade.animate}
          exit={prefersReducedMotion ? { opacity: 0 } : motionPresets.fade.exit}
          transition={prefersReducedMotion ? { duration: 0.01 } : motionPresets.fade.transition}
          {...props}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function ScaleFade({ show = true, children, ...props }: AnimatedPresenceProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {show ? (
        <motion.div
          initial={prefersReducedMotion ? false : motionPresets.scaleFade.initial}
          animate={motionPresets.scaleFade.animate}
          exit={prefersReducedMotion ? { opacity: 0 } : motionPresets.scaleFade.exit}
          transition={
            prefersReducedMotion ? { duration: 0.01 } : motionPresets.scaleFade.transition
          }
          {...props}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function Collapse({ show = true, children, ...props }: AnimatedPresenceProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {show ? (
        <motion.div
          style={{ overflow: 'hidden', ...props.style }}
          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={
            prefersReducedMotion ? { duration: 0.01 } : { duration: 0.2, ease: [0.2, 0, 0, 1] }
          }
          {...props}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
