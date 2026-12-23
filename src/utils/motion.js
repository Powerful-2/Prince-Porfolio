export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const SPRING_TACTILE = {
  type: "spring",
  stiffness: 260,
  damping: 24,
  mass: 0.8
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08
    }
  }
};

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EDITORIAL_EASE
    }
  }
};
