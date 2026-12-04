import { useCallback, useState } from 'react';

export const MAX_FLIPS = 100;

export function useCoinFlips() {
  const [flips, setFlips] = useState([]);
  const [rigged, setRigged] = useState(false);
  const chanceOfHeads = rigged ? 0.8 : 0.5;

  const flip = useCallback(
    (times = 1) => {
      setFlips((prev) => {
        const next = [...prev];
        for (let i = 0; i < times && next.length < MAX_FLIPS; i++) {
          next.push(Math.random() < chanceOfHeads ? 'H' : 'T');
        }
        return next;
      });
    },
    [chanceOfHeads]
  );

  const reset = useCallback(() => setFlips([]), []);

  const toggleRigged = useCallback(() => {
    setRigged((r) => !r);
    setFlips([]);
  }, []);

  const total = flips.length;
  const heads = flips.filter((f) => f === 'H').length;

  return {
    total,
    heads,
    tails: total - heads,
    last: flips[total - 1] ?? null,
    rigged,
    isFull: total >= MAX_FLIPS,
    flip,
    reset,
    toggleRigged,
  };
}
