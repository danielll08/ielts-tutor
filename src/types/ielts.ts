export type TaskType = 'task1_academic' | 'task1_general' | 'task2';

export interface CriterionScore {
  score: number; // 0.0 - 9.0
  band_descriptor_summary: string;
  feedback: string;
  bullet_points: string[];
}

export interface DetailedCorrection {
  id: string;
  original_text: string;
  corrected_text: string;
  explanation: string;
  type: 'grammar' | 'vocabulary' | 'cohesion' | 'punctuation' | 'style';
  severity: 'minor' | 'moderate' | 'major';
}

export interface HighlightItem {
  id: string;
  phrase: string;
  type: 'score_booster' | 'major_error' | 'minor_error';
  tag: string; // e.g. "C1/C2 Lexical Resource", "Complex Syntax", "Tense Inconsistency", "Preposition Error"
  comment: string;
  suggested_replacement?: string;
}

export interface CriteriaScores {
  task_achievement_or_response: CriterionScore;
  coherence_and_cohesion: CriterionScore;
  lexical_resource: CriterionScore;
  grammatical_range_and_accuracy: CriterionScore;
}

export interface EssayFeedbackError {
  wrong: string;
  correction: string;
  reason: string;
}

export interface SuggestedVocabulary {
  original: string;
  better: string;
  example: string;
}

export interface EssayFeedback {
  score: number;
  errors: EssayFeedbackError[];
  suggested_vocab: SuggestedVocabulary[];
  overall_feedback: string;
}

export interface IELTSGradingResult {
  overall_band: number;
  criteria_scores: CriteriaScores;
  word_count: number;
  word_count_assessment: string;
  estimated_level: string; // e.g. "Band 6.5 - Competent User (B2/C1)"
  summary_critique: string;
  key_strengths: string[];
  priority_improvements: string[];
  detailed_corrections: DetailedCorrection[];
  highlighted_elements?: HighlightItem[]; // Green for score boosters, Red/Amber for errors
  band_8_rewrite: string;
  rewrite_commentary: string;
  examiner_thinking?: string;
  model_used?: string;
  essay_feedback?: EssayFeedback;
}

export interface ChartDataset {
  label: string;
  color: string;
  data: { label: string; value: number }[];
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'pie' | 'table' | 'process';
  xAxisTitle?: string;
  yAxisTitle?: string;
  unit?: string;
  /** Suffix appended to axis ticks and hover values. Defaults to '%' when unit contains '%', otherwise ''. */
  valueSuffix?: string;
  /** Optional fixed axis maximum. When omitted, a "nice" maximum is calculated from the data. */
  yMax?: number;
  categories?: string[];
  series?: ChartDataset[];
  pieData?: { label: string; value: number; color: string }[];
  /** Two or more pies shown side by side (e.g. the same breakdown in different years). */
  pieCharts?: { title: string; data: { label: string; value: number; color: string }[] }[];
  table?: {
    columns: string[];
    rows: { label: string; values: (string | number)[] }[];
  };
  processSteps?: { stepNumber: number; title: string; description: string }[];
}

export interface IELTSTopic {
  id: string;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
  category: string;
  type: TaskType;
  prompt: string;
  chart_type?: string;
  data_description?: string;
  chart_config?: ChartConfig;
  min_words: number;
  time_limit_minutes: number;
  sample_outline?: string[];
  suggested_vocabulary?: {
    term: string;
    definition: string;
    example: string;
  }[];
}

export interface SubmissionHistoryItem {
  id: string;
  timestamp: string;
  topicTitle: string;
  taskType: TaskType;
  prompt: string;
  essay: string;
  result: IELTSGradingResult;
}
