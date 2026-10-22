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
  Check
} from 'lucide-react';

interface ReadingModuleProps {
  onOpenDictionary?: (word?: string) => void;
}

export const ReadingModule: React.FC<ReadingModuleProps> = ({ onOpenDictionary }) => {
  const [selectedPassage, setSelectedPassage] = useState<ReadingPassage>(DEFAULT_READING_PASSAGES[0]);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [evaluationResult, setEvaluationResult] = useState<ReadingEvaluationResult | null>(null);
  const [isPassageModalOpen, setIsPassageModalOpen] = useState(false);

  // Timer & Timing Mode
  const [isTimed, setIsTimed] = useState(true);
  const [timerSeconds, setTimerSeconds] = useState(selectedPassage.recommendedTimeMinutes * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Active highlighted paragraph in passage
  const [highlightedPara, setHighlightedPara] = useState<string | null>(null);

  useEffect(() => {
    setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
    setIsTimerRunning(false);
    setUserAnswers({});
    setEvaluationResult(null);
    setHighlightedPara(null);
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
        totalQuestions += 1;
        const uAns = (userAnswers[q.id] || '').trim().toUpperCase();
        const cAns = q.correctAnswer.trim().toUpperCase();
        const isCorrect = uAns === cAns;

        if (isCorrect) correctCount += 1;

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

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header & Passage Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              IELTS Academic Reading
            </span>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
              {selectedPassage.topic}
            </span>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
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
              className={`px-2.5 py-1 rounded transition-all ${
                isTimed ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Timed (20m)
            </button>
            <button
              onClick={() => setIsTimed(false)}
              className={`px-2.5 py-1 rounded transition-all ${
                !isTimed ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Untimed
            </button>
          </div>

          {/* Timer */}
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

          {onOpenDictionary && (
            <button
              onClick={() => onOpenDictionary()}
              className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-xl transition-colors border border-sky-200"
              title="Look up words in Oxford & Cambridge Dictionaries"
            >
              <BookOpen className="w-4 h-4 text-sky-600" />
              <span>Lexicon</span>
              <span className="hidden md:inline text-[10px] font-medium bg-sky-200/70 text-sky-800 px-1.5 py-0.2 rounded">
                OALD / CALD
              </span>
            </button>
          )}

          <button
            onClick={() => setIsPassageModalOpen(true)}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border border-slate-200"
          >
            Select Different Passage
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
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 sticky top-0 bg-white/95 backdrop-blur z-10">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              Reading Passage ({selectedPassage.wordCount} words)
            </span>
            <span className="text-xs text-slate-400">
              Paragraphs labeled A, B, C...
            </span>
          </div>

          <div className="space-y-6 text-slate-800 text-sm sm:text-base leading-relaxed font-serif">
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
                  <span className="inline-block w-7 h-7 rounded-lg bg-indigo-600 text-white font-sans text-xs font-extrabold text-center leading-7 mr-3 select-none">
                    {para.label}
                  </span>
                  <span>{para.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Questions & Explanations */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6 max-h-[85vh] overflow-y-auto">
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
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all disabled:opacity-40"
              >
                Submit for Scoring
              </button>
            ) : (
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Test Scored
              </span>
            )}
          </div>

          {/* Question Groups */}
          <div className="space-y-6">
            {selectedPassage.questionGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="space-y-4">
                <div className="bg-indigo-50/70 border-l-4 border-indigo-600 p-3.5 rounded-r-xl text-xs font-semibold text-slate-800 leading-relaxed">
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
                      className={`p-4 rounded-xl border transition-all ${
                        detailed
                          ? detailed.isCorrect
                            ? 'bg-emerald-50/40 border-emerald-300'
                            : 'bg-rose-50/40 border-rose-300'
                          : 'bg-slate-50/60 border-slate-200 hover:border-slate-300'
                      }`}
                      onMouseEnter={() => {
                        if (q.evidenceParagraph) setHighlightedPara(q.evidenceParagraph);
                      }}
                      onMouseLeave={() => setHighlightedPara(null)}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="w-6 h-6 rounded-md bg-slate-900 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {q.questionNumber}
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800 flex-1">
                          {q.prompt}
                        </p>

                        {detailed && (
                          detailed.isCorrect ? (
                            <span className="text-emerald-600 flex-shrink-0" title="Correct">
                              <CheckCircle2 className="w-5 h-5" />
                            </span>
                          ) : (
                            <span className="text-rose-600 flex-shrink-0" title="Incorrect">
                              <XCircle className="w-5 h-5" />
                            </span>
                          )
                        )}
                      </div>

                      {/* TRUE / FALSE / NOT GIVEN Buttons */}
                      {q.type === 'true_false_not_given' && (
                        <div className="grid grid-cols-3 gap-2 mt-3">
                          {['TRUE', 'FALSE', 'NOT GIVEN'].map((choice) => {
                            const isChosen = userAnswer === choice;
                            const isTheRightAnswer = evaluationResult && q.correctAnswer === choice;

                            return (
                              <button
                                key={choice}
                                type="button"
                                disabled={Boolean(evaluationResult)}
                                onClick={() => handleSelectAnswer(q.id, choice)}
                                className={`py-1.5 px-2 text-xs font-bold rounded-lg border transition-all ${
                                  isTheRightAnswer
                                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                                    : isChosen
                                    ? evaluationResult && !detailed?.isCorrect
                                      ? 'bg-rose-600 text-white border-rose-700'
                                      : 'bg-indigo-600 text-white border-indigo-700'
                                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                                }`}
                              >
                                {choice}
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
                                    ? 'bg-emerald-100/80 border-emerald-400 font-bold text-emerald-950'
                                    : isChosen
                                    ? evaluationResult && !detailed?.isCorrect
                                      ? 'bg-rose-100 border-rose-400 text-rose-950'
                                      : 'bg-indigo-50 border-indigo-500 font-bold text-indigo-950'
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
                            <div className="flex items-center gap-1.5 text-indigo-700 font-bold">
                              <Search className="w-3.5 h-3.5" />
                              <span>Evidence: {detailed.evidenceParagraph}</span>
                            </div>
                          )}

                          {detailed.evidenceSentence && (
                            <blockquote className="italic text-slate-600 bg-white/80 p-2.5 rounded-lg border-l-2 border-indigo-500 text-[11px]">
                              "{detailed.evidenceSentence}"
                            </blockquote>
                          )}

                          <div className="p-2.5 rounded-lg bg-white/90 border border-slate-200 text-slate-700 leading-relaxed">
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
              className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm transition-all disabled:opacity-40"
            >
              Submit Test
            </button>
          )}
        </div>
      </div>

      {/* Switch Passage Modal */}
      {isPassageModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Select IELTS Reading Passage
            </h3>

            <div className="space-y-3">
              {DEFAULT_READING_PASSAGES.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setSelectedPassage(p);
                    setIsPassageModalOpen(false);
                  }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    p.id === selectedPassage.id
                      ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-200'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                      {p.topic}
                    </span>
                    <span className="text-xs text-slate-500">{p.difficulty}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm mb-1">{p.title}</h4>
                  <p className="text-xs text-slate-500">
                    {p.paragraphs.length} paragraphs • {p.recommendedTimeMinutes} mins • {p.questionGroups.flatMap(g => g.questions).length} questions
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setIsPassageModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
