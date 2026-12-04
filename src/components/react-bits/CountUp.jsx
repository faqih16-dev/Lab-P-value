import { useEffect, useState } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'motion/react';

/** Gaya React Bits "CountUp": angka berjalan ke nilai baru. */
export default function CountUp({ to, from = 0, decimals = 0, duration = 0.8, className = '' }) {
  const reduce = useReducedMotion();
  const value = useMotionValue(from);

  const format = (v) =>
    v.toLocaleString('id-ID', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  const [text, setText] = useState(format(from));

  useEffect(() => {
    if (reduce) {
      setText(format(to));
      value.set(to);
      return;
    }
    const controls = animate(value, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setText(format(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, decimals, duration, reduce]);

  return <span className={`tabular-nums ${className}`}>{text}</span>;
}
