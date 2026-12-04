import Hero from './sections/Hero.jsx';
import CoinLab from './sections/CoinLab.jsx';
import Misconceptions from './sections/Misconceptions.jsx';

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <main className="mx-auto max-w-5xl space-y-20 px-6 pb-24">
        <CoinLab />
        <Misconceptions />
      </main>
      <footer className="border-t border-ink/10 py-8 text-center text-sm text-ink/60">
        Demo belajar p-value. Hasil lemparan dibuat acak di browsermu.
      </footer>
    </div>
  );
}
