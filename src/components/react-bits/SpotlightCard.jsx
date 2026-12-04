import { useRef } from 'react';

/** Gaya React Bits "SpotlightCard": cahaya mengikuti kursor. */
export default function SpotlightCard({
  children,
  className = '',
  spotlight = 'rgba(201, 162, 39, 0.2)',
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--x', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`group relative overflow-hidden rounded-2xl border border-ink/10 bg-white ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), ${spotlight}, transparent 70%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
