'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ReadingPassage,
  ReadingQuestion,
  ReadingEvaluationResult,
  QuestionGroup,
  ReadingVocabItem
} from '@/types/reading';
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
  FileText,
  Type,
  Columns,
  StickyNote,
  Bookmark,
  ArrowRight,
  ExternalLink,
  ListFilter,
  Maximize2,
  Minimize2
} from 'lucide-react';

interface ReadingModuleProps {
  onOpenDictionary?: (word?: string) => void;
  onExamModeChange?: (inExam: boolean) => void;
}

type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink';

interface UserHighlight {
  text: string;
  color: HighlightColor;
}

const HIGHLIGHT_CLASSES: Record<HighlightColor, { bg: string; hover: string; swatch: string; name: string }> = {
  yellow: {
    bg: 'bg-amber-200/90 text-slate-900',
    hover: 'hover:bg-amber-300',
    swatch: 'bg-amber-300',
    name: 'Yellow'
  },
  green: {
    bg: 'bg-emerald-200/90 text-slate-900',
    hover: 'hover:bg-emerald-300',
    swatch: 'bg-emerald-300',
    name: 'Green'
  },
  blue: {
    bg: 'bg-sky-200/90 text-slate-900',
    hover: 'hover:bg-sky-300',
    swatch: 'bg-sky-300',
    name: 'Blue'
  },
  pink: {
    bg: 'bg-pink-200/90 text-slate-900',
    hover: 'hover:bg-pink-300',
    swatch: 'bg-pink-300',
    name: 'Pink'
  }
};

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

  // Split-Screen Layout Ratio (Passage % vs Questions %)
  const [splitRatio, setSplitRatio] = useState<number>(54); // Default 54% passage, 46% questions
  const [isDraggingSplitter, setIsDraggingSplitter] = useState(false);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);

  // Typography Size
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');

  // Multi-color user text highlights
  const [userHighlights, setUserHighlights] = useState<UserHighlight[]>([]);
  const [floatingAction, setFloatingAction] = useState<{
    text: string;
    coords: { top: number; left: number };
  } | null>(null);

  // User Marginal Notes per paragraph
  const [userNotes, setUserNotes] = useState<Record<string, string>>({});
  const [openNoteParagraph, setOpenNoteParagraph] = useState<string | null>(null);

  // Vocabulary Slide-over Drawer
  const [isVocabDrawerOpen, setIsVocabDrawerOpen] = useState(false);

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

  // Handle drag splitter between passage and questions
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingSplitter || !splitContainerRef.current) return;
      const rect = splitContainerRef.current.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const percent = Math.min(Math.max((currentX / rect.width) * 100, 32), 68);
      setSplitRatio(Math.round(percent));
    };

    const handleMouseUp = () => {
      if (isDraggingSplitter) {
        setIsDraggingSplitter(false);
      }
    };

    if (isDraggingSplitter) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingSplitter]);

  // Reset exam state whenever a new passage or timing mode is activated
  useEffect(() => {
    if (readingMode === 'exam') {
      setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
      setIsTimerRunning(true);
      setUserAnswers({});
      setEvaluationResult(null);
      setHighlightedPara(null);
      setUserHighlights([]);
      setUserNotes({});
      setOpenNoteParagraph(null);
      setFloatingAction(null);
      setIsVocabDrawerOpen(false);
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
              const top = rect.top + window.scrollY - 52;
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
    setUserNotes({});
    setOpenNoteParagraph(null);
    setFloatingAction(null);
    setIsVocabDrawerOpen(false);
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

  const handleAddHighlight = (phrase: string, color: HighlightColor = 'yellow') => {
    const clean = phrase.trim();
    if (!clean) return;
    setUserHighlights((prev) => {
      const filtered = prev.filter((h) => h.text.toLowerCase() !== clean.toLowerCase());
      return [...filtered, { text: clean, color }];
    });
    setFloatingAction(null);
    window.getSelection()?.removeAllRanges();
  };

  const handleRemoveHighlight = (phrase: string) => {
    setUserHighlights((prev) => prev.filter((h) => h.text.toLowerCase() !== phrase.toLowerCase()));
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
        const rawUserAnswer = userAnswers[q.id] || '';
        const cleanUserAnswer = rawUserAnswer.trim();

        let isCorrect = false;
        if (q.acceptableAnswers && q.acceptableAnswers.length > 0) {
          isCorrect = q.acceptableAnswers.some(
            (ans) => ans.trim().toLowerCase() === cleanUserAnswer.toLowerCase()
          );
        } else {
          isCorrect = cleanUserAnswer.toUpperCase() === q.correctAnswer.trim().toUpperCase();
        }

        if (isCorrect) correctCount++;

        detailedAnswers.push({
          questionNumber: q.questionNumber,
          prompt: q.prompt,
          userAnswer: cleanUserAnswer || '(unanswered)',
          correctAnswer: q.correctAnswer,
          isCorrect,
          evidenceParagraph: q.evidenceParagraph,
          evidenceSentence: q.evidenceSentence,
          explanation: q.explanation,
          linearThinking: q.linearThinking,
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
  const answeredCount = Object.keys(userAnswers).filter((k) => userAnswers[k]?.trim()).length;

  // Filter passages in catalog view
  const filteredPassages = DEFAULT_READING_PASSAGES.filter((p) => {
    if (catalogFilter === 'all') return true;
    if (catalogFilter === 'p1') return p.difficulty.toLowerCase().includes('passage 1');
    if (catalogFilter === 'p2') return p.difficulty.toLowerCase().includes('passage 2');
    if (catalogFilter === 'p3') return p.difficulty.toLowerCase().includes('passage 3');
    return true;
  });

  // Render paragraph with candidate multi-color highlights applied
  const renderParagraphContent = (text: string) => {
    if (userHighlights.length === 0) {
      return <span>{text}</span>;
    }

    const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const sorted = [...userHighlights].sort((a, b) => b.text.length - a.text.length);
    const pattern = new RegExp(`(${sorted.map((h) => escapeRegExp(h.text)).join('|')})`, 'gi');
    const parts = text.split(pattern);

    return (
      <>
        {parts.map((part, index) => {
          const match = sorted.find((h) => h.text.toLowerCase() === part.toLowerCase());
          if (match) {
            const config = HIGHLIGHT_CLASSES[match.color] || HIGHLIGHT_CLASSES.yellow;
            return (
              <mark
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveHighlight(part);
                }}
                className={`${config.bg} ${config.hover} px-1 py-0.5 rounded cursor-pointer transition-colors inline shadow-xs`}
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

  // Helper to jump to passage location and flash
  const handleLocateInPassage = (evidenceParagraph?: string) => {
    if (!evidenceParagraph) return;
    setHighlightedPara(evidenceParagraph);
    const label = evidenceParagraph.replace(/Paragraph\s*/i, '').trim();
    const el = document.getElementById(`para-${label}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('animate-pulse');
      setTimeout(() => el.classList.remove('animate-pulse'), 1500);
    }
  };

  // Font size classes
  const fontClass =
    fontSize === 'sm'
      ? 'text-xs sm:text-sm leading-relaxed'
      : fontSize === 'lg'
      ? 'text-base sm:text-lg leading-loose'
      : 'text-sm sm:text-base leading-relaxed';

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
                Authentic Cambridge Academic & General Reading Tests
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              IELTS Reading Examination Hall
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Experience the authentic computer-delivered IELTS testing environment with multi-color highlighter, interactive question types (Matching Headings, Studies & Summary Completion), and DOL-style Linear Thinking answer rationales.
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
            const isFeatured = passage.id === 'rd-flower-power';

            return (
              <div
                key={passage.id}
                className={`bg-white border rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all duration-200 group relative ${
                  isFeatured ? 'border-sky-300 ring-2 ring-sky-100' : 'border-slate-200 hover:border-slate-350'
                }`}
              >
                {isFeatured && (
                  <div className="absolute -top-3 left-6 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-sky-600 text-white shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-sky-200" />
                    <span>Featured DOL Test</span>
                  </div>
                )}

                <div
                  onClick={() => handleStartExam(passage, true)}
                  className="cursor-pointer"
                >
                  {/* Meta Tags */}
                  <div className="flex items-center justify-between gap-2 mb-3 mt-1">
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
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 mb-2">
                    <BookOpen className="w-3 h-3 text-sky-700" />
                    {passage.topic}
                  </div>

                  {passage.subtitle && (
                    <div className="text-[11px] font-semibold text-sky-700 mb-1">
                      {passage.subtitle}
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-sky-800 transition-colors line-clamp-2">
                    {passage.title}
                  </h3>

                  {/* Paragraph A Excerpt */}
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4 font-serif">
                    {preview}
                  </p>

                  <div className="text-[11px] font-semibold text-slate-400 font-mono tabular-nums mb-2 flex items-center justify-between">
                    <span>{totalQ} Questions • {passage.paragraphs.length} Paragraphs (A-{String.fromCharCode(64 + passage.paragraphs.length)})</span>
                    {passage.vocabularyList && (
                      <span className="text-sky-600 font-sans text-[11px] font-bold">
                        {passage.vocabularyList.length} Vocab Terms
                      </span>
                    )}
                  </div>
                </div>

                {/* 2 Options Direct on Each Card */}
                <div className="grid grid-cols-2 gap-2 mt-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleStartExam(passage, true)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-xs transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                    title="Simulate official exam with countdown timer (20m)"
                  >
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    <span>Timed ({passage.recommendedTimeMinutes}m)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStartExam(passage, false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 shadow-xs transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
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
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col -mx-4 sm:-mx-6 lg:-mx-8 -my-8 select-none">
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
          className="animate-in fade-in zoom-in-95 duration-100 flex items-center gap-1.5 p-1.5 bg-slate-900/95 backdrop-blur border border-slate-700 shadow-2xl rounded-xl"
        >
          {/* Multi-color swatches */}
          <div className="flex items-center gap-1 px-1">
            {(['yellow', 'green', 'blue', 'pink'] as HighlightColor[]).map((c) => (
              <button
                key={c}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleAddHighlight(floatingAction.text, c);
                }}
                className={`w-6 h-6 rounded-full ${HIGHLIGHT_CLASSES[c].swatch} hover:scale-110 active:scale-95 transition-all shadow-xs border border-white/20`}
                title={`Highlight in ${HIGHLIGHT_CLASSES[c].name}`}
              />
            ))}
          </div>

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
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold text-sky-300 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Define (OALD/CALD)</span>
            </button>
          )}

          {userHighlights.some((h) => h.text.toLowerCase() === floatingAction.text.toLowerCase()) && (
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleRemoveHighlight(floatingAction.text);
                setFloatingAction(null);
              }}
              className="flex items-center gap-1 px-2 py-1 text-xs font-bold text-rose-300 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              title="Remove highlight"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Official CD-IELTS Header with Control Bar */}
      <div className="bg-[#0c2340] text-white px-4 sm:px-6 py-2.5 flex items-center justify-between sticky top-0 z-30 shadow-md border-b border-white/10 flex-wrap gap-3">
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={handleExitExam}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
            title="Return to Reading test catalog"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Quit Exam</span>
          </button>

          <div className="h-5 w-px bg-white/20 hidden sm:block" />

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white tracking-wide uppercase">
                IELTS on Computer
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-white/10 text-sky-300 font-mono tabular-nums">
                Candidate: 041832
              </span>
            </div>
            <p className="text-[11px] text-slate-300 font-medium line-clamp-1 max-w-xs sm:max-w-md">
              {selectedPassage.title}
            </p>
          </div>
        </div>

        {/* Live Timing Mode Toggle + Countdown Indicator + Layout Controls */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {/* Split Screen Layout Presets (Inspired by DOL) */}
          <div className="hidden md:flex items-center bg-white/10 rounded-lg p-0.5 border border-white/15 text-xs font-semibold">
            {[
              { ratio: 50, label: '50:50' },
              { ratio: 60, label: '60:40' },
              { ratio: 40, label: '40:60' },
            ].map((p) => (
              <button
                key={p.ratio}
                type="button"
                onClick={() => setSplitRatio(p.ratio)}
                className={`px-2 py-1 rounded text-[11px] transition-all cursor-pointer ${
                  splitRatio === p.ratio
                    ? 'bg-white text-slate-900 font-bold shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
                title={`Layout preset ${p.label}`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Typography Size Switcher (A- / A / A+) */}
          <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/15 text-xs font-bold">
            <button
              type="button"
              onClick={() => setFontSize('sm')}
              className={`px-2 py-1 rounded text-[11px] transition-all cursor-pointer ${
                fontSize === 'sm' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
              }`}
              title="Small text"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSize('base')}
              className={`px-2 py-1 rounded text-[11px] transition-all cursor-pointer ${
                fontSize === 'base' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
              }`}
              title="Standard text"
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setFontSize('lg')}
              className={`px-2 py-1 rounded text-[11px] transition-all cursor-pointer ${
                fontSize === 'lg' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
              }`}
              title="Large text"
            >
              A+
            </button>
          </div>

          {/* Live Timer Display */}
          <div className="flex items-center gap-1.5 sm:gap-2 bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/20 font-mono tabular-nums text-xs sm:text-sm font-bold text-white">
            <Clock className={`w-3.5 h-3.5 ${isTimed && timerSeconds < 300 ? 'text-rose-400 animate-pulse' : 'text-sky-300'}`} />
            <span className="text-[10px] font-sans font-semibold text-slate-300 uppercase hidden lg:inline">
              {isTimed ? 'Remaining:' : 'Elapsed:'}
            </span>
            <span>{formatTime(timerSeconds)}</span>
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="p-0.5 hover:text-sky-300 text-slate-300 transition-colors cursor-pointer"
              title={isTimerRunning ? 'Pause timer' : 'Start timer'}
            >
              {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
            <button
              onClick={() => {
                setIsTimerRunning(false);
                setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
              }}
              className="p-0.5 hover:text-sky-300 text-slate-400 transition-colors cursor-pointer"
              title="Reset timer"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          {/* Vocabulary Drawer Toggle (DOL Vocab Feature) */}
          {selectedPassage.vocabularyList && (
            <button
              type="button"
              onClick={() => setIsVocabDrawerOpen(!isVocabDrawerOpen)}
              className={`flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-xs ${
                isVocabDrawerOpen
                  ? 'bg-amber-400 text-slate-900 border-amber-300 font-bold'
                  : 'bg-white/10 hover:bg-white/20 text-amber-200 border-white/20'
              }`}
              title="Open Passage Academic Vocabulary list"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Passage Vocab</span>
              <span className="px-1 py-0.2 bg-black/20 rounded text-[10px] font-mono">
                {selectedPassage.vocabularyList.length}
              </span>
            </button>
          )}

          {/* Lexicon Action */}
          {onOpenDictionary && (
            <button
              onClick={() => onOpenDictionary()}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-sky-200 bg-sky-900/70 hover:bg-sky-800 rounded-lg border border-sky-700/60 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-xs"
              title="Look up words in Oxford & Cambridge Dictionaries"
            >
              <BookOpen className="w-3.5 h-3.5 text-sky-300" />
              <span className="hidden sm:inline">Lexicon</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Split-Screen Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 lg:p-6 space-y-5">
        {/* Evaluation Result Banner (If submitted) */}
        {evaluationResult && (
          <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-7 shadow-sm animate-in zoom-in-95 duration-200">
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
                    Review step-by-step <strong>Linear Thinking</strong> breakdowns, text connections, and distractor analyses for each question below.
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

        {/* Dynamic Split-Screen Layout Container */}
        <div
          ref={splitContainerRef}
          className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-0 relative select-text"
        >
          {/* Left Column: Reading Passage */}
          <div
            style={{ width: typeof window !== 'undefined' && window.innerWidth >= 1024 ? `${splitRatio}%` : '100%' }}
            className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 sm:p-7 space-y-5 max-h-[82vh] overflow-y-auto"
          >
            {/* Passage Toolbar */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 sticky top-0 bg-white/95 backdrop-blur z-10 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-sky-800" />
                  Passage ({selectedPassage.wordCount} words)
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  • Select text to highlight or look up definition
                </span>
              </div>

              {userHighlights.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllHighlights}
                  className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-md border border-rose-200 transition-colors"
                  title="Remove all marker highlights"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Highlights ({userHighlights.length})</span>
                </button>
              )}
            </div>

            {/* Passage Text */}
            <div
              id="reading-passage-text"
              className={`space-y-6 text-slate-800 ${fontClass} font-serif select-text`}
            >
              {selectedPassage.paragraphs.map((para) => {
                const isTargeted = highlightedPara === `Paragraph ${para.label}`;
                const note = userNotes[para.label];
                const isNoteOpen = openNoteParagraph === para.label;

                return (
                  <div
                    key={para.label}
                    id={`para-${para.label}`}
                    className={`p-4 rounded-xl transition-all relative group ${
                      isTargeted
                        ? 'bg-amber-50/90 border-2 border-amber-400 shadow-md ring-2 ring-amber-200'
                        : 'hover:bg-slate-50/60 border border-transparent'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center gap-1 flex-shrink-0">
                        <span className="w-7 h-7 rounded-lg bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center mt-0.5 shadow-xs">
                          {para.label}
                        </span>

                        {/* Note Toggle Button */}
                        <button
                          type="button"
                          onClick={() => setOpenNoteParagraph(isNoteOpen ? null : para.label)}
                          className={`p-1 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors ${
                            note ? 'text-amber-500 font-bold' : 'opacity-0 group-hover:opacity-100'
                          }`}
                          title={note ? 'View paragraph note' : 'Add marginal note to paragraph'}
                        >
                          <StickyNote className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex-1 space-y-2">
                        <p className="text-slate-800 leading-relaxed font-serif">
                          {renderParagraphContent(para.text)}
                        </p>

                        {/* Note Editor Drawer for this paragraph */}
                        {(isNoteOpen || note) && (
                          <div className="bg-amber-50/80 border border-amber-200 rounded-lg p-2.5 text-xs font-sans space-y-1.5 animate-in fade-in duration-150">
                            <div className="flex items-center justify-between text-amber-900 font-bold text-[11px]">
                              <span className="flex items-center gap-1">
                                <StickyNote className="w-3 h-3 text-amber-600" />
                                <span>Note on Paragraph {para.label}:</span>
                              </span>
                              <button
                                type="button"
                                onClick={() => setOpenNoteParagraph(null)}
                                className="text-slate-400 hover:text-slate-700"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                            <textarea
                              value={userNotes[para.label] || ''}
                              onChange={(e) =>
                                setUserNotes((prev) => ({
                                  ...prev,
                                  [para.label]: e.target.value,
                                }))
                              }
                              placeholder="Type your notes or paragraph summary here..."
                              className="w-full bg-white border border-amber-200 rounded p-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-400 resize-none font-sans"
                              rows={2}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Draggable Splitter Divider (Desktop only) */}
          <div
            onMouseDown={() => setIsDraggingSplitter(true)}
            className="hidden lg:flex w-3 items-center justify-center cursor-col-resize hover:bg-slate-200/80 transition-colors group relative z-20 flex-shrink-0"
            title="Drag to resize passage and questions"
          >
            <div className="w-1 h-12 rounded-full bg-slate-300 group-hover:bg-slate-500 transition-colors" />
          </div>

          {/* Right Column: Questions Pane */}
          <div
            style={{ width: typeof window !== 'undefined' && window.innerWidth >= 1024 ? `${100 - splitRatio}%` : '100%' }}
            className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-6 max-h-[82vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-slate-700" />
                Questions Pane
              </span>
              <span className="text-xs font-mono font-semibold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                {answeredCount} / {allQuestions.length} answered
              </span>
            </div>

            {selectedPassage.questionGroups.map((group, groupIdx) => {
              const isMatchingHeadings = group.type === 'matching_headings';
              const isMatchingFeatures = group.type === 'matching_features';
              const isFillInBlank = group.type === 'fill_in_blank';

              return (
                <div key={groupIdx} className="space-y-4">
                  {/* Group Instruction Header */}
                  <div className="bg-slate-50 border-l-4 border-slate-800 p-3.5 rounded-r-lg space-y-1">
                    {group.groupTitle && (
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        {group.groupTitle}
                      </h4>
                    )}
                    <p className="text-xs text-slate-700 leading-relaxed font-serif">
                      {group.instructions}
                    </p>
                  </div>

                  {/* Options Pool Legend for Matching Headings / Matching Features */}
                  {group.optionsPool && (
                    <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {isMatchingHeadings ? 'List of Headings:' : 'List of Options / Studies:'}
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 text-xs">
                        {group.optionsPool.map((opt) => {
                          const matchingQ = group.questions.find(
                            (q) => userAnswers[q.id]?.toLowerCase() === opt.label.toLowerCase() ||
                                   userAnswers[q.id]?.toLowerCase() === opt.key.toLowerCase()
                          );
                          const isAssigned = Boolean(matchingQ);

                          return (
                            <div
                              key={opt.key}
                              className={`p-2 rounded-lg flex items-center justify-between gap-2 border text-xs transition-colors ${
                                isAssigned
                                  ? 'bg-slate-100 border-slate-200 text-slate-400 line-through'
                                  : 'bg-white border-slate-200/80 text-slate-800 font-medium'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="w-5 h-5 rounded bg-slate-100 border border-slate-300 font-mono font-bold text-[10px] flex items-center justify-center text-slate-600">
                                  {opt.key}
                                </span>
                                <span>{opt.label}</span>
                              </div>
                              {isAssigned && (
                                <span className="no-underline text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">
                                  Used: {matchingQ?.prompt}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* SUMMARY COMPLETION INLINE PARAGRAPH (DOL English Style) */}
                  {isFillInBlank && group.summaryTemplate ? (
                    <div className="bg-slate-50/60 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
                      {group.summaryHeading && (
                        <h5 className="font-bold text-sm text-slate-900 border-b border-slate-200 pb-2">
                          {group.summaryHeading}
                        </h5>
                      )}

                      <div className="text-xs sm:text-sm text-slate-800 leading-loose font-serif">
                        {group.summaryTemplate.split(/(\[BLANK_\d+\])/g).map((chunk, cIdx) => {
                          const blankMatch = chunk.match(/\[BLANK_(\d+)\]/);
                          if (!blankMatch) {
                            return <span key={cIdx}>{chunk}</span>;
                          }

                          const qNum = parseInt(blankMatch[1], 10);
                          const q = group.questions.find((item) => item.questionNumber === qNum);
                          if (!q) return <span key={cIdx}>{chunk}</span>;

                          const detailed = evaluationResult?.detailedAnswers.find(
                            (d) => d.questionNumber === q.questionNumber
                          );
                          const value = userAnswers[q.id] || '';

                          return (
                            <span key={cIdx} className="inline-flex items-center gap-1 mx-1.5 align-middle">
                              <span className="w-5 h-5 rounded-md bg-slate-900 text-white font-mono font-bold text-[10px] flex items-center justify-center flex-shrink-0">
                                {q.questionNumber}
                              </span>
                              <input
                                type="text"
                                disabled={Boolean(evaluationResult)}
                                value={value}
                                onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                                placeholder="Type answer..."
                                className={`px-2.5 py-1 text-xs sm:text-sm font-sans font-semibold rounded-md border transition-all w-32 sm:w-36 ${
                                  detailed
                                    ? detailed.isCorrect
                                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                                      : 'bg-rose-50 border-rose-500 text-rose-950 line-through'
                                    : 'bg-white border-slate-300 focus:border-slate-800 focus:ring-1 focus:ring-slate-800 text-slate-900 shadow-xs'
                                }`}
                              />
                              {detailed && !detailed.isCorrect && (
                                <span className="px-1.5 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                  {q.correctAnswer}
                                </span>
                              )}
                            </span>
                          );
                        })}
                      </div>

                      {/* Review Explanations for Summary Blanks */}
                      {evaluationResult && (
                        <div className="space-y-3 pt-3 border-t border-slate-200">
                          {group.questions.map((q) => {
                            const detailed = evaluationResult.detailedAnswers.find(
                              (d) => d.questionNumber === q.questionNumber
                            );
                            if (!detailed) return null;

                            return (
                              <div
                                key={q.id}
                                className={`p-3 rounded-lg border text-xs space-y-2 ${
                                  detailed.isCorrect
                                    ? 'bg-emerald-50/50 border-emerald-200'
                                    : 'bg-rose-50/50 border-rose-200'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-slate-900">
                                    Question {q.questionNumber}: Correct = "{q.correctAnswer}"
                                  </span>
                                  {detailed.evidenceParagraph && (
                                    <button
                                      type="button"
                                      onClick={() => handleLocateInPassage(detailed.evidenceParagraph)}
                                      className="flex items-center gap-1 text-sky-800 hover:text-sky-950 font-bold underline cursor-pointer"
                                    >
                                      <Search className="w-3 h-3" />
                                      <span>Locate ({detailed.evidenceParagraph})</span>
                                    </button>
                                  )}
                                </div>
                                <p className="text-slate-700 leading-relaxed font-serif">
                                  {detailed.explanation}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : null}

                  {/* STANDARD QUESTION LIST (Headings, Features, T/F/NG, MC) */}
                  {(!isFillInBlank || !group.summaryTemplate) &&
                    group.questions.map((q) => {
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
                              : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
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

                          {/* MATCHING HEADINGS SELECTOR */}
                          {isMatchingHeadings && group.optionsPool && (
                            <div className="mt-3">
                              <select
                                disabled={Boolean(evaluationResult)}
                                value={userAnswer || ''}
                                onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                                className={`w-full p-2.5 text-xs font-medium rounded-lg border focus:outline-none transition-all ${
                                  detailed
                                    ? detailed.isCorrect
                                      ? 'bg-emerald-50 border-emerald-400 font-bold text-emerald-950'
                                      : 'bg-rose-50 border-rose-400 text-rose-950'
                                    : 'bg-slate-50 border-slate-300 focus:bg-white focus:border-slate-900 text-slate-800'
                                }`}
                              >
                                <option value="">-- Choose Heading for {q.prompt} --</option>
                                {group.optionsPool.map((opt) => (
                                  <option key={opt.key} value={opt.label}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}

                          {/* MATCHING FEATURES / STUDIES PILL BUTTONS */}
                          {isMatchingFeatures && group.optionsPool && (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3">
                              {group.optionsPool.map((opt) => {
                                const isChosen =
                                  userAnswer?.toLowerCase() === opt.key.toLowerCase() ||
                                  userAnswer?.toLowerCase() === opt.label.toLowerCase();
                                const isTheRightAnswer =
                                  evaluationResult &&
                                  (q.correctAnswer.toLowerCase() === opt.key.toLowerCase() ||
                                    q.correctAnswer.toLowerCase() === opt.label.toLowerCase());

                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    disabled={Boolean(evaluationResult)}
                                    onClick={() => handleSelectAnswer(q.id, opt.key)}
                                    className={`py-2 px-2.5 rounded-lg text-xs font-bold transition-all border text-center ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-600 border-rose-600 text-white shadow-xs'
                                          : 'bg-slate-900 border-slate-900 text-white shadow-xs'
                                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    {opt.key}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* TRUE / FALSE / NOT GIVEN */}
                          {q.type === 'true_false_not_given' && (
                            <div className="grid grid-cols-3 gap-2 mt-3">
                              {['TRUE', 'FALSE', 'NOT GIVEN'].map((opt) => {
                                const isChosen = userAnswer === opt;
                                const isTheRightAnswer = evaluationResult && q.correctAnswer === opt;

                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    disabled={Boolean(evaluationResult)}
                                    onClick={() => handleSelectAnswer(q.id, opt)}
                                    className={`py-2 px-2 rounded-lg text-xs font-bold transition-all border ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-600 border-rose-600 text-white shadow-xs'
                                          : 'bg-slate-900 border-slate-900 text-white shadow-xs'
                                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* MULTIPLE CHOICE RADIOS */}
                          {q.type === 'multiple_choice' && q.options && (
                            <div className="space-y-2 mt-3">
                              {q.options.map((opt) => {
                                const letter = opt.substring(0, 1).toUpperCase();
                                const isChosen = userAnswer === letter;
                                const isTheRightAnswer = evaluationResult && q.correctAnswer === letter;

                                return (
                                  <div
                                    key={opt}
                                    onClick={() => !evaluationResult && handleSelectAnswer(q.id, letter)}
                                    className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-all flex items-start gap-2 ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-100/90 border-emerald-400 font-bold text-emerald-950'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-100 border-rose-400 text-rose-950'
                                          : 'bg-slate-900 border-slate-900 font-bold text-white shadow-xs'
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

                          {/* DOL-STYLE "LINEAR THINKING" & EVIDENCE CARD (POST-SUBMISSION) */}
                          {detailed && (
                            <div className="mt-3.5 pt-3.5 border-t border-slate-200/90 space-y-2.5 text-xs">
                              {/* Locate in Passage Button */}
                              {detailed.evidenceParagraph && (
                                <button
                                  type="button"
                                  onClick={() => handleLocateInPassage(detailed.evidenceParagraph)}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold text-sky-900 bg-sky-100 hover:bg-sky-200 border border-sky-300 transition-colors cursor-pointer"
                                  title="Jump directly to this paragraph in the passage"
                                >
                                  <Search className="w-3.5 h-3.5 text-sky-700" />
                                  <span>Locate in Passage ({detailed.evidenceParagraph})</span>
                                </button>
                              )}

                              {/* Exact Quoted Sentence */}
                              {detailed.evidenceSentence && (
                                <blockquote className="italic text-slate-700 bg-white p-2.5 rounded-lg border-l-4 border-slate-800 text-[11px] font-serif shadow-xs">
                                  "{detailed.evidenceSentence}"
                                </blockquote>
                              )}

                              {/* Linear Thinking Step Breakdown Card (Inspired by DOL) */}
                              {detailed.linearThinking && (
                                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2 text-slate-700 font-sans">
                                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1">
                                    <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                                    <span>Linear Thinking Connection</span>
                                  </div>

                                  {detailed.linearThinking.analyzePredict && (
                                    <div>
                                      <span className="font-bold text-slate-900">Step 1 (Analyze): </span>
                                      {detailed.linearThinking.analyzePredict}
                                    </div>
                                  )}

                                  {detailed.linearThinking.coreIdeaConnection && (
                                    <div>
                                      <span className="font-bold text-slate-900">Step 2 (Core Idea): </span>
                                      {detailed.linearThinking.coreIdeaConnection}
                                    </div>
                                  )}

                                  {detailed.linearThinking.paraphrasePairs &&
                                    detailed.linearThinking.paraphrasePairs.length > 0 && (
                                      <div className="mt-2 pt-2 border-t border-slate-200 space-y-1">
                                        <div className="text-[10px] font-bold uppercase text-slate-500">
                                          Paraphrasing Table:
                                        </div>
                                        {detailed.linearThinking.paraphrasePairs.map((pair, pIdx) => (
                                          <div
                                            key={pIdx}
                                            className="grid grid-cols-2 gap-2 text-[11px] bg-white p-1.5 rounded border border-slate-200"
                                          >
                                            <div>
                                              <span className="text-slate-400 font-bold">Passage: </span>
                                              <span className="font-serif italic">{pair.passageText}</span>
                                            </div>
                                            <div>
                                              <span className="text-sky-600 font-bold">Question: </span>
                                              <span className="font-medium">{pair.questionText}</span>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                  {detailed.linearThinking.distractorAnalysis && (
                                    <div className="text-[11px] text-slate-600 italic">
                                      <span className="font-bold text-slate-800 not-italic">Distractor trap: </span>
                                      {detailed.linearThinking.distractorAnalysis}
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Examiner Explanation Summary */}
                              <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 leading-relaxed">
                                <span className="font-bold text-slate-900 block mb-0.5">Examiner Rationale:</span>
                                {detailed.explanation}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Official CD-IELTS Question Navigator Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider mr-2">
              Questions:
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {allQuestions.map((q) => {
                const isAnswered = Boolean(userAnswers[q.id]?.trim());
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
                          ? 'bg-emerald-600 text-white shadow-xs ring-1 ring-emerald-700/20'
                          : 'bg-rose-600 text-white shadow-xs ring-1 ring-rose-700/20'
                        : isAnswered
                        ? 'bg-slate-900 text-white shadow-xs'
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
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-xs transition-all duration-150 ease-out disabled:opacity-40 active:scale-[0.98] cursor-pointer"
              >
                Submit Test
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Vocabulary Slide-over Drawer (DOL Vocab Feature) */}
      {isVocabDrawerOpen && selectedPassage.vocabularyList && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-amber-600" />
                <h3 className="font-bold text-slate-900 text-sm">
                  Passage Academic Vocabulary ({selectedPassage.vocabularyList.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsVocabDrawerOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {selectedPassage.vocabularyList.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 shadow-xs space-y-1.5 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">
                      {item.term}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 font-mono">
                      {item.phonetic}
                    </span>
                  </div>
                  <div className="text-[11px] font-bold text-sky-700 uppercase tracking-wide">
                    {item.partOfSpeech}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans">
                    {item.definition}
                  </p>
                  <blockquote className="italic text-[11px] text-slate-600 bg-slate-50 p-2 rounded border-l-2 border-slate-300 font-serif">
                    "{item.contextSentence}"
                  </blockquote>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-200 bg-slate-50 text-center">
              <span className="text-[11px] text-slate-500 font-medium">
                Official definitions compiled from Oxford Advanced Learner's & Cambridge Academic Dictionaries.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
