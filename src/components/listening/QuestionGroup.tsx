import type { ListeningQuestionGroup } from '@/types/listening';
import { isCorrect, normalizeAnswer } from './score';

const groupNames: Record<ListeningQuestionGroup['type'], string> = {
  form_completion: 'Form completion',
  multiple_choice: 'Multiple choice',
  matching: 'Matching',
  map_labelling: 'Map labelling',
  diagram_labelling: 'Diagram labelling',
  sentence_completion: 'Sentence completion',
};

type GroupProps = {
  group: ListeningQuestionGroup;
  answers: Record<number, string>;
  graded: boolean;
  onAnswer: (number: number, value: string) => void;
};

export function QuestionGroup({ group, answers, graded, onAnswer }: GroupProps) {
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
    <section className="listen-group" aria-labelledby={`listening-group-${first}`}>
      <header className="listen-group-header">
        <span>{first === last ? `Question ${first}` : `Questions ${first}–${last}`}</span>
        <h3 id={`listening-group-${first}`}>{groupNames[group.type]}</h3>
        <p id={instructionId}>{group.instructions}</p>
      </header>
      {group.diagram && (
        <figure className="listen-diagram">
          {/* Content diagrams use local assets with an accessible authored description. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={group.diagram.src} alt={group.diagram.alt} />
        </figure>
      )}
      {group.questions.map((question) => {
        const { number, prompt } = question;
        const answer = answers[number] ?? '';
        const promptId = `listening-prompt-${number}`;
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
              <span>{prompt}</span>
            </div>
            {graded ? (
              <div className="listen-review">
                <strong
                  className="listen-review-status"
                  data-status={correct ? 'correct' : answered ? 'incorrect' : 'unanswered'}
                >
                  {correct ? 'Correct' : answered ? 'Incorrect' : 'Unanswered'}
                </strong>
                {answered && !correct && <p className="listen-submitted">Your answer: {displayAnswer(answer.trim())}</p>}
                <p className="listen-correct"><strong>Accepted {question.answers.length === 1 ? 'answer' : 'answers'}</strong> {question.answers.map(displayAnswer).join(' / ')}</p>
                <p>{question.explanation}</p>
              </div>
            ) : useRadios ? (
              <div role="radiogroup" aria-labelledby={promptId} aria-describedby={instructionId} className="listen-options">
                {options.map(({ id, text }) => (
                  <label key={id} className="listen-option">
                    <input
                      type="radio"
                      name={`listening-answer-${number}`}
                      value={id}
                      checked={answer === id}
                      onChange={() => onAnswer(number, id)}
                    />
                    <span><strong>{id}.</strong> {text}</span>
                  </label>
                ))}
                {answered && (
                  <button className="listen-clear-answer" type="button" onClick={(event) => {
                    event.currentTarget.closest('.listen-options')?.querySelector('input')?.focus();
                    onAnswer(number, '');
                  }}>Clear answer</button>
                )}
              </div>
            ) : options.length > 0 ? (
              <select
                className="listen-field"
                aria-labelledby={promptId}
                aria-describedby={instructionId}
                value={answer}
                onChange={(event) => onAnswer(number, event.currentTarget.value)}
              >
                <option value="">Choose an answer</option>
                {options.map(({ id, text }) => <option key={id} value={id}>{id}. {text}</option>)}
              </select>
            ) : (
              <input
                type="text"
                className="listen-field"
                aria-labelledby={promptId}
                aria-describedby={instructionId}
                value={answer}
                onChange={(event) => onAnswer(number, event.currentTarget.value)}
                placeholder="Your answer"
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
