import { motion } from 'motion/react';
import CountUp from '../react-bits/CountUp.jsx';
import ShinyText from '../react-bits/ShinyText.jsx';
import { ALPHA } from '../../lib/stats.js';

export default function PValueMeter({ pValue, total }) {
  if (total === 0 || pValue === null) {
    return (
      <div className="rounded-3xl border border-dashed border-ink/20 bg-white/60 p-8">
        <p className="font-display text-2xl font-semibold">Lempar koin untuk mulai.</p>
        <p className="mt-2 max-w-md text-ink/70">
          Kita anggap koinnya adil, lalu lihat seberapa jarang hasilmu muncul.
        </p>
      </div>
    );
  }

  const surprising = pValue < ALPHA;

  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-8">
      <p className="text-sm text-ink/60">p-value</p>
      <div className="mt-1 font-display text-6xl font-bold">
        <CountUp to={pValue} decimals={3} />
      </div>

      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-ink/10">
        <motion.div
          className={`h-full rounded-full ${surprising ? 'bg-signal' : 'bg-calm'}`}
          animate={{ width: `${Math.min(pValue, 1) * 100}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
      <div className="relative mt-1 h-4 text-xs text-ink/60">
        <span className="absolute -translate-x-1/2" style={{ left: `${ALPHA * 100}%` }}>
          0,05
        </span>
      </div>

      <p className="mt-4 max-w-lg text-lg">
        {surprising ? (
          <>
            <ShinyText text="Hasil ini jarang terjadi" /> kalau koinnya adil. Wajar mulai curiga.
          </>
        ) : (
          'Hasil ini wajar untuk koin adil. Belum ada alasan untuk curiga.'
        )}
      </p>
    </div>
  );
}
