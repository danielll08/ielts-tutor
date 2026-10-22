'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ReadingPassage, ReadingQuestion, ReadingEvaluationResult } from '@/types/reading';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  XCircle,
  Play,
  Pause,
  RotateCcw,
  Search,
  Check,
  Highlighter,
  Trash2,
  Sparkles,
  Layers,
  X
} from 'lucide-react';

interface ReadingModuleProps {
  onOpenDictionary?: (word?: string) => void;
}

export const ReadingModule: React.FC<ReadingModuleProps> = ({ onOpenDictionary }) => {
  const [selectedPassage, setSelectedPassage] = useState<ReadingPassage>(DEFAULT_READING_PASSAGES[0]);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [evaluationResult, setEvaluationResult] = useState<ReadingEvaluationResult | null>(null);
  const [isPassageModalOpen, setIsPassageModalOpen] = useState(false);

  // User text highlights in the passage (stored as phrases)
  const [userHighlights, setUserHighlights] = useState<string[]>([]);
  const [floatingAction, setFloatingAction] = useState<{
    text: string;
    coords: { top: number; left: number };
  } | null>(null);

  // Timer & Timing Mode
  const [isTimed, setIsTimed] = useState(true);
  const [timerSeconds, setTimerSeconds] = useState(selectedPassage.recommendedTimeMinutes * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Active highlighted paragraph in passage for answer evidence
  const [highlightedPara, setHighlightedPara] = useState<string | null>(null);

  useEffect(() => {
    setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
    setIsTimerRunning(false);
    setUserAnswers({});
    setEvaluationResult(null);
    setHighlightedPara(null);
    setUserHighlights([]);
    setFloatingAction(null);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [selectedPassage, isTimed]);

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (isTimed) {
            if (prev <= 1) {
              clearInterval(timerRef.current!);
              setIsTimerRunning(false);
              return 0;
            }
            return prev - 1;
          } else {
            return prev + 1;
          }
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, isTimed]);

  // Passage selection listener for Highlighting & Definition lookup
  useEffect(() => {
    const handleMouseUp = (e: MouseEvent) => {
      setTimeout(() => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed) {
          return;
        }

        const container = document.getElementById('reading-passage-text');
        if (!container) return;

        // Verify selection is within the passage container
        const anchorNode = selection.anchorNode;
        if (!anchorNode || !container.contains(anchorNode)) {
          return;
        }

        const text = selection.toString().trim();
        if (text.length >= 2 && text.length <= 150) {
          try {
            const range = selection.getRangeAt(0);
            const rect = range.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
              const top = rect.top + window.scrollY - 44;
              const left = rect.left + window.scrollX + rect.width / 2;
              setFloatingAction({
                text,
                coords: { top: top > 10 ? top : rect.bottom + window.scrollY + 8, left },
              });
              return;
            }
          } catch {
            // ignore range error
          }
        }
      }, 40);
    };

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('#passage-selection-toolbar')) return;
      setFloatingAction(null);
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  const handleAddHighlight = (phrase: string) => {
    const clean = phrase.trim();
    if (!clean) return;
    if (!userHighlights.includes(clean)) {
      setUserHighlights((prev) => [...prev, clean]);
    }
    setFloatingAction(null);
    window.getSelection()?.removeAllRanges();
  };

  const handleRemoveHighlight = (phrase: string) => {
    setUserHighlights((prev) => prev.filter((h) => h !== phrase));
  };

  const handleClearAllHighlights = () => {
    setUserHighlights([]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectAnswer = (questionId: string, answer: string) => {
    if (evaluationResult) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const calculateBand = (correct: number, total: number): number => {
    const ratio = correct / total;
    if (ratio >= 0.95) return 9.0;
    if (ratio >= 0.88) return 8.5;
    if (ratio >= 0.80) return 8.0;
    if (ratio >= 0.72) return 7.5;
    if (ratio >= 0.63) return 7.0;
    if (ratio >= 0.55) return 6.5;
    if (ratio >= 0.45) return 6.0;
    if (ratio >= 0.35) return 5.5;
    if (ratio >= 0.25) return 5.0;
    return 4.0;
  };

  const handleSubmit = () => {
    let correctCount = 0;
    let totalQuestions = 0;
    const detailedAnswers: ReadingEvaluationResult['detailedAnswers'] = [];

    selectedPassage.questionGroups.forEach((group) => {
      group.questions.forEach((q) => {
        totalQuestions++;
        const isCorrect = userAnswers[q.id]?.trim().toUpperCase() === q.correctAnswer.trim().toUpperCase();
        if (isCorrect) correctCount++;

        detailedAnswers.push({
          questionNumber: q.questionNumber,
          prompt: q.prompt,
          userAnswer: userAnswers[q.id] || '(Unanswered)',
          correctAnswer: q.correctAnswer,
          isCorrect,
          evidenceParagraph: q.evidenceParagraph,
          evidenceSentence: q.evidenceSentence,
          explanation: q.explanation,
        });
      });
    });

    const bandScore = calculateBand(correctCount, totalQuestions);
    const percentage = Math.round((correctCount / totalQuestions) * 100);

    setEvaluationResult({
      totalQuestions,
      correctAnswers: correctCount,
      bandScore,
      percentage,
      detailedAnswers,
    });

    setIsTimerRunning(false);
  };

  const allQuestions = selectedPassage.questionGroups.flatMap((g) => g.questions);
  const answeredCount = Object.keys(userAnswers).filter(k => userAnswers[k]).length;

  // Render paragraph with candidate yellow highlights applied
  const renderParagraphContent = (text: string) => {
    if (userHighlights.length === 0) {
      return <span>{text}</span>;
    }

    const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const sorted = [...userHighlights].sort((a, b) => b.length - a.length);
    const pattern = new RegExp(`(${sorted.map(escapeRegExp).join('|')})`, 'gi');
    const parts = text.split(pattern);

    return (
      <>
        {parts.map((part, index) => {
          const isHighlighted = sorted.some((h) => h.toLowerCase() === part.toLowerCase());
          if (isHighlighted) {
            return (
              <mark
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveHighlight(part);
                }}
                className="bg-amber-200/90 text-slate-900 px-0.5 py-0.5 rounded cursor-pointer hover:bg-amber-300 transition-colors inline"
                title="Highlighted text • Click to remove highlight"
              >
                {part}
              </mark>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Floating Passage Highlight / Define Toolbar */}
      {floatingAction && (
        <div
          id="passage-selection-toolbar"
          style={{
            position: 'absolute',
            top: `${floatingAction.coords.top}px`,
            left: `${floatingAction.coords.left}px`,
            transform: 'translateX(-50%)',
            zIndex: 9999,
          }}
          className="animate-in fade-in zoom-in-95 duration-100 flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-700 shadow-2xl rounded-xl"
        >
          {userHighlights.includes(floatingAction.text) ? (
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleRemoveHighlight(floatingAction.text);
                setFloatingAction(null);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove Highlight</span>
            </button>
          ) : (
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleAddHighlight(floatingAction.text);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <Highlighter className="w-3.5 h-3.5" />
              <span>Highlight</span>
            </button>
          )}

          <div className="h-4 w-px bg-slate-700" />

          {onOpenDictionary && (
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onOpenDictionary(floatingAction.text);
                setFloatingAction(null);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-sky-300 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Define in Lexicon</span>
            </button>
          )}
        </div>
      )}

      {/* Top Header & Passage Switcher */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-md bg-slate-100 text-slate-800 border border-slate-200 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-sky-700" />
              IELTS Academic Reading
            </span>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
              {selectedPassage.topic}
            </span>
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              {selectedPassage.difficulty}
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {selectedPassage.title}
          </h2>
        </div>

        {/* Action Controls & Timer */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Mode Switcher: Timed vs Untimed */}
          <div className="flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200 text-xs font-bold">
            <button
              onClick={() => setIsTimed(true)}
              className={`px-3 py-1 rounded transition-all ${
                isTimed ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Timed (20m)
            </button>
            <button
              onClick={() => setIsTimed(false)}
              className={`px-3 py-1 rounded transition-all ${
                !isTimed ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Untimed
            </button>
          </div>

          {/* Timer Display */}
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 font-mono text-xs sm:text-sm font-bold text-slate-800">
            <Clock className={`w-4 h-4 ${isTimed && timerSeconds < 300 ? 'text-rose-600' : 'text-slate-600'}`} />
            <span className="text-[11px] font-sans font-semibold text-slate-500 uppercase">
              {isTimed ? 'Remaining:' : 'Elapsed:'}
            </span>
            <span>{formatTime(timerSeconds)}</span>
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="p-1 hover:text-slate-900 text-slate-500"
              title={isTimerRunning ? 'Pause' : 'Start'}
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => {
                setIsTimerRunning(false);
                setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
              }}
              className="p-1 hover:text-slate-900 text-slate-400"
              title="Reset Timer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => setIsPassageModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200 shadow-sm"
          >
            <Layers className="w-4 h-4 text-slate-600" />
            <span>Select Passage ({DEFAULT_READING_PASSAGES.length} Available)</span>
          </button>
        </div>
      </div>

      {/* Evaluation Result Banner (If submitted) */}
      {evaluationResult && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 shadow-sm animate-in zoom-in-95 duration-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5 text-center sm:text-left">
              <div className="w-20 h-20 rounded-xl bg-slate-900 border border-slate-800 text-white flex flex-col items-center justify-center flex-shrink-0 shadow-sm">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Reading</span>
                <span className="text-3xl font-extrabold text-sky-400">
                  {evaluationResult.bandScore.toFixed(1)}
                </span>
                <span className="text-[10px] font-medium text-slate-400">IELTS Band</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  Score: {evaluationResult.correctAnswers} / {evaluationResult.totalQuestions} Correct ({evaluationResult.percentage}%)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
                  Sentence-by-sentence text evidence and pedagogical explanations are highlighted below.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setEvaluationResult(null);
                setUserAnswers({});
                setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
              }}
              className="px-5 py-2.5 rounded-lg font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 shadow-sm transition-all active:scale-95"
            >
              Retake Test
            </button>
          </div>
        </div>
      )}

      {/* Main Split-Screen Workspace: Left = Passage, Right = Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Reading Passage */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
          {/* Passage Toolbar with Highlighting Tool Status */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 sticky top-0 bg-white/95 backdrop-blur z-10 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-slate-700" />
                Reading Passage ({selectedPassage.wordCount} words)
              </span>
              <span className="text-xs text-slate-400">
                • Select text to highlight or define
              </span>
            </div>

            {userHighlights.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllHighlights}
                className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-md border border-rose-200 transition-colors"
                title="Remove all yellow marker highlights"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Highlights ({userHighlights.length})</span>
              </button>
            )}
          </div>

          <div
            id="reading-passage-text"
            className="space-y-6 text-slate-800 text-sm sm:text-base leading-relaxed font-serif select-text"
          >
            {selectedPassage.paragraphs.map((para) => {
              const isTargeted = highlightedPara === `Paragraph ${para.label}`;
              return (
                <div
                  key={para.label}
                  id={`para-${para.label}`}
                  className={`p-4 rounded-xl transition-all ${
                    isTargeted
                      ? 'bg-amber-50 border-2 border-amber-400 shadow-md ring-2 ring-amber-200'
                      : 'hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <span className="inline-block w-7 h-7 rounded-md bg-slate-900 text-white font-sans text-xs font-extrabold text-center leading-7 mr-3 select-none shadow-sm">
                    {para.label}
                  </span>
                  {renderParagraphContent(para.text)}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Questions & Explanations */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6 max-h-[85vh] overflow-y-auto">
          {/* Progress & Submit bar */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-700 font-mono">
              Progress: {answeredCount} / {allQuestions.length} answered
            </span>

            {!evaluationResult ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={answeredCount === 0}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm transition-all disabled:opacity-40"
              >
                Submit Test
              </button>
            ) : (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Test Scored
              </span>
            )}
          </div>

          {/* Question Groups */}
          <div className="space-y-6">
            {selectedPassage.questionGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="space-y-4">
                <div className="bg-slate-50 border-l-4 border-slate-800 p-3.5 rounded-r-lg text-xs font-semibold text-slate-800 leading-relaxed font-sans">
                  {group.instructions}
                </div>

                {group.questions.map((q) => {
                  const userAnswer = userAnswers[q.id] || '';
                  const detailed = evaluationResult?.detailedAnswers.find(
                    (d) => d.questionNumber === q.questionNumber
                  );

                  return (
                    <div
                      key={q.id}
                      id={`q-${q.id}`}
                      className={`p-4 rounded-xl border transition-all ${
                        detailed
                          ? detailed.isCorrect
                            ? 'bg-emerald-50/50 border-emerald-300'
                            : 'bg-rose-50/50 border-rose-300'
                          : 'bg-slate-50/60 border-slate-200 hover:border-slate-300'
                      }`}
                      onMouseEnter={() => {
                        if (q.evidenceParagraph) setHighlightedPara(q.evidenceParagraph);
                      }}
                      onMouseLeave={() => setHighlightedPara(null)}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-xs font-bold font-mono text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-sm">
                          Question {q.questionNumber}
                        </span>

                        {detailed && (
                          <span className={`text-xs font-bold flex items-center gap-1 ${
                            detailed.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }`}>
                            {detailed.isCorrect ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3.5 h-3.5" /> Correct: {q.correctAnswer}
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm font-semibold text-slate-900 mb-3 leading-relaxed">
                        {q.prompt}
                      </p>

                      {/* True / False / Not Given Buttons */}
                      {q.type === 'true_false_not_given' && (
                        <div className="grid grid-cols-3 gap-2">
                          {(['TRUE', 'FALSE', 'NOT GIVEN'] as const).map((opt) => {
                            const isChosen = userAnswer === opt;
                            const isTheRightAnswer = evaluationResult && q.correctAnswer === opt;

                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleSelectAnswer(q.id, opt)}
                                disabled={Boolean(evaluationResult)}
                                className={`py-2 px-2 rounded-lg text-xs font-bold border transition-all ${
                                  isTheRightAnswer
                                    ? 'bg-emerald-100 border-emerald-400 text-emerald-950 font-black'
                                    : isChosen
                                    ? evaluationResult && !detailed?.isCorrect
                                      ? 'bg-rose-100 border-rose-400 text-rose-950'
                                      : 'bg-slate-900 border-slate-900 text-white shadow-sm'
                                    : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-700'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Multiple Choice Radios */}
                      {q.type === 'multiple_choice' && q.options && (
                        <div className="space-y-2 mt-3">
                          {q.options.map((opt) => {
                            const letter = opt.substring(0, 1).toUpperCase();
                            const isChosen = userAnswer === letter;
                            const isTheRightAnswer = evaluationResult && q.correctAnswer === letter;

                            return (
                              <div
                                key={opt}
                                onClick={() => handleSelectAnswer(q.id, letter)}
                                className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-all flex items-start gap-2 ${
                                  isTheRightAnswer
                                    ? 'bg-emerald-100/90 border-emerald-400 font-bold text-emerald-950'
                                    : isChosen
                                    ? evaluationResult && !detailed?.isCorrect
                                      ? 'bg-rose-100 border-rose-400 text-rose-950'
                                      : 'bg-slate-900 border-slate-900 font-bold text-white shadow-sm'
                                    : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-700'
                                }`}
                              >
                                <span className="font-mono font-bold">{letter}.</span>
                                <span>{opt.substring(2).trim()}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Detailed Review & Evidence Box (When submitted) */}
                      {detailed && (
                        <div className="mt-3 pt-3 border-t border-slate-200/80 space-y-2 text-xs">
                          {detailed.evidenceParagraph && (
                            <div className="flex items-center gap-1.5 text-slate-900 font-bold">
                              <Search className="w-3.5 h-3.5 text-sky-700" />
                              <span>Evidence: {detailed.evidenceParagraph}</span>
                            </div>
                          )}

                          {detailed.evidenceSentence && (
                            <blockquote className="italic text-slate-700 bg-white p-2.5 rounded-lg border-l-4 border-slate-800 text-[11px] font-serif shadow-sm">
                              "{detailed.evidenceSentence}"
                            </blockquote>
                          )}

                          <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 leading-relaxed">
                            <span className="font-bold text-slate-900 block mb-0.5">Examiner Explanation:</span>
                            {detailed.explanation}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Official CD-IELTS Question Navigator Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mr-2">
            Questions:
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {allQuestions.map((q) => {
              const isAnswered = Boolean(userAnswers[q.id]);
              const detailed = evaluationResult?.detailedAnswers.find(
                (d) => d.questionNumber === q.questionNumber
              );

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    const el = document.getElementById(`q-${q.id}`);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`w-8 h-8 rounded-md text-xs font-bold font-mono transition-all flex items-center justify-center ${
                    detailed
                      ? detailed.isCorrect
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-rose-600 text-white shadow-sm'
                      : isAnswered
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                  title={`Jump to Question ${q.questionNumber}`}
                >
                  {q.questionNumber}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-mono">
            {answeredCount} of {allQuestions.length} answered
          </span>
          {!evaluationResult && (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={answeredCount === 0}
              className="px-5 py-2 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm transition-all disabled:opacity-40"
            >
              Submit Test
            </button>
          )}
        </div>
      </div>

      {/* Switch Passage Modal - Extensive Library */}
      {isPassageModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 sm:p-7 border border-slate-200 max-h-[88vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Cambridge Item Pool
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mt-0.5 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-sky-700" />
                  Select Reading Passage ({DEFAULT_READING_PASSAGES.length} Available)
                </h3>
              </div>
              <button
                onClick={() => setIsPassageModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 overflow-y-auto py-4 flex-1">
              {DEFAULT_READING_PASSAGES.map((p, idx) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setSelectedPassage(p);
                    setIsPassageModalOpen(false);
                  }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between gap-2 ${
                    p.id === selectedPassage.id
                      ? 'border-slate-900 bg-slate-50 ring-2 ring-slate-800'
                      : 'border-slate-200 hover:border-slate-400 hover:bg-slate-50/80 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
                      {p.topic}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded border ${
                      p.difficulty.includes('Easy')
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : p.difficulty.includes('Medium')
                        ? 'bg-sky-50 text-sky-800 border-sky-200'
                        : 'bg-purple-50 text-purple-800 border-purple-200'
                    }`}>
                      {p.difficulty}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">{p.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-mono">
                    <span>{p.paragraphs.length} paragraphs</span>
                    <span>•</span>
                    <span>{p.wordCount} words</span>
                    <span>•</span>
                    <span>{p.questionGroups.flatMap(g => g.questions).length} questions</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
              Click on any passage above to load it into the active exam simulator.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
