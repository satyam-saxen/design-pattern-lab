import type { Transition } from "framer-motion";

// Publisher: idle breathing + event pulse
export const publisherIdle = {
  animate: { scale: [1, 1.04, 1], boxShadow: ["0 0 18px #6366f1aa", "0 0 36px #6366f1ff", "0 0 18px #6366f1aa"] },
  transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" } as Transition,
};

export const publisherPulse = {
  animate: { scale: [1, 1.3, 1], boxShadow: ["0 0 24px #6366f1", "0 0 60px #a855f7", "0 0 24px #6366f1"] },
  transition: { duration: 0.55, ease: "easeInOut" } as Transition,
};

// Signal particle
export const signalDot = {
  initial: { opacity: 0, scale: 0.4 },
  animate: { opacity: [0, 1, 1, 0], scale: [0.4, 1.2, 1, 0.4] },
  transition: { duration: 0.55, ease: "easeInOut" } as Transition,
};

// Subscriber: staggered bounce + color flash
export const subscriberReact = (index: number) => ({
  animate: {
    scale: [1, 1.22, 0.95, 1],
    boxShadow: ["0 0 0px #a855f7", "0 0 28px #a855f7", "0 0 12px #6366f1", "0 0 0px transparent"],
  },
  transition: { duration: 0.55, delay: index * 0.08, ease: "easeInOut" } as Transition,
});
