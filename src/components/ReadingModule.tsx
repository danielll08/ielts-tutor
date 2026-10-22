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
  X,
  LogOut,
  ChevronLeft,
  FileText
} from 'lucide-react';

interface ReadingModuleProps {
  onOpenDictionary?: (word?: string) => void;
  onExamModeChange?: (inExam: boolean) => void;
}

export const ReadingModule: React.FC<ReadingModuleProps> = ({
  onOpenDictionary,
  onExamModeChange,
}) => {
  // Navigation State: 'catalog' (select test) vs 'exam' (actual exam room)
  const [readingMode, setReadingMode] = useState<'catalog' | 'exam'>('catalog');
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'p1' | 'p2' | 'p3'>('all');

  const [selectedPassage, setSelectedPassage] = useState<ReadingPassage>(DEFAULT_READING_PASSAGES[0]);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [evaluationResult, setEvaluationResult] = useState<ReadingEvaluationResult | null>(null);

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

  // Notify parent of initial mode
  useEffect(() => {
    onExamModeChange?.(readingMode === 'exam');
  }, [readingMode, onExamModeChange]);

  // Reset exam state whenever a new passage or timing mode is activated
  useEffect(() => {
    if (readingMode === 'exam') {
      setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
      setIsTimerRunning(true);
      setUserAnswers({});
      setEvaluationResult(null);
      setHighlightedPara(null);
      setUserHighlights([]);
      setFloatingAction(null);
    } else {
      setIsTimerRunning(false);
    }
    if (timerRef.current) clearInterval(timerRef.current);
  }, [selectedPassage, isTimed, readingMode]);

  // Timer ticker
  useEffect(() => {
    if (isTimerRunning && readingMode === 'exam') {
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
  }, [isTimerRunning, isTimed, readingMode]);

  // Passage selection listener for Highlighting & Definition lookup
  useEffect(() => {
    if (readingMode !== 'exam') return;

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
  }, [readingMode]);

  const handleStartExam = (passage: ReadingPassage, timed: boolean) => {
    setSelectedPassage(passage);
    setIsTimed(timed);
    setUserAnswers({});
    setEvaluationResult(null);
    setHighlightedPara(null);
    setUserHighlights([]);
    setFloatingAction(null);
    setTimerSeconds(timed ? passage.recommendedTimeMinutes * 60 : 0);
    setIsTimerRunning(true);
    setReadingMode('exam');
    onExamModeChange?.(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitExam = () => {
    const answeredCount = Object.keys(userAnswers).filter((k) => userAnswers[k]).length;
    if (answeredCount > 0 && !evaluationResult) {
      const confirmed = window.confirm(
        'Are you sure you want to quit the current reading test? Any answers in progress will be lost.'
      );
      if (!confirmed) return;
    }
    setReadingMode('catalog');
    setEvaluationResult(null);
    setUserAnswers({});
    setIsTimerRunning(false);
    onExamModeChange?.(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    const allQuestions = selectedPassage.questionGroups.flatMap((g) => g.questions);
    let correctCount = 0;
    const totalQuestions = allQuestions.length;

    const detailedAnswers: ReadingEvaluationResult['detailedAnswers'] = [];

    selectedPassage.questionGroups.forEach((group) => {
      group.questions.forEach((q) => {
        const userAnswer = userAnswers[q.id] || '';
        const isCorrect = userAnswer.toUpperCase() === q.correctAnswer.toUpperCase();
        if (isCorrect) correctCount++;

        detailedAnswers.push({
          questionNumber: q.questionNumber,
          prompt: q.prompt,
          userAnswer: userAnswer || '(unanswered)',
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
  const answeredCount = Object.keys(userAnswers).filter((k) => userAnswers[k]).length;

  // Filter passages in catalog view
  const filteredPassages = DEFAULT_READING_PASSAGES.filter((p) => {
    if (catalogFilter === 'all') return true;
    if (catalogFilter === 'p1') return p.difficulty.toLowerCase().includes('passage 1');
    if (catalogFilter === 'p2') return p.difficulty.toLowerCase().includes('passage 2');
    if (catalogFilter === 'p3') return p.difficulty.toLowerCase().includes('passage 3');
    return true;
  });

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

  // =========================================================================
  // VIEW 1: CATALOG VIEW - BROWSE & SELECT READING PASSAGE
  // =========================================================================
  if (readingMode === 'catalog') {
    return (
      <div className="space-y-7 animate-in fade-in duration-300">
        {/* Editorial Header */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200 uppercase tracking-wide">
                Official Item Pool
              </span>
              <span className="text-xs text-slate-500">
                Select a reading test with Timed Exam or Untimed Practice
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              IELTS Reading Examination
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Choose an authentic Cambridge Academic Reading passage below. You can take it under <strong>Timed Exam</strong> conditions (20 minutes countdown) or as <strong>Untimed Practice</strong> at your own pace.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
            <BookOpen className="w-4 h-4 text-sky-700" />
            <span>{DEFAULT_READING_PASSAGES.length} Tests Ready</span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: `All Passages (${DEFAULT_READING_PASSAGES.length})` },
            { id: 'p1', label: 'Passage 1 (Foundation)' },
            { id: 'p2', label: 'Passage 2 (Moderate)' },
            { id: 'p3', label: 'Passage 3 (Advanced)' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setCatalogFilter(f.id as any)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 ease-out whitespace-nowrap active:scale-[0.98] cursor-pointer ${
                catalogFilter === f.id
                  ? 'bg-slate-900 text-white shadow-sm ring-1 ring-slate-900/10'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/90 shadow-sm'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Reading Passage Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPassages.map((passage) => {
            const totalQ = passage.questionGroups.flatMap((g) => g.questions).length;
            const excerpt = passage.paragraphs[0]?.text || '';
            const preview = excerpt.length > 175 ? excerpt.substring(0, 175) + '...' : excerpt;

            return (
              <div
                key={passage.id}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_24px_-8px_rgba(15,23,42,0.08),0_4px_6px_-2px_rgba(15,23,42,0.03)] hover:border-slate-350 transition-all duration-200 group"
              >
                <div
                  onClick={() => handleStartExam(passage, true)}
                  className="cursor-pointer"
                >
                  {/* Meta Tags */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-2.5 py-0.5 text-[11px] font-bold rounded-md border ${
                        passage.difficulty.includes('Passage 1')
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : passage.difficulty.includes('Passage 2')
                          ? 'bg-sky-50 text-sky-800 border-sky-200'
                          : 'bg-purple-50 text-purple-800 border-purple-200'
                      }`}
                    >
                      {passage.difficulty}
                    </span>

                    <div className="flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {passage.recommendedTimeMinutes}m
                      </span>
                      <span>•</span>
                      <span>~{passage.wordCount}w</span>
                    </div>
                  </div>

                  {/* Topic Tag */}
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 mb-2.5">
                    <BookOpen className="w-3 h-3 text-sky-700" />
                    {passage.topic}
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-sky-800 transition-colors line-clamp-2">
                    {passage.title}
                  </h3>

                  {/* Paragraph A Excerpt */}
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4 font-serif">
                    {preview}
                  </p>

                  <div className="text-[11px] font-semibold text-slate-400 font-mono tabular-nums mb-2">
                    {totalQ} Questions • {passage.paragraphs.length} Paragraphs (A-{String.fromCharCode(64 + passage.paragraphs.length)})
                  </div>
                </div>

                {/* 2 Options Direct on Each Card */}
                <div className="grid grid-cols-2 gap-2 mt-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleStartExam(passage, true)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                    title="Simulate official exam with countdown timer (20m)"
                  >
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    <span>Timed ({passage.recommendedTimeMinutes}m)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStartExam(passage, false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 shadow-sm transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                    title="Self-paced practice without time limits"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-slate-600" />
                    <span>Untimed</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: REAL EXAM ROOM - ONLY THIS TEST APPEARS ON SCREEN
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col -mx-4 sm:-mx-6 lg:-mx-8 -my-8">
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

      {/* Official CD-IELTS Header */}
      <div className="bg-[#0c2340] text-white px-6 py-3 flex items-center justify-between sticky top-0 z-30 shadow-md border-b border-white/10 flex-wrap gap-3">
        <div className="flex items-center gap-4">
          <button
            onClick={handleExitExam}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
            title="Return to Reading test catalog"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Quit Exam</span>
          </button>

          <div className="h-5 w-px bg-white/20 hidden sm:block" />

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white tracking-wide uppercase">
                IELTS on Computer
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-sky-300 font-mono tabular-nums">
                Candidate ID: 041832
              </span>
            </div>
            <p className="text-[11px] text-slate-300 font-medium line-clamp-1">
              {selectedPassage.title}
            </p>
          </div>
        </div>

        {/* Live Timing Mode Toggle + Countdown Indicator + Lexicon */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Timing Mode Switcher */}
          <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/20 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setIsTimed(true)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                isTimed ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-300 hover:text-white'
              }`}
              title="Countdown timer mode (20 minutes)"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Timed ({selectedPassage.recommendedTimeMinutes}m)</span>
            </button>

            <button
              type="button"
              onClick={() => setIsTimed(false)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                !isTimed ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-300 hover:text-white'
              }`}
              title="Untimed practice mode"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Untimed</span>
            </button>
          </div>

          {/* Live Timer Display */}
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/20 font-mono tabular-nums text-xs sm:text-sm font-bold text-white">
            <Clock className={`w-3.5 h-3.5 ${isTimed && timerSeconds < 300 ? 'text-rose-400 animate-pulse' : 'text-sky-300'}`} />
            <span className="text-[10px] font-sans font-semibold text-slate-300 uppercase hidden sm:inline">
              {isTimed ? 'Remaining:' : 'Elapsed:'}
            </span>
            <span>{formatTime(timerSeconds)}</span>
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="p-1 hover:text-sky-300 text-slate-300 transition-colors cursor-pointer"
              title={isTimerRunning ? 'Pause timer' : 'Start timer'}
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => {
                setIsTimerRunning(false);
                setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
              }}
              className="p-1 hover:text-sky-300 text-slate-400 transition-colors cursor-pointer"
              title="Reset timer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Lexicon Action */}
          {onOpenDictionary && (
            <button
              onClick={() => onOpenDictionary()}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-200 bg-sky-900/70 hover:bg-sky-800 rounded-lg border border-sky-700/60 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-sm"
              title="Look up words in Oxford & Cambridge Dictionaries"
            >
              <BookOpen className="w-3.5 h-3.5 text-sky-300" />
              <span className="hidden sm:inline">Lexicon (OALD / CALD)</span>
              <span className="sm:hidden">Lexicon</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Split-Screen Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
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

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setEvaluationResult(null);
                    setUserAnswers({});
                    setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
                    setIsTimerRunning(true);
                  }}
                  className="px-5 py-2.5 rounded-lg font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 shadow-sm transition-all active:scale-95"
                >
                  Retake Test
                </button>

                <button
                  onClick={handleExitExam}
                  className="px-4 py-2.5 rounded-lg font-bold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 shadow-sm transition-all active:scale-95 flex items-center gap-1.5"
                >
                  <LogOut className="w-4 h-4 text-slate-500" />
                  <span>Return to Test Bank</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Split-Screen Workspace: Left = Passage, Right = Questions */}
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
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-lg bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                        {para.label}
                      </span>
                      <p className="flex-1 text-slate-800 leading-relaxed font-serif">
                        {renderParagraphContent(para.text)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Official Questions Pane */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-slate-700" />
                Questions Pane
              </span>
              <span className="text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                {answeredCount} / {allQuestions.length} answered
              </span>
            </div>

            {selectedPassage.questionGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="space-y-4">
                <div className="bg-slate-50 border-l-4 border-slate-800 p-3.5 rounded-r-lg">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide mb-1">
                    Questions {group.questions[0].questionNumber} - {group.questions[group.questions.length - 1].questionNumber}
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-serif">
                    {group.instructions}
                  </p>
                </div>

                {group.questions.map((q) => {
                  const userAnswer = userAnswers[q.id];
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
                            ? 'bg-emerald-50/70 border-emerald-300'
                            : 'bg-rose-50/70 border-rose-300'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <div className="flex items-start gap-2.5">
                          <span className="w-6 h-6 rounded-md bg-slate-100 border border-slate-300 text-slate-800 font-mono font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                            {q.questionNumber}
                          </span>
                          <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                            {q.prompt}
                          </p>
                        </div>

                        {detailed && (
                          <span className="flex-shrink-0">
                            {detailed.isCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            ) : (
                              <XCircle className="w-5 h-5 text-rose-600" />
                            )}
                          </span>
                        )}
                      </div>

                      {/* True / False / Not Given Option Buttons */}
                      {q.type === 'true_false_not_given' && (
                        <div className="grid grid-cols-3 gap-2 mt-3">
                          {['TRUE', 'FALSE', 'NOT GIVEN'].map((opt) => {
                            const isChosen = userAnswer === opt;
                            const isTheRightAnswer = evaluationResult && q.correctAnswer === opt;

                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleSelectAnswer(q.id, opt)}
                                className={`py-2 px-2 rounded-lg text-xs font-bold transition-all border ${
                                  isTheRightAnswer
                                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                                    : isChosen
                                    ? evaluationResult && !detailed?.isCorrect
                                      ? 'bg-rose-600 border-rose-600 text-white shadow-sm'
                                      : 'bg-slate-900 border-slate-900 text-white shadow-sm'
                                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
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
                            <button
                              type="button"
                              onClick={() => {
                                const ep = detailed.evidenceParagraph;
                                if (!ep) return;
                                setHighlightedPara(ep);
                                const label = ep.replace('Paragraph ', '').trim();
                                const el = document.getElementById(`para-${label}`);
                                if (el) {
                                  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                }
                              }}
                              className="flex items-center gap-1.5 text-sky-800 hover:text-sky-950 font-bold underline cursor-pointer"
                              title="Jump to this paragraph in the passage"
                            >
                              <Search className="w-3.5 h-3.5 text-sky-700" />
                              <span>Evidence: {detailed.evidenceParagraph} (Click to locate)</span>
                            </button>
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

        {/* Official CD-IELTS Question Navigator Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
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
                    className={`w-8 h-8 rounded-lg text-xs font-bold font-mono tabular-nums transition-all duration-150 ease-out active:scale-[0.98] flex items-center justify-center cursor-pointer ${
                      detailed
                        ? detailed.isCorrect
                          ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-700/20'
                          : 'bg-rose-600 text-white shadow-sm ring-1 ring-rose-700/20'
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
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              {answeredCount} of {allQuestions.length} answered
            </span>
            {!evaluationResult && (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={answeredCount === 0}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm transition-all duration-150 ease-out disabled:opacity-40 active:scale-[0.98] cursor-pointer"
              >
                Submit Test
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
