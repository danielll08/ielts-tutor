'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpenText, Check, Clock3, Headphones, RotateCcw, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ListeningTest } from '@/types/listening';
import { ThemeToggle } from '@/components/ThemeToggle';
import { usePracticeLocale } from '@/components/PracticeLocaleProvider';
import PracticeLanguageToggle from '@/components/PracticeLanguageToggle';
import { QuestionGroup } from './QuestionGroup';
import { estimateBand, isCorrect } from './score';

const practiceSeconds = 40 * 60;

const copy = {
  vi: {
    back: 'Đề luyện nghe',
    heading: 'Luyện nghe IELTS',
    retry: 'Luyện tập lại',
    timer: 'Thời gian luyện tập',
    timeLeft: 'Thời gian luyện tập còn lại',
    submit: 'Nộp bài',
    result: 'Kết quả luyện tập',
    expired: 'Đã hết thời gian. Bài làm của bạn đã được chấm điểm.',
    submitted: 'Xem lại câu trả lời và bản chép lời của từng phần ghi âm.',
    correctCount: 'Số câu đúng',
    band: 'Ước tính band điểm',
    parts: 'Các phần của bài thi',
    part: (index: number) => `Phần ${index + 1}`,
    partStatus: (index: number, answered: number, total: number) => `Phần ${index + 1}, đã trả lời ${answered} trên ${total} câu`,
    progress: (answered: number, total: number) => `Đã trả lời ${answered}/${total} câu`,
    audio: 'Bản ghi âm',
    player: 'Âm thanh phần',
    playRecording: (index: number) => `Phát bản ghi âm phần ${index + 1}`,
    loadError: 'Không thể tải bản ghi âm.',
    reload: 'Thử tải lại',
    transcript: 'Xem bản chép lời',
    review: 'xem lại',
    questions: 'câu hỏi',
    next: 'Phần tiếp theo',
    questionNav: 'Điều hướng câu hỏi trong phần này',
    jumpAudio: 'Âm thanh',
    jumpQuestions: 'Chuyển đến câu hỏi',
    questionStatus: (number: number, status: string) => `Câu ${number}, ${status}`,
    correct: 'chính xác',
    incorrect: 'chưa chính xác',
    answered: 'đã trả lời',
    unanswered: 'chưa trả lời',
    confirmTitle: 'Nộp bài thi?',
    confirmCopy: (answered: number, total: number) => `Bạn đã trả lời ${answered}/${total} câu. Sau khi nộp, bạn có thể xem điểm, lời giải và bản chép lời.`,
    continue: 'Tiếp tục luyện tập',
    submitAndGrade: 'Nộp bài và chấm điểm',
    leaveTitle: 'Rời khỏi bài thi?',
    leaveCopy: (answered: number, total: number) => `Bạn đã trả lời ${answered}/${total} câu. Nếu rời khỏi bây giờ, các câu trả lời này sẽ bị mất và bài chưa được chấm.`,
    leave: 'Rời khỏi bài thi',
  },
  en: {
    back: 'Listening tests',
    heading: 'IELTS Listening practice',
    retry: 'Practise again',
    timer: 'Practice time',
    timeLeft: 'Practice time remaining',
    submit: 'Submit',
    result: 'Practice results',
    expired: 'Time is up. Your answers have been scored.',
    submitted: 'Review your answers and the transcript for each audio section.',
    correctCount: 'Correct answers',
    band: 'Estimated band score',
    parts: 'Test sections',
    part: (index: number) => `Part ${index + 1}`,
    partStatus: (index: number, answered: number, total: number) => `Part ${index + 1}, ${answered} of ${total} questions answered`,
    progress: (answered: number, total: number) => `${answered} of ${total} questions answered`,
    audio: 'Audio recording',
    player: 'Part audio',
    playRecording: (index: number) => `Play part ${index + 1} recording`,
    loadError: 'Could not load the audio recording.',
    reload: 'Try loading again',
    transcript: 'View transcript',
    review: 'review',
    questions: 'questions',
    next: 'Next part',
    questionNav: 'Navigate questions in this part',
    jumpAudio: 'Audio',
    jumpQuestions: 'Jump to question',
    questionStatus: (number: number, status: string) => `Question ${number}, ${status}`,
    correct: 'correct',
    incorrect: 'incorrect',
    answered: 'answered',
    unanswered: 'unanswered',
    confirmTitle: 'Submit this test?',
    confirmCopy: (answered: number, total: number) => `You have answered ${answered} of ${total} questions. After submitting, you can review your score, explanations, and transcript.`,
    continue: 'Continue practising',
    submitAndGrade: 'Submit and score',
    leaveTitle: 'Leave this test?',
    leaveCopy: (answered: number, total: number) => `You have answered ${answered} of ${total} questions. If you leave now, these answers will be lost and the test will not be scored.`,
    leave: 'Leave test',
  },
} as const;

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export function ListeningPractice({ test }: { test: ListeningTest }) {
  const { locale } = usePracticeLocale();
  const text = copy[locale];
  const router = useRouter();
  const [part, setPart] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [remaining, setRemaining] = useState(practiceSeconds);
  const [result, setResult] = useState<'submitted' | 'expired' | null>(null);
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);
  const [audioError, setAudioError] = useState(false);
  const [audioAttempt, setAudioAttempt] = useState(0);
  const clock = useRef<number | null>(null);
  const player = useRef<HTMLAudioElement>(null);
  const playbackPositions = useRef<number[]>([]);
  const playbackVolume = useRef({ volume: 1, muted: false });
  const audioPane = useRef<HTMLElement>(null);
  const audioHeading = useRef<HTMLHeadingElement>(null);
  const questionPane = useRef<HTMLElement>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const confirmation = useRef<HTMLDialogElement>(null);
  const leaveConfirmation = useRef<HTMLDialogElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const pendingFocus = useRef<'part' | 'result' | null>(null);

  const section = test.sections[part];
  const questionsByPart = test.sections.map(({ groups }) => groups.flatMap(({ questions }) => questions));
  const questions = questionsByPart[part];
  const allQuestions = questionsByPart.flat();
  const answered = (number: number) => Boolean(answers[number]?.trim());
  const partCounts = questionsByPart.map((items) => items.filter(({ number }) => answered(number)).length);
  const answeredCount = partCounts.reduce((total, count) => total + count, 0);
  const correctCount = result ? allQuestions.filter((question) => isCorrect(question, answers[question.number])).length : 0;

  useEffect(() => {
    if (result) return;

    clock.current ??= Date.now() + practiceSeconds * 1000;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil(((clock.current ?? Date.now()) - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds > 0) return;

      player.current?.pause();
      confirmation.current?.close();
      pendingFocus.current = 'result';
      setResult('expired');
    };
    tick();
    const interval = window.setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [result]);

  useEffect(() => {
    const title = locale === 'en' ? 'IELTS Listening' : 'Luyện nghe IELTS';
    document.title = `${test.title} · ${title}`;
  }, [locale, test.title]);

  useEffect(() => {
    const destination = pendingFocus.current;
    if (!destination) return;
    pendingFocus.current = null;
    if (destination === 'result') {
      resultHeading.current?.focus({ preventScroll: true });
      resultHeading.current?.scrollIntoView({ block: 'start' });
    } else {
      audioPane.current?.scrollTo({ top: 0 });
      questionPane.current?.scrollTo({ top: 0 });
      if (window.matchMedia('(max-width: 1023px), (max-height: 599px)').matches) {
        showAudio();
      } else {
        questionHeading.current?.focus({ preventScroll: true });
      }
    }
  }, [part, result]);

  function changePart(nextPart: number) {
    if (nextPart === part) return;
    if (player.current) {
      if (player.current.readyState > 0) playbackPositions.current[part] = player.current.currentTime;
      player.current.pause();
    }
    pendingFocus.current = 'part';
    setActiveQuestion(null);
    setAudioError(false);
    setPart(nextPart);
  }

  function goToQuestion(number: number) {
    setActiveQuestion(number);
    const target = document.getElementById(`listening-question-${number}`);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start' });
  }

  function showAudio() {
    audioHeading.current?.focus({ preventScroll: true });
    audioHeading.current?.scrollIntoView({ block: 'start' });
  }

  function submit() {
    if (!result) {
      confirmation.current?.close();
      player.current?.pause();
      pendingFocus.current = 'result';
      setResult('submitted');
    }
  }

  function restart() {
    player.current?.pause();
    playbackPositions.current = [];
    clock.current = Date.now() + practiceSeconds * 1000;
    pendingFocus.current = 'part';
    setAnswers({});
    setPart(0);
    setActiveQuestion(null);
    setRemaining(practiceSeconds);
    setAudioError(false);
    setAudioAttempt((attempt) => attempt + 1);
    setResult(null);
  }

  return (
    <main className="exam-room listen-room" lang={locale}>
      <header className="listen-exam-bar">
        <div className="listen-room-inner">
          <Link
            href="/listening"
            className="listen-exam-back"
            onClick={(event) => {
              if (!result && answeredCount > 0) {
                event.preventDefault();
                leaveConfirmation.current?.showModal();
              }
            }}
          >
            <ArrowLeft size={18} aria-hidden="true" /> {text.back}
          </Link>
          <div className="listen-exam-title">
            <span>{text.heading}</span>
            <h1 lang="en">{test.title}</h1>
          </div>
          <div className="listen-exam-actions">
            <PracticeLanguageToggle />
            <ThemeToggle />
            {result ? (
              <button type="button" className="listen-submit" onClick={restart}><RotateCcw size={16} aria-hidden="true" /> {text.retry}</button>
            ) : (
              <>
                <div className="listen-timer" data-urgent={remaining < 60}>
                  <Clock3 size={17} aria-hidden="true" />
                  <div><span>{text.timer}</span><time role="timer" aria-label={text.timeLeft} dateTime={`PT${remaining}S`}>{formatTime(remaining)}</time></div>
                </div>
                <button type="button" className="listen-submit" onClick={() => confirmation.current?.showModal()}>{text.submit}</button>
              </>
            )}
          </div>
        </div>
      </header>
      <div className="listen-room-inner listen-room-content">
        {result && (
          <section className="listen-score" aria-labelledby="listening-result">
            <div>
              <h2 id="listening-result" ref={resultHeading} tabIndex={-1}>{text.result}</h2>
              <p>{result === 'expired' ? text.expired : text.submitted}</p>
            </div>
            <dl>
              <div><dt>{text.correctCount}</dt><dd>{correctCount}<span> / 40</span></dd></div>
              <div><dt>{text.band}</dt><dd>{estimateBand(correctCount)}</dd></div>
            </dl>
          </section>
        )}
        <div className="listen-parts-row">
          <nav className="listen-parts" aria-label={text.parts}>
            {questionsByPart.map((items, index) => (
              <button
                type="button"
                key={index}
                aria-current={part === index ? 'step' : undefined}
                aria-controls="listening-part"
                onClick={() => changePart(index)}
                aria-label={text.partStatus(index, partCounts[index], items.length)}
              >
                {text.part(index)}
                <span>{partCounts[index]}/{items.length}</span>
              </button>
            ))}
          </nav>
          <span className="listen-progress">{text.progress(answeredCount, allQuestions.length)}</span>
        </div>
        <div className="listen-panes" id="listening-part">
          <section className="listen-audio listen-pane" ref={audioPane} aria-labelledby="listen-audio-title">
            <div className="listen-audio-kicker"><Headphones size={16} aria-hidden="true" /> {text.audio} {part + 1}/{test.sections.length}</div>
            <h2 ref={audioHeading} id="listen-audio-title" tabIndex={-1} lang="en">{section.title}</h2>
            <p className="listen-audio-context" lang="en">{section.context}</p>
            <div className="listen-player">
              <div><Volume2 size={17} aria-hidden="true" /> {text.player} {part + 1}</div>
              <audio
                key={`${part}-${audioAttempt}`}
                ref={player}
                src={section.audio}
                controls
                controlsList="nodownload"
                preload="metadata"
                aria-label={text.playRecording(part)}
                onLoadedMetadata={(event) => {
                  const audio = event.currentTarget;
                  audio.currentTime = playbackPositions.current[part] ?? 0;
                  audio.volume = playbackVolume.current.volume;
                  audio.muted = playbackVolume.current.muted;
                }}
                onVolumeChange={(event) => {
                  const { volume, muted } = event.currentTarget;
                  playbackVolume.current = { volume, muted };
                }}
                onError={() => setAudioError(true)}
              />
              {audioError && (
                <div className="listen-audio-error" role="alert">
                  <p>{text.loadError}</p>
                  <button type="button" onClick={(event) => {
                    event.currentTarget.closest('.listen-player')?.querySelector('audio')?.focus();
                    setAudioError(false);
                    player.current?.load();
                  }}>{text.reload}</button>
                </div>
              )}
            </div>
            {result && (
              <details className="listen-transcript" key={part}>
                <summary><BookOpenText size={17} aria-hidden="true" /> {text.transcript}</summary>
                <ol>
                  {section.transcript.map(({ speaker, text }, index) => (
                    <li key={index} lang="en"><strong>{speaker}</strong><p>{text}</p></li>
                  ))}
                </ol>
              </details>
            )}
          </section>
          <section className="listen-questions listen-pane" ref={questionPane} aria-labelledby="listen-question-title">
            <div className="listen-questions-header">
              <h2 ref={questionHeading} id="listen-question-title" tabIndex={-1}>
                {text.part(part)} · {result ? text.review : text.questions}
              </h2>
              <span>{questions.length > 0 && `${questions[0].number}–${questions.at(-1)?.number}`}</span>
            </div>
            {section.groups.map((group) => (
              <QuestionGroup
                key={group.questions[0]?.number}
                group={group}
                answers={answers}
                graded={Boolean(result)}
                onAnswer={(number, value) => {
                  setActiveQuestion(number);
                  setAnswers((previous) => ({ ...previous, [number]: value }));
                }}
              />
            ))}
            {part < test.sections.length - 1 && (
              <button className="listen-next" type="button" onClick={() => changePart(part + 1)}>
                {text.next} <ArrowRight size={17} aria-hidden="true" />
              </button>
            )}
          </section>
        </div>
        <nav className="listen-question-nav" aria-label={text.questionNav}>
          <button type="button" className="listen-audio-jump" onClick={showAudio}><Headphones size={19} aria-hidden="true" /> <span>{text.jumpAudio}</span></button>
          <span className="listen-nav-label">{text.jumpQuestions}</span>
          <div className="listen-question-buttons">
            {questions.map((question) => {
              const { number } = question;
              const status = result
                ? isCorrect(question, answers[number]) ? 'correct' : answered(number) ? 'incorrect' : 'unanswered'
                : answered(number) ? 'answered' : 'unanswered';
              return (
                <button
                  key={number}
                  type="button"
                  aria-label={text.questionStatus(number,
                    status === 'correct' ? text.correct :
                    status === 'incorrect' ? text.incorrect :
                    status === 'answered' ? text.answered : text.unanswered
                  )}
                  aria-current={number === activeQuestion ? 'location' : undefined}
                  data-status={status}
                  onClick={() => goToQuestion(number)}
                >
                  {number}
                  {status === 'correct' && <Check size={10} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
      <dialog className="listen-confirmation" ref={confirmation} aria-labelledby="listen-confirm-title" aria-describedby="listen-confirm-copy">
        <h2 id="listen-confirm-title">{text.confirmTitle}</h2>
        <p id="listen-confirm-copy">
          {text.confirmCopy(answeredCount, allQuestions.length)}
        </p>
        <div>
          <form method="dialog"><button type="submit" autoFocus>{text.continue}</button></form>
          <button type="button" className="listen-primary" onClick={submit}>{text.submitAndGrade}</button>
        </div>
      </dialog>
      <dialog className="listen-confirmation" ref={leaveConfirmation} aria-labelledby="listen-leave-title" aria-describedby="listen-leave-copy">
        <h2 id="listen-leave-title">{text.leaveTitle}</h2>
        <p id="listen-leave-copy">
          {text.leaveCopy(answeredCount, allQuestions.length)}
        </p>
        <div>
          <form method="dialog"><button type="submit" autoFocus>{text.continue}</button></form>
          <button type="button" className="listen-primary" onClick={() => {
            leaveConfirmation.current?.close();
            router.push('/listening');
          }}>{text.leave}</button>
        </div>
      </dialog>
    </main>
  );
}
