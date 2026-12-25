import type { ReadingEvaluationResult } from '@/types/reading';

// Project a passage score onto the Academic Reading scale (40 questions).
// Individual passages vary in difficulty, so this is a practice estimate.
const academicBandThresholds = [
  [39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5],
  [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5],
  [6, 3], [4, 2.5],
];

export function ReadingResultScore({
  result,
  locale,
}: {
  result: ReadingEvaluationResult;
  locale: 'vi' | 'en';
}) {
  const projectedScore = Math.round(40 * result.correctAnswers / Math.max(1, result.totalQuestions));
  const band = academicBandThresholds.find(([minimum]) => projectedScore >= minimum)?.[1]
    ?? (projectedScore > 0 ? 2 : 0);
  const labels = locale === 'vi'
    ? { correct: 'Số câu đúng', band: 'Band Reading ước tính' }
    : { correct: 'Correct answers', band: 'Estimated Reading band' };

  return (
    <div className="reading-result-scores">
      <div>
        <span>{labels.correct}</span>
        <strong>{result.correctAnswers}<small> / {result.totalQuestions}</small></strong>
      </div>
      <div>
        <span>{labels.band}</span>
        <strong>{band.toFixed(1)}</strong>
      </div>
    </div>
  );
}
