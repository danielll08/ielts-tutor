'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Volume2,
  X,
} from 'lucide-react';
import { ReadingPassage } from '@/types/reading';
import { playPronunciation } from '@/lib/speech';
import { LessonCover } from '../LessonCover';
import {
  buildSlideLesson,
  isCorrectLessonOption,
  LessonSlide,
  QuestionSlide,
  QUESTION_TYPE_SHORT_LABELS,
} from './slideLessonModel';
import '../../app/slide-lessons.css';

interface SlideLessonDeckProps {
  passage: ReadingPassage;
  onClose: () => void;
  onStartPractice?: (passage: ReadingPassage) => void;
}

const questionTotalFor = (passage: ReadingPassage) =>
  passage.questionGroups.reduce((sum, group) => sum + group.questions.length, 0);

const interactiveTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  Boolean(target.closest('button, a, input, textarea, select, summary, [contenteditable="true"]'));

export function SlideLessonDeck({ passage, onClose, onStartPractice }: SlideLessonDeckProps) {
  const lesson = useMemo(() => buildSlideLesson(passage), [passage]);
  const { slides, sections } = lesson;
  // #s=<passageId>:<N> trong hash → mở lại/chia sẻ link giữ đúng slide; id
  // kèm theo để hash của bài trước không nhảy vào bài khác.
  const [index, setIndex] = useState(() => {
    if (typeof window === 'undefined') return 0;
    const match = window.location.hash.match(/^#s=([^:]+):(\d+)$/);
    if (!match || match[1] !== passage.id) return 0;
    return Math.max(0, Math.min(Number(match[2]) - 1, slides.length - 1));
  });
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [manualReveals, setManualReveals] = useState<Set<string>>(new Set());
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gestureRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);

  const slide = slides[Math.min(index, slides.length - 1)];
  const isFirst = index === 0;
  const isLast = index === slides.length - 1;
  const questionTotal = questionTotalFor(passage);

  const goTo = (target: number) => {
    const nextIndex = Math.max(0, Math.min(target, slides.length - 1));
    if (nextIndex === index) return;
    setDirection(nextIndex > index ? 'forward' : 'back');
    setIndex(nextIndex);
    window.history.replaceState(null, '', `#s=${passage.id}:${nextIndex + 1}`);
  };

  const finishLesson = () => {
    if (onStartPractice) onStartPractice(passage);
    else onClose();
  };

  const goNext = () => {
    if (isLast) finishLesson();
    else goTo(index + 1);
  };

  const goPrevious = () => goTo(index - 1);

  useEffect(() => {
    rootRef.current?.focus({ preventScroll: true });
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [index]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const fromInteractive = interactiveTarget(event.target);

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (fromInteractive) return;

      if (event.key === 'ArrowRight' || event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault();
        goNext();
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        goPrevious();
      }
      if (event.key === 'Home') {
        event.preventDefault();
        goTo(0);
      }
      if (event.key === 'End') {
        event.preventDefault();
        goTo(slides.length - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const chooseAnswer = (slideKey: string, optionKey: string) => {
    setSelectedAnswers((current) => (current[slideKey] ? current : { ...current, [slideKey]: optionKey }));
  };

  const revealAnswer = (slideKey: string) => {
    setManualReveals((current) => {
      const next = new Set(current);
      next.add(slideKey);
      return next;
    });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (interactiveTarget(event.target)) return;
    gestureRef.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = gestureRef.current;
    gestureRef.current = null;
    if (!start || start.pointerId !== event.pointerId || interactiveTarget(event.target)) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 64 || Math.abs(deltaY) > 96) return;
    if (deltaX < 0) goNext();
    else goPrevious();
  };

  const renderTitleSlide = () => {
    const letters = passage.paragraphs.map((paragraph) => paragraph.label);
    return (
      <div className="slide-title-layout">
        <div className="slide-title-copy">
          <h1>{passage.title}</h1>
          <p>
            Một bài giảng ngắn để đọc có cấu trúc trước khi làm {questionTotal} câu hỏi IELTS Reading.
          </p>
          <dl className="slide-title-facts" aria-label="Thông tin bài đọc">
            <div>
              <dt>{passage.paragraphs.length} đoạn</dt>
              <dd>đọc theo cụm ý</dd>
            </div>
            <div>
              <dt>{passage.recommendedTimeMinutes} phút</dt>
              <dd>thời gian đề xuất</dd>
            </div>
            <div>
              <dt>{questionTotal} câu</dt>
              <dd>{passage.difficulty.replace(/\s*\((Easy|Medium|Hard)\)/, '')}</dd>
            </div>
          </dl>
          <button type="button" className="slide-title-start" onClick={goNext}>
            Bắt đầu đọc
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="slide-title-art" aria-hidden="true">
          <div className="slide-letter-column">
            {letters.map((letter) => <span key={letter}>{letter}</span>)}
          </div>
          <div className="slide-cover-frame">
            <LessonCover src={passage.imageUrl} alt={passage.imageAlt} subject="reading" priority />
          </div>
        </div>
      </div>
    );
  };

  const renderMethodSlide = (current: Extract<LessonSlide, { type: 'method' }>) => (
    <div className="slide-method-layout">
      <div className="slide-method-heading">
        <h2>Đọc để thấy cấu trúc, không đọc từng từ.</h2>
        <p>
          Bài giảng đi theo cách đọc Linearthinking: rút gọn câu, nối ý, rồi đối chiếu thật chặt với câu hỏi.
        </p>
      </div>
      <ol className="slide-method-steps">
        <li>
          <span>1</span>
          <div>
            <h3>Đọc mạch đoạn</h3>
            <p>Nhìn ý chính của từng đoạn trước khi săn một chi tiết nhỏ.</p>
          </div>
        </li>
        <li>
          <span>2</span>
          <div>
            <h3>Rút gọn câu</h3>
            <p>Giữ mệnh đề chính, tạm gác ví dụ và phần bổ nghĩa dài.</p>
          </div>
        </li>
        <li>
          <span>3</span>
          <div>
            <h3>Đối chiếu paraphrase</h3>
            <p>So nghĩa với bài đọc; không trả lời bằng kiến thức bên ngoài.</p>
          </div>
        </li>
      </ol>
      {current.questionTypes.length > 0 && (
        <div className="slide-method-types">
          <span>Trong bài này</span>
          <div>
            {current.questionTypes.map((type) => (
              <em key={type}>{QUESTION_TYPE_SHORT_LABELS[type]}</em>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderPassageSlide = (current: Extract<LessonSlide, { type: 'passage' }>) => (
    <div className="slide-passage-layout">
      <div className="slide-paragraph-marker" aria-hidden="true">
        <span>{current.paragraphLabel}</span>
      </div>
      <article className="slide-passage-copy">
        <div className="slide-passage-location">
          <span>Đoạn {current.paragraphLabel}</span>
          <span>{current.chunkIndex + 1} / {current.chunkCount}</span>
        </div>
        <p>{current.text}</p>
      </article>
    </div>
  );

  const renderVocabularySlide = (current: Extract<LessonSlide, { type: 'vocabulary' }>) => (
    <div className="slide-vocab-layout">
      <div className="slide-vocab-count">{current.itemIndex + 1} / {current.itemCount} · từ vựng</div>
      <div className="slide-vocab-heading">
        <h2>{current.item.term}</h2>
        <button
          type="button"
          className="slide-audio-button"
          onClick={() => void playPronunciation(current.item.term)}
          aria-label={`Nghe phát âm ${current.item.term}`}
        >
          <Volume2 size={19} aria-hidden="true" />
        </button>
      </div>
      <div className="slide-vocab-meta">
        {current.item.partOfSpeech && <span>{current.item.partOfSpeech}</span>}
        {current.item.phonetic && <span>{current.item.phonetic}</span>}
      </div>
      <p className="slide-vocab-definition">{current.item.definition}</p>
      {current.item.contextSentence && (
        <blockquote>
          <span>Trong bài đọc</span>
          <p>“{current.item.contextSentence}”</p>
        </blockquote>
      )}
    </div>
  );

  const renderQuestionSlide = (current: QuestionSlide) => {
    const selected = selectedAnswers[current.key];
    const manuallyRevealed = manualReveals.has(current.key);
    const answerShown = Boolean(selected || manuallyRevealed);
    const selectedOption = current.options.find((option) => option.key === selected);
    const selectedCorrect = selectedOption ? isCorrectLessonOption(selectedOption, current.question.correctAnswer) : undefined;
    const thinking = current.question.linearThinking;

    return (
      <div className="slide-question-layout">
        <div className="slide-question-heading">
          <span>Câu {String(current.question.questionNumber).padStart(2, '0')}</span>
          <em>{QUESTION_TYPE_SHORT_LABELS[current.questionType]}</em>
        </div>
        <h2>{current.question.prompt}</h2>
        <p className="slide-question-instructions">{current.instructions}</p>

        {current.options.length > 0 ? (
          <div className="slide-option-list" role="list" aria-label="Các lựa chọn">
            {current.options.map((option) => {
              const isSelected = selected === option.key;
              const isCorrect = isCorrectLessonOption(option, current.question.correctAnswer);
              const stateClass = answerShown
                ? isCorrect
                  ? 'is-correct'
                  : isSelected
                    ? 'is-incorrect'
                    : 'is-muted'
                : '';
              return (
                <button
                  key={option.key}
                  type="button"
                  disabled={answerShown}
                  className={`slide-option ${stateClass}`}
                  onClick={() => chooseAnswer(current.key, option.key)}
                >
                  <span>{option.key}</span>
                  <strong>{option.label}</strong>
                  {answerShown && isCorrect && <Check size={18} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        ) : (
          !answerShown && (
            <button type="button" className="slide-reveal-button" onClick={() => revealAnswer(current.key)}>
              Xem đáp án và cách nghĩ
            </button>
          )
        )}

        {answerShown && (
          <div className={`slide-answer-panel ${selectedCorrect === false ? 'needs-work' : ''}`}>
            <div className="slide-answer-verdict">
              <span>
                {selected
                  ? selectedCorrect
                    ? 'Đúng rồi.'
                    : 'Chưa đúng.'
                  : 'Đáp án'}
              </span>
              <strong>{current.question.correctAnswer}</strong>
            </div>
            <p>{current.question.explanation}</p>
            {current.question.evidenceSentence && (
              <blockquote>
                <span>{current.question.evidenceParagraph || 'Bài đọc'}</span>
                <p>“{current.question.evidenceSentence}”</p>
              </blockquote>
            )}
            {thinking && (thinking.analyzePredict || thinking.coreIdeaConnection || thinking.distractorAnalysis) && (
              <details>
                <summary>Cách đọc nhanh và bẫy dễ nhầm</summary>
                {thinking.analyzePredict && <p><strong>Phân tích:</strong> {thinking.analyzePredict}</p>}
                {thinking.coreIdeaConnection && <p><strong>Liên kết ý:</strong> {thinking.coreIdeaConnection}</p>}
                {thinking.distractorAnalysis && <p><strong>Bẫy:</strong> {thinking.distractorAnalysis}</p>}
              </details>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderSummarySlide = (current: Extract<LessonSlide, { type: 'summary' }>) => {
    const vocabSection = sections.find((section) => section.id === 'vocabulary');
    return (
      <div className="slide-summary-layout">
        <div className="slide-summary-copy">
          <h2>Đọc chậm một lần. Trả lời chắc từng câu.</h2>
          <ul>
            <li>Đặt mạch {passage.paragraphs.length} đoạn trước khi tìm chi tiết.</li>
            <li>Gạch từ khóa, rồi đối chiếu paraphrase với đúng một câu trong bài.</li>
            <li>Làm {questionTotal} câu trong {passage.recommendedTimeMinutes} phút và chữa kỹ từng lỗi.</li>
          </ul>
          <div className="slide-summary-actions">
            <button type="button" className="slide-title-start" onClick={finishLesson}>
              {onStartPractice ? 'Làm bài ngay' : 'Hoàn thành bài giảng'}
              {onStartPractice ? <BookOpen size={18} aria-hidden="true" /> : <Check size={18} aria-hidden="true" />}
            </button>
            {vocabSection && (
              <button type="button" className="slide-quiet-action" onClick={() => goTo(vocabSection.start)}>
                Xem lại từ vựng
              </button>
            )}
          </div>
        </div>
        <div className="slide-summary-rail" aria-hidden="true">
          {passage.paragraphs.map((paragraph) => <span key={paragraph.label}>{paragraph.label}</span>)}
        </div>
      </div>
    );
  };

  const renderSlide = (current: LessonSlide) => {
    switch (current.type) {
      case 'title':
        return renderTitleSlide();
      case 'method':
        return renderMethodSlide(current);
      case 'passage':
        return renderPassageSlide(current);
      case 'vocabulary':
        return renderVocabularySlide(current);
      case 'question':
        return renderQuestionSlide(current);
      case 'summary':
        return renderSummarySlide(current);
      default:
        return null;
    }
  };

  return (
    <div
      ref={rootRef}
      className="slide-lesson-deck"
      data-slide-type={slide.type}
      role="dialog"
      aria-modal="true"
      aria-label={`Bài giảng dạng slide: ${passage.title}`}
      tabIndex={-1}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <header className="slide-deck-header">
        <div className="slide-deck-context">
          <span>Bài giảng Reading</span>
          <strong>{passage.title}</strong>
        </div>
        <div className="slide-deck-status">
          <span className="slide-deck-counter">
            <strong>{index + 1}</strong> / {slides.length}
          </span>
          <button type="button" className="slide-close-button" onClick={onClose} aria-label="Thoát bài giảng">
            <X size={19} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="slide-stage" ref={stageRef}>
        {!isFirst && (
          <button type="button" className="slide-click-zone slide-click-zone--previous" onClick={goPrevious} aria-label="Slide trước" />
        )}
        <div
          key={slide.key}
          className={`slide-lesson-slide slide-lesson-slide--${slide.type}`}
          data-direction={direction}
        >
          {renderSlide(slide)}
        </div>
        {!isLast && (
          <button type="button" className="slide-click-zone slide-click-zone--next" onClick={goNext} aria-label="Slide tiếp theo" />
        )}
      </div>

      <footer className="slide-deck-footer">
        <div className="slide-overall-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${(index + 1) / slides.length})` }} />
        </div>
        <div className="slide-footer-row">
          <div className="slide-keyboard-hint" aria-hidden="true">
            <span>←</span><span>→</span><span>Space</span><span>Esc</span>
          </div>
          <nav className="slide-section-nav" aria-label="Phần của bài giảng">
            {sections.map((section) => {
              const active = index >= section.start && index <= section.end;
              const complete = index > section.end;
              return (
                <button
                  key={section.id}
                  type="button"
                  style={{ flexGrow: section.count }}
                  className={active ? 'is-active' : complete ? 'is-complete' : ''}
                  aria-current={active ? 'step' : undefined}
                  onClick={() => goTo(section.start)}
                >
                  <span>{section.label}</span>
                </button>
              );
            })}
          </nav>
          <div className="slide-nav-actions">
            <button type="button" className="slide-nav-button" onClick={goPrevious} disabled={isFirst}>
              <ChevronLeft size={18} aria-hidden="true" />
              <span>Trước</span>
            </button>
            <button type="button" className="slide-nav-button slide-nav-button--next" onClick={goNext}>
              <span>{isLast ? (onStartPractice ? 'Làm bài' : 'Hoàn thành') : 'Tiếp'}</span>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      <div className="sr-only" aria-live="polite">
        Slide {index + 1} trên {slides.length}: {slide.type === 'passage' ? `Đoạn ${slide.paragraphLabel}` : slide.type}
      </div>
    </div>
  );
}
