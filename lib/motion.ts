/** Shared motion values for components animated with the motion library. CSS uses the same curve (--ease-calm in globals.css). */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
