import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import type { ReadingReviewExplanation } from '@/data/readingReviewVi';
import type { ReadingEvaluationResult, ReadingQuestion } from '@/types/reading';
import { usePracticeLocale } from './PracticeLocaleProvider';

export interface GuidedReviewItem {
  question: ReadingQuestion;
  result: ReadingEvaluationResult['detailedAnswers'][number];
  explanation: ReadingReviewExplanation;
  instructions: string;
  chosenHeading?: ReadingQuestion;
}

interface Props {
  item: GuidedReviewItem;
  active: boolean;
  onEvidence: () => void;
}

export function ReadingGuidedReview({ item, active, onEvidence }: Props) {
  const { locale } = usePracticeLocale();
  const english = locale === 'en';
  const { question, result, explanation, instructions, chosenHeading } = item;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const evidence = result.evidenceParagraph?.match(/^Paragraph\s+(.+)$/i)?.[1];
  const skipped = result.userAnswer === '(unanswered)';
  const extraRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (active) headingRef.current?.focus({ preventScroll: true });
  }, [active, question.id]);

  useEffect(() => {
    if (extraRef.current) extraRef.current.open = false;
  }, [question.id]);

  const chosenAnswer = question.options?.find((option) =>
    option.startsWith(`${result.userAnswer}.`)
  ) ?? result.userAnswer;
  const correctAnswer = question.options?.find((option) =>
    option.startsWith(`${result.correctAnswer}.`)
  ) ?? result.correctAnswer;

  const wrongAnswer = skipped || result.isCorrect ? undefined
    : explanation.wrongOptions?.[result.userAnswer]
      ?? (chosenHeading ? `Tiêu đề bạn chọn mô tả ý chính của đoạn ${chosenHeading.prompt.replace(/^Paragraph\s+/i, '')}. Hãy so với mạch ý ở đoạn đang hỏi.` : undefined)
      ?? (question.type === 'true_false_not_given' ? explainStatementChoice(result.userAnswer, result.correctAnswer) : undefined);

  return (
    <section className="reading-guided" lang={locale} aria-labelledby="reading-guided-title">
      <p className="reading-guided-question">
        <span>{english ? 'Question' : 'Câu'} {question.questionNumber}</span>
        <span lang="en">{explanation.sentence ?? question.prompt}</span>
      </p>
      <h3 ref={headingRef} tabIndex={-1} id="reading-guided-title">{explanation.takeaway}</h3>
      <p className="reading-guided-connection" lang="vi">{explanation.connection}</p>

      {(result.evidenceParagraph || result.evidenceSentence) && (
        <div className="reading-guided-evidence">
          <h4>{english ? 'Evidence' : 'Dẫn chứng'}{evidence && <span> · {english ? 'Paragraph' : 'Đoạn'} {evidence}</span>}</h4>
          {result.evidenceSentence && (
            <blockquote lang="en">{highlightEvidence(result.evidenceSentence, explanation.evidenceFocus)}</blockquote>
          )}
          {result.evidenceParagraph && (
            <button type="button" className="reading-guided-link reading-guided-evidence-link" onClick={onEvidence}>
              <BookOpen size={16} aria-hidden="true" /> {english ? 'Find in passage' : 'Đối chiếu trong bài'}
            </button>
          )}
        </div>
      )}

      <dl className="reading-guided-answers">
        <div><dt>{english ? 'Your answer' : 'Bạn chọn'}</dt><dd lang={skipped ? locale : 'en'}>{skipped ? (english ? 'Not answered' : 'Bỏ trống') : chosenAnswer}</dd></div>
        <div><dt>{english ? 'Correct answer' : 'Đáp án'}</dt><dd lang="en">{correctAnswer}</dd></div>
      </dl>

      {wrongAnswer && (
        <div className="reading-guided-correction">
          <h4>{english ? 'Why this answer does not fit' : 'Vì sao lựa chọn này chưa đúng?'}</h4>
          <p lang="vi">{wrongAnswer}</p>
        </div>
      )}

      <details className="reading-guided-details" ref={extraRef}>
        <summary>{english ? 'Reading approach and common trap' : 'Cách đọc và bẫy dễ nhầm'} <ChevronDown size={16} aria-hidden="true" /></summary>
        <p lang="vi">{explanation.approach}</p>
        <p lang="vi"><strong>{english ? 'Common trap.' : 'Bẫy thường gặp.'}</strong> {explanation.trap}</p>
        {question.type === 'fill_in_blank' && <p lang="en">{instructions}</p>}
      </details>


    </section>
  );
}

interface ControlsProps {
  index: number;
  total: number;
  evidenceOpen: boolean;
  onNavigate: (direction: -1 | 1) => void;
  onReturn: () => void;
  onExit: () => void;
}

export function ReadingGuidedControls({ index, total, evidenceOpen, onNavigate, onReturn, onExit }: ControlsProps) {
  const { locale } = usePracticeLocale();
  const english = locale === 'en';
  return (
    <footer className="reading-guided-footer" lang={locale}>
      <nav className="reading-guided-navigation" aria-label={english ? 'Review navigation' : 'Điều hướng chữa bài'}>
        {evidenceOpen ? (
          <button type="button" className="study-button study-button--primary" onClick={onReturn}>
            <ArrowLeft size={16} aria-hidden="true" /> {english ? 'Return to review' : 'Quay lại câu đang chữa'}
          </button>
        ) : (
          <>
            <button type="button" className="study-button study-button--quiet" disabled={index === 0} onClick={() => onNavigate(-1)}>
              <ArrowLeft size={16} aria-hidden="true" /> {english ? 'Previous' : 'Câu trước'}
            </button>
            {index < total - 1 ? (
              <button type="button" className="study-button study-button--primary" onClick={() => onNavigate(1)}>
                {english ? 'Next' : 'Câu tiếp'} <ArrowRight size={16} aria-hidden="true" />
              </button>
            ) : (
              <button type="button" className="study-button study-button--primary" onClick={onExit}>{english ? 'Finish' : 'Hoàn tất'}</button>
            )}
          </>
        )}
      </nav>
    </footer>
  );
}

function highlightEvidence(sentence: string, focus: string) {
  const position = sentence.toLowerCase().indexOf(focus.toLowerCase());
  if (position < 0) return sentence;
  return (
    <>
      {sentence.slice(0, position)}
      <mark>{sentence.slice(position, position + focus.length)}</mark>
      {sentence.slice(position + focus.length)}
    </>
  );
}

function explainStatementChoice(chosen: string, correct: string) {
  if (correct === 'NOT GIVEN') {
    return chosen === 'FALSE'
      ? 'Chọn False cần dẫn chứng nói điều ngược lại. Dẫn chứng ở đây chỉ cho thấy phần thông tin liên quan, chưa đủ để kết luận.'
      : 'Chọn True cần dẫn chứng xác nhận toàn bộ mệnh đề. Bài có nhắc đến chủ đề này nhưng thiếu dữ kiện được hỏi.';
  }
  if (chosen === 'NOT GIVEN') {
    return 'Bài có thông tin đủ để đối chiếu mệnh đề. Hãy so đúng đối tượng và phạm vi trong phần dẫn chứng.';
  }
  return correct === 'TRUE'
    ? 'Dẫn chứng xác nhận mệnh đề trong đề. Hãy đọc lại các cụm diễn đạt cùng ý trong phần giải thích.'
    : 'Có dẫn chứng trực tiếp trái với mệnh đề. Hãy đối chiếu chi tiết mâu thuẫn được chỉ ra ở trên.';
}
