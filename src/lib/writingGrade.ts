import type { CriteriaScores, EssayFeedback, IELTSGradingResult, TaskType } from '@/types/ielts';
import { getWritingRubric } from '@/lib/writingRubric';

export type LlmWritingGrade = Omit<IELTSGradingResult, 'overall_band' | 'estimated_level' | 'word_count' | 'word_count_assessment' | 'criteria_scores' | 'essay_feedback'> & {
  criteria_scores: Record<keyof CriteriaScores, Omit<CriteriaScores[keyof CriteriaScores], 'band_descriptor_summary'>>;
  essay_feedback: EssayFeedback;
};

export function finalizeWritingGrade(
  result: LlmWritingGrade,
  task: TaskType,
  essayText: string,
  wordCount: number
): IELTSGradingResult {
  const rubric = getWritingRubric(task);
  const criteria = Object.keys(rubric) as (keyof CriteriaScores)[];
  const scores = {} as CriteriaScores;
  let total = 0;

  const isText = (value: unknown) => typeof value === 'string' && value.trim().length > 0;
  const isTextList = (value: unknown) => Array.isArray(value) && value.every(isText);
  const isExcerpt = (value: unknown) => typeof value === 'string' && value.trim() !== '' && essayText.includes(value);
  const invalidFeedback = () => new Error('AI returned incomplete feedback. Please try grading again.');

  if (!isText(result?.summary_critique)
    || !isText(result.band_8_rewrite)
    || !isText(result.rewrite_commentary)
    || !isTextList(result.key_strengths)
    || !isTextList(result.priority_improvements)
    || !Array.isArray(result.detailed_corrections)
    || (result.highlighted_elements !== undefined && !Array.isArray(result.highlighted_elements))) {
    throw invalidFeedback();
  }

  for (const key of criteria) {
    const criterion = result?.criteria_scores?.[key];
    const score = criterion?.score;
    if (typeof score !== 'number' || !Number.isInteger(score) || score < 0 || score > 9) {
      throw new Error(`AI returned an invalid band for ${key}. Please try grading again.`);
    }
    if (!isText(criterion.feedback) || !isTextList(criterion.bullet_points)) {
      throw invalidFeedback();
    }
    scores[key] = { ...criterion, band_descriptor_summary: rubric[key][score] };
    total += score;
  }

  // Practice estimate for this task only. Each of its four criteria has equal weight.
  const overallBand = Math.round(total / 2) / 2;
  const minimum = task === 'task2' ? 250 : 150;
  const wordCountAssessment = wordCount >= minimum
    ? `Met the ${minimum}-word minimum (${wordCount} words).`
    : `${wordCount} of ${minimum} words (${minimum - wordCount} below the minimum).`;

  return {
    ...result,
    criteria_scores: scores,
    highlighted_elements: result.highlighted_elements?.filter((item) =>
      isExcerpt(item?.phrase) && isText(item.tag) && isText(item.comment)
    ),
    detailed_corrections: result.detailed_corrections.filter((item) =>
      isExcerpt(item?.original_text) && isText(item.corrected_text) && isText(item.explanation)
    ),
    overall_band: overallBand,
    estimated_level: `Band ${overallBand.toFixed(1)} · Writing task estimate`,
    word_count: wordCount,
    word_count_assessment: wordCountAssessment,
  };
}
