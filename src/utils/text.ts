const HAN = /[㐀-鿿]/;

export function hanChars(s: string): string[] {
  return [...s].filter((c) => HAN.test(c));
}

/** Number of shared characters (multiset-insensitive). */
export function sharedCharCount(a: string, b: string): number {
  const set = new Set(hanChars(a));
  return new Set(hanChars(b).filter((c) => set.has(c))).size;
}

/** Normalise a Thai gloss for equivalence checks. */
export function normalizeThai(s: string): string {
  return s.replace(/\(.*?\)|（.*?）/g, '').replace(/[\s,;.、…]/g, '').replace(/ๆ/g, '').trim();
}

/** Thai has no spaces between words, so compare by character bigram overlap (Dice coefficient). */
export function thaiSimilarity(a: string, b: string): number {
  const x = normalizeThai(a);
  const y = normalizeThai(b);
  if (!x || !y) return 0;
  if (x === y) return 1;
  const grams = (s: string) => {
    const m = new Map<string, number>();
    for (let i = 0; i < s.length - 1; i++) m.set(s.slice(i, i + 2), (m.get(s.slice(i, i + 2)) ?? 0) + 1);
    return m;
  };
  const gx = grams(x);
  const gy = grams(y);
  let inter = 0;
  for (const [g, c] of gx) inter += Math.min(c, gy.get(g) ?? 0);
  const total = Math.max(1, x.length - 1 + (y.length - 1));
  return (2 * inter) / total;
}
