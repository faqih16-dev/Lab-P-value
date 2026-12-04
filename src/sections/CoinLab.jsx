import Coin from '../components/lab/Coin.jsx';
import ControlPanel from '../components/lab/ControlPanel.jsx';
import PValueMeter from '../components/lab/PValueMeter.jsx';
import DistributionChart from '../components/lab/DistributionChart.jsx';
import { useCoinFlips } from '../hooks/useCoinFlips.js';
import { pValue } from '../lib/stats.js';

export default function CoinLab() {
  const { total, heads, tails, last, rigged, isFull, flip, reset, toggleRigged } = useCoinFlips();
  const p = pValue(heads, total);

  return (
    <section aria-labelledby="lab-title" className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <h2 id="lab-title" className="sr-only">
        Lab lempar koin
      </h2>

      <div className="flex flex-col items-center gap-6 rounded-3xl border border-ink/10 bg-white p-6">
        <Coin last={last} flipCount={total} />
        <p className="text-center text-sm text-ink/70">
          {total === 0
            ? 'Belum ada lemparan'
            : `Kepala ${heads}, angka ${tails} dari ${total} lemparan`}
        </p>
        <ControlPanel
          onFlip={flip}
          onReset={reset}
          rigged={rigged}
          onToggleRigged={toggleRigged}
          isFull={isFull}
          total={total}
        />
      </div>

      <div className="flex flex-col gap-6">
        <PValueMeter pValue={p} total={total} />
        <DistributionChart total={total} heads={heads} />
      </div>
    </section>
  );
}
