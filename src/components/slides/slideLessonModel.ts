import {
  QuestionGroup,
  QuestionType,
  ReadingPassage,
  ReadingQuestion,
  ReadingVocabItem,
} from '@/types/reading';

export type LessonSlideSection = 'opening' | 'reading' | 'vocabulary' | 'questions' | 'summary';

interface SlideBase {
  key: string;
  section: LessonSlideSection;
}

export interface TitleSlide extends SlideBase {
  type: 'title';
  section: 'opening';
}

export interface MethodSlide extends SlideBase {
  type: 'method';
  section: 'opening';
  questionTypes: QuestionType[];
}

export interface PassageSlide extends SlideBase {
  type: 'passage';
  section: 'reading';
  paragraphLabel: string;
  chunkIndex: number;
  chunkCount: number;
  text: string;
}

export interface VocabularySlide extends SlideBase {
  type: 'vocabulary';
  section: 'vocabulary';
  item: ReadingVocabItem;
  itemIndex: number;
  itemCount: number;
}

export interface LessonQuestionOption {
  key: string;
  label: string;
}

export interface QuestionSlide extends SlideBase {
  type: 'question';
  section: 'questions';
  question: ReadingQuestion;
  questionType: QuestionType;
  instructions: string;
  options: LessonQuestionOption[];
  questionIndex: number;
  questionCount: number;
}

export interface SummarySlide extends SlideBase {
  type: 'summary';
  section: 'summary';
  questionTypes: QuestionType[];
}

export type LessonSlide =
  | TitleSlide
  | MethodSlide
  | PassageSlide
  | VocabularySlide
  | QuestionSlide
  | SummarySlide;

export interface LessonSectionInfo {
  id: LessonSlideSection;
  label: string;
  start: number;
  end: number;
  count: number;
}

export interface SlideLesson {
  slides: LessonSlide[];
  sections: LessonSectionInfo[];
}

export const QUESTION_TYPE_SHORT_LABELS: Record<QuestionType, string> = {
  true_false_not_given: 'True / False / Not Given',
  yes_no_not_given: 'Yes / No / Not Given',
  multiple_choice: 'Multiple choice',
  multiple_choice_multi: 'Multiple choice — nhiều đáp án',
  matching_headings: 'Matching headings',
  matching_information: 'Matching information',
  matching_features: 'Matching features',
  fill_in_blank: 'Summary completion',
};

const SECTION_LABELS: Record<LessonSlideSection, string> = {
  opening: 'Mở đầu',
  reading: 'Đọc',
  vocabulary: 'Từ vựng',
  questions: 'Câu hỏi',
  summary: 'Tổng kết',
};

const SECTION_ORDER: LessonSlideSection[] = ['opening', 'reading', 'vocabulary', 'questions', 'summary'];

