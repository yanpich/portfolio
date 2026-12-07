/**
 * Reusable Framer Motion variants, spring physics, and scroll triggers
 * derived from the extracted https://nelkuadjo.vercel.app/ motion system.
 */

export const EXPO_OUT = [0.16, 1, 0.3, 1];
export const BACK_OUT_TECH = [0.34, 1.56, 0.64, 1];
export const LOADER_EXIT = [0.83, 0, 0.17, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
};

export const SPRING_TILT = {
  type: "spring",
  stiffness: 240,
  damping: 24,
  mass: 0.6,
};

export const SPRING_NAV_PILL = {
  type: "spring",
  stiffness: 380,
  damping: 32,
};

export const SPRING_LANYARD = {
  type: "spring",
  stiffness: 180,
  damping: 18,
  mass: 0.85,
};

export const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.96,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.46,
      delay,
      ease: EXPO_OUT,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: (stagger = 0.1) => ({
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.05,
    },
  }),
};

export const textReveal = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(6px)",
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      delay,
      ease: EXPO_OUT,
    },
  }),
};

export const cardHover = {
  rest: {
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: EXPO_OUT },
  },
  hover: {
    y: -5,
    scale: 1.015,
    transition: { duration: 0.25, ease: EXPO_OUT },
  },
};

export const eduCardReveal = {
  hidden: {
    opacity: 0,
    y: 34,
    rotateX: -16,
    scale: 0.94,
  },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      delay: index * 0.14,
      ease: EXPO_OUT,
    },
  }),
};

export const workCardSlide = {
  hidden: (index = 0) => ({
    opacity: 0,
    x: index % 2 === 0 ? -36 : 36,
    rotateY: index % 2 === 0 ? 9 : -9,
  }),
  visible: (index = 0) => ({
    opacity: 1,
    x: 0,
    rotateY: 0,
    transition: {
      duration: 0.46,
      delay: index * 0.12,
      ease: EXPO_OUT,
    },
  }),
};

export const statCardReveal = {
  hidden: {
    opacity: 0.08,
    y: 22,
    scale: 1.07,
    clipPath: "inset(0 0 100% 0 round 20px)",
  },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    clipPath: "inset(0 0 0% 0 round 20px)",
    transition: {
      duration: 0.52,
      delay: Math.abs(index - 1.5) * 0.1,
      ease: EXPO_OUT,
    },
  }),
};

export const projectCardReveal = {
  hidden: (index = 0) => {
    const colOffset = (index % 3) - 1;
    return {
      opacity: 0,
      y: 40,
      rotateX: 12,
      rotateY: -colOffset * 10,
      scale: 0.92,
    };
  },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    transition: {
      duration: 0.42,
      delay: (index % 3) * 0.1 + Math.floor(index / 3) * 0.12,
      ease: EXPO_OUT,
    },
  }),
};

export const techWaveItem = {
  hidden: {
    opacity: 0.06,
    y: 24,
    rotateX: 24,
    scale: 0.78,
  },
  visible: (index = 0) => {
    const col = index % 6;
    const row = Math.floor(index / 6);
    const diagDelay = ((row + col) / 7) * 0.42;
    return {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: 0.38,
        delay: diagDelay,
        ease: BACK_OUT_TECH,
      },
    };
  },
};

export const buttonMotionProps = {
  whileHover: { y: -2, scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.28, ease: EXPO_OUT },
};

export const modalBackdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

export const modalPanel = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease: EXPO_OUT },
  },
  exit: {
    opacity: 0,
    y: 16,
    scale: 0.97,
    transition: { duration: 0.2, ease: EXPO_OUT },
  },
};
