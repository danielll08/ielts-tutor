import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import type { ReadingReviewExplanation } from '@/data/readingReviewVi';
import type { ReadingEvaluationResult, ReadingQuestion } from '@/types/reading';

export interface GuidedReviewItem {
  question: ReadingQuestion;
  result: ReadingEvaluationResult['detailedAnswers'][number];
  explanation: ReadingReviewExplanation;
  instructions: string;
  chosenHeading?: ReadingQuestion;
}

interface Props {
  item: GuidedReviewItem;
  index: number;
  total: number;
  active: boolean;
  onNavigate: (direction: -1 | 1) => void;
  onEvidence: () => void;
  onExit: () => void;
}

export function ReadingGuidedReview({
  item, index, total, active, onNavigate, onEvidence, onExit,
}: Props) {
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
    <section className="reading-guided" lang="vi" aria-labelledby="reading-guided-title">
      <div className="reading-guided-top">
        <button type="button" className="reading-guided-link" onClick={onExit}>
          <ArrowLeft size={16} aria-hidden="true" /> Về kết quả
        </button>
        <span aria-label={`Câu đang chữa ${index + 1} trên ${total}`}>{index + 1}/{total}</span>
      </div>

      <p className="reading-guided-question" lang="en">Q{question.questionNumber} · {explanation.sentence ?? question.prompt}</p>
      <h3 ref={headingRef} tabIndex={-1} id="reading-guided-title">{explanation.takeaway}</h3>
      <p className="reading-guided-connection">{explanation.connection}</p>

      {(result.evidenceParagraph || result.evidenceSentence) && (
        <div className="reading-guided-evidence">
          <div className="reading-guided-evidence-head">
            <h4>Dẫn chứng {evidence && <span>· Đoạn {evidence}</span>}</h4>
            {result.evidenceParagraph && (
              <button type="button" className="reading-guided-link" onClick={onEvidence}>
                <BookOpen size={15} aria-hidden="true" /> Xem trong bài
              </button>
            )}
          </div>
          {result.evidenceSentence && (
            <blockquote lang="en">{highlightEvidence(result.evidenceSentence, explanation.evidenceFocus)}</blockquote>
          )}
        </div>
      )}

      <dl className="reading-guided-answers">
        <div><dt>Bạn trả lời</dt><dd lang={skipped ? 'vi' : 'en'}>{skipped ? 'Bỏ trống' : chosenAnswer}</dd></div>
        <div><dt>Đáp án</dt><dd lang="en">{correctAnswer}</dd></div>
      </dl>

      {wrongAnswer && (
        <div className="reading-guided-correction">
          <h4>Vì sao bạn sai?</h4>
          <p>{wrongAnswer}</p>
        </div>
      )}

      <details className="reading-guided-details" ref={extraRef}>
        <summary>Cách đọc và bẫy dễ nhầm</summary>
        <p>{explanation.approach}</p>
        <p><strong>Bẫy thường gặp.</strong> {explanation.trap}</p>
        {question.type === 'fill_in_blank' && <p lang="en">{instructions}</p>}
      </details>

      <nav className="reading-guided-navigation" aria-label="Chuyển câu đang chữa">
        <button type="button" className="study-button study-button--quiet" disabled={index === 0} onClick={() => onNavigate(-1)}>
          <ArrowLeft size={16} aria-hidden="true" /> Câu trước
        </button>
        {index < total - 1 ? (
          <button type="button" className="study-button study-button--primary" onClick={() => onNavigate(1)}>
            Câu tiếp <ArrowRight size={16} aria-hidden="true" />
          </button>
        ) : (
          <button type="button" className="study-button study-button--primary" onClick={onExit}>Hoàn tất</button>
        )}
      </nav>
    </section>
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
