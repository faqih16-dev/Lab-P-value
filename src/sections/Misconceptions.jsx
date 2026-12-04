import SpotlightCard from '../components/react-bits/SpotlightCard.jsx';

const items = [
  {
    title: 'Bukan peluang temanmu benar',
    body: 'p-value 0,01 tidak berarti ada 1% peluang koinnya adil. Ia hanya mengukur seberapa mengejutkan datamu, dengan asumsi koinnya memang adil.',
  },
  {
    title: 'Bukan ukuran seberapa besar efeknya',
    body: 'Koin yang miring sedikit pun bisa menghasilkan p-value kecil kalau kamu melempar cukup banyak. Kecil berarti meyakinkan, belum tentu penting.',
  },
  {
    title: '0,05 itu kesepakatan, bukan hukum alam',
    body: 'Batas 0,05 dipakai karena kebiasaan para ilmuwan. Hasil dengan p-value 0,049 dan 0,051 sebenarnya hampir sama kuatnya.',
  },
];

export default function Misconceptions() {
  return (
    <section aria-labelledby="salah-kaprah">
      <h2 id="salah-kaprah" className="font-display text-3xl font-bold">
        Tiga hal yang sering disalahpahami
      </h2>
      <p className="mt-2 max-w-xl text-ink/70">
        Anggap p-value seperti alarm asap: bunyinya keras belum tentu apinya besar, kadang cuma roti
        gosong.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <SpotlightCard key={item.title} className="p-6">
            <h3 className="font-display text-lg font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{item.body}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
