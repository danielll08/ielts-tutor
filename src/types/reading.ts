export type QuestionType =
  | 'true_false_not_given'
  | 'yes_no_not_given'
  | 'multiple_choice'
  | 'multiple_choice_multi'
  | 'matching_headings'
  | 'matching_information'
  | 'matching_features'
  | 'fill_in_blank';

export interface ParaphrasePair {
  passageText: string;
  questionText: string;
}

export interface LinearThinkingStep {
  analyzePredict?: string;
  locateSentence?: string;
  coreIdeaConnection?: string;
  paraphrasePairs?: ParaphrasePair[];
  distractorAnalysis?: string;
}

export interface ReadingQuestion {
  id: string;
  questionNumber: number;
  type: QuestionType;
  prompt: string;
  options?: string[]; // for multiple choice
  optionsPoolKey?: string; // for matching headings / features
  correctAnswer: string;
  acceptableAnswers?: string[]; // for fill_in_blank variations
  evidenceParagraph?: string; // e.g. "Paragraph B"
  evidenceSentence?: string; // Exact quote from passage
  explanation: string; // Pedagogical explanation
  linearThinking?: LinearThinkingStep;
}

export interface ReadingParagraph {
  label: string; // e.g. "A", "B", "C"
  text: string;
}

export interface OptionsPoolItem {
  key: string;
  label: string;
}

export interface QuestionGroup {
  instructions: string;
  type: QuestionType;
  groupTitle?: string;
  note?: string;
  optionsPool?: OptionsPoolItem[]; // for matching headings or matching features
  summaryHeading?: string; // for fill_in_blank summary title
  summaryTemplate?: string; // for fill_in_blank with placeholders like [BLANK_12]
  questions: ReadingQuestion[];
}

export interface ReadingVocabItem {
  term: string;
  partOfSpeech: string;
  phonetic: string;
  definition: string;
  contextSentence: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  subtitle?: string;
  topic: string;
  difficulty: 'Passage 1 (Easy)' | 'Passage 2 (Medium)' | 'Passage 3 (Hard)';
  recommendedTimeMinutes: number;
  wordCount: number;
  takesCount?: number;
  imageUrl?: string;
  imageAlt?: string;
  isFeatured?: boolean;
  paragraphs: ReadingParagraph[];
  questionGroups: QuestionGroup[];
  vocabularyList?: ReadingVocabItem[];
}

export interface ReadingEvaluationResult {
  totalQuestions: number;
  correctAnswers: number;
  bandScore: number;
  percentage: number;
  detailedAnswers: {
    questionNumber: number;
    prompt: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    evidenceParagraph?: string;
    evidenceSentence?: string;
    explanation: string;
    linearThinking?: LinearThinkingStep;
  }[];
}

export interface ReadingSubmissionHistoryItem {
  id: string;
  timestamp: string;
  passageId: string;
  passageTitle: string;
  passageSubtitle?: string;
  difficulty: string;
  topic: string;
  timeSpentSeconds: number;
  isTimed: boolean;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  bandScore: number;
  evaluationResult: ReadingEvaluationResult;
}

export interface SavedVocabWord {
  id: string;
  term: string;
  partOfSpeech?: string;
  phonetic?: string;
  definition?: string;
  contextSentence?: string;
  passageTitle?: string;
  passageId?: string;
  savedAt: string;
}

export interface QuestionTypeDiagnostic {
  type: QuestionType;
  typeName: string;
  total: number;
  correct: number;
  percentage: number;
  questionNumbers: number[];
}

