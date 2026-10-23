'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ReadingPassage,
  ReadingQuestion,
  ReadingEvaluationResult,
  QuestionGroup,
  ReadingVocabItem,
  ReadingSubmissionHistoryItem,
  SavedVocabWord,
  QuestionTypeDiagnostic,
  QuestionType
} from '@/types/reading';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { playPronunciation } from '@/lib/speech';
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
  ChevronRight,
  ChevronDown,
  ChevronUp,
  FileText,
  Type,
  Columns,
  StickyNote,
  Bookmark,
  ArrowRight,
  ExternalLink,
  ListFilter,
  Maximize2,
  Minimize2,
  Flag,
  AlertCircle,
  AlertTriangle,
  SlidersHorizontal,
  ArrowUpDown,
  Flame,
  CheckSquare,
  HelpCircle,
  Volume2,
  FileEdit,
  Save,
  Award,
  Coffee,
  Bold,
  Star,
  BarChart3,
  CheckCheck,
  RefreshCw,
  Copy,
  Zap,
  Tag
} from 'lucide-react';

interface ReadingModuleProps {
  onOpenDictionary?: (word?: string) => void;
  onExamModeChange?: (inExam: boolean) => void;
  onSaveReadingSubmission?: (item: ReadingSubmissionHistoryItem) => void;
  onNavigateHistory?: () => void;
}

type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink';

