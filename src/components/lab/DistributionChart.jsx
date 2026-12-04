import { useMemo } from 'react';
import { binomialPmf, isInTail } from '../../lib/stats.js';

export default function DistributionChart({ total, heads }) {
  const pmf = useMemo(() => (total > 0 ? binomialPmf(total) : []), [total]);
  if (total === 0) return null;

  const max = Math.max(...pmf);

  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-8">
      <h3 className="font-display text-xl font-semibold">Kalau koinnya adil, hasil mana yang sering muncul?</h3>
      <p className="mt-1 text-sm text-ink/60">
        Tiap batang adalah satu jumlah kepala. Batang merah: hasil yang sama ekstrem atau lebih dari hasilmu.
      </p>

      <div
        className="mt-6 flex h-40 items-end gap-px"
        role="img"
        aria-label={`Sebaran peluang jumlah kepala dari ${total} lemparan. Hasilmu: ${heads} kepala.`}
      >
        {pmf.map((v, k) => (
          <div
            key={k}
            className={`flex-1 rounded-t-sm transition-[height,background-color] duration-300 ${
              isInTail(k, heads, total) ? 'bg-signal' : 'bg-ink/20'
            }`}
            style={{ height: `${Math.max((v / max) * 100, 2)}%` }}
          />
        ))}
      </div>

      <div className="mt-1 flex h-2 gap-px" aria-hidden="true">
        {pmf.map((_, k) => (
          <div key={k} className={`flex-1 rounded-b-sm ${k === heads ? 'bg-ink' : ''}`} />
        ))}
      </div>

      <div className="mt-2 flex justify-between text-xs text-ink/60">
        <span>0 kepala</span>
        <span>Garis hitam: hasilmu ({heads})</span>
        <span>{total} kepala</span>
      </div>
    </div>
  );
}
