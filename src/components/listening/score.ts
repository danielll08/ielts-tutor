import type { ListeningQuestion } from '@/types/listening';

export function normalizeAnswer(value: string): string {
  return value
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑‒–—]/g, '-')
    .replace(/(\d),(?=\d{3}(?:\D|$))/g, '$1')
    .replace(/\s+/g, ' ');
}

export function isCorrect(question: ListeningQuestion, answer: string | undefined): boolean {
  const normalized = normalizeAnswer(answer ?? '');
  return Boolean(normalized && question.answers.some((accepted) => normalizeAnswer(accepted) === normalized));
}

// IDP publishes an approximate IELTS Listening conversion through band 4.
// https://ielts.idp.com/vietnam/results/scores/listening/en-gb/
const bandThresholds = [
  [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5],
  [23, 6], [18, 5.5], [16, 5], [13, 4.5], [11, 4],
];

export function estimateBand(correct: number): string {
  const band = bandThresholds.find(([minimum]) => correct >= minimum)?.[1];
  return band === undefined ? 'Below 4.0' : band.toFixed(1);
}