interface UserHighlight {
  text: string;
  color?: HighlightColor | 'none';
  isBold?: boolean;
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
  onSaveReadingSubmission,
  onNavigateHistory,
}) => {
  // Navigation State: 'catalog' (select test) vs 'exam' (actual exam room)
  const [readingMode, setReadingMode] = useState<'catalog' | 'exam'>('catalog');
  
  // Catalog Filters & Search State
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'p1' | 'p2' | 'p3'>('all');
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const [catalogTopic, setCatalogTopic] = useState<string>('all');
  const [catalogSort, setCatalogSort] = useState<'popular' | 'recommended' | 'difficulty'>('popular');

  const [selectedPassage, setSelectedPassage] = useState<ReadingPassage>(DEFAULT_READING_PASSAGES[0]);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [evaluationResult, setEvaluationResult] = useState<ReadingEvaluationResult | null>(null);

  // In-Exam Features State (DOL English & CD-IELTS Inspired)
  // 1. Flagged Questions for Review
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});

  // 2. Active Question Focus for Next / Prev navigation
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);

  // 3. Passage In-Text Search Tool
  const [isPassageSearchOpen, setIsPassageSearchOpen] = useState(false);
  const [passageSearchQuery, setPassageSearchQuery] = useState('');

  // 4. Split-Screen Layout Ratio (Passage % vs Questions %)
  const [splitRatio, setSplitRatio] = useState<number>(52); // Default 52% passage, 48% questions
  const [isDraggingSplitter, setIsDraggingSplitter] = useState(false);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);

  // 5. Typography Scale & Font Style
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif'>('sans');

  // 6. Fullscreen Mode
  const [isFullscreen, setIsFullscreen] = useState(false);

  // 7. Multi-color user text highlights
  const [userHighlights, setUserHighlights] = useState<UserHighlight[]>([]);
  const [floatingAction, setFloatingAction] = useState<{
    text: string;
    coords: { top: number; left: number };
  } | null>(null);

  // 8. User Marginal Notes per paragraph
  const [userNotes, setUserNotes] = useState<Record<string, string>>({});
  const [openNoteParagraph, setOpenNoteParagraph] = useState<string | null>(null);

  // 9. Vocabulary Slide-over Drawer
  const [isVocabDrawerOpen, setIsVocabDrawerOpen] = useState(false);

  // 10. Submit Confirmation Modal
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // 11. Question Palette Filter (All vs Flagged vs Unanswered)
  const [paletteFilter, setPaletteFilter] = useState<'all' | 'flagged' | 'unanswered'>('all');

  // 12. Candidate In-Exam Scratchpad Notes
  const [isScratchpadOpen, setIsScratchpadOpen] = useState(false);
  const [scratchpadNotes, setScratchpadNotes] = useState('');

  // 13. 5-Minute Warning Toast Alert
  const [showFiveMinWarning, setShowFiveMinWarning] = useState(false);
  const [warningDismissed, setWarningDismissed] = useState(false);

  // 14. Post-Exam Review Filter (All vs Incorrect vs Correct vs Flagged)
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct' | 'flagged'>('all');
  const [reviewTypeFilter, setReviewTypeFilter] = useState<string>('all');

  // 15. Audio Pronunciation Playing state
  const [speakingWord, setSpeakingWord] = useState<string | null>(null);

  // 16. DOL Instant Feedback Mode (for self-paced untimed practice)
  const [instantCheckEnabled, setInstantCheckEnabled] = useState(true);
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  // 17. DOL LinearThinking Connection Highlight (#ECF2BF)
  const [activeConnection, setActiveConnection] = useState<{
    questionNumber: number;
    evidenceParagraph: string;
    evidenceSentence?: string;
  } | null>(null);

  // 18. Passage Search Stepper State (Active match index)
  const [activeSearchMatchIndex, setActiveSearchMatchIndex] = useState(0);

  // 19. DOL Vocabulary Notebook (LocalStorage persistence)
  const [savedVocabList, setSavedVocabList] = useState<SavedVocabWord[]>([]);
  const [vocabTab, setVocabTab] = useState<'passage' | 'notebook'>('passage');
  const [notebookSearch, setNotebookSearch] = useState('');
  const [copiedNotebookToast, setCopiedNotebookToast] = useState(false);

  // Load saved vocabulary on initial mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ielts_saved_vocabulary');
      if (stored) {
        setSavedVocabList(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load saved vocabulary from localStorage:', e);
    }
  }, []);

  // Timer & Timing Mode
  const [isTimed, setIsTimed] = useState(true);
  const [timerSeconds, setTimerSeconds] = useState(selectedPassage.recommendedTimeMinutes * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Active highlighted paragraph in passage for answer evidence
  const [highlightedPara, setHighlightedPara] = useState<string | null>(null);

  // Notify parent of exam mode change
  useEffect(() => {
    onExamModeChange?.(readingMode === 'exam');
  }, [readingMode, onExamModeChange]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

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
      setFlaggedQuestions({});
      setCheckedQuestions({});
      setActiveConnection(null);
      setActiveSearchMatchIndex(0);
      setReviewTypeFilter('all');
      setEvaluationResult(null);
      setHighlightedPara(null);
      setUserHighlights([]);
      setUserNotes({});
      setOpenNoteParagraph(null);
      setFloatingAction(null);
      setIsVocabDrawerOpen(false);
      setIsPassageSearchOpen(false);
      setPassageSearchQuery('');
      setIsSubmitModalOpen(false);
      const allQ = selectedPassage.questionGroups.flatMap((g) => g.questions);
      if (allQ.length > 0) setActiveQuestionId(allQ[0].id);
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

  // 5-minute warning alert
  useEffect(() => {
    if (isTimed && readingMode === 'exam' && timerSeconds === 300 && !warningDismissed) {
      setShowFiveMinWarning(true);
    }
  }, [isTimed, readingMode, timerSeconds, warningDismissed]);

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
              const top = rect.top - 50;
              const left = rect.left + rect.width / 2;
              setFloatingAction({
                text,
                coords: { top: top > 10 ? top : rect.bottom + 8, left },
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

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed) return;

        const container = document.getElementById('reading-passage-text');
        if (!container) return;

        const anchorNode = selection.anchorNode;
        if (!anchorNode || !container.contains(anchorNode)) return;

        const text = selection.toString().trim();
        if (text.length >= 2 && text.length <= 150) {
          e.preventDefault();
          handleToggleBold(text);
        }
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [readingMode]);

  const handleStartExam = (passage: ReadingPassage, timed: boolean) => {
    setSelectedPassage(passage);
    setIsTimed(timed);
    setUserAnswers({});
    setFlaggedQuestions({});
    setCheckedQuestions({});
    setActiveConnection(null);
    setActiveSearchMatchIndex(0);
    setReviewTypeFilter('all');
    setEvaluationResult(null);
    setHighlightedPara(null);
    setUserHighlights([]);
    setUserNotes({});
    setOpenNoteParagraph(null);
    setFloatingAction(null);
    setIsVocabDrawerOpen(false);
    setIsPassageSearchOpen(false);
    setPassageSearchQuery('');
    setIsSubmitModalOpen(false);
    setIsScratchpadOpen(false);
    setShowFiveMinWarning(false);
    setWarningDismissed(false);
    setReviewFilter('all');
    setTimerSeconds(timed ? passage.recommendedTimeMinutes * 60 : 0);
    setIsTimerRunning(true);
    setReadingMode('exam');
    onExamModeChange?.(true);
    const allQ = passage.questionGroups.flatMap((g) => g.questions);
    if (allQ.length > 0) setActiveQuestionId(allQ[0].id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetakeExam = () => {
    setUserAnswers({});
    setFlaggedQuestions({});
    setCheckedQuestions({});
    setActiveConnection(null);
    setActiveSearchMatchIndex(0);
    setReviewTypeFilter('all');
    setEvaluationResult(null);
    setHighlightedPara(null);
    setReviewFilter('all');
    setShowFiveMinWarning(false);
    setWarningDismissed(false);
    setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
    setIsTimerRunning(true);
    const allQ = selectedPassage.questionGroups.flatMap((g) => g.questions);
    if (allQ.length > 0) setActiveQuestionId(allQ[0].id);
  };

  const handleExitExam = () => {
    const answeredCount = Object.keys(userAnswers).filter((k) => userAnswers[k]?.trim()).length;
    if (answeredCount > 0 && !evaluationResult) {
      const confirmed = window.confirm(
        'Are you sure you want to quit the current reading test? Any answers in progress will be lost.'
      );
      if (!confirmed) return;
    }
    setReadingMode('catalog');
    setEvaluationResult(null);
    setUserAnswers({});
    setFlaggedQuestions({});
    setIsTimerRunning(false);
    setIsSubmitModalOpen(false);
    onExamModeChange?.(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleToggleFlag = (questionId: string) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const handleAddHighlight = (phrase: string, color: HighlightColor = 'yellow') => {
    const clean = phrase.trim();
    if (!clean) return;
    setUserHighlights((prev) => {
      const existing = prev.find((h) => h.text.toLowerCase() === clean.toLowerCase());
      const filtered = prev.filter((h) => h.text.toLowerCase() !== clean.toLowerCase());
      return [...filtered, { text: clean, color, isBold: existing?.isBold ?? false }];
    });
    setFloatingAction(null);
    window.getSelection()?.removeAllRanges();
  };

  const handleToggleBold = (phrase: string) => {
    const clean = phrase.trim();
    if (!clean) return;
    setUserHighlights((prev) => {
      const existingIndex = prev.findIndex((h) => h.text.toLowerCase() === clean.toLowerCase());
      if (existingIndex >= 0) {
        const existing = prev[existingIndex];
        const willBeBold = !existing.isBold;

        // If toggling off bold and there's no background color, remove it from highlights
        if (!willBeBold && (!existing.color || existing.color === 'none')) {
          return prev.filter((_, idx) => idx !== existingIndex);
        }

        const updated = [...prev];
        updated[existingIndex] = {
          ...existing,
          isBold: willBeBold,
        };
        return updated;
      } else {
        // Add as bold keyword (no background color)
        return [...prev, { text: clean, color: 'none', isBold: true }];
      }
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
    setActiveQuestionId(questionId);
  };

  // Reusable answer correctness evaluator (DOL & Cambridge IELTS standard)
  const checkIsQuestionCorrect = (q: ReadingQuestion, rawAnswer?: string): boolean => {
    const cleanUserAnswer = (rawAnswer || '').trim();
    if (!cleanUserAnswer) return false;

    if (q.type === 'multiple_choice_multi') {
      const userLetters = cleanUserAnswer
        .split(',')
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean)
        .sort()
        .join(', ');
      const correctLetters = q.correctAnswer
        .split(',')
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean)
        .sort()
        .join(', ');
      return Boolean(userLetters) && userLetters === correctLetters;
    }
    if (q.acceptableAnswers && q.acceptableAnswers.length > 0) {
      return q.acceptableAnswers.some(
        (ans) => ans.trim().toLowerCase() === cleanUserAnswer.toLowerCase()
      );
    }
    return cleanUserAnswer.toUpperCase() === q.correctAnswer.trim().toUpperCase();
  };

  // DOL Instant Check Handlers
  const handleCheckInstantAnswer = (questionId: string) => {
    setCheckedQuestions((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const handleResetQuestion = (questionId: string) => {
    setCheckedQuestions((prev) => {
      const copy = { ...prev };
      delete copy[questionId];
      return copy;
    });
  };

  // DOL Vocabulary Notebook Handlers (LocalStorage)
  const handleToggleSaveVocab = (item: {
    term: string;
    partOfSpeech?: string;
    phonetic?: string;
    definition?: string;
    contextSentence?: string;
  }) => {
    const cleanTerm = item.term.trim();
    if (!cleanTerm) return;

    setSavedVocabList((prev) => {
      const existingIndex = prev.findIndex(
        (w) => w.term.toLowerCase() === cleanTerm.toLowerCase()
      );
      let updated: SavedVocabWord[];
      if (existingIndex >= 0) {
        // Toggle remove if already in notebook
        updated = prev.filter((_, idx) => idx !== existingIndex);
      } else {
        const newItem: SavedVocabWord = {
          id: `vocab-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          term: cleanTerm,
          partOfSpeech: item.partOfSpeech || 'term',
          phonetic: item.phonetic || '',
          definition: item.definition || `Academic vocabulary term from "${selectedPassage.title}"`,
          contextSentence: item.contextSentence || `"${cleanTerm}" used in context.`,
          passageTitle: selectedPassage.title,
          passageId: selectedPassage.id,
          savedAt: new Date().toISOString(),
        };
        updated = [newItem, ...prev];
      }
      try {
        localStorage.setItem('ielts_saved_vocabulary', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save vocabulary to localStorage:', e);
      }
      return updated;
    });
  };

  const handleRemoveSavedVocab = (id: string) => {
    setSavedVocabList((prev) => {
      const updated = prev.filter((w) => w.id !== id);
      try {
        localStorage.setItem('ielts_saved_vocabulary', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to remove vocabulary from localStorage:', e);
      }
      return updated;
    });
  };

  const handleCopyNotebook = () => {
    if (savedVocabList.length === 0) return;
    const text = savedVocabList
      .map(
        (w, i) =>
          `${i + 1}. ${w.term} [${w.phonetic || ''}] (${w.partOfSpeech || ''})\n` +
          `   Definition: ${w.definition || ''}\n` +
          (w.contextSentence ? `   Context: "${w.contextSentence}"\n` : '') +
          (w.passageTitle ? `   Source: ${w.passageTitle}\n` : '')
      )
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopiedNotebookToast(true);
    setTimeout(() => setCopiedNotebookToast(false), 2200);
  };

  const handleClearAllNotebook = () => {
    if (savedVocabList.length === 0) return;
    const confirmClear = window.confirm(
      'Are you sure you want to clear all words from your personal Vocabulary Notebook? This cannot be undone.'
    );
    if (!confirmClear) return;
    setSavedVocabList([]);
    try {
      localStorage.removeItem('ielts_saved_vocabulary');
    } catch (e) {
      console.error('Failed to clear vocabulary from localStorage:', e);
    }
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

  const handleConfirmSubmit = () => {
    setIsSubmitModalOpen(false);
    const allQuestions = selectedPassage.questionGroups.flatMap((g) => g.questions);
    let correctCount = 0;
    const totalQuestions = allQuestions.length;

    const detailedAnswers: ReadingEvaluationResult['detailedAnswers'] = [];

    selectedPassage.questionGroups.forEach((group) => {
      group.questions.forEach((q) => {
        const rawUserAnswer = userAnswers[q.id] || '';
        const cleanUserAnswer = rawUserAnswer.trim();
        const isCorrect = checkIsQuestionCorrect(q, rawUserAnswer);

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

    const evalResult: ReadingEvaluationResult = {
      totalQuestions,
      correctAnswers: correctCount,
      bandScore,
      percentage,
      detailedAnswers,
    };

    setEvaluationResult(evalResult);
    setIsTimerRunning(false);

    // Save to Candidate Reading History in LocalStorage
    const timeSpent = isTimed
      ? Math.max(0, selectedPassage.recommendedTimeMinutes * 60 - timerSeconds)
      : timerSeconds;

    const historyItem: ReadingSubmissionHistoryItem = {
      id: `rd-sub-${Date.now()}`,
      timestamp: new Date().toISOString(),
      passageId: selectedPassage.id,
      passageTitle: selectedPassage.title,
      passageSubtitle: selectedPassage.subtitle,
      difficulty: selectedPassage.difficulty,
      topic: selectedPassage.topic,
      timeSpentSeconds: timeSpent,
      isTimed,
      totalQuestions,
      correctAnswers: correctCount,
      percentage,
      bandScore,
      evaluationResult: evalResult,
    };

    try {
      const existing = localStorage.getItem('ielts_reading_history');
      const parsed = existing ? JSON.parse(existing) : [];
      const updated = [historyItem, ...parsed];
      localStorage.setItem('ielts_reading_history', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save reading history:', e);
    }

    onSaveReadingSubmission?.(historyItem);
  };

  const allQuestions = selectedPassage.questionGroups.flatMap((g) => g.questions);
  const answeredCount = Object.keys(userAnswers).filter((k) => userAnswers[k]?.trim()).length;
  const flaggedCount = Object.keys(flaggedQuestions).filter((k) => flaggedQuestions[k]).length;
  const unansweredCount = allQuestions.length - answeredCount;

  // Next & Prev Question Navigation
  const activeQuestionIndex = allQuestions.findIndex((q) => q.id === activeQuestionId);

  const handleNavigateNext = () => {
    if (activeQuestionIndex < allQuestions.length - 1) {
      const nextQ = allQuestions[activeQuestionIndex + 1];
      setActiveQuestionId(nextQ.id);
      const el = document.getElementById(`q-${nextQ.id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleNavigatePrev = () => {
    if (activeQuestionIndex > 0) {
      const prevQ = allQuestions[activeQuestionIndex - 1];
      setActiveQuestionId(prevQ.id);
      const el = document.getElementById(`q-${prevQ.id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Unique topics across tests for catalog pills
  const availableTopics = useMemo(() => {
    const set = new Set<string>();
    DEFAULT_READING_PASSAGES.forEach((p) => set.add(p.topic));
    return Array.from(set);
  }, []);

  // Filter passages in catalog view
  const filteredPassages = useMemo(() => {
    let result = DEFAULT_READING_PASSAGES.filter((p) => {
      // 1. Difficulty filter
      if (catalogFilter === 'p1' && !p.difficulty.toLowerCase().includes('passage 1')) return false;
      if (catalogFilter === 'p2' && !p.difficulty.toLowerCase().includes('passage 2')) return false;
      if (catalogFilter === 'p3' && !p.difficulty.toLowerCase().includes('passage 3')) return false;

      // 2. Topic filter
      if (catalogTopic !== 'all' && p.topic !== catalogTopic) return false;

      // 3. Search query filter
      if (catalogSearch.trim()) {
        const query = catalogSearch.toLowerCase().trim();
        const matchesTitle = p.title.toLowerCase().includes(query);
        const matchesSubtitle = p.subtitle?.toLowerCase().includes(query);
        const matchesTopic = p.topic.toLowerCase().includes(query);
        if (!matchesTitle && !matchesSubtitle && !matchesTopic) return false;
      }

      return true;
    });

    // Sort order
    if (catalogSort === 'popular') {
      result.sort((a, b) => (b.takesCount || 0) - (a.takesCount || 0));
    } else if (catalogSort === 'difficulty') {
      result.sort((a, b) => b.difficulty.localeCompare(a.difficulty));
    }

    return result;
  }, [catalogFilter, catalogTopic, catalogSearch, catalogSort]);

  // Passage search match count and indexed match list (with Stepper navigation)
  const searchMatches = useMemo(() => {
    if (!passageSearchQuery.trim()) return [];
    const query = passageSearchQuery.trim().toLowerCase();
    const list: { id: string; paraLabel: string; matchIndex: number }[] = [];
    let counter = 0;
    selectedPassage.paragraphs.forEach((p) => {
      const parts = p.text.toLowerCase().split(query);
      for (let i = 0; i < parts.length - 1; i++) {
        list.push({
          id: `search-match-${counter}`,
          paraLabel: p.label,
          matchIndex: counter,
        });
        counter++;
      }
    });
    return list;
  }, [passageSearchQuery, selectedPassage]);

  const paraStartMatchIndices = useMemo(() => {
    if (!passageSearchQuery.trim()) return {};
    const query = passageSearchQuery.trim().toLowerCase();
    const map: Record<string, number> = {};
    let runningCount = 0;
    selectedPassage.paragraphs.forEach((p) => {
      map[p.label] = runningCount;
      const count = p.text.toLowerCase().split(query).length - 1;
      runningCount += count;
    });
    return map;
  }, [passageSearchQuery, selectedPassage]);

  const handleNextSearchMatch = () => {
    if (searchMatches.length === 0) return;
    const nextIdx = (activeSearchMatchIndex + 1) % searchMatches.length;
    setActiveSearchMatchIndex(nextIdx);
    setTimeout(() => {
      const target = document.getElementById(`search-match-${nextIdx}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 40);
  };

  const handlePrevSearchMatch = () => {
    if (searchMatches.length === 0) return;
    const prevIdx = (activeSearchMatchIndex - 1 + searchMatches.length) % searchMatches.length;
    setActiveSearchMatchIndex(prevIdx);
    setTimeout(() => {
      const target = document.getElementById(`search-match-${prevIdx}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 40);
  };

  // Render paragraph with candidate multi-color highlights, bold keywords, DOL connection highlights, and search stepper
  const renderParagraphContent = (text: string, paraLabel: string) => {
    const isConnectionPara = Boolean(
      activeConnection &&
        (activeConnection.evidenceParagraph.toLowerCase().includes(paraLabel.toLowerCase()) ||
          paraLabel.toLowerCase() ===
            activeConnection.evidenceParagraph.replace(/Paragraph\s*/i, '').trim().toLowerCase())
    );

    const cleanSentence = activeConnection?.evidenceSentence
      ? activeConnection.evidenceSentence.replace(/^["“]|["”]$/g, '').trim()
      : '';
    const hasConnectionSentence = Boolean(
      isConnectionPara &&
        cleanSentence &&
        cleanSentence.length >= 6 &&
        text.toLowerCase().includes(cleanSentence.toLowerCase())
    );

    const startMatchIdx = paraStartMatchIndices[paraLabel] || 0;
    let localMatchOffset = 0;

    const renderSubText = (segment: string) => {
      const hasSearch = Boolean(passageSearchQuery.trim());
      const hasHighlights = userHighlights.length > 0;

      if (!hasSearch && !hasHighlights) {
        return <span>{segment}</span>;
      }

      const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const tokens: string[] = [];
      if (hasSearch) tokens.push(escapeRegExp(passageSearchQuery.trim()));
      userHighlights.forEach((h) => {
        if (h.text && h.text.trim()) {
          tokens.push(escapeRegExp(h.text.trim()));
        }
      });

      if (tokens.length === 0) {
        return <span>{segment}</span>;
      }

      const sorted = Array.from(new Set(tokens)).sort((a, b) => b.length - a.length);
      const pattern = new RegExp(`(${sorted.join('|')})`, 'gi');
      const parts = segment.split(pattern);

      return (
        <>
          {parts.map((part, pIdx) => {
            // Search Match
            if (hasSearch && part.toLowerCase() === passageSearchQuery.trim().toLowerCase()) {
              const currentMatchGlobalIdx = startMatchIdx + localMatchOffset;
              localMatchOffset++;
              const isCurrent = currentMatchGlobalIdx === activeSearchMatchIndex;

              return (
                <mark
                  key={`search-${pIdx}-${currentMatchGlobalIdx}`}
                  id={`search-match-${currentMatchGlobalIdx}`}
                  className={`${
                    isCurrent
                      ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-500 font-bold scale-105 inline-block shadow-md'
                      : 'bg-sky-200 text-sky-950 font-semibold'
                  } px-1.5 py-0.5 rounded transition-all duration-150`}
                >
                  {part}
                </mark>
              );
            }

            // User Highlight / Bold Match
            const hlMatch = userHighlights.find(
              (h) => h.text.toLowerCase() === part.toLowerCase()
            );
            if (hlMatch) {
              const isBold = Boolean(hlMatch.isBold);
              const hasColor = hlMatch.color && hlMatch.color !== 'none';
              const colorConfig = hasColor
                ? HIGHLIGHT_CLASSES[hlMatch.color as HighlightColor] || HIGHLIGHT_CLASSES.yellow
                : null;

              let markClasses = '';
              if (colorConfig && isBold) {
                markClasses = `${colorConfig.bg} ${colorConfig.hover} font-black text-slate-950 px-1 py-0.5 rounded shadow-xs ring-1 ring-black/10`;
              } else if (colorConfig) {
                markClasses = `${colorConfig.bg} ${colorConfig.hover} px-1 py-0.5 rounded shadow-xs`;
              } else if (isBold) {
                markClasses =
                  'font-black text-slate-950 bg-amber-100/75 border-b-2 border-amber-500/80 px-1 py-0.5 rounded-xs shadow-2xs hover:bg-amber-200/90 transition-colors';
              }

              return (
                <mark
                  key={`hl-${pIdx}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveHighlight(part);
                  }}
                  className={`${markClasses} cursor-pointer transition-colors inline`}
                  title={`${isBold ? 'Bold Keyword' : 'Highlighted Text'} • Click to remove`}
                >
                  {part}
                </mark>
              );
            }

            return <span key={`text-${pIdx}`}>{part}</span>;
          })}
        </>
      );
    };

    if (hasConnectionSentence) {
      const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const pattern = new RegExp(`(${escapeRegExp(cleanSentence)})`, 'i');
      const sentenceParts = text.split(pattern);

      return (
        <>
          {sentenceParts.map((chunk, cIdx) => {
            if (chunk.toLowerCase() === cleanSentence.toLowerCase()) {
              return (
                <mark
                  key={`conn-${cIdx}`}
                  id="dol-active-connection"
                  className="bg-[#ECF2BF] text-[#1a2e05] px-1.5 py-0.5 rounded-md border border-[#a3c22b] shadow-xs font-medium inline transition-all duration-300 ring-2 ring-[#a3c22b]/40"
                  title={`Linear Thinking Evidence Connection for Question ${activeConnection?.questionNumber}`}
                >
                  <span className="inline-flex items-center gap-1 mr-1.5 text-[10px] uppercase font-mono font-bold bg-[#65a30d] text-white px-1.5 py-0.2 rounded-xs align-middle">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>Q{activeConnection?.questionNumber} Evidence</span>
                  </span>
                  {renderSubText(chunk)}
                </mark>
              );
            }
            return <React.Fragment key={`chunk-${cIdx}`}>{renderSubText(chunk)}</React.Fragment>;
          })}
        </>
      );
    }

    return renderSubText(text);
  };

  // Helper to jump to passage location and activate DOL Connection Highlighting
  const handleLocateInPassage = (
    evidenceParagraph?: string,
    evidenceSentence?: string,
    questionNumber?: number
  ) => {
    if (!evidenceParagraph) return;
    setHighlightedPara(evidenceParagraph);
    if (questionNumber !== undefined) {
      setActiveConnection({
        questionNumber,
        evidenceParagraph,
        evidenceSentence,
      });
    }
    const label = evidenceParagraph.replace(/Paragraph\s*/i, '').trim();
    const el = document.getElementById(`para-${label}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('animate-pulse');
      setTimeout(() => el.classList.remove('animate-pulse'), 1500);
    }
  };

  // Diagnostic breakdown by Question Type (DOL IELTS standard)
  const typeDiagnostics = useMemo<QuestionTypeDiagnostic[]>(() => {
    if (!evaluationResult) return [];

    const typeConfig: Record<QuestionType, { name: string }> = {
      matching_information: { name: 'Matching Information' },
      multiple_choice: { name: 'Multiple Choice' },
      multiple_choice_multi: { name: 'Multiple Choice (Multi-Select)' },
      fill_in_blank: { name: 'Summary Completion' },
      true_false_not_given: { name: 'True / False / Not Given' },
      yes_no_not_given: { name: 'Yes / No / Not Given' },
      matching_headings: { name: 'Matching Headings' },
      matching_features: { name: 'Matching Features' },
    };

    const map = new Map<QuestionType, { total: number; correct: number; qNums: number[] }>();

    selectedPassage.questionGroups.forEach((group) => {
      group.questions.forEach((q) => {
        const t = q.type || group.type;
        if (!map.has(t)) {
          map.set(t, { total: 0, correct: 0, qNums: [] });
        }
        const record = map.get(t)!;
        record.total += 1;
        record.qNums.push(q.questionNumber);

        const evalAnswer = evaluationResult.detailedAnswers.find(
          (d) => d.questionNumber === q.questionNumber
        );
        if (evalAnswer?.isCorrect) {
          record.correct += 1;
        }
      });
    });

    const result: QuestionTypeDiagnostic[] = [];
    map.forEach((value, key) => {
      result.push({
        type: key,
        typeName: typeConfig[key]?.name || key.replace(/_/g, ' ').toUpperCase(),
        total: value.total,
        correct: value.correct,
        percentage: Math.round((value.correct / value.total) * 100),
        questionNumbers: value.qNums,
      });
    });

    return result;
  }, [evaluationResult, selectedPassage]);

  // Typography scale classes
  const fontClass = useMemo(() => {
    const family = fontFamily === 'sans' ? 'font-sans' : 'font-serif';
    const size =
      fontSize === 'sm'
        ? 'text-[14px] leading-[1.8]'
        : fontSize === 'lg'
        ? 'text-[18px] leading-[1.9]'
        : 'text-[16px] leading-[1.82]';
    return `${family} ${size}`;
  }, [fontFamily, fontSize]);

  // =========================================================================
  // VIEW 1: CATALOG VIEW - BROWSE & SELECT READING PASSAGE (Figma Mockup Design)
  // =========================================================================
  if (readingMode === 'catalog') {
    return (
      <div className="space-y-8 animate-in fade-in duration-300">
        {/* Hero Section (Figma: Left editorial title, Right "Your next chapter starts here" card) */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 pt-2 pb-2">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-[2px] bg-[#2563eb] inline-block" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">
                Official Item Pool
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#181c22] tracking-tight leading-[1.15]">
              IELTS Reading<br />Practice Library
            </h1>
            <p className="text-xs sm:text-sm text-[#575e6d] mt-3.5 max-w-xl leading-relaxed">
              Explore authentic Cambridge IELTS academic reading tests. Features in-exam dual-pane layout, multi-color highlighters, question review flags, in-passage keyword finder, and step-by-step Linear Thinking explanations.
            </p>
          </div>

          {/* Right Floating Card: "Your next chapter starts here." */}
          <div className="bg-white rounded-2xl border border-[#ebe6df] p-5 sm:p-6 shadow-xs max-w-sm w-full space-y-4 flex-shrink-0">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm sm:text-base text-[#181c22]">
                Your next chapter starts here.
              </h3>
              <BookOpen className="w-4 h-4 text-[#2563eb]" />
            </div>

            <div className="space-y-3.5 pt-1">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#e8effe] text-[#2563eb] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 text-[#2563eb]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-[#181c22]">Timed Exam</h4>
                  <p className="text-[11px] text-[#575e6d] leading-snug">
                    Build confidence under exam conditions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Coffee className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-[#181c22]">Untimed Practice</h4>
                  <p className="text-[11px] text-[#575e6d] leading-snug">
                    Slow down. Learn at your own pace.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filter Toolbar (Figma Design) */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-bold text-[#181c22] tracking-tight">
                Find your next read
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#e8effe] text-[#2563eb] border border-[#dbe4fc]">
                {filteredPassages.length} Tests Ready
              </span>
            </div>
            <span className="text-xs text-[#8c94a4] font-medium hidden sm:inline">
              One passage. A little more progress.
            </span>
          </div>

          {/* Row 1: Search + Sort */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="Search tests by title, topic, or keyword (e.g. Flower Power, Memory, Robot)..."
                className="w-full bg-white border border-[#ebe6df] rounded-xl pl-10 pr-9 py-2.5 text-xs sm:text-sm text-[#181c22] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] transition-all shadow-2xs"
              />
              {catalogSearch && (
                <button
                  type="button"
                  onClick={() => setCatalogSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 flex-shrink-0 bg-white border border-[#ebe6df] rounded-xl px-3 py-2 text-xs font-semibold text-[#181c22] shadow-2xs">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={catalogSort}
                onChange={(e) => setCatalogSort(e.target.value as any)}
                className="bg-transparent text-xs font-semibold text-[#181c22] focus:outline-none cursor-pointer pr-1"
              >
                <option value="popular">Most Popular (Takes)</option>
                <option value="recommended">Recommended</option>
                <option value="difficulty">Difficulty Level</option>
              </select>
            </div>
          </div>

          {/* Row 2: Difficulty Filter Pills + Topic Dropdown */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            {/* Difficulty Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { id: 'all', label: `All Passages (${DEFAULT_READING_PASSAGES.length})` },
                { id: 'p1', label: 'Passage 1 (Foundation)' },
                { id: 'p2', label: 'Passage 2 (Moderate)' },
                { id: 'p3', label: 'Passage 3 (Advanced)' },
              ].map((f) => {
                const isActive = catalogFilter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setCatalogFilter(f.id as any)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 ease-out whitespace-nowrap active:scale-[0.98] cursor-pointer ${
                      isActive
                        ? 'bg-[#181c22] text-white shadow-xs font-bold'
                        : 'bg-white border border-[#ebe6df] text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            {/* Topic Dropdown */}
            <div className="flex items-center gap-2 flex-shrink-0 text-xs text-slate-500">
              <span className="font-medium text-slate-400">Topic:</span>
              <select
                value={catalogTopic}
                onChange={(e) => setCatalogTopic(e.target.value)}
                className="bg-white border border-[#ebe6df] rounded-lg px-3 py-1.5 text-xs font-semibold text-[#181c22] focus:outline-none focus:ring-1 focus:ring-[#2563eb] shadow-2xs cursor-pointer"
              >
                <option value="all">All Topics</option>
                {availableTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Passage Cards Grid (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {filteredPassages.map((passage) => {
            const totalQ = passage.questionGroups.flatMap((g) => g.questions).length;
            const excerpt = passage.paragraphs[0]?.text || '';
            const preview = excerpt.length > 175 ? excerpt.substring(0, 175) + '...' : excerpt;
            const isFeatured = Boolean(passage.isFeatured || passage.id === 'rd-flower-power');

            return (
              <div
                key={passage.id}
                className="bg-white rounded-2xl border border-[#ebe6df] overflow-hidden shadow-xs hover:shadow-md hover:border-slate-350 transition-all duration-200 flex flex-col group"
              >
                {/* Card Cover Image with Badges */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-100 flex-shrink-0">
                  <img
                    src={passage.imageUrl || '/images/reading/flower-power.jpg'}
                    alt={passage.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Top-Left Difficulty Badge */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-[#181c22] text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs border border-white/60">
                    {passage.difficulty}
                  </div>
                  {/* Bottom-Right Featured Badge */}
                  {isFeatured && (
                    <div className="absolute bottom-3 right-3 bg-[#2563eb] text-white text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1">
                      <span>★</span>
                      <span>FEATURED TEST</span>
                    </div>
                  )}
                </div>

                {/* Card Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
                  <div className="space-y-1.5">
                    {/* Topic */}
                    <div className="text-[11px] font-bold text-teal-700 uppercase tracking-wide">
                      {passage.topic}
                    </div>

                    {/* Title */}
                    <h3
                      onClick={() => handleStartExam(passage, true)}
                      className="font-extrabold text-[#181c22] text-base sm:text-lg leading-snug group-hover:text-[#2563eb] transition-colors line-clamp-2 cursor-pointer"
                    >
                      {passage.title}
                    </h3>

                    {/* Subtitle / Source info */}
                    <div className="text-[11px] font-semibold">
                      {passage.subtitle ? (
                        <span className="text-[#2563eb] line-clamp-1">{passage.subtitle}</span>
                      ) : (
                        <span className="text-[#8c94a4] tracking-wider uppercase text-[10px] font-bold">
                          ACADEMIC READING • COMPUTER-DELIVERED
                        </span>
                      )}
                    </div>

                    {/* Excerpt Paragraph */}
                    <p className="text-xs text-[#575e6d] line-clamp-3 leading-relaxed font-sans pt-1">
                      {preview}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    {/* Meta info row */}
                    <div className="text-[11px] font-medium text-[#8c94a4] flex items-center justify-between">
                      <span>
                        {totalQ} Questions • {passage.paragraphs.length} Paragraphs (A-{String.fromCharCode(64 + passage.paragraphs.length)})
                      </span>
                      {passage.vocabularyList && (
                        <span className="text-teal-700 font-bold">
                          {passage.vocabularyList.length} Vocab Terms
                        </span>
                      )}
                    </div>

                    {/* Social proof stats row */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#2563eb] font-semibold flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-[#2563eb]" />
                        <span>{(passage.takesCount || 3840).toLocaleString()} takes</span>
                      </span>
                      <span className="text-[#8c94a4] font-medium flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{passage.recommendedTimeMinutes}m</span>
                      </span>
                    </div>

                    {/* Action buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleStartExam(passage, true)}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-[#2563eb] hover:bg-[#1d4ed8] shadow-xs transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                        title="Simulate official exam with countdown timer"
                      >
                        <Clock className="w-3.5 h-3.5 text-white/90" />
                        <span>Timed ({passage.recommendedTimeMinutes}m)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleStartExam(passage, false)}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-[#ebe6df] shadow-2xs transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                        title="Self-paced practice without time limits"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-slate-600" />
                        <span>Untimed</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout Banner (Figma Design) */}
        <div className="bg-[#edf7f2] border border-[#cbe4d6] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#181c22]">
                Read, highlight, understand.
              </h4>
              <p className="text-xs text-[#575e6d] mt-0.5">
                Use the keyword finder and Linear Thinking explanations to explore how each answer connects to the passage.
              </p>
            </div>
          </div>
          {onNavigateHistory && (
            <button
              type="button"
              onClick={onNavigateHistory}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 hover:underline cursor-pointer flex-shrink-0"
            >
              <span>View practice records</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: REAL EXAM ROOM - IMMERSIVE FULL-SCREEN EXPERIENCE (DOL & CD-IELTS)
  // =========================================================================
  return (
    <div className="fixed inset-0 z-50 bg-[#f8fafc] flex flex-col h-screen w-screen overflow-hidden select-none">
      {/* Floating Passage Highlight / Define Toolbar */}
      {floatingAction && (
        <div
          id="passage-selection-toolbar"
          style={{
            position: 'fixed',
            top: `${floatingAction.coords.top}px`,
            left: `${floatingAction.coords.left}px`,
            transform: 'translateX(-50%)',
            zIndex: 9999,
          }}
          className="animate-in fade-in zoom-in-95 duration-100 flex items-center gap-1.5 p-1.5 bg-slate-900/95 backdrop-blur border border-slate-700 shadow-2xl rounded-xl"
        >
          {/* Multi-color swatches */}
          <div className="flex items-center gap-1.5 px-1">
            {(['yellow', 'green', 'blue', 'pink'] as HighlightColor[]).map((c) => (
              <button
                key={c}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleAddHighlight(floatingAction.text, c);
                  }}
                  className={`w-5 h-5 rounded-full ${HIGHLIGHT_CLASSES[c].swatch} hover:scale-110 active:scale-95 transition-all shadow-xs border border-white/30`}
                  title={`Highlight in ${HIGHLIGHT_CLASSES[c].name}`}
                />
              ))}
          </div>

          <div className="h-4 w-px bg-slate-700" />

          {/* Bold Keyword Action (Ctrl+B) */}
          {(() => {
            const isBold = userHighlights.some(
              (h) => h.text.toLowerCase() === floatingAction.text.toLowerCase() && h.isBold
            );
            return (
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleToggleBold(floatingAction.text);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  isBold
                    ? 'bg-amber-400 text-slate-950 shadow-xs ring-1 ring-amber-300 font-black'
                    : 'text-slate-200 hover:text-white hover:bg-slate-800'
                }`}
                title="Bold keyword (Ctrl+B) • In đậm từ khóa"
              >
                <Bold className="w-3.5 h-3.5 stroke-[2.75]" />
                <span>Bold</span>
              </button>
            );
          })()}

          <div className="h-4 w-px bg-slate-700" />

          {/* Pronunciation Audio Action */}
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              playPronunciation(floatingAction.text);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold text-emerald-300 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            title="Listen to British English pronunciation"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Listen</span>
          </button>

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

          {/* Bookmark Word to Personal Vocabulary Notebook */}
          {(() => {
            const isSaved = savedVocabList.some(
              (w) => w.term.toLowerCase() === floatingAction.text.toLowerCase()
            );
            return (
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const match = selectedPassage.vocabularyList?.find(
                    (v) => v.term.toLowerCase() === floatingAction.text.toLowerCase()
                  );
                  handleToggleSaveVocab({
                    term: floatingAction.text,
                    partOfSpeech: match?.partOfSpeech || 'term',
                    phonetic: match?.phonetic || '',
                    definition: match?.definition || `Saved key term from "${selectedPassage.title}"`,
                    contextSentence: match?.contextSentence || `"${floatingAction.text}" in reading passage.`,
                  });
                  setFloatingAction(null);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-amber-400 text-slate-950 font-black shadow-xs ring-1 ring-amber-300'
                    : 'text-amber-200 hover:text-white hover:bg-slate-800'
                }`}
                title={isSaved ? 'Word is saved in your Notebook (Click to remove)' : 'Save word to your personal Vocabulary Notebook'}
              >
                <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-slate-950' : 'fill-none'}`} />
                <span>{isSaved ? 'Saved' : 'Save Word'}</span>
              </button>
            );
          })()}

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

      {/* Official CD-IELTS Top Header (#1e293b Slate Navy) */}
      <header className="h-14 flex-shrink-0 bg-[#1e293b] text-white px-4 sm:px-6 flex items-center justify-between border-b border-slate-700/80 z-30 shadow-sm">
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

        {/* Live Timing Mode Toggle + Countdown Indicator + In-Exam Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Split Screen Layout Presets (Inspired by DOL English) */}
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

          {/* Font Family Toggle (Sans vs Serif) */}
          <div className="hidden lg:flex items-center bg-white/10 rounded-lg p-0.5 border border-white/15 text-xs font-medium">
            <button
              type="button"
              onClick={() => setFontFamily('sans')}
              className={`px-2 py-1 rounded text-[11px] font-sans transition-all cursor-pointer ${
                fontFamily === 'sans' ? 'bg-white text-slate-900 font-bold' : 'text-slate-300 hover:text-white'
              }`}
              title="Modern sans-serif typography (Inter)"
            >
              Inter
            </button>
            <button
              type="button"
              onClick={() => setFontFamily('serif')}
              className={`px-2 py-1 rounded text-[11px] font-serif transition-all cursor-pointer ${
                fontFamily === 'serif' ? 'bg-white text-slate-900 font-bold' : 'text-slate-300 hover:text-white'
              }`}
              title="Editorial serif typography"
            >
              Serif
            </button>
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

          {/* Vocabulary Drawer Toggle (DOL Vocab & Saved Notebook Feature) */}
          <button
            type="button"
            onClick={() => setIsVocabDrawerOpen(!isVocabDrawerOpen)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-xs ${
              isVocabDrawerOpen
                ? 'bg-amber-400 text-slate-900 border-amber-300 font-bold'
                : 'bg-white/10 hover:bg-white/20 text-amber-200 border-white/20'
            }`}
            title="Open Academic Vocabulary & Saved Notebook"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Vocab</span>
            <span className="px-1.5 py-0.2 bg-black/20 rounded text-[10px] font-mono">
              {(selectedPassage.vocabularyList?.length || 0) + (savedVocabList.length > 0 ? ` · ${savedVocabList.length}★` : '')}
            </span>
          </button>

          {/* Lexicon Action */}
          {onOpenDictionary && (
            <button
              onClick={() => onOpenDictionary()}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-sky-200 bg-[#2b52d4]/80 hover:bg-[#2b52d4] rounded-lg border border-sky-400/40 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-xs"
              title="Look up words in Oxford & Cambridge Dictionaries"
            >
              <BookOpen className="w-3.5 h-3.5 text-sky-200" />
              <span className="hidden sm:inline">Lexicon</span>
            </button>
          )}

          {/* Candidate Scratchpad Toggle */}
          <button
            type="button"
            onClick={() => setIsScratchpadOpen(!isScratchpadOpen)}
            className={`flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-xs ${
              isScratchpadOpen
                ? 'bg-indigo-600 text-white border-indigo-500 font-bold'
                : 'bg-white/10 hover:bg-white/20 text-indigo-200 border-white/20'
            }`}
            title="Candidate Scratchpad for test notes & outlines"
          >
            <FileEdit className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes</span>
            {scratchpadNotes.trim() && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            )}
          </button>

          {/* Fullscreen Mode Toggle */}
          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-colors cursor-pointer"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Exam Mode'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      {/* 5-Minute Warning Toast Alert */}
      {showFiveMinWarning && (
        <div className="bg-amber-400 text-slate-950 px-4 sm:px-8 py-2.5 flex items-center justify-between shadow-md z-40 text-xs font-medium animate-in slide-in-from-top duration-200">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-slate-950 flex-shrink-0 animate-bounce" />
            <span>
              <strong>Official Time Alert:</strong> 5 minutes remaining. Consider reviewing flagged questions ({flaggedCount}) before your test concludes.
            </span>
          </div>
          <div className="flex items-center gap-2">
            {flaggedCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPaletteFilter('flagged');
                  setShowFiveMinWarning(false);
                  setWarningDismissed(true);
                }}
                className="px-3 py-1 bg-slate-950 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Review Flagged ({flaggedCount})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setShowFiveMinWarning(false);
                setWarningDismissed(true);
              }}
              className="p-1 hover:bg-amber-500 rounded text-slate-950 cursor-pointer"
              title="Dismiss warning"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Dual-Pane Workspace (Full Screen Height, Independent Scrolling) */}
      <div
        ref={splitContainerRef}
        className="flex-1 flex flex-col lg:flex-row overflow-hidden relative w-full"
      >
        {/* Left Pane: Reading Passage */}
        <div
          style={{ width: typeof window !== 'undefined' && window.innerWidth >= 1024 ? `${splitRatio}%` : '100%' }}
          className="h-full flex flex-col bg-white border-r border-slate-200 overflow-hidden"
        >
          {/* Passage Fixed Sub-Header */}
          <div className="h-12 border-b border-slate-200 bg-white px-5 sm:px-8 flex items-center justify-between flex-shrink-0 z-10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2b52d4]" />
              <h2 className="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wider">
                Reading Passage
              </h2>
              <span className="text-xs text-slate-400 font-mono">({selectedPassage.wordCount} words)</span>
            </div>

            {/* In-Passage Tools: Search & Clear Highlights */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsPassageSearchOpen(!isPassageSearchOpen);
                  if (isPassageSearchOpen) setPassageSearchQuery('');
                }}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isPassageSearchOpen
                    ? 'bg-[#edf2fd] text-[#2b52d4] border-[#2b52d4]/40 font-bold'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
                title="Search keywords inside this passage"
              >
                <Search className="w-3.5 h-3.5 text-[#2b52d4]" />
                <span>Find in Text</span>
              </button>

              {userHighlights.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllHighlights}
                  className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-md border border-rose-200 transition-colors cursor-pointer"
                  title="Remove all marker highlights"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Clear Highlights & Bold ({userHighlights.length})</span>
                  <span className="sm:hidden">Clear ({userHighlights.length})</span>
                </button>
              )}
            </div>
          </div>

          {/* DOL Connection Highlight Indicator Banner */}
          {activeConnection && (
            <div className="bg-[#ECF2BF] border-b border-[#a3c22b] px-5 sm:px-8 py-2 flex items-center justify-between text-xs text-[#1a2e05] animate-in fade-in duration-150 flex-shrink-0 shadow-2xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#65a30d] animate-ping flex-shrink-0" />
                <span className="font-semibold">
                  <strong>Linear Thinking Connection:</strong> Question {activeConnection.questionNumber} evidence located in <strong>{activeConnection.evidenceParagraph}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveConnection(null);
                  setHighlightedPara(null);
                }}
                className="text-xs font-bold text-[#365314] hover:text-[#1a2e05] bg-white/70 hover:bg-white px-2.5 py-0.5 rounded-lg border border-[#a3c22b] transition-all cursor-pointer shadow-2xs"
              >
                Clear
              </button>
            </div>
          )}

          {/* Collapsible Search Input Box with Match Stepper */}
          {isPassageSearchOpen && (
            <div className="bg-[#edf2fd] border-b border-sky-200 px-5 sm:px-8 py-2.5 flex items-center justify-between gap-3 text-xs animate-in fade-in duration-150 flex-shrink-0">
              <div className="flex items-center gap-2 flex-1">
                <Search className="w-4 h-4 text-[#2b52d4]" />
                <input
                  type="text"
                  autoFocus
                  value={passageSearchQuery}
                  onChange={(e) => {
                    setPassageSearchQuery(e.target.value);
                    setActiveSearchMatchIndex(0);
                  }}
                  placeholder="Type words to search in passage (e.g. artifacts, blizzard, ice)..."
                  className="flex-1 bg-white border border-sky-200 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#2b52d4] font-sans"
                />
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums text-slate-600">
                {passageSearchQuery.trim() && (
                  <div className="flex items-center gap-1.5 bg-white rounded-lg border border-sky-200 px-2.5 py-0.5 text-[11px] font-bold text-[#2b52d4] shadow-2xs">
                    <span>
                      {searchMatches.length > 0
                        ? `${activeSearchMatchIndex + 1} of ${searchMatches.length}`
                        : '0 matches'}
                    </span>
                    <div className="flex items-center ml-1 border-l border-slate-200 pl-1 gap-0.5">
                      <button
                        type="button"
                        disabled={searchMatches.length === 0}
                        onClick={handlePrevSearchMatch}
                        className="p-0.5 hover:bg-slate-100 rounded text-slate-600 disabled:opacity-30 cursor-pointer"
                        title="Previous match (▲)"
                      >
                        <ChevronUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={searchMatches.length === 0}
                        onClick={handleNextSearchMatch}
                        className="p-0.5 hover:bg-slate-100 rounded text-slate-600 disabled:opacity-30 cursor-pointer"
                        title="Next match (▼)"
                      >
                        <ChevronDown className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setIsPassageSearchOpen(false);
                    setPassageSearchQuery('');
                    setActiveSearchMatchIndex(0);
                  }}
                  className="p-1 hover:bg-sky-200/60 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Scrollable Passage Body */}
          <div
            id="reading-passage-text"
            className={`flex-1 overflow-y-auto px-6 sm:px-10 py-6 space-y-6 text-[#1e293b] ${fontClass} select-text`}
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
                      : 'hover:bg-slate-50/70 border border-transparent'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex flex-col items-center gap-1 flex-shrink-0">
                      <span className="w-7 h-7 rounded-lg bg-[#edf2fd] text-[#2b52d4] border border-[#2b52d4]/20 font-mono font-bold text-xs flex items-center justify-center mt-0.5 shadow-xs">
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
                      <p className="text-[#1e293b] leading-relaxed">
                        {renderParagraphContent(para.text, para.label)}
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

        {/* Resizer Divider Bar (Desktop only) */}
        <div
          onMouseDown={() => setIsDraggingSplitter(true)}
          className="hidden lg:flex w-2 items-center justify-center cursor-col-resize hover:bg-[#2b52d4]/20 active:bg-[#2b52d4]/40 transition-colors z-20 flex-shrink-0 bg-slate-100 border-r border-l border-slate-200"
          title="Drag to resize passage and questions"
        >
          <div className="w-0.5 h-8 bg-slate-400 rounded-full" />
        </div>

        {/* Right Pane: Questions Pane */}
        <div
          style={{ width: typeof window !== 'undefined' && window.innerWidth >= 1024 ? `${100 - splitRatio}%` : '100%' }}
          className="h-full flex flex-col bg-[#f8fafc] overflow-hidden"
        >
          {/* Questions Fixed Sub-Header */}
          <div className="h-12 border-b border-slate-200 bg-white px-5 sm:px-8 flex items-center justify-between flex-shrink-0 z-10">
            <div className="flex items-center gap-2">
              <h2 className="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#2b52d4]" />
                <span>Questions Pane</span>
              </h2>
              {flaggedCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1">
                  <Flag className="w-2.5 h-2.5 fill-amber-500 text-amber-600" />
                  <span>{flaggedCount} Flagged</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {/* DOL Instant Feedback Switch for Untimed Practice Mode */}
              {!isTimed && !evaluationResult && (
                <div className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200 text-xs transition-colors">
                  <Zap className={`w-3.5 h-3.5 ${instantCheckEnabled ? 'text-amber-500 fill-amber-500' : 'text-slate-400'}`} />
                  <span className="font-semibold text-slate-700 hidden sm:inline text-[11px]">Instant Check:</span>
                  <button
                    type="button"
                    onClick={() => setInstantCheckEnabled(!instantCheckEnabled)}
                    className={`relative inline-flex h-4 w-7 flex-shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      instantCheckEnabled ? 'bg-[#2563eb]' : 'bg-slate-300'
                    }`}
                    title={instantCheckEnabled ? 'Disable instant answer check' : 'Enable instant answer check'}
                  >
                    <span
                      className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                        instantCheckEnabled ? 'translate-x-3' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              )}

              <span className="text-xs font-mono font-bold text-[#2b52d4] bg-[#edf2fd] px-2.5 py-1 rounded-full border border-[#2b52d4]/20">
                {answeredCount} / {allQuestions.length} answered
              </span>
            </div>
          </div>

          {/* Scrollable Questions Body */}
          <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-6">
            {/* Evaluation Result Banner (DOL Diagnostic Report) */}
            {evaluationResult && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm animate-in zoom-in-95 duration-200 space-y-5">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
                  <div className="flex items-center gap-4 text-center sm:text-left">
                    <div className="w-16 h-16 rounded-2xl bg-[#1e293b] text-white flex flex-col items-center justify-center flex-shrink-0 shadow-sm border border-slate-700">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">Band</span>
                      <span className="text-2xl font-extrabold text-sky-400">
                        {evaluationResult.bandScore.toFixed(1)}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-bold text-slate-900">
                          Score: {evaluationResult.correctAnswers} / {evaluationResult.totalQuestions} Correct ({evaluationResult.percentage}%)
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                          <Check className="w-3 h-3" />
                          <span>Saved to Archive</span>
                        </span>
                      </div>
                      {/* Pace & Time Metrics */}
                      {(() => {
                        const timeSpent = isTimed
                          ? Math.max(0, selectedPassage.recommendedTimeMinutes * 60 - timerSeconds)
                          : timerSeconds;
                        const avgSec = Math.round(timeSpent / evaluationResult.totalQuestions);
                        return (
                          <div className="flex items-center gap-3 text-xs text-slate-600 font-mono mt-1">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              <span>Total: <strong>{formatTime(timeSpent)}</strong></span>
                            </span>
                            <span>•</span>
                            <span>Pace: <strong>{formatTime(avgSec)}/Q</strong></span>
                            <span className="hidden md:inline text-slate-400">
                              ({avgSec <= 90 ? 'Optimal exam pacing' : 'Focus on skimming speed'})
                            </span>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={handleRetakeExam}
                      className="px-4 py-2 rounded-xl font-bold text-xs bg-[#2b52d4] text-white hover:bg-[#1e40af] shadow-xs transition-all active:scale-95 cursor-pointer"
                    >
                      Retake Test
                    </button>
                    <button
                      onClick={handleExitExam}
                      className="px-3 py-2 rounded-xl font-bold text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 shadow-xs transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5 text-slate-500" />
                      <span>Test Bank</span>
                    </button>
                  </div>
                </div>

                {/* DOL Diagnostic Accuracy by Question Type */}
                {typeDiagnostics.length > 0 && (
                  <div className="space-y-2.5 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5 text-[#2563eb]" />
                        <span>Diagnostic Accuracy by Question Type</span>
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">Click card to filter review</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {typeDiagnostics.map((diag) => {
                        const isSelected = reviewTypeFilter === diag.type;
                        const badgeColor =
                          diag.percentage >= 80
                            ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                            : diag.percentage >= 60
                            ? 'text-amber-700 bg-amber-50 border-amber-200'
                            : 'text-rose-700 bg-rose-50 border-rose-200';
                        const barColor =
                          diag.percentage >= 80
                            ? 'bg-emerald-500'
                            : diag.percentage >= 60
                            ? 'bg-amber-500'
                            : 'bg-rose-500';

                        return (
                          <div
                            key={diag.type}
                            onClick={() => setReviewTypeFilter(isSelected ? 'all' : diag.type)}
                            className={`p-3 rounded-xl border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#edf2fd] border-[#2563eb] ring-2 ring-[#2563eb]/20 shadow-xs'
                                : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                              <span className="text-slate-800 line-clamp-1">{diag.typeName}</span>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${badgeColor}`}>
                                {diag.correct}/{diag.total} ({diag.percentage}%)
                              </span>
                            </div>
                            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${barColor}`}
                                style={{ width: `${diag.percentage}%` }}
                              />
                            </div>
                            <div className="text-[10px] text-slate-500 font-mono mt-1 flex items-center justify-between">
                              <span>Q: {diag.questionNumbers.join(', ')}</span>
                              {isSelected && <span className="font-bold text-[#2563eb]">Filtering</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Actionable Linear Thinking Strategy Advice */}
                {(() => {
                  const weakTypes = typeDiagnostics.filter((d) => d.percentage < 80);
                  if (weakTypes.length === 0) {
                    return (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-950 font-sans flex items-start gap-2.5">
                        <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong>Exceptional Diagnostic Consistency:</strong> High mastery across all tested question types. Maintain your Linear Thinking scanning habits and paraphrase identification for official test day.
                        </div>
                      </div>
                    );
                  }

                  const lowest = [...weakTypes].sort((a, b) => a.percentage - b.percentage)[0];
                  let tip = '';
                  if (lowest.type === 'matching_information') {
                    tip = 'For Matching Information, identify chronological landmarks, proper nouns, and unique equipment before reading paragraph bodies. Note that paragraphs typically follow a problem-solution or historical trajectory.';
                  } else if (lowest.type === 'fill_in_blank') {
                    tip = 'For Summary Completion, always determine the required grammatical part of speech and singular/plural form from the summary syntax before scanning the passage for synonyms.';
                  } else if (lowest.type === 'multiple_choice' || lowest.type === 'multiple_choice_multi') {
                    tip = 'For Multiple Choice, eliminate distractors that contain extreme qualifiers or repeat words from the passage out of their authentic context.';
                  } else if (lowest.type === 'true_false_not_given' || lowest.type === 'yes_no_not_given') {
                    tip = 'For True/False/Not Given, beware of degree qualifiers. "False" requires an explicit contradiction in fact; "Not Given" means the specific relationship was neither proved nor disproved.';
                  } else {
                    tip = 'Focus on matching core conceptual ideas rather than surface vocabulary; watch for paraphrases where verbs are replaced by nominalisations.';
                  }

                  return (
                    <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3 text-xs text-amber-950 font-sans flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>Linear Thinking Priority Strategy ({lowest.typeName}):</strong> {tip}
                      </div>
                    </div>
                  );
                })()}

                {/* Review Filter Pills */}
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100 overflow-x-auto pb-1">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 mr-1 flex-shrink-0">
                    <ListFilter className="w-3.5 h-3.5 text-slate-400" />
                    <span>Review:</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setReviewFilter('all');
                      setReviewTypeFilter('all');
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex-shrink-0 ${
                      reviewFilter === 'all' && reviewTypeFilter === 'all'
                        ? 'bg-[#2b52d4] text-white shadow-xs font-bold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    All ({evaluationResult.totalQuestions})
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('incorrect')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 flex-shrink-0 ${
                      reviewFilter === 'incorrect'
                        ? 'bg-rose-600 text-white shadow-xs font-bold'
                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                    }`}
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Incorrect ({evaluationResult.totalQuestions - evaluationResult.correctAnswers})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('correct')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 flex-shrink-0 ${
                      reviewFilter === 'correct'
                        ? 'bg-emerald-600 text-white shadow-xs font-bold'
                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Correct ({evaluationResult.correctAnswers})</span>
                  </button>
                  {flaggedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setReviewFilter('flagged')}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 flex-shrink-0 ${
                        reviewFilter === 'flagged'
                          ? 'bg-amber-500 text-white shadow-xs font-bold'
                          : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>Flagged ({flaggedCount})</span>
                    </button>
                  )}
                  {reviewTypeFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setReviewTypeFilter('all')}
                      className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#edf2fd] text-[#2563eb] border border-[#2563eb]/30 flex items-center gap-1 flex-shrink-0"
                    >
                      <span>Filtered by Type</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Questions Groups */}
            {selectedPassage.questionGroups.map((group, groupIdx) => {
              const isMatchingHeadings = group.type === 'matching_headings';
              const isMatchingFeatures = group.type === 'matching_features';
              const isFillInBlank = group.type === 'fill_in_blank';

              return (
                <div key={groupIdx} className="space-y-4">
                  {/* Group Instruction Header */}
                  <div className="bg-white border-l-4 border-[#2b52d4] p-4 rounded-r-xl shadow-xs space-y-1">
                    {group.groupTitle && (
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        {group.groupTitle}
                      </h4>
                    )}
                    <p className="text-xs text-slate-700 leading-relaxed font-sans">
                      {group.instructions}
                    </p>
                  </div>

                  {/* Options Pool Legend for Matching Headings / Matching Features */}
                  {group.optionsPool && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-2.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                        <span>{isMatchingHeadings ? 'List of Headings:' : 'List of Options / Studies:'}</span>
                        <span className="text-[10px] font-normal text-slate-400">Headings cross out when assigned</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 text-xs">
                        {group.optionsPool.map((opt) => {
                          const matchingQ = group.questions.find(
                            (q) => {
                              const ans = userAnswers[q.id]?.toLowerCase()?.trim();
                              return ans === opt.label.toLowerCase().trim() ||
                                     ans === opt.key.toLowerCase().trim() ||
                                     ans?.startsWith(opt.key.toLowerCase() + '.');
                            }
                          );
                          const isAssigned = Boolean(matchingQ);

                          return (
                            <div
                              key={opt.key}
                              className={`p-2.5 rounded-xl flex items-center justify-between gap-3 border text-xs transition-colors ${
                                isAssigned
                                  ? 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                                  : 'bg-white border-slate-200/90 text-slate-800 font-medium'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span className={`w-6 h-6 rounded-lg font-mono font-bold text-[11px] flex items-center justify-center flex-shrink-0 ${
                                  isAssigned
                                    ? 'bg-slate-200 text-slate-500'
                                    : 'bg-[#edf2fd] text-[#2b52d4] border border-[#2b52d4]/30'
                                }`}>
                                  {opt.key}
                                </span>
                                <span className="leading-snug">{opt.label}</span>
                              </div>
                              {isAssigned && (
                                <span className="no-underline text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-mono flex-shrink-0">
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
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
                      {group.summaryHeading && (
                        <h5 className="font-bold text-sm text-slate-900 border-b border-slate-200 pb-2">
                          {group.summaryHeading}
                        </h5>
                      )}

                      <div className="text-xs sm:text-sm text-slate-800 leading-loose font-sans">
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
                          const isFlagged = Boolean(flaggedQuestions[q.id]);
                          const isInstantMode = !evaluationResult && !isTimed && instantCheckEnabled;
                          const isInstantChecked = Boolean(checkedQuestions[q.id]);
                          const isInstantCorrect = isInstantChecked && checkIsQuestionCorrect(q, value);

                          return (
                            <span key={cIdx} className="inline-flex items-center gap-1.5 mx-1.5 align-middle">
                              <span className="w-5 h-5 rounded-md bg-[#2b52d4] text-white font-mono font-bold text-[10px] flex items-center justify-center flex-shrink-0">
                                {q.questionNumber}
                              </span>
                              <input
                                type="text"
                                disabled={Boolean(evaluationResult)}
                                value={value}
                                onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                                onFocus={() => setActiveQuestionId(q.id)}
                                placeholder="Type answer..."
                                className={`px-2.5 py-1 text-xs sm:text-sm font-sans font-semibold rounded-lg border transition-all w-32 sm:w-36 ${
                                  detailed
                                    ? detailed.isCorrect
                                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                                      : 'bg-rose-50 border-rose-500 text-rose-950 line-through'
                                    : isInstantMode && isInstantChecked
                                    ? isInstantCorrect
                                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-1 ring-emerald-300'
                                      : 'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-300'
                                    : 'bg-white border-slate-300 focus:border-[#2b52d4] focus:ring-1 focus:ring-[#2b52d4] text-slate-900 shadow-xs'
                                }`}
                              />
                              {/* Flag button for blank */}
                              {!evaluationResult && (
                                <button
                                  type="button"
                                  onClick={() => handleToggleFlag(q.id)}
                                  className={`p-1 rounded hover:bg-slate-200 transition-colors cursor-pointer ${
                                    isFlagged ? 'text-amber-500' : 'text-slate-300 hover:text-slate-500'
                                  }`}
                                  title={isFlagged ? 'Unflag question' : 'Flag question for review later'}
                                >
                                  <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-500' : ''}`} />
                                </button>
                              )}
                              {detailed && !detailed.isCorrect && (
                                <span className="px-1.5 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                  {q.correctAnswer}
                                </span>
                              )}
                              {isInstantMode && isInstantChecked && !isInstantCorrect && (
                                <span className="px-1.5 py-0.5 rounded text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                                  {q.correctAnswer}
                                </span>
                              )}
                            </span>
                          );
                        })}
                      </div>

                      {/* DOL Instant Feedback Check Button for Summary Completion */}
                      {!evaluationResult && !isTimed && instantCheckEnabled && (
                        <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                          <span className="text-[11px] text-slate-500 flex items-center gap-1">
                            <Zap className="w-3.5 h-3.5 text-amber-500" />
                            <span>Complete blanks above, then click to verify:</span>
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const updates: Record<string, boolean> = {};
                                group.questions.forEach((q) => {
                                  if (userAnswers[q.id]?.trim()) {
                                    updates[q.id] = true;
                                  }
                                });
                                setCheckedQuestions((prev) => ({ ...prev, ...updates }));
                              }}
                              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Check Summary Blanks</span>
                            </button>
                            {group.questions.some((q) => checkedQuestions[q.id]) && (
                              <button
                                type="button"
                                onClick={() => {
                                  setCheckedQuestions((prev) => {
                                    const copy = { ...prev };
                                    group.questions.forEach((q) => delete copy[q.id]);
                                    return copy;
                                  });
                                }}
                                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-200 cursor-pointer"
                                title="Reset summary checks"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Instant Feedback Explanations for Summary Blanks (when checked) */}
                      {!evaluationResult &&
                        !isTimed &&
                        instantCheckEnabled &&
                        group.questions.some((q) => checkedQuestions[q.id]) && (
                          <div className="space-y-3 pt-3 border-t border-slate-200">
                            {group.questions
                              .filter((q) => checkedQuestions[q.id])
                              .map((q) => {
                                const userAns = userAnswers[q.id] || '';
                                const isCorrect = checkIsQuestionCorrect(q, userAns);

                                return (
                                  <div
                                    key={q.id}
                                    className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                                      isCorrect
                                        ? 'bg-emerald-50/70 border-emerald-300'
                                        : 'bg-rose-50/70 border-rose-300'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <span className="font-bold text-slate-900">
                                          Question {q.questionNumber}: Correct Answer = "{q.correctAnswer}"
                                        </span>
                                        <span
                                          className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                            isCorrect
                                              ? 'bg-emerald-200 text-emerald-900'
                                              : 'bg-rose-200 text-rose-900'
                                          }`}
                                        >
                                          {isCorrect ? 'Correct' : 'Incorrect'}
                                        </span>
                                      </div>
                                      {q.evidenceParagraph && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleLocateInPassage(
                                              q.evidenceParagraph,
                                              q.evidenceSentence,
                                              q.questionNumber
                                            )
                                          }
                                          className="flex items-center gap-1 text-[#2b52d4] hover:text-[#1e40af] font-bold underline cursor-pointer"
                                        >
                                          <Sparkles className="w-3 h-3 text-[#65a30d]" />
                                          <span>Locate Evidence ({q.evidenceParagraph})</span>
                                        </button>
                                      )}
                                    </div>
                                    <p className="text-slate-700 leading-relaxed font-sans">
                                      {q.explanation}
                                    </p>
                                  </div>
                                );
                              })}
                          </div>
                        )}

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
                                className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                                  detailed.isCorrect
                                    ? 'bg-emerald-50/50 border-emerald-200'
                                    : 'bg-rose-50/50 border-rose-200'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-slate-900">
                                    Question {q.questionNumber}: Correct Answer = "{q.correctAnswer}"
                                  </span>
                                  {detailed.evidenceParagraph && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleLocateInPassage(
                                          detailed.evidenceParagraph,
                                          detailed.evidenceSentence,
                                          q.questionNumber
                                        )
                                      }
                                      className="flex items-center gap-1 text-[#2b52d4] hover:text-[#1e40af] font-bold underline cursor-pointer"
                                    >
                                      <Search className="w-3 h-3" />
                                      <span>Locate ({detailed.evidenceParagraph})</span>
                                    </button>
                                  )}
                                </div>
                                <p className="text-slate-700 leading-relaxed font-sans">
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
                      const isFlagged = Boolean(flaggedQuestions[q.id]);
                      const detailed = evaluationResult?.detailedAnswers.find(
                        (d) => d.questionNumber === q.questionNumber
                      );
                      const isActive = activeQuestionId === q.id;
                      const isInstantMode = !evaluationResult && !isTimed && instantCheckEnabled;
                      const isInstantChecked = Boolean(checkedQuestions[q.id]);
                      const isInstantCorrect = isInstantChecked && checkIsQuestionCorrect(q, userAnswer);

                      // Post-exam review filter check
                      if (evaluationResult) {
                        if (reviewFilter === 'incorrect' && detailed?.isCorrect) return null;
                        if (reviewFilter === 'correct' && !detailed?.isCorrect) return null;
                        if (reviewFilter === 'flagged' && !isFlagged) return null;
                        if (reviewTypeFilter !== 'all' && q.type !== reviewTypeFilter && group.type !== reviewTypeFilter) return null;
                      }

                      return (
                        <div
                          key={q.id}
                          id={`q-${q.id}`}
                          onClick={() => setActiveQuestionId(q.id)}
                          className={`p-5 rounded-2xl border transition-all ${
                            isActive ? 'ring-2 ring-[#2b52d4]/30 shadow-sm' : ''
                          } ${
                            detailed
                              ? detailed.isCorrect
                                ? 'bg-emerald-50/70 border-emerald-300'
                                : 'bg-rose-50/70 border-rose-300'
                              : isInstantMode && isInstantChecked
                              ? isInstantCorrect
                                ? 'bg-emerald-50/60 border-emerald-300 ring-1 ring-emerald-200'
                                : 'bg-rose-50/60 border-rose-300 ring-1 ring-rose-200'
                              : 'bg-white border-slate-200 hover:border-slate-350 shadow-xs'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex items-start gap-3">
                              <span className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-300 text-slate-800 font-mono font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                                {q.questionNumber}
                              </span>
                              <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                                {q.prompt}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 flex-shrink-0">
                              {/* In-Exam Review / Flag Button */}
                              {!evaluationResult && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleFlag(q.id);
                                  }}
                                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                                    isFlagged
                                      ? 'bg-amber-100 border-amber-300 text-amber-800 font-bold'
                                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
                                  }`}
                                  title="Flag this question to review later"
                                >
                                  <Flag className={`w-3 h-3 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
                                  <span className="hidden sm:inline">{isFlagged ? 'Flagged' : 'Review'}</span>
                                </button>
                              )}

                              {isInstantMode && isInstantChecked && (
                                <span
                                  className={`px-2 py-0.5 rounded-lg text-[11px] font-bold flex items-center gap-1 border ${
                                    isInstantCorrect
                                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                      : 'bg-rose-100 text-rose-800 border-rose-300'
                                  }`}
                                >
                                  {isInstantCorrect ? (
                                    <>
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                      <span>Correct</span>
                                    </>
                                  ) : (
                                    <>
                                      <XCircle className="w-3.5 h-3.5 text-rose-600" />
                                      <span>Incorrect</span>
                                    </>
                                  )}
                                </span>
                              )}

                              {detailed && (
                                <span>
                                  {detailed.isCorrect ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                  ) : (
                                    <XCircle className="w-5 h-5 text-rose-600" />
                                  )}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* MATCHING HEADINGS CUSTOM SELECTOR */}
                          {isMatchingHeadings && group.optionsPool && (
                            <div className="mt-2.5">
                              <div className="relative">
                                <select
                                  disabled={Boolean(evaluationResult)}
                                  value={userAnswer || ''}
                                  onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                                  className={`w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[#2b52d4]/30 focus:border-[#2b52d4] cursor-pointer ${
                                    detailed
                                      ? detailed.isCorrect
                                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                                        : 'bg-rose-50 border-rose-500 text-rose-950'
                                      : userAnswer
                                      ? 'bg-[#edf2fd] border-[#2b52d4]/40 text-[#2b52d4] font-semibold'
                                      : 'bg-slate-50 border-slate-300 text-slate-700 hover:border-slate-400'
                                  }`}
                                >
                                  <option value="">-- Choose Heading for {q.prompt} --</option>
                                  {group.optionsPool.map((opt) => (
                                    <option key={opt.key} value={opt.label}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                              </div>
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
                                    className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all border text-center cursor-pointer ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-600 border-rose-600 text-white shadow-xs'
                                          : 'bg-[#2b52d4] border-[#2b52d4] text-white shadow-xs'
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
                                    className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-600 border-rose-600 text-white shadow-xs'
                                          : 'bg-[#2b52d4] border-[#2b52d4] text-white shadow-xs'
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
                                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-2.5 ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-100/90 border-emerald-400 font-bold text-emerald-950'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-100 border-rose-400 text-rose-950'
                                          : 'bg-[#2563eb] border-[#2563eb] font-bold text-white shadow-xs'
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

                          {/* MATCHING INFORMATION (WHICH PARAGRAPH CONTAINS THE STATEMENT) */}
                          {q.type === 'matching_information' && (
                            <div className="mt-3">
                              <div className="text-[11px] font-semibold text-slate-500 mb-2">
                                Select Paragraph:
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {selectedPassage.paragraphs.map((p) => {
                                  const letter = p.label;
                                  const isChosen = userAnswer?.toUpperCase() === letter;
                                  const isTheRightAnswer = evaluationResult && q.correctAnswer.toUpperCase() === letter;

                                  return (
                                    <button
                                      key={letter}
                                      type="button"
                                      disabled={Boolean(evaluationResult)}
                                      onClick={() => handleSelectAnswer(q.id, letter)}
                                      className={`w-9 h-9 rounded-xl text-xs font-bold font-mono transition-all border flex items-center justify-center cursor-pointer ${
                                        isTheRightAnswer
                                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                                          : isChosen
                                          ? evaluationResult && !detailed?.isCorrect
                                            ? 'bg-rose-600 border-rose-600 text-white shadow-xs'
                                            : 'bg-[#2563eb] border-[#2563eb] text-white shadow-xs'
                                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                                      }`}
                                      title={`Paragraph ${letter}`}
                                    >
                                      {letter}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* MULTIPLE CHOICE MULTI-SELECT (e.g. Choose TWO letters) */}
                          {q.type === 'multiple_choice_multi' && q.options && (
                            <div className="space-y-2 mt-3">
                              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1">
                                <span>Choose TWO options (Click to toggle):</span>
                                {(() => {
                                  const chosenLetters = (userAnswer || '')
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean);
                                  return (
                                    <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                                      chosenLetters.length === 2
                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                        : 'bg-slate-100 text-slate-600'
                                    }`}>
                                      Selected: {chosenLetters.length}/2
                                    </span>
                                  );
                                })()}
                              </div>
                              {q.options.map((opt) => {
                                const letter = opt.substring(0, 1).toUpperCase();
                                const chosenLetters = (userAnswer || '')
                                  .split(',')
                                  .map((s) => s.trim().toUpperCase())
                                  .filter(Boolean);
                                const isChosen = chosenLetters.includes(letter);

                                const correctLetters = (q.correctAnswer || '')
                                  .split(',')
                                  .map((s) => s.trim().toUpperCase());
                                const isTheRightAnswer = evaluationResult && correctLetters.includes(letter);

                                return (
                                  <div
                                    key={opt}
                                    onClick={() => {
                                      if (evaluationResult) return;
                                      let updated: string[];
                                      if (isChosen) {
                                        updated = chosenLetters.filter((l) => l !== letter);
                                      } else {
                                        if (chosenLetters.length >= 2) {
                                          updated = [...chosenLetters.slice(1), letter];
                                        } else {
                                          updated = [...chosenLetters, letter];
                                        }
                                      }
                                      handleSelectAnswer(q.id, updated.sort().join(', '));
                                    }}
                                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-2.5 ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-100/90 border-emerald-400 font-bold text-emerald-950'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-100 border-rose-400 text-rose-950'
                                          : 'bg-[#2563eb] border-[#2563eb] font-bold text-white shadow-xs'
                                        : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    <div className={`w-4 h-4 rounded mt-0.5 border flex items-center justify-center flex-shrink-0 text-[10px] font-mono ${
                                      isChosen
                                        ? 'bg-white text-[#2563eb] border-white font-bold'
                                        : 'border-slate-400 bg-white'
                                    }`}>
                                      {isChosen && '✓'}
                                    </div>
                                    <span className="font-mono font-bold">{letter}.</span>
                                    <span>{opt.substring(2).trim()}</span>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* DOL Instant Feedback Check Button (When unanswered or ready to check) */}
                          {isInstantMode && !isInstantChecked && Boolean(userAnswer?.trim()) && (
                            <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between">
                              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                                <Zap className="w-3.5 h-3.5 text-amber-500" />
                                <span>Answer chosen. Verify immediately?</span>
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCheckInstantAnswer(q.id);
                                }}
                                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Check Answer</span>
                              </button>
                            </div>
                          )}

                          {/* DOL INSTANT FEEDBACK CARD (UNTIMED PRACTICE) */}
                          {isInstantMode && isInstantChecked && (
                            <div className="mt-3.5 pt-3.5 border-t border-slate-200/90 space-y-2.5 text-xs animate-in fade-in duration-150">
                              <div className="flex items-center justify-between">
                                <span className={`font-bold ${isInstantCorrect ? 'text-emerald-900' : 'text-rose-900'}`}>
                                  {isInstantCorrect ? '✓ Correct Answer!' : `✗ Incorrect • Correct Answer: "${q.correctAnswer}"`}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleResetQuestion(q.id);
                                  }}
                                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
                                  title="Re-attempt question"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  <span>Try Again</span>
                                </button>
                              </div>

                              {/* Locate in Passage Button with DOL Connection Highlight */}
                              {q.evidenceParagraph && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleLocateInPassage(
                                      q.evidenceParagraph,
                                      q.evidenceSentence,
                                      q.questionNumber
                                    )
                                  }
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#1a2e05] bg-[#ECF2BF] hover:bg-[#dce59d] border border-[#a3c22b] transition-all cursor-pointer shadow-2xs"
                                  title="Highlight evidence connection in passage"
                                >
                                  <Sparkles className="w-3.5 h-3.5 text-[#65a30d]" />
                                  <span>Locate Evidence in Passage ({q.evidenceParagraph})</span>
                                </button>
                              )}

                              {q.evidenceSentence && (
                                <blockquote className="italic text-slate-700 bg-white p-3 rounded-xl border-l-4 border-[#2b52d4] text-[11px] font-sans shadow-xs">
                                  "{q.evidenceSentence}"
                                </blockquote>
                              )}

                              {q.linearThinking && (
                                <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 text-slate-700 font-sans shadow-xs">
                                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#2b52d4] flex items-center gap-1.5">
                                    <Sparkles className="w-3.5 h-3.5 text-[#2b52d4]" />
                                    <span>Linear Thinking Connection</span>
                                  </div>
                                  {q.linearThinking.analyzePredict && (
                                    <div>
                                      <span className="font-bold text-slate-900">Step 1 (Analyze): </span>
                                      {q.linearThinking.analyzePredict}
                                    </div>
                                  )}
                                  {q.linearThinking.coreIdeaConnection && (
                                    <div>
                                      <span className="font-bold text-slate-900">Step 2 (Core Idea): </span>
                                      {q.linearThinking.coreIdeaConnection}
                                    </div>
                                  )}
                                  {q.linearThinking.paraphrasePairs && q.linearThinking.paraphrasePairs.length > 0 && (
                                    <div className="mt-2 pt-2 border-t border-slate-100 space-y-1">
                                      <div className="text-[10px] font-bold uppercase text-slate-500">Paraphrasing Table:</div>
                                      {q.linearThinking.paraphrasePairs.map((pair, pIdx) => (
                                        <div
                                          key={pIdx}
                                          className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2 rounded-lg border border-slate-200"
                                        >
                                          <div>
                                            <span className="text-slate-400 font-bold">Passage: </span>
                                            <span className="italic">{pair.passageText}</span>
                                          </div>
                                          <div>
                                            <span className="text-[#2b52d4] font-bold">Question: </span>
                                            <span className="font-medium">{pair.questionText}</span>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                  {q.linearThinking.distractorAnalysis && (
                                    <div className="text-[11px] text-slate-600 italic">
                                      <span className="font-bold text-slate-800 not-italic">Distractor trap: </span>
                                      {q.linearThinking.distractorAnalysis}
                                    </div>
                                  )}
                                </div>
                              )}

                              <div className="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 leading-relaxed font-sans">
                                <span className="font-bold text-slate-900 block mb-0.5">Examiner Rationale:</span>
                                {q.explanation}
                              </div>
                            </div>
                          )}

                          {/* DOL-STYLE "LINEAR THINKING" & EVIDENCE CARD (POST-SUBMISSION) */}
                          {detailed && (
                            <div className="mt-3.5 pt-3.5 border-t border-slate-200/90 space-y-2.5 text-xs">
                              {/* Locate in Passage Button */}
                              {detailed.evidenceParagraph && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleLocateInPassage(
                                      detailed.evidenceParagraph,
                                      detailed.evidenceSentence,
                                      q.questionNumber
                                    )
                                  }
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#1a2e05] bg-[#ECF2BF] hover:bg-[#dce59d] border border-[#a3c22b] transition-all cursor-pointer shadow-2xs"
                                  title="Jump directly to this paragraph in the passage and view connection"
                                >
                                  <Sparkles className="w-3.5 h-3.5 text-[#65a30d]" />
                                  <span>Locate Evidence in Passage ({detailed.evidenceParagraph})</span>
                                </button>
                              )}

                              {/* Exact Quoted Sentence */}
                              {detailed.evidenceSentence && (
                                <blockquote className="italic text-slate-700 bg-white p-3 rounded-xl border-l-4 border-[#2b52d4] text-[11px] font-sans shadow-xs">
                                  "{detailed.evidenceSentence}"
                                </blockquote>
                              )}

                              {/* Linear Thinking Step Breakdown Card (Inspired by DOL) */}
                              {detailed.linearThinking && (
                                <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 text-slate-700 font-sans shadow-xs">
                                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#2b52d4] flex items-center gap-1.5">
                                    <Sparkles className="w-3.5 h-3.5 text-[#2b52d4]" />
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
                                      <div className="mt-2 pt-2 border-t border-slate-100 space-y-1">
                                        <div className="text-[10px] font-bold uppercase text-slate-500">
                                          Paraphrasing Table:
                                        </div>
                                        {detailed.linearThinking.paraphrasePairs.map((pair, pIdx) => (
                                          <div
                                            key={pIdx}
                                            className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2 rounded-lg border border-slate-200"
                                          >
                                            <div>
                                              <span className="text-slate-400 font-bold">Passage: </span>
                                              <span className="italic">{pair.passageText}</span>
                                            </div>
                                            <div>
                                              <span className="text-[#2b52d4] font-bold">Question: </span>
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
                              <div className="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 leading-relaxed font-sans">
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
      </div>

      {/* Official CD-IELTS Question Navigator Bar (Fixed at bottom) */}
      <footer className="h-16 flex-shrink-0 bg-white border-t border-slate-200 px-4 sm:px-8 flex items-center justify-between z-30 shadow-xs">
        {/* Left: Question Navigator & Palette Filter */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider hidden sm:inline">
            Questions:
          </span>

          {/* Palette Filter Pills */}
          <div className="hidden md:flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setPaletteFilter('all')}
              className={`px-2.5 py-0.5 rounded transition-all cursor-pointer ${
                paletteFilter === 'all' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({allQuestions.length})
            </button>
            <button
              type="button"
              onClick={() => setPaletteFilter('unanswered')}
              className={`px-2.5 py-0.5 rounded transition-all cursor-pointer ${
                paletteFilter === 'unanswered' ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Unanswered ({unansweredCount})
            </button>
            {flaggedCount > 0 && (
              <button
                type="button"
                onClick={() => setPaletteFilter('flagged')}
                className={`px-2.5 py-0.5 rounded transition-all flex items-center gap-1 cursor-pointer ${
                  paletteFilter === 'flagged' ? 'bg-white text-amber-900 font-bold shadow-xs' : 'text-amber-700 hover:text-amber-900'
                }`}
              >
                <Flag className="w-2.5 h-2.5 fill-amber-500" />
                <span>Flagged ({flaggedCount})</span>
              </button>
            )}
          </div>

          {/* Question Palette Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-[40vw]">
            {allQuestions.map((q) => {
              const isAnswered = Boolean(userAnswers[q.id]?.trim());
              const isFlagged = Boolean(flaggedQuestions[q.id]);
              const detailed = evaluationResult?.detailedAnswers.find(
                (d) => d.questionNumber === q.questionNumber
              );
              const isActive = activeQuestionId === q.id;

              if (paletteFilter === 'unanswered' && isAnswered) return null;
              if (paletteFilter === 'flagged' && !isFlagged) return null;

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setActiveQuestionId(q.id);
                    const el = document.getElementById(`q-${q.id}`);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`w-8 h-8 rounded-lg text-xs font-bold font-mono tabular-nums transition-all duration-150 ease-out active:scale-[0.98] flex items-center justify-center relative flex-shrink-0 cursor-pointer ${
                    isActive ? 'ring-2 ring-[#2b52d4]' : ''
                  } ${
                    detailed
                      ? detailed.isCorrect
                        ? 'bg-emerald-600 text-white shadow-xs ring-1 ring-emerald-700/20'
                        : 'bg-rose-600 text-white shadow-xs ring-1 ring-rose-700/20'
                      : isAnswered
                      ? 'bg-[#2b52d4] text-white shadow-xs'
                      : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                  title={`Question ${q.questionNumber}${isFlagged ? ' (Flagged for review)' : ''}`}
                >
                  {q.questionNumber}
                  {isFlagged && !evaluationResult && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border border-white" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center: Prev / Next Steppers */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleNavigatePrev}
            disabled={activeQuestionIndex <= 0}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-95"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <button
            type="button"
            onClick={handleNavigateNext}
            disabled={activeQuestionIndex >= allQuestions.length - 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-95"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Progress Count & Submit Button */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-mono tabular-nums hidden sm:inline">
            {answeredCount} of {allQuestions.length} answered
          </span>
          {!evaluationResult && (
            <button
              type="button"
              onClick={() => setIsSubmitModalOpen(true)}
              disabled={answeredCount === 0}
              className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#2b52d4] hover:bg-[#1e40af] shadow-xs transition-all duration-150 ease-out disabled:opacity-40 active:scale-[0.98] cursor-pointer"
            >
              Submit Test
            </button>
          )}
        </div>
      </footer>

      {/* Submit Confirmation Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">
                  Ready to Submit Your Test?
                </h3>
                <p className="text-xs text-slate-500">
                  Candidate ID: 041832 • {selectedPassage.title}
                </p>
              </div>
            </div>

            {/* Test Summary Stats */}
            <div className="bg-slate-50 rounded-xl p-3.5 space-y-2 border border-slate-200 text-xs font-sans">
              <div className="flex items-center justify-between text-slate-700">
                <span>Total Questions:</span>
                <span className="font-bold text-slate-900 font-mono">{allQuestions.length}</span>
              </div>
              <div className="flex items-center justify-between text-emerald-800 font-semibold">
                <span>Answered:</span>
                <span className="font-bold font-mono">{answeredCount}</span>
              </div>
              {unansweredCount > 0 && (
                <div className="flex items-center justify-between text-rose-700 font-semibold">
                  <span>Unanswered Questions:</span>
                  <span className="font-bold font-mono">{unansweredCount}</span>
                </div>
              )}
              {flaggedCount > 0 && (
                <div className="flex items-center justify-between text-amber-700 font-semibold">
                  <span>Flagged for Review:</span>
                  <span className="font-bold font-mono">{flaggedCount}</span>
                </div>
              )}
            </div>

            {unansweredCount > 0 && (
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                You still have <strong>{unansweredCount} unanswered questions</strong>. Once submitted, you cannot edit your answers.
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsSubmitModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Return to Exam
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#2b52d4] hover:bg-[#1e40af] transition-all shadow-xs cursor-pointer active:scale-95"
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Vocabulary Slide-over Drawer (DOL Vocab & Saved Notebook) */}
      {isVocabDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-amber-600" />
                  <h3 className="font-bold text-slate-900 text-sm">
                    Academic Vocabulary & Notebook
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsVocabDrawerOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tab Switcher: Passage Vocab vs My Saved Notebook */}
              <div className="grid grid-cols-2 bg-slate-200/80 p-0.5 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setVocabTab('passage')}
                  className={`py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    vocabTab === 'passage'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Passage ({selectedPassage.vocabularyList?.length || 0})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVocabTab('notebook')}
                  className={`py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    vocabTab === 'notebook'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${savedVocabList.length > 0 ? 'fill-amber-500 text-amber-500' : ''}`} />
                  <span>Notebook ({savedVocabList.length})</span>
                </button>
              </div>
            </div>

            {/* TAB 1: PASSAGE VOCABULARY */}
            {vocabTab === 'passage' && (
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {selectedPassage.vocabularyList && selectedPassage.vocabularyList.length > 0 ? (
                  selectedPassage.vocabularyList.map((item, idx) => {
                    const isSaved = savedVocabList.some(
                      (w) => w.term.toLowerCase() === item.term.toLowerCase()
                    );

                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 shadow-xs space-y-2 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">
                              {item.term}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setSpeakingWord(item.term);
                                playPronunciation(item.term).then(() => setSpeakingWord(null));
                              }}
                              className={`p-1 rounded-md transition-colors cursor-pointer ${
                                speakingWord === item.term
                                  ? 'text-[#2b52d4] bg-[#edf2fd]'
                                  : 'text-slate-400 hover:text-[#2b52d4] hover:bg-slate-100'
                              }`}
                              title="Listen to native British pronunciation"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleToggleSaveVocab(item)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                              isSaved
                                ? 'bg-amber-100 text-amber-900 border border-amber-300 shadow-2xs'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            }`}
                            title={isSaved ? 'Saved in personal Notebook' : 'Save to personal Notebook'}
                          >
                            <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-500 text-amber-600' : 'text-slate-400'}`} />
                            <span>{isSaved ? 'Saved ★' : 'Save'}</span>
                          </button>
                        </div>

                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="font-semibold text-slate-500 font-mono">
                            {item.phonetic}
                          </span>
                          <span>•</span>
                          <span className="font-bold text-[#2b52d4] uppercase tracking-wide">
                            {item.partOfSpeech}
                          </span>
                        </div>

                        <p className="text-xs text-slate-700 leading-relaxed font-sans">
                          {item.definition}
                        </p>

                        <blockquote className="italic text-[11px] text-slate-600 bg-slate-50 p-2 rounded border-l-2 border-slate-300 font-sans">
                          "{item.contextSentence}"
                        </blockquote>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-xs text-slate-500">
                    No predefined vocabulary list for this passage. Highlight any word in the text to bookmark it to your Notebook.
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: MY SAVED NOTEBOOK (DOL PERSONAL VOCABULARY NOTEBOOK) */}
            {vocabTab === 'notebook' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Search & Actions Bar */}
                <div className="p-3 border-b border-slate-200 bg-white space-y-2.5">
                  <div className="flex items-center gap-2">
                    <Search className="w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={notebookSearch}
                      onChange={(e) => setNotebookSearch(e.target.value)}
                      placeholder="Search saved words..."
                      className="flex-1 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-[#2b52d4] font-sans"
                    />
                    {notebookSearch && (
                      <button
                        type="button"
                        onClick={() => setNotebookSearch('')}
                        className="p-1 text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-500 font-mono">
                      {savedVocabList.length} total saved
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyNotebook}
                        disabled={savedVocabList.length === 0}
                        className="flex items-center gap-1 text-[11px] font-bold text-[#2563eb] hover:text-[#1d4ed8] disabled:opacity-30 cursor-pointer"
                        title="Copy all words to clipboard for study"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedNotebookToast ? 'Copied!' : 'Copy All'}</span>
                      </button>
                      <span>•</span>
                      <button
                        type="button"
                        onClick={handleClearAllNotebook}
                        disabled={savedVocabList.length === 0}
                        className="text-[11px] font-semibold text-rose-600 hover:text-rose-800 disabled:opacity-30 cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </div>

                {/* Saved Words List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {savedVocabList.length === 0 ? (
                    <div className="py-12 px-6 text-center space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto border border-amber-200">
                        <Star className="w-6 h-6 fill-amber-400" />
                      </div>
                      <h4 className="font-bold text-sm text-slate-800">
                        Your Vocabulary Notebook is Empty
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-xs mx-auto">
                        Click "Save" on any passage vocabulary term, or select any text in the reading passage and tap <strong>Save Word</strong> to build your study deck.
                      </p>
                    </div>
                  ) : (
                    (() => {
                      const filtered = savedVocabList.filter(
                        (w) =>
                          !notebookSearch.trim() ||
                          w.term.toLowerCase().includes(notebookSearch.toLowerCase()) ||
                          w.definition?.toLowerCase().includes(notebookSearch.toLowerCase())
                      );

                      if (filtered.length === 0) {
                        return (
                          <div className="p-8 text-center text-xs text-slate-500">
                            No saved words match "{notebookSearch}".
                          </div>
                        );
                      }

                      return filtered.map((word) => (
                        <div
                          key={word.id}
                          className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 shadow-xs space-y-2 transition-colors relative group"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 text-sm">
                                {word.term}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setSpeakingWord(word.term);
                                  playPronunciation(word.term).then(() => setSpeakingWord(null));
                                }}
                                className={`p-1 rounded-md transition-colors cursor-pointer ${
                                  speakingWord === word.term
                                    ? 'text-[#2b52d4] bg-[#edf2fd]'
                                    : 'text-slate-400 hover:text-[#2b52d4] hover:bg-slate-100'
                                }`}
                                title="Listen to pronunciation"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveSavedVocab(word.id)}
                              className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors cursor-pointer opacity-70 group-hover:opacity-100"
                              title="Remove from notebook"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2 text-[11px]">
                            {word.phonetic && (
                              <span className="font-semibold text-slate-500 font-mono">
                                {word.phonetic}
                              </span>
                            )}
                            {word.partOfSpeech && (
                              <span className="font-bold text-[#2b52d4] uppercase tracking-wide">
                                {word.partOfSpeech}
                              </span>
                            )}
                          </div>

                          {word.definition && (
                            <p className="text-xs text-slate-700 leading-relaxed font-sans">
                              {word.definition}
                            </p>
                          )}

                          {word.contextSentence && (
                            <blockquote className="italic text-[11px] text-slate-600 bg-slate-50 p-2 rounded border-l-2 border-slate-300 font-sans">
                              "{word.contextSentence}"
                            </blockquote>
                          )}

                          {word.passageTitle && (
                            <div className="text-[10px] text-slate-400 flex items-center gap-1 font-mono pt-1">
                              <BookOpen className="w-3 h-3 text-slate-400" />
                              <span className="line-clamp-1">{word.passageTitle}</span>
                            </div>
                          )}
                        </div>
                      ));
                    })()
                  )}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="p-3 border-t border-slate-200 bg-slate-50 text-center">
              <span className="text-[11px] text-slate-500 font-medium">
                Official definitions compiled from Oxford Advanced Learner's & Cambridge Academic Dictionaries.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Candidate Scratchpad Drawer */}
      {isScratchpadOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <FileEdit className="w-4 h-4 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-sm">
                  Candidate Test Scratchpad
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsScratchpadOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scratchpad Content */}
            <div className="flex-1 p-4 flex flex-col space-y-3">
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Use this rough workspace to draft keyword paraphrases, structure paragraph notes, or map answers. Notes persist throughout your exam session.
              </p>
              <textarea
                value={scratchpadNotes}
                onChange={(e) => setScratchpadNotes(e.target.value)}
                placeholder="Candidate notes:
• Paragraph A: key experiment findings
• Paragraph B: contrast in statistical data
• Target keywords: horticulture, artificial pollination..."
                className="flex-1 w-full p-3.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2b52d4]/20 focus:border-[#2b52d4] focus:bg-white resize-none font-mono leading-relaxed"
              />
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono">
                {scratchpadNotes.trim() ? scratchpadNotes.trim().split(/\s+/).length : 0} words
              </span>
              {scratchpadNotes.trim() && (
                <button
                  type="button"
                  onClick={() => setScratchpadNotes('')}
                  className="text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
                >
                  Clear Scratchpad
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
