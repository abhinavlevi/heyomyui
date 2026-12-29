export const durations = {
  instant: 0.075,
  fast: 0.15,
  normal: 0.22,
  slow: 0.32,
} as const;

export const easings = {
  standard: [0.2, 0, 0, 1] as const,
  decelerate: [0, 0, 0.2, 1] as const,
  accelerate: [0.4, 0, 1, 1] as const,
  springOut: [0.22, 1, 0.36, 1] as const,
};

export const springs = {
  snappy: { type: 'spring' as const, stiffness: 460, damping: 32, mass: 0.8 },
  gentle: { type: 'spring' as const, stiffness: 300, damping: 28, mass: 1 },
  bouncy: { type: 'spring' as const, stiffness: 400, damping: 22, mass: 0.9 },
  stiff: { type: 'spring' as const, stiffness: 550, damping: 38, mass: 0.7 },
};

export const motionPresets = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: durations.fast, ease: easings.standard },
  },
  scaleFade: {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.96 },
    transition: { duration: durations.fast, ease: easings.springOut },
  },
  slideUp: {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 6 },
    transition: { duration: durations.normal, ease: easings.springOut },
  },
  slideDown: {
    initial: { opacity: 0, y: -8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6 },
    transition: { duration: durations.normal, ease: easings.springOut },
  },
  popover: {
    initial: { opacity: 0, scale: 0.97, y: -4 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.97, y: -4 },
    transition: { duration: durations.fast, ease: easings.springOut },
  },
  dialog: {
    initial: { opacity: 0, scale: 0.96, y: 6 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.97, y: 4 },
    transition: { duration: durations.normal, ease: easings.springOut },
  },
} as const;
