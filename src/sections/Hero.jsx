import BlurText from '../components/react-bits/BlurText.jsx';

export default function Hero() {
  return (
    <header className="mx-auto max-w-5xl px-6 pb-12 pt-20">
      <BlurText
        as="h1"
        text="Seberapa aneh hasil lemparan koinmu?"
        className="max-w-3xl font-display text-4xl font-bold leading-[1.05] sm:text-6xl"
      />
      <p className="mt-6 max-w-xl text-lg text-ink/70">
        P-value menjawab satu pertanyaan: kalau koinnya benar-benar adil, seberapa sering hasil
        seperti ini muncul hanya karena kebetulan? Lempar koinnya dan lihat sendiri.
      </p>
    </header>
  );
}
