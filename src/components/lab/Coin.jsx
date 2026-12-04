import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

function Face({ label, back = false }) {
  return (
    <div
      className="absolute inset-0 grid place-items-center rounded-full border-4 border-[#8F7116]/40 shadow-inner [backface-visibility:hidden] bg-[radial-gradient(circle_at_30%_30%,#F3DF8A,#C9A227_60%,#8F7116)]"
      style={back ? { transform: 'rotateY(180deg)' } : undefined}
    >
      <span className="font-display text-5xl font-bold text-ink/70">{label}</span>
    </div>
  );
}

export default function Coin({ last, flipCount }) {
  const reduce = useReducedMotion();
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (flipCount === 0) {
      setRotation(0);
      return;
    }
    setRotation((prev) => Math.ceil(prev / 360) * 360 + 720 + (last === 'T' ? 180 : 0));
  }, [flipCount, last]);

  return (
    <div className="[perspective:900px]">
      <motion.div
        className="relative h-36 w-36 [transform-style:preserve-3d]"
        animate={{ rotateY: rotation }}
        transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Face label="K" />
        <Face label="A" back />
      </motion.div>
      <p className="sr-only" aria-live="polite">
        {last ? `Hasil terakhir: ${last === 'H' ? 'kepala' : 'angka'}` : ''}
      </p>
    </div>
  );
}
