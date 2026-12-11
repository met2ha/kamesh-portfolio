export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = window.matchMedia('(hover: none)').matches;

// Shared scroll velocity (written by Nav, read by the hero ticker).
export const scrollState = { velocity: 0 };

// One requestAnimationFrame loop shared by every animation.
const tasks = new Set();
const loop = (time) => {
  tasks.forEach((fn) => fn(time));
  requestAnimationFrame(loop);
};
requestAnimationFrame(loop);

export const onFrame = (fn) => {
  tasks.add(fn);
  return () => tasks.delete(fn);
};
