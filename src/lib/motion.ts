import type { Transition, Variants } from "motion/react";

export const APPLE_SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const APPLE_SPRING_SHEET: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 34,
  mass: 0.9,
};

export const APPLE_SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 180,
  damping: 26,
  mass: 1,
};

export const APPLE_EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const heroRevealVariants: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.72,
      delay,
      ease: APPLE_EASE_OUT,
    },
  }),
};

export const bentoItemVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...APPLE_SPRING_GENTLE,
      delay: Math.min(index * 0.055, 0.35),
    },
  }),
};

export const sheetBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24, ease: APPLE_EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: APPLE_EASE_OUT } },
};
