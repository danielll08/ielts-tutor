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
  showAnswer: boolean;
  onReveal: () => void;
  onNavigate: (direction: -1 | 1) => void;
  onEvidence: () => void;
  onExit: () => void;
}

export function ReadingGuidedReview({
  item, index, total, active, showAnswer, onReveal, onNavigate, onEvidence, onExit,
}: Props) {
  const { question, result, explanation, instructions, chosenHeading } = item;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);
  const evidence = result.evidenceParagraph?.match(/^Paragraph\s+(.+)$/i)?.[1];
  const skipped = result.userAnswer === '(unanswered)';
  const predicting = Boolean(explanation.prediction) && !showAnswer;

  useEffect(() => {
    if (active) headingRef.current?.focus();
  }, [active, question.id]);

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
        <button type="button" className="reading-guided-back" onClick={onExit}>
          <ArrowLeft size={16} aria-hidden="true" /> Về kết quả
        </button>
        <span>{index + 1}/{total}</span>
      </div>
      <h3 ref={headingRef} tabIndex={-1} id="reading-guided-title">Chữa câu {question.questionNumber}</h3>
      <p className="reading-guided-prompt" lang="en">{explanation.prediction?.sentence ?? question.prompt}</p>

      {explanation.prediction && <p className="reading-guided-limit" lang="en">{instructions}</p>}
      {predicting ? (
        <div className="reading-guided-prediction">
          <h4>Chỗ trống cần loại từ gì?</h4>
          <p>{explanation.prediction?.hint}</p>
          <button type="button" className="study-button study-button--primary" onClick={() => {
            onReveal();
            requestAnimationFrame(() => answerRef.current?.focus());
          }}>
            Xem đáp án
          </button>
        </div>
      ) : (
        <>
          <div className="reading-guided-answers" ref={answerRef} tabIndex={-1}>
            <div><strong>Bạn trả lời</strong><span lang={skipped ? 'vi' : 'en'}>{skipped ? 'Bỏ trống' : chosenAnswer}</span></div>
            <div><strong>Đáp án</strong><span lang="en">{correctAnswer}</span></div>
          </div>

          <div className="reading-guided-step">
            <h4>{question.type === 'fill_in_blank' ? 'Dự đoán từ cần điền' : 'Cách đọc câu này'}</h4>
            <p>{explanation.approach}</p>
          </div>

          <div className="reading-guided-step">
            <h4>Dẫn chứng {evidence && <span>· Đoạn {evidence}</span>}</h4>
            {result.evidenceSentence && <blockquote lang="en">{result.evidenceSentence}</blockquote>}
            {result.evidenceParagraph && (
              <button type="button" className="reading-guided-back" onClick={onEvidence}>
                <BookOpen size={16} aria-hidden="true" /> Xem trong bài
              </button>
            )}
            <p>{explanation.connection}</p>
          </div>

          {wrongAnswer && (
            <div className="reading-guided-step">
              <h4>Vì sao đáp án bạn chọn sai?</h4>
              <p>{wrongAnswer}</p>
            </div>
          )}

          <div className="reading-guided-step">
            <h4>Bẫy dễ nhầm</h4>
            <p>{explanation.trap}</p>
          </div>
        </>
      )}

      <nav className="reading-guided-navigation" aria-label="Chuyển câu đang chữa">
        <button type="button" className="study-button study-button--quiet" disabled={index === 0} onClick={() => onNavigate(-1)}>
          <ArrowLeft size={16} aria-hidden="true" /> Câu trước
        </button>
        {index < total - 1 ? (
          <button type="button" className={`study-button ${predicting ? 'study-button--quiet' : 'study-button--primary'}`} onClick={() => onNavigate(1)}>
            Câu tiếp <ArrowRight size={16} aria-hidden="true" />
          </button>
        ) : (
          <button type="button" className={`study-button ${predicting ? 'study-button--quiet' : 'study-button--primary'}`} onClick={onExit}>Về kết quả</button>
        )}
      </nav>
    </section>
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