const splitIntoSentences = (text: string): string[] => {
  const matches = text.match(/[^.!?]+[.!?]+(?:["'”’)]*)?(?:\s+|$)/g);
  const sentences = matches?.map((sentence) => sentence.trim()).filter(Boolean) ?? [];
  return sentences.length > 0 ? sentences : [text.trim()];
};

const chunkSentences = (text: string, targetLength = 470): string[] => {
  const chunks: string[] = [];
  let current = '';

  splitIntoSentences(text).forEach((sentence) => {
    const next = current ? `${current} ${sentence}` : sentence;
    if (current && next.length > targetLength) {
      chunks.push(current);
      current = sentence;
    } else {
      current = next;
    }
  });

  if (current) chunks.push(current);
  return chunks;
};

const normalizeOptionText = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[‘’`]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.,;:!?]+$/, '');

export const isCorrectLessonOption = (
  option: LessonQuestionOption,
  correctAnswer: string,
): boolean => {
  const correct = normalizeOptionText(correctAnswer);
  const key = normalizeOptionText(option.key);
  const label = normalizeOptionText(option.label);
  if (correct === key || correct === label) return true;

  // Matching-headings data sometimes stores the whole heading while the option key is its numeral.
  const correctLeadingKey = correct.match(/^([ivxl]+|[a-z])\b/)?.[1];
  return Boolean(correctLeadingKey && correctLeadingKey === key);
};

const buildOptions = (group: QuestionGroup, question: ReadingQuestion): LessonQuestionOption[] => {
  if (question.options?.length) {
    return question.options.map((label, index) => ({
      key: String.fromCharCode(65 + index),
      label,
    }));
  }

  const type = question.type || group.type;
  if (type === 'true_false_not_given') {
    return ['TRUE', 'FALSE', 'NOT GIVEN'].map((value) => ({ key: value, label: value }));
  }
  if (type === 'yes_no_not_given') {
    return ['YES', 'NO', 'NOT GIVEN'].map((value) => ({ key: value, label: value }));
  }
  if (group.optionsPool?.length && group.optionsPool.length <= 8) {
    return group.optionsPool.map((item) => ({ key: item.key, label: item.label }));
  }
  return [];
};

const uniqueQuestionTypes = (passage: ReadingPassage): QuestionType[] => {
  const types = new Set<QuestionType>();
  passage.questionGroups.forEach((group) => {
    group.questions.forEach((question) => types.add(question.type || group.type));
  });
  return Array.from(types);
};

const selectQuestions = (passage: ReadingPassage) => {
  const flattened = passage.questionGroups.flatMap((group) =>
    group.questions.map((question) => ({ group, question })),
  );
  const bestByType = new Map<QuestionType, { group: QuestionGroup; question: ReadingQuestion }>();

  flattened.forEach((item) => {
    const type = item.question.type || item.group.type;
    const existing = bestByType.get(type);
    if (!existing || (!existing.question.linearThinking && item.question.linearThinking)) {
      bestByType.set(type, item);
    }
  });

  const chosen = Array.from(bestByType.values());
  if (chosen.length < 3) {
    flattened.forEach((item) => {
      if (chosen.length >= 3 || chosen.some(({ question }) => question.id === item.question.id)) return;
      chosen.push(item);
    });
  }

  return chosen
    .slice(0, 3)
    .sort((a, b) => a.question.questionNumber - b.question.questionNumber);
};

const buildSections = (slides: LessonSlide[]): LessonSectionInfo[] =>
  SECTION_ORDER.map((id) => {
    const indexes = slides
      .map((slide, index) => ({ slide, index }))
      .filter(({ slide }) => slide.section === id)
      .map(({ index }) => index);
    if (indexes.length === 0) return null;
    return {
      id,
      label: SECTION_LABELS[id],
      start: indexes[0],
      end: indexes[indexes.length - 1],
      count: indexes.length,
    };
  }).filter((section): section is LessonSectionInfo => Boolean(section));

export const buildSlideLesson = (passage: ReadingPassage): SlideLesson => {
  const questionTypes = uniqueQuestionTypes(passage);
  const slides: LessonSlide[] = [
    {
      key: 'title',
      type: 'title',
      section: 'opening',
    },
    {
      key: 'method',
      type: 'method',
      section: 'opening',
      questionTypes,
    },
  ];

  passage.paragraphs.forEach((paragraph) => {
    const chunks = chunkSentences(paragraph.text);
    chunks.forEach((text, index) => {
      slides.push({
        key: `passage-${paragraph.label}-${index + 1}`,
        type: 'passage',
        section: 'reading',
        paragraphLabel: paragraph.label,
        chunkIndex: index,
        chunkCount: chunks.length,
        text,
      });
    });
  });

  const vocabulary = (passage.vocabularyList || []).filter((item) => item.term && item.definition).slice(0, 5);
  vocabulary.forEach((item, index) => {
    slides.push({
      key: `vocabulary-${index + 1}-${item.term}`,
      type: 'vocabulary',
      section: 'vocabulary',
      item,
      itemIndex: index,
      itemCount: vocabulary.length,
    });
  });

  const selectedQuestions = selectQuestions(passage);
  selectedQuestions.forEach(({ group, question }, index) => {
    const questionType = question.type || group.type;
    slides.push({
      key: `question-${question.id}`,
      type: 'question',
      section: 'questions',
      question,
      questionType,
      instructions: group.instructions,
      options: buildOptions(group, question),
      questionIndex: index,
      questionCount: selectedQuestions.length,
    });
  });

  slides.push({
    key: 'summary',
    type: 'summary',
    section: 'summary',
    questionTypes,
  });

  return { slides, sections: buildSections(slides) };
};
