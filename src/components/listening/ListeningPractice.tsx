'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpenText, Check, Clock3, Headphones, RotateCcw, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ListeningTest } from '@/types/listening';
import { ThemeToggle } from '@/components/ThemeToggle';
import { QuestionGroup } from './QuestionGroup';
import { estimateBand, isCorrect } from './score';

const practiceSeconds = 40 * 60;

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export function ListeningPractice({ test }: { test: ListeningTest }) {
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
    <main className="listen-room">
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
            <ArrowLeft size={18} aria-hidden="true" /> Listening tests
          </Link>
          <div className="listen-exam-title">
            <span>IELTS Listening</span>
            <h1>{test.title}</h1>
          </div>
          <div className="listen-exam-actions">
            <ThemeToggle />
            {result ? (
              <button type="button" className="listen-submit" onClick={restart}><RotateCcw size={16} aria-hidden="true" /> Practise again</button>
            ) : (
              <>
                <div className="listen-timer" data-urgent={remaining < 60}>
                  <Clock3 size={17} aria-hidden="true" />
                  <div><span>Practice time</span><time role="timer" aria-label="Practice time remaining" dateTime={`PT${remaining}S`}>{formatTime(remaining)}</time></div>
                </div>
                <button type="button" className="listen-submit" onClick={() => confirmation.current?.showModal()}>Submit test</button>
              </>
            )}
          </div>
        </div>
      </header>
      <div className="listen-room-inner listen-room-content">
        {result && (
          <section className="listen-score" aria-labelledby="listening-result">
            <div>
              <h2 id="listening-result" ref={resultHeading} tabIndex={-1}>Practice results</h2>
              <p>{result === 'expired' ? 'Practice time ended. Your answers have been graded.' : 'Review your answers and the recording transcript in each part.'}</p>
            </div>
            <dl>
              <div><dt>Correct answers</dt><dd>{correctCount}<span> / 40</span></dd></div>
              <div><dt>Estimated band</dt><dd>{estimateBand(correctCount)}</dd></div>
            </dl>
          </section>
        )}
        <div className="listen-parts-row">
          <nav className="listen-parts" aria-label="Test parts">
            {questionsByPart.map((items, index) => (
              <button
                type="button"
                key={index}
                aria-current={part === index ? 'step' : undefined}
                aria-controls="listening-part"
                onClick={() => changePart(index)}
                aria-label={`Part ${index + 1}, ${partCounts[index]} of ${items.length} answered`}
              >
                Part {index + 1}
                <span>{partCounts[index]}/{items.length}</span>
              </button>
            ))}
          </nav>
          <span className="listen-progress">{answeredCount}/{allQuestions.length} answered</span>
        </div>
        <div className="listen-panes" id="listening-part">
          <section className="listen-audio listen-pane" ref={audioPane} aria-labelledby="listen-audio-title">
            <div className="listen-audio-kicker"><Headphones size={16} aria-hidden="true" /> Recording {part + 1} of {test.sections.length}</div>
            <h2 ref={audioHeading} id="listen-audio-title" tabIndex={-1}>{section.title}</h2>
            <p className="listen-audio-context">{section.context}</p>
            <div className="listen-player">
              <div><Volume2 size={17} aria-hidden="true" /> Part {part + 1} audio</div>
              <audio
                key={`${part}-${audioAttempt}`}
                ref={player}
                src={section.audio}
                controls
                controlsList="nodownload"
                preload="metadata"
                aria-label={`Play recording for Part ${part + 1}: ${section.title}`}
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
                  <p>The recording could not load.</p>
                  <button type="button" onClick={(event) => {
                    event.currentTarget.closest('.listen-player')?.querySelector('audio')?.focus();
                    setAudioError(false);
                    player.current?.load();
                  }}>Retry audio</button>
                </div>
              )}
            </div>
            {result && (
              <details className="listen-transcript" key={part}>
                <summary><BookOpenText size={17} aria-hidden="true" /> Read transcript</summary>
                <ol>
                  {section.transcript.map(({ speaker, text }, index) => (
                    <li key={index}><strong>{speaker}</strong><p>{text}</p></li>
                  ))}
                </ol>
              </details>
            )}
          </section>
          <section className="listen-questions listen-pane" ref={questionPane} aria-labelledby="listen-question-title">
            <div className="listen-questions-header">
              <h2 ref={questionHeading} id="listen-question-title" tabIndex={-1}>
                Part {part + 1} {result ? 'review' : 'questions'}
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
                Next part <ArrowRight size={17} aria-hidden="true" />
              </button>
            )}
          </section>
        </div>
        <nav className="listen-question-nav" aria-label="Questions in this part">
          <button type="button" className="listen-audio-jump" onClick={showAudio}><Headphones size={19} aria-hidden="true" /> <span>Audio</span></button>
          <span className="listen-nav-label">Jump to question</span>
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
                  aria-label={`Question ${number}, ${status}`}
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
        <h2 id="listen-confirm-title">Submit your test?</h2>
        <p id="listen-confirm-copy">
          You answered {answeredCount} of {allQuestions.length} questions. Submitting opens the score, explanations and transcripts.
        </p>
        <div>
          <form method="dialog"><button type="submit" autoFocus>Keep practising</button></form>
          <button type="button" className="listen-primary" onClick={submit}>Submit and grade</button>
        </div>
      </dialog>
      <dialog className="listen-confirmation" ref={leaveConfirmation} aria-labelledby="listen-leave-title" aria-describedby="listen-leave-copy">
        <h2 id="listen-leave-title">Leave this test?</h2>
        <p id="listen-leave-copy">
          You answered {answeredCount} of {allQuestions.length} questions. Leaving now discards those answers before grading.
        </p>
        <div>
          <form method="dialog"><button type="submit" autoFocus>Keep practising</button></form>
          <button type="button" className="listen-primary" onClick={() => {
            leaveConfirmation.current?.close();
            router.push('/listening');
          }}>Leave test</button>
        </div>
      </dialog>
    </main>
  );
}
