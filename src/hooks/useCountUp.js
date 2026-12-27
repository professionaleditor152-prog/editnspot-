import { useEffect, useState } from 'react';

export default function useCountUp(target, active, duration = 1600) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const end = Number(target) || 0;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setCount(end);
      return undefined;
    }

    if (!active) return undefined;

    let rafId = 0;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(end * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, active, duration]);

  return count;
}
