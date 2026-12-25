import { QuestionType, ReadingSubmissionHistoryItem } from '@/types/reading';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';

const READING_HISTORY_KEY = 'ielts_reading_history';
const REVIEWED_KEY = 'ielts_mistakes_reviewed';

export interface MistakeItem {
  key: string;
  passageId: string;
  passageTitle: string;
  questionNumber: number;
  type: QuestionType | null;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  evidenceSentence?: string;
  evidenceParagraph?: string;
  attemptedAt: string;
}

// passageId -> questionNumber -> question type, built once from the full passage bank
const QUESTION_TYPES: Record<string, Record<number, QuestionType>> = (() => {
  const out: Record<string, Record<number, QuestionType>> = {};
  DEFAULT_READING_PASSAGES.forEach((p) => {
    const byNumber: Record<number, QuestionType> = {};
    p.questionGroups.forEach((g) =>
      g.questions.forEach((q) => {
        byNumber[q.questionNumber] = q.type || g.type;
      })
    );
    out[p.id] = byNumber;
  });
  return out;
})();

const PASSAGE_TITLES: Record<string, string> = Object.fromEntries(
  DEFAULT_READING_PASSAGES.map((p) => [p.id, p.title])
);

const QUESTION_TYPE_NAMES: Record<QuestionType, string> = {
  true_false_not_given: 'Đúng / Sai / Không có thông tin',
  yes_no_not_given: 'Có / Không / Không có thông tin',
  multiple_choice: 'Trắc nghiệm',
  multiple_choice_multi: 'Trắc nghiệm (chọn hai)',
  matching_headings: 'Nối tiêu đề',
  matching_information: 'Nối thông tin',
  matching_features: 'Nối đặc điểm',
  fill_in_blank: 'Điền từ',
};

export const questionTypeName = (type: QuestionType | null): string =>
  (type && QUESTION_TYPE_NAMES[type]) || 'Khác';

const readHistory = (): ReadingSubmissionHistoryItem[] => {
  try {
    const raw = localStorage.getItem(READING_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

/** Wrong answers whose latest attempt is still wrong, newest first */
export const getMistakes = (): MistakeItem[] => {
  const history = [...readHistory()].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  const seen = new Set<string>();
  const mistakes: MistakeItem[] = [];

  history.forEach((entry) => {
    (entry.evaluationResult?.detailedAnswers || []).forEach((answer) => {
      const key = `${entry.passageId}:${answer.questionNumber}`;
      // History is newest first, so the first attempt we meet is the most recent one
      if (seen.has(key)) return;
      seen.add(key);
      if (answer.isCorrect) return;

      mistakes.push({
        key,
        passageId: entry.passageId,
        passageTitle: PASSAGE_TITLES[entry.passageId] || entry.passageTitle,
        questionNumber: answer.questionNumber,
        type: QUESTION_TYPES[entry.passageId]?.[answer.questionNumber] || null,
        prompt: answer.prompt,
        userAnswer: answer.userAnswer,
        correctAnswer: answer.correctAnswer,
        explanation: answer.explanation,
        evidenceSentence: answer.evidenceSentence,
        evidenceParagraph: answer.evidenceParagraph,
        attemptedAt: entry.timestamp,
      });
    });
  });

  return mistakes;
};

export const getReviewed = (): Set<string> => {
  try {
    const parsed = JSON.parse(localStorage.getItem(REVIEWED_KEY) || '[]');
    return new Set(Array.isArray(parsed) ? parsed.filter((k) => typeof k === 'string') : []);
  } catch {
    return new Set();
  }
};

const saveReviewed = (keys: Set<string>) => {
  try {
    localStorage.setItem(REVIEWED_KEY, JSON.stringify(Array.from(keys)));
  } catch {
    // Storage full or blocked: the notebook still works for this session
  }
};

export const markReviewed = (key: string) => {
  const keys = getReviewed();
  keys.add(key);
  saveReviewed(keys);
};

export const unmarkReviewed = (key: string) => {
  const keys = getReviewed();
  keys.delete(key);
  saveReviewed(keys);
};
