function Button({ children, onClick, disabled, variant = 'solid' }) {
  const styles =
    variant === 'solid'
      ? 'bg-ink text-white hover:bg-ink/90'
      : 'border border-ink/20 text-ink hover:bg-ink/5';
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${styles}`}
    >
      {children}
    </button>
  );
}

export default function ControlPanel({ onFlip, onReset, rigged, onToggleRigged, isFull, total }) {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <Button onClick={() => onFlip(1)} disabled={isFull}>
          Lempar 1x
        </Button>
        <Button onClick={() => onFlip(10)} disabled={isFull}>
          Lempar 10x
        </Button>
      </div>
      <Button variant="outline" onClick={onReset} disabled={total === 0}>
        Mulai dari awal
      </Button>

      <button
        type="button"
        role="switch"
        aria-checked={rigged}
        onClick={onToggleRigged}
        className="flex items-center justify-between rounded-xl border border-ink/10 px-4 py-3 text-left text-sm"
      >
        <span>
          Pakai koin curang
          <span className="block text-xs text-ink/60">Kepala muncul 80% dari waktu</span>
        </span>
        <span
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
            rigged ? 'bg-signal' : 'bg-ink/20'
          }`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
              rigged ? 'left-[22px]' : 'left-0.5'
            }`}
          />
        </span>
      </button>

      {isFull && (
        <p className="text-sm text-ink/60">Sudah 100 lemparan. Mulai dari awal untuk mencoba lagi.</p>
      )}
    </div>
  );
}
