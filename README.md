# Lab P-Value

Demo interaktif p-value dengan lemparan koin. React + Vite + Tailwind CSS + motion.

## Menjalankan

```bash
npm install
npm run dev
```

## Struktur folder

```
p-value-lab/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── lib/
    │   └── stats.js               # hitung binomial & p-value
    ├── hooks/
    │   └── useCoinFlips.js        # state lemparan koin
    ├── sections/
    │   ├── Hero.jsx
    │   ├── CoinLab.jsx
    │   └── Misconceptions.jsx
    └── components/
        ├── lab/
        │   ├── Coin.jsx
        │   ├── ControlPanel.jsx
        │   ├── PValueMeter.jsx
        │   └── DistributionChart.jsx
        └── react-bits/            # animasi gaya React Bits
            ├── BlurText.jsx
            ├── CountUp.jsx
            ├── ShinyText.jsx
            └── SpotlightCard.jsx
```

## Catatan React Bits

Folder `components/react-bits/` berisi versi ringkas yang meniru gaya komponen React Bits
(BlurText, CountUp, ShinyText, SpotlightCard). Kalau mau versi resmi, salin dari reactbits.dev
dan ganti file dengan nama yang sama; props-nya sengaja dibuat mirip.
