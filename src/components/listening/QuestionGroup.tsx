import type { ListeningQuestionGroup } from '@/types/listening';
import { usePracticeLocale } from '@/components/PracticeLocaleProvider';
import { isCorrect, normalizeAnswer } from './score';

const groupNames = {
  vi: {
    form_completion: 'Hoàn thành biểu mẫu',
    multiple_choice: 'Trắc nghiệm',
    matching: 'Nối đáp án',
    map_labelling: 'Ghi nhãn bản đồ',
    diagram_labelling: 'Ghi nhãn sơ đồ',
    sentence_completion: 'Hoàn thành câu',
  },
  en: {
    form_completion: 'Form completion',
    multiple_choice: 'Multiple choice',
    matching: 'Matching',
    map_labelling: 'Map labelling',
    diagram_labelling: 'Diagram labelling',
    sentence_completion: 'Sentence completion',
  },
} satisfies Record<'vi' | 'en', Record<ListeningQuestionGroup['type'], string>>;

const copy = {
  vi: {
    question: (first: number | undefined, last: number | undefined) => first === last ? `Câu ${first}` : `Câu ${first}–${last}`,
    answerField: 'Trường trả lời',
    correct: 'Chính xác',
    incorrect: 'Chưa chính xác',
    unanswered: 'Chưa trả lời',
    submitted: 'Câu trả lời của bạn:',
    accepted: 'Đáp án được chấp nhận',
    clear: 'Xóa đáp án',
    choose: 'Chọn đáp án',
    enter: 'Nhập câu trả lời',
  },
  en: {
    question: (first: number | undefined, last: number | undefined) => first === last ? `Question ${first}` : `Questions ${first}–${last}`,
    answerField: 'Answer field',
    correct: 'Correct',
    incorrect: 'Incorrect',
    unanswered: 'Unanswered',
    submitted: 'Your answer:',
    accepted: 'Accepted answer',
    clear: 'Clear answer',
    choose: 'Choose an answer',
    enter: 'Enter your answer',
  },
};

type GroupProps = {
  group: ListeningQuestionGroup;
  answers: Record<number, string>;
  graded: boolean;
  onAnswer: (number: number, value: string) => void;
};

export function QuestionGroup({ group, answers, graded, onAnswer }: GroupProps) {
  const { locale } = usePracticeLocale();
  const text = copy[locale];
  const names = groupNames[locale];
  const first = group.questions[0]?.number;
  const last = group.questions.at(-1)?.number;
  const instructionId = `listening-instructions-${first}`;
  const options = group.options ?? [];
  const useRadios = group.type === 'multiple_choice' && options.length > 0;

  const displayAnswer = (answer: string) => {
    const option = options.find(({ id }) => normalizeAnswer(id) === normalizeAnswer(answer));
    return option ? `${option.id}. ${option.text}` : answer;
  };

  return (
    <section className="listen-group" aria-labelledby={`listening-group-${first}`} lang={locale}>
      <header className="listen-group-header">
        <span>{text.question(first, last)}</span>
        <h3 id={`listening-group-${first}`}>{names[group.type]}</h3>
        <p id={instructionId} lang="en">{group.instructions}</p>
      </header>
      {group.diagram && (
        <figure className="listen-diagram" lang="en">
          {/* Content diagrams use local assets with an accessible authored description. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={group.diagram.src} alt={group.diagram.alt} />
        </figure>
      )}
      {group.questions.map((question) => {
        const { number, prompt } = question;
        const answer = answers[number] ?? '';
        const promptId = `listening-prompt-${number}`;
        const answerLabelId = `listening-answer-label-${number}`;
        const correct = isCorrect(question, answer);
        const answered = Boolean(answer.trim());

        return (
          <div
            key={number}
            id={`listening-question-${number}`}
            className="listen-question"
            tabIndex={-1}
            role="group"
            aria-labelledby={promptId}
          >
            <div className="listen-question-prompt" id={promptId}>
              <span className="listen-question-number">{number}</span>
              <span lang="en">{prompt}</span>
            </div>
            {!graded && (
              <span className="listen-sr-only" id={answerLabelId}>{text.answerField}</span>
            )}
            {graded ? (
              <div className="listen-review">
                <strong
                  className="listen-review-status"
                  data-status={correct ? 'correct' : answered ? 'incorrect' : 'unanswered'}
                >
                  {correct ? text.correct : answered ? text.incorrect : text.unanswered}
                </strong>
                {answered && !correct && <p className="listen-submitted">{text.submitted} <span lang="en">{displayAnswer(answer.trim())}</span></p>}
                <p className="listen-correct"><strong>{text.accepted}</strong> <span lang="en">{question.answers.map(displayAnswer).join(' / ')}</span></p>
                <p lang="en">{question.explanation}</p>
              </div>
            ) : useRadios ? (
              <div role="radiogroup" aria-labelledby={`${promptId} ${answerLabelId}`} aria-describedby={instructionId} className="listen-options">
                {options.map(({ id, text }) => (
                  <label key={id} className="listen-option">
                    <input
                      type="radio"
                      name={`listening-answer-${number}`}
                      value={id}
                      checked={answer === id}
                      onChange={() => onAnswer(number, id)}
                    />
                    <span lang="en"><strong>{id}.</strong> {text}</span>
                  </label>
                ))}
                {answered && (
                  <button className="listen-clear-answer" type="button" onClick={(event) => {
                    event.currentTarget.closest('.listen-options')?.querySelector('input')?.focus();
                    onAnswer(number, '');
                  }}>{text.clear}</button>
                )}
              </div>
            ) : options.length > 0 ? (
              <select
                className="listen-field"
                aria-labelledby={`${promptId} ${answerLabelId}`}
                aria-describedby={instructionId}
                value={answer}
                onChange={(event) => onAnswer(number, event.currentTarget.value)}
              >
                <option value="">{text.choose}</option>
                {options.map(({ id, text }) => <option key={id} value={id} lang="en">{id}. {text}</option>)}
              </select>
            ) : (
              <input
                type="text"
                className="listen-field"
                aria-labelledby={`${promptId} ${answerLabelId}`}
                aria-describedby={instructionId}
                value={answer}
                onChange={(event) => onAnswer(number, event.currentTarget.value)}
                placeholder={text.enter}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
              />
            )}
          </div>
        );
      })}
    </section>
  );
}
