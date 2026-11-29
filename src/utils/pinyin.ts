const TONED: Record<string, [string, number]> = {};
const MARKS: Record<string, string> = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
for (const [base, marks] of Object.entries(MARKS)) {
  [...marks].forEach((c, i) => (TONED[c] = [base, i + 1]));
}
TONED['ń'] = ['n', 2];
TONED['ň'] = ['n', 3];
TONED['ǹ'] = ['n', 4];

export function stripTones(p: string): string {
  return [...p.normalize('NFC').toLowerCase()].map((c) => (TONED[c] ? TONED[c][0] : c)).join('');
}

/** Tone-less, separator-less comparison key. */
export function pinyinBaseKey(p: string): string {
  return stripTones(p).replace(/[^a-zü]/g, '');
}

/** Toned key ignoring spaces/apostrophes/case. */
export function pinyinToneKey(p: string): string {
  return p.normalize('NFC').toLowerCase().replace(/[\s'’·\-()（）]/g, '');
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

/** 0..1 similarity of two pinyin strings (tone-insensitive). */
export function pinyinSimilarity(a: string, b: string): number {
  const x = pinyinBaseKey(a);
  const y = pinyinBaseKey(b);
  if (!x || !y) return 0;
  return 1 - levenshtein(x, y) / Math.max(x.length, y.length);
}
