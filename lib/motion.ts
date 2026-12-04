export const MOTION_DURATION = {
  instant: 0.12,
  fast: 0.2,
  base: 0.36,
  slow: 0.64,
  hero: 1.1,
} as const;

export const MOTION_EASING = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  inOut: [0.76, 0, 0.24, 1] as const,
};

export const MOTION_SPRING = {
  ui: { type: "spring" as const, stiffness: 320, damping: 30 },
  soft: { type: "spring" as const, stiffness: 180, damping: 24 },
  pop: { type: "spring" as const, stiffness: 420, damping: 22 },
};

export const MOTION_STAGGER = {
  base: 0.06,
  small: 0.03,
  digits: 0.08,
} as const;

export const TYPEWRITER_TIMING = {
  typeMs: 55,
  deleteMs: 28,
  holdMs: 1600,
  pauseMs: 350,
  startDelayMs: 400,
} as const;
