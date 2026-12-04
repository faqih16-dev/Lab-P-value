/**
 * Peluang binomial untuk koin adil (p = 0.5).
 * Mengembalikan array pmf[k] = peluang tepat k kepala dari n lemparan.
 */
export function binomialPmf(n) {
  const pmf = [];
  let combos = 1; // C(n, 0)
  const base = Math.pow(0.5, n);
  for (let k = 0; k <= n; k++) {
    pmf.push(combos * base);
    combos = (combos * (n - k)) / (k + 1);
  }
  return pmf;
}

/** Sisi mana yang lebih banyak muncul? true = kepala. */
const headsLead = (heads, n) => heads >= n - heads;

/** Apakah k kepala termasuk hasil yang "sama ekstrem atau lebih" dari hasil kita? */
export function isInTail(k, heads, n) {
  return headsLead(heads, n) ? k >= heads : k <= heads;
}

/**
 * p-value satu sisi: peluang melihat hasil sama ekstrem atau lebih,
 * seandainya koin benar-benar adil.
 */
export function pValue(heads, n) {
  if (n === 0) return null;
  return binomialPmf(n).reduce((sum, v, k) => (isInTail(k, heads, n) ? sum + v : sum), 0);
}

export const ALPHA = 0.05;
