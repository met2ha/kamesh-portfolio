import { useEffect, useState } from 'react';
import useInView from '../hooks/useInView';
import { clamp } from '../lib/utils';

export default function CountUp({ end }) {
  const [ref, inView] = useInView();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const t = clamp((now - start) / 1200, 0, 1);
      setValue(Math.round(end * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, end]);

  return <b ref={ref} data-count={end} className={inView ? 'is-in' : undefined}>{value}</b>;
}
