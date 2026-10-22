export type QuestionType =
  | 'true_false_not_given'
  | 'yes_no_not_given'
  | 'multiple_choice'
  | 'matching_headings'
  | 'fill_in_blank';

export interface ReadingQuestion {
  id: string;
  questionNumber: number;
  type: QuestionType;
  prompt: string;
  options?: string[]; // for multiple choice or matching headings
  correctAnswer: string;
  evidenceParagraph?: string; // e.g. "Paragraph B"
  evidenceSentence?: string; // Exact quote from passage
  explanation: string; // Pedagogical explanation of why this is correct
}

export interface ReadingParagraph {
  label: string; // e.g. "A", "B", "C"
  text: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Passage 1 (Easy)' | 'Passage 2 (Medium)' | 'Passage 3 (Hard)';
  recommendedTimeMinutes: number;
  wordCount: number;
  paragraphs: ReadingParagraph[];
  questionGroups: {
    instructions: string;
    type: QuestionType;
    questions: ReadingQuestion[];
  }[];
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
  }[];
}
