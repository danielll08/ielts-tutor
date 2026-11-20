'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ReadingPassage,
  ReadingQuestion,
  ReadingEvaluationResult,
  QuestionGroup,
  OptionsPoolItem,
  ReadingVocabItem,
  ReadingSubmissionHistoryItem,
  SavedVocabWord,
  QuestionTypeDiagnostic,
  QuestionType,
  LinearThinkingStep
} from '@/types/reading';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { READING_REVIEW_VI } from '@/data/readingReviewVi';
import { ReadingGuidedReview, type GuidedReviewItem } from './ReadingGuidedReview';
import { READING_STRATEGIES } from '@/data/strategyGuides';
import { getReadingDraft, isReadingDraftExpired, loadReadingDrafts, READING_HISTORY_KEY, secondsUntilDeadline, writeReadingDraft, type ReadingDraft, type ReadingHighlightRange } from '@/lib/readingDrafts';
import type { CSSProperties } from 'react';
import { playPronunciation } from '@/lib/speech';
import { ThemeToggle } from './ThemeToggle';
import { LibraryHero } from './LibraryHero';
import { LessonCover } from './LessonCover';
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
  Lightbulb,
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
  Tag,
  PenLine,
  Eraser,
  TextSearch
} from 'lucide-react';

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  true_false_not_given: 'True / False / Not Given',
  yes_no_not_given: 'Yes / No / Not Given',
  multiple_choice: 'Multiple Choice',
  multiple_choice_multi: 'Multiple Choice (Multi)',
  matching_headings: 'Matching Headings',
  matching_information: 'Matching Information',
  matching_features: 'Matching Features',
  fill_in_blank: 'Summary Completion',
};

const PASSAGE_LEVEL_STYLES: Record<string, { label: string; badge: string }> = {
  '1': { label: 'Easy', badge: 'bg-emerald-50 text-emerald-700' },
  '2': { label: 'Medium', badge: 'bg-amber-50 text-amber-700' },
  '3': { label: 'Hard', badge: 'bg-rose-50 text-rose-700' },
};

const CATALOG_PAGE_SIZE = 6;

// Case/spacing/trailing-punctuation insensitive comparison key for typed and chosen answers
const normalizeAnswer = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[‘’`]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.,;:!?]+$/, '');

// Roman numeral key of a heading label, e.g. "iv. Becoming more open" -> "iv"
const getHeadingKey = (s: string) => s.trim().match(/^([ivxl]+)\b\.?/i)?.[1].toLowerCase();

const PassageCover: React.FC<{ passage: ReadingPassage; className?: string }> = ({ passage, className = '' }) => {
  return (
    <LessonCover src={passage.imageUrl} alt={passage.imageAlt} className={className} />
  );
};

const getPassageQuestionTypes =(passage: ReadingPassage): QuestionType[] => {
  const set = new Set<QuestionType>();
  passage.questionGroups.forEach((g) => g.questions.forEach((q) => set.add(q.type || g.type)));
  return Array.from(set);
};

interface ReadingModuleProps {
  onOpenDictionary?: (word?: string) => void;
  onExamModeChange?: (inExam: boolean) => void;
  onSaveReadingSubmission?: (item: ReadingSubmissionHistoryItem) => void;
  onNavigateHistory?: () => void;
  onNavigateMistakes: () => void;
  launch?: { passageId: string; timed: boolean } | null;
  onLaunchHandled: () => void;
  // Opens the catalog pre-filtered to one question type (e.g. from the strategy guides); nonce re-applies it
  presetQuestionType?: { type: QuestionType; nonce: number } | null;
}

type HighlightColor = ReadingHighlightRange['color'];

// Bold is stored as character ranges per paragraph so only the exact selection is bold
type BoldRange = [number, number];

interface BoldTarget {
  label: string;
  start: number;
  end: number;
}

const mergeRanges = (ranges: BoldRange[]): BoldRange[] => {
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const out: BoldRange[] = [];
  for (const r of sorted) {
    const last = out[out.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else out.push([r[0], r[1]]);
  }
  return out;
};

const subtractRange = (ranges: BoldRange[], start: number, end: number): BoldRange[] =>
  ranges.flatMap(([a, b]): BoldRange[] => {
    if (b <= start || a >= end) return [[a, b]];
    const parts: BoldRange[] = [];
    if (a < start) parts.push([a, start]);
    if (end < b) parts.push([end, b]);
    return parts;
  });

const boldCoverage = (ranges: BoldRange[], start: number, end: number) =>
  ranges.reduce((sum, [a, b]) => sum + Math.max(0, Math.min(b, end) - Math.max(a, start)), 0);

// Text length from the start of a paragraph to a DOM point, ignoring decorative badges
const offsetInParagraph = (paraEl: HTMLElement, node: Node, offset: number) => {
  const range = document.createRange();
  range.setStart(paraEl, 0);
  range.setEnd(node, offset);
  const frag = range.cloneContents();
  frag.querySelectorAll('[data-offset-ignore]').forEach((el) => el.remove());
  return (frag.textContent || '').length;
};

// Paragraph and question ranges covered by the current selection (whitespace trimmed)
const getSelectionTargets = (selection: Selection, paragraphs: { label: string; text: string }[]): BoldTarget[] => {
  if (!selection.rangeCount || selection.isCollapsed) return [];
  const range = selection.getRangeAt(0);
  const targets: BoldTarget[] = [];
  
  // 1. Passage paragraphs
  document.querySelectorAll<HTMLElement>('[data-para-text]').forEach((paraEl) => {
    if (!range.intersectsNode(paraEl)) return;
    const label = paraEl.dataset.paraText || '';
    const text = paragraphs.find((p) => p.label === label)?.text || '';
    let start = paraEl.contains(range.startContainer) ? offsetInParagraph(paraEl, range.startContainer, range.startOffset) : 0;
    let end = paraEl.contains(range.endContainer) ? offsetInParagraph(paraEl, range.endContainer, range.endOffset) : text.length;
    while (start < end && /\s/.test(text[start])) start++;
    while (end > start && /\s/.test(text[end - 1])) end--;
    if (end > start) targets.push({ label, start, end });
  });

  // 2. Question prompts (DOL IELTS feature: bold keywords in questions)
  document.querySelectorAll<HTMLElement>('[data-question-prompt]').forEach((qEl) => {
    if (!range.intersectsNode(qEl)) return;
    const label = `q_${qEl.dataset.questionPrompt || ''}`;
    const text = qEl.textContent || '';
    let start = qEl.contains(range.startContainer) ? offsetInParagraph(qEl, range.startContainer, range.startOffset) : 0;
    let end = qEl.contains(range.endContainer) ? offsetInParagraph(qEl, range.endContainer, range.endOffset) : text.length;
    while (start < end && /\s/.test(text[start])) start++;
    while (end > start && /\s/.test(text[end - 1])) end--;
    if (end > start) targets.push({ label, start, end });
  });

  return targets;
};

// Highlights are character ranges too, so only the exact selection is coloured (not every copy of the word)
type HighlightRange = ReadingHighlightRange;

const subtractHighlight = (ranges: HighlightRange[], start: number, end: number): HighlightRange[] =>
  ranges.flatMap((r): HighlightRange[] => {
    if (r.end <= start || r.start >= end) return [r];
    const parts: HighlightRange[] = [];
    if (r.start < start) parts.push({ ...r, end: start });
    if (end < r.end) parts.push({ ...r, start: end });
    return parts;
  });

const HIGHLIGHT_CLASSES: Record<HighlightColor, { bg: string; hover: string; swatch: string; name: string }> = {
  // Marker colours live in globals.css (.hl-*) so the palette remap and dark generator don't muddy them
  yellow: { bg: 'hl hl-yellow', hover: '', swatch: 'hl-swatch-yellow', name: 'Yellow' },
  green: { bg: 'hl hl-green', hover: '', swatch: 'hl-swatch-green', name: 'Green' },
  blue: { bg: 'hl hl-blue', hover: '', swatch: 'hl-swatch-blue', name: 'Blue' },
  pink: { bg: 'hl hl-pink', hover: '', swatch: 'hl-swatch-pink', name: 'Pink' },
};

export const ReadingModule: React.FC<ReadingModuleProps> = ({
  onOpenDictionary,
  onExamModeChange,
  onSaveReadingSubmission,
  onNavigateHistory,
  onNavigateMistakes,
  launch,
  onLaunchHandled,
  presetQuestionType,
}) => {
  // Navigation State: 'catalog' (select test) vs 'exam' (actual exam room)
  const [guidedIndex, setGuidedIndex] = useState<number | null>(null);
  const [guidedAnswerRevealed, setGuidedAnswerRevealed] = useState(false);
  const [historySaved, setHistorySaved] = useState<boolean | null>(null);
  const [evidenceTarget, setEvidenceTarget] = useState<{ label: string } | null>(null);
  const [mobilePane, setMobilePane] = useState<'passage' | 'questions'>('passage');
  const [readingMode, setReadingMode] = useState<'catalog' | 'exam'>('catalog');
  
  // Catalog Filters & Search State
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'p1' | 'p2' | 'p3'>('all');
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const [catalogTopic, setCatalogTopic] = useState<string>('all');
  const [catalogSort, setCatalogSort] = useState<'popular' | 'recommended' | 'difficulty'>('popular');
  const [catalogTypes, setCatalogTypes] = useState<QuestionType[]>([]);
  const [catalogStatus, setCatalogStatus] = useState<'all' | 'todo' | 'done'>('all');
  // Page number is tied to the filter combination it was chosen under, so changing filters returns to page 1
  const [catalogPageState, setCatalogPageState] = useState<{ key: string; page: number }>({ key: '', page: 1 });
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [bestResultByPassage, setBestResultByPassage] = useState<Record<string, ReadingSubmissionHistoryItem>>({});
  const [draftsByPassage, setDraftsByPassage] = useState<Record<string, ReadingDraft>>({});
  const [examNotice, setExamNotice] = useState<string | null>(null);

  const [selectedPassage, setSelectedPassage] = useState<ReadingPassage>(DEFAULT_READING_PASSAGES[0]);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [evaluationResult, setEvaluationResult] = useState<ReadingEvaluationResult | null>(null);

  // In-Exam Features State 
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
  const questionsScrollRef = useRef<HTMLDivElement | null>(null);

  // 5. Typography Scale & Font Style
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif'>('sans');

  // 6. Fullscreen Mode
  const [isFullscreen, setIsFullscreen] = useState(false);

  // 7. Multi-color user text highlights
  const [highlightRanges, setHighlightRanges] = useState<Record<string, HighlightRange[]>>({});
  const [penColor, setPenColor] = useState<HighlightColor>('yellow');
  const [floatingAction, setFloatingAction] = useState<{
    text: string;
    coords: { top: number; left: number };
    targets: BoldTarget[];
  } | null>(null);
  const [boldRanges, setBoldRanges] = useState<Record<string, BoldRange[]>>({});

  // 8. User Marginal Notes per paragraph
  const [userNotes, setUserNotes] = useState<Record<string, string>>({});
  const [openNoteParagraph, setOpenNoteParagraph] = useState<string | null>(null);

  // 9. Vocabulary Slide-over Drawer
  const [isVocabDrawerOpen, setIsVocabDrawerOpen] = useState(false);

  // 10. Submit Confirmation Modal
  const submitDialogRef = useRef<HTMLDialogElement>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // 11. Question Palette Filter (All vs Flagged vs Unanswered)
  const [paletteFilter, setPaletteFilter] = useState<'all' | 'flagged' | 'unanswered'>('all');

  // 12. Candidate In-Exam Scratchpad Notes
  const [isScratchpadOpen, setIsScratchpadOpen] = useState(false);
  const [scratchpadNotes, setScratchpadNotes] = useState('');

  // 13. 5-Minute Warning Toast Alert
  const [warningDismissed, setWarningDismissed] = useState(false);

  // 14. Post-Exam Review Filter (All vs Incorrect vs Correct vs Flagged)
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct' | 'flagged'>('all');
  const [reviewTypeFilter, setReviewTypeFilter] = useState<string>('all');

  // 15. Audio Pronunciation Playing state
  const [speakingWord, setSpeakingWord] = useState<string | null>(null);

  // 16. Instant Feedback Mode (for self-paced untimed practice)
  const [instantCheckEnabled, setInstantCheckEnabled] = useState(true);
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  // 17. Inline "How to answer" strategy panels, keyed by passage id and group index
  const [openGuides, setOpenGuides] = useState<Record<string, boolean>>({});

  // 18. Drag-over state for matching-headings slots in the passage
  const [dragOverHeadingParagraph, setDragOverHeadingParagraph] = useState<string | null>(null);

  // 17. Evidence Connection Highlight (#FFF1B8)
  const [activeConnection, setActiveConnection] = useState<{
    questionNumber: number;
    evidenceParagraph: string;
    evidenceSentence?: string;
  } | null>(null);

  // 18. Passage Search Stepper State (Active match index)
  const [activeSearchMatchIndex, setActiveSearchMatchIndex] = useState(0);

  // 19. Vocabulary Notebook (LocalStorage persistence)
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
  const [deadlineAt, setDeadlineAt] = useState<number | undefined>();
  const submittedRef = useRef(false);
  const attemptIdRef = useRef('');

  // Timed tests run as the real computer-delivered exam: only the tools the test software offers
  const [examTextSize, setExamTextSize] = useState<'standard' | 'large' | 'xlarge'>('standard');
  const [examContrast, setExamContrast] = useState<'standard' | 'wob' | 'yob'>('standard');
  const [isExamSettingsOpen, setIsExamSettingsOpen] = useState(false);
  const [isExamHelpOpen, setIsExamHelpOpen] = useState(false);
  const [isTimerHidden, setIsTimerHidden] = useState(false);
  const isRealExam = readingMode === 'exam' && isTimed && !evaluationResult;
  const isRealExamRef = useRef(false);
  isRealExamRef.current = isRealExam;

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

  useEffect(() => {
    if (!isTimerRunning || readingMode !== 'exam') return;
    if (!isTimed) {
      const timer = window.setInterval(() => setTimerSeconds((elapsed) => elapsed + 1), 1000);
      return () => window.clearInterval(timer);
    }
    if (deadlineAt === undefined) return;

    const tick = () => {
      const remaining = secondsUntilDeadline(deadlineAt);
      setTimerSeconds(remaining);
      if (remaining === 0) setIsTimerRunning(false);
    };

    const timer = window.setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    tick();
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [deadlineAt, isTimed, isTimerRunning, readingMode]);

  const showTimeWarning = readingMode === 'exam' && isTimed && !evaluationResult
    && timerSeconds > 0 && timerSeconds <= 300 && !warningDismissed;

  const hasDraftWork = Object.values(userAnswers).some((answer) => answer.trim())
    || Object.values(flaggedQuestions).some(Boolean)
    || Object.values(boldRanges).some((ranges) => ranges.length)
    || Object.values(highlightRanges).some((ranges) => ranges.length)
    || Object.values(userNotes).some((note) => note.trim())
    || Boolean(scratchpadNotes.trim());

  const saveCurrentDraft = () =>
    writeReadingDraft(selectedPassage.id, isTimed, hasDraftWork || isTimed ? {
      answers: userAnswers,
      flagged: flaggedQuestions,
      timerSeconds: deadlineAt === undefined ? timerSeconds : secondsUntilDeadline(deadlineAt),
      isTimed,
      savedAt: new Date().toISOString(),
      boldRanges,
      highlights: highlightRanges,
      notes: userNotes,
      scratchpad: scratchpadNotes,
      checked: checkedQuestions,
      deadlineAt,
      attemptId: attemptIdRef.current,
    } : null, attemptIdRef.current);

  // Timed drafts persist their deadline once. Practice drafts save their elapsed time.
  const practiceTime = isTimed ? null : timerSeconds;
  useEffect(() => {
    if (readingMode !== 'exam' || evaluationResult) return;
    saveCurrentDraft();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userAnswers, flaggedQuestions, practiceTime, deadlineAt, readingMode, evaluationResult, boldRanges, highlightRanges, userNotes, scratchpadNotes, checkedQuestions, isTimed, selectedPassage.id]);

  // Timed test: submit automatically when time runs out, like the real computer-delivered exam
  useEffect(() => {
    if (readingMode === 'exam' && isTimed && timerSeconds === 0 && !evaluationResult) {
      setExamNotice("Time's up — your answers were submitted automatically.");
      handleConfirmSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerSeconds, readingMode, isTimed, evaluationResult]);

  // Warn before closing the tab mid-test (answers are also autosaved)
  useEffect(() => {
    if (readingMode !== 'exam' || evaluationResult || (!isTimed && !hasDraftWork)) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [readingMode, evaluationResult, isTimed, hasDraftWork]);

  // Keyboard shortcuts: Alt+→ / Alt+← move between questions, Alt+F flags, 1–9 picks an option
  useEffect(() => {
    if (readingMode !== 'exam') return;
    const onKey = (e: KeyboardEvent) => {
      if (guidedIndex !== null || isSubmitModalOpen || isExamHelpOpen || isScratchpadOpen || isVocabDrawerOpen) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target as HTMLElement)?.isContentEditable) return;
      if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
        handleNavigateNext();
        return;
      }
      if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        handleNavigatePrev();
        return;
      }
      if (!activeQuestionId || evaluationResult) return;
      if (e.altKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        handleToggleFlag(activeQuestionId);
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || !/^[1-9]$/.test(e.key)) return;
      const group = selectedPassage.questionGroups.find((g) => g.questions.some((q) => q.id === activeQuestionId));
      const q = group?.questions.find((x) => x.id === activeQuestionId);
      if (!group || !q) return;
      const choices =
        q.type === 'true_false_not_given'
          ? ['TRUE', 'FALSE', 'NOT GIVEN']
          : q.type === 'yes_no_not_given'
          ? ['YES', 'NO', 'NOT GIVEN']
          : q.type === 'multiple_choice'
          ? (q.options || []).map((o) => o.substring(0, 1).toUpperCase())
          : q.type === 'matching_information'
          ? selectedPassage.paragraphs.map((p) => p.label)
          : q.type === 'matching_features'
          ? (group.optionsPool || []).map((o) => o.key)
          : q.type === 'matching_headings'
          ? (group.optionsPool || []).map((o) => o.label)
          : q.type === 'multiple_choice_multi'
          ? (q.options || []).map((o) => o.substring(0, 1).toUpperCase())
          : [];
      const choice = choices[Number(e.key) - 1];
      if (!choice) return;
      e.preventDefault();
      if (q.type === 'multiple_choice_multi') handleToggleMultiOption(q.id, choice);
      else handleSelectAnswer(q.id, choice);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Passage selection listener for Highlighting & Definition lookup
  useEffect(() => {
    if (readingMode !== 'exam') return;

    const handleMouseUp = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest?.('#passage-selection-toolbar') || target.closest?.('[data-heading-slot]')) return;
      setTimeout(() => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed) {
          return;
        }

        const passageContainer = document.getElementById('reading-passage-text');
        const questionsContainer = document.getElementById('reading-questions-body');
        const anchorNode = selection.anchorNode;
        if (!anchorNode) return;
        const isInside = Boolean(
          (passageContainer && passageContainer.contains(anchorNode)) ||
          (questionsContainer && questionsContainer.contains(anchorNode))
        );
        if (!isInside) return;

        const text = selection.toString().trim();
        if (text.length >= 2 && text.length <= 150) {
          try {
            const range = selection.getRangeAt(0);
            const rect = range.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
              const top = rect.top - 48;
              const left = rect.left + rect.width / 2;
              setFloatingAction({
                text,
                coords: { top: top > 10 ? top : rect.bottom + 8, left },
                targets: getSelectionTargets(selection, selectedPassage.paragraphs),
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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b' && !isRealExamRef.current) {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed) return;

        const passageContainer = document.getElementById('reading-passage-text');
        const questionsContainer = document.getElementById('reading-questions-body');
        const anchorNode = selection.anchorNode;
        if (!anchorNode) return;
        const isInside = Boolean(
          (passageContainer && passageContainer.contains(anchorNode)) ||
          (questionsContainer && questionsContainer.contains(anchorNode))
        );
        if (!isInside) return;

        const targets = getSelectionTargets(selection, selectedPassage.paragraphs);
        if (targets.length) {
          e.preventDefault();
          handleToggleBold(targets);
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

  const handleStartExam = (passage: ReadingPassage, timed: boolean, restart = false) => {
    submittedRef.current = false;
    setGuidedIndex(null);
    setMobilePane('passage');
    setSelectedPassage(passage);
    setIsTimed(timed);
    setUserAnswers({});
    setFlaggedQuestions({});
    setCheckedQuestions({});
    setActiveConnection(null);
    setActiveSearchMatchIndex(0);
    setReviewTypeFilter('all');
    setReviewFilter('all');
    setEvaluationResult(null);
    setHistorySaved(null);
    setHighlightedPara(null);
    setEvidenceTarget(null);
    setHighlightRanges({});
    setBoldRanges({});
    setUserNotes({});
    setOpenNoteParagraph(null);
    setFloatingAction(null);
    setIsVocabDrawerOpen(false);
    setIsPassageSearchOpen(false);
    setPassageSearchQuery('');
    setIsSubmitModalOpen(false);
    setIsScratchpadOpen(false);
    setIsExamHelpOpen(false);
    setIsExamSettingsOpen(false);
    setScratchpadNotes('');
    setWarningDismissed(false);
    setIsTimerHidden(false);
    setPaletteFilter('all');
    questionsScrollRef.current?.scrollTo({ top: 0 });
    document.getElementById('reading-passage-text')?.scrollTo({ top: 0 });
    const attempt = restart ? null : getReadingDraft(loadReadingDrafts(), passage, timed);
    const draft = attempt?.draft;
    if (restart) writeReadingDraft(passage.id, timed, null, attemptIdRef.current, true);
    attemptIdRef.current = draft?.attemptId ?? (draft
      ? `rd-sub-${passage.id}-${timed ? 'timed' : 'practice'}-${draft.savedAt}`
      : `rd-sub-${crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`);
    if (draft) {
      if (attempt.answered > 0) setMobilePane('questions');
      const currentQuestions = new Set(passage.questionGroups.flatMap(({ questions }) => questions.map(({ id }) => id)));
      const currentEntries = <T,>(entries: Record<string, T> = {}) =>
        Object.fromEntries(Object.entries(entries).filter(([id]) => currentQuestions.has(id)));
      setUserAnswers(currentEntries(draft.answers));
      setFlaggedQuestions(currentEntries(draft.flagged));
      setBoldRanges(draft.boldRanges ?? {});
      setHighlightRanges(draft.highlights ?? {});
      setUserNotes(draft.notes ?? {});
      setScratchpadNotes(draft.scratchpad ?? '');
      setCheckedQuestions(currentEntries(draft.checked));
      setExamNotice(`Resumed your saved attempt (${attempt.answered} answered).`);
    } else {
      setExamNotice(null);
    }
    const startingTime = draft?.timerSeconds ?? (timed ? passage.recommendedTimeMinutes * 60 : 0);
    const deadline = timed
      ? (draft?.deadlineAt ?? Date.now() + startingTime * 1000)
      : undefined;
    setDeadlineAt(deadline);
    setTimerSeconds(deadline === undefined ? startingTime : secondsUntilDeadline(deadline));
    setIsTimerRunning(true);
    setReadingMode('exam');
    onExamModeChange?.(true);
    const allQ = passage.questionGroups.flatMap((g) => g.questions);
    const firstOpen = draft ? allQ.find((q) => !draft.answers[q.id]?.trim()) : undefined;
    if (allQ.length > 0) setActiveQuestionId((firstOpen || allQ[0]).id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!launch) return;
    const passage = DEFAULT_READING_PASSAGES.find(({ id }) => id === launch.passageId);
    if (passage) handleStartExam(passage, launch.timed);
    onLaunchHandled();
    // Launch requests are consumed once, independently of exam state changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [launch]);

  const handleRetakeExam = () => handleStartExam(selectedPassage, isTimed, true);

  const handleExitExam = () => {
    if ((hasDraftWork || isTimed) && !evaluationResult) {
      const saved = saveCurrentDraft();
      const confirmed = window.confirm(saved
        ? isTimed
          ? 'Leave this timed test? The clock keeps running while you are away.'
          : 'Leave this practice? You can continue from the Overview or Reading catalog.'
        : 'Your draft could not be saved on this device. Leave this test and discard your answers?'
      );
      if (!confirmed) return;
    }
    setExamNotice(null);
    setReadingMode('catalog');
    setEvaluationResult(null);
    setUserAnswers({});
    setFlaggedQuestions({});
    setIsTimerRunning(false);
    setDeadlineAt(undefined);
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

  // Colour exactly the selected characters; anything already highlighted underneath is replaced
  const handleAddHighlight = (targets: BoldTarget[], color: HighlightColor = 'yellow') => {
    if (!targets.length) return;
    setHighlightRanges((prev) => {
      const next = { ...prev };
      targets.forEach(({ label, start, end }) => {
        next[label] = [...subtractHighlight(next[label] || [], start, end), { start, end, color }].sort((a, b) => a.start - b.start);
      });
      return next;
    });
    setFloatingAction(null);
    window.getSelection()?.removeAllRanges();
  };

  // The highlight colour under a selection, if it is (mostly) highlighted in one colour
  const highlightUnder = (targets: BoldTarget[]): HighlightColor | null => {
    const total = targets.reduce((s, x) => s + (x.end - x.start), 0);
    if (!total) return null;
    const byColor: Partial<Record<HighlightColor, number>> = {};
    targets.forEach(({ label, start, end }) =>
      (highlightRanges[label] || []).forEach((r) => {
        const overlap = Math.min(r.end, end) - Math.max(r.start, start);
        if (overlap > 0) byColor[r.color] = (byColor[r.color] || 0) + overlap;
      })
    );
    const best = (Object.entries(byColor) as [HighlightColor, number][]).sort((a, b) => b[1] - a[1])[0];
    return best && best[1] / total >= 0.5 ? best[0] : null;
  };

  // A selection that is mostly bold already counts as bold: the button shows active and removes it
  const isSelectionBold = (targets: BoldTarget[], ranges: Record<string, BoldRange[]> = boldRanges) => {
    const total = targets.reduce((s, x) => s + (x.end - x.start), 0);
    if (!total) return false;
    const covered = targets.reduce((s, x) => s + boldCoverage(ranges[x.label] || [], x.start, x.end), 0);
    return covered / total >= 0.5;
  };

  const handleToggleBold = (targets: BoldTarget[]) => {
    if (!targets.length) return;
    // Decide against the latest state: the Ctrl+B listener may hold an older render's closure
    setBoldRanges((prev) => {
      const removing = isSelectionBold(targets, prev);
      const next = { ...prev };
      targets.forEach(({ label, start, end }) => {
        const current = next[label] || [];
        next[label] = removing ? subtractRange(current, start, end) : mergeRanges([...current, [start, end]]);
        if (!next[label].length) delete next[label];
      });
      return next;
    });
    setFloatingAction(null);
    window.getSelection()?.removeAllRanges();
  };

  const handleRemoveHighlight = (targets: BoldTarget[]) => {
    setHighlightRanges((prev) => {
      const next = { ...prev };
      targets.forEach(({ label, start, end }) => {
        next[label] = subtractHighlight(next[label] || [], start, end);
        if (!next[label].length) delete next[label];
      });
      return next;
    });
  };

  const handleClearAllHighlights = () => {
    setHighlightRanges({});
    setBoldRanges({});
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const canChangeAnswers = () => {
    if (evaluationResult || submittedRef.current) return false;
    if (deadlineAt !== undefined && secondsUntilDeadline(deadlineAt) === 0) {
      setTimerSeconds(0);
      setIsTimerRunning(false);
      return false;
    }
    return true;
  };

  const handleSelectAnswer = (questionId: string, answer: string) => {
    if (!canChangeAnswers()) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
    setActiveQuestionId(questionId);
  };

  // Toggle one letter of a "choose TWO" answer; reads the latest state so rapid clicks are not lost
  const handleToggleMultiOption = (questionId: string, letter: string) => {
    if (!canChangeAnswers()) return;
    setUserAnswers((prev) => {
      const chosen = (prev[questionId] || '')
        .split(',')
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean);
      const updated = chosen.includes(letter)
        ? chosen.filter((l) => l !== letter)
        : [...(chosen.length >= 2 ? chosen.slice(1) : chosen), letter];
      return { ...prev, [questionId]: updated.sort().join(', ') };
    });
    setActiveQuestionId(questionId);
  };

  // Reusable answer correctness evaluator 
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
    const userNorm = normalizeAnswer(cleanUserAnswer);
    const candidates = [q.correctAnswer, ...(q.acceptableAnswers || [])].map(normalizeAnswer);
    if (candidates.includes(userNorm)) return true;

    // Headings are stored as full labels ("ii. Some heading"); compare by numeral too
    if (q.type === 'matching_headings') {
      const userKey = getHeadingKey(cleanUserAnswer);
      return Boolean(userKey) && userKey === getHeadingKey(q.correctAnswer);
    }
    return false;
  };

  // Instant Check Handlers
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

  // Vocabulary Notebook Handlers (LocalStorage)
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

  useEffect(() => {
    const dialog = submitDialogRef.current;
    if (dialog && isSubmitModalOpen && !dialog.open) dialog.showModal();
  }, [isSubmitModalOpen]);

  useEffect(() => {
    if (!evaluationResult) return;
    questionsScrollRef.current?.scrollTo({ top: 0 });
    document.getElementById('reading-result-title')?.focus({ preventScroll: true });
  }, [evaluationResult]);

  const handleConfirmSubmit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setIsSubmitModalOpen(false);
    const timeLeft = deadlineAt === undefined ? timerSeconds : secondsUntilDeadline(deadlineAt);
    setTimerSeconds(timeLeft);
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

    const percentage = Math.round((correctCount / totalQuestions) * 100);

    const evalResult: ReadingEvaluationResult = {
      totalQuestions,
      correctAnswers: correctCount,
      percentage,
      detailedAnswers,
    };

    setExamNotice((notice) => notice?.startsWith('Resumed') ? null : notice);
    setMobilePane('questions');
    setEvaluationResult(evalResult);
    setIsTimerRunning(false);

    // Save to Candidate Reading History in LocalStorage
    const timeSpent = isTimed
      ? Math.max(0, selectedPassage.recommendedTimeMinutes * 60 - timeLeft)
      : timeLeft;

    const historyItem: ReadingSubmissionHistoryItem = {
      id: attemptIdRef.current,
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
      evaluationResult: evalResult,
    };

    const saveResult = () => {
      const key = READING_HISTORY_KEY;
      const stored = JSON.parse(localStorage.getItem(key) || '[]') as ReadingSubmissionHistoryItem[];
      const recorded = stored.find(({ id }) => id === historyItem.id);
      if (!recorded) localStorage.setItem(key, JSON.stringify([historyItem, ...stored]));
      const storedDraft = getReadingDraft(loadReadingDrafts(), selectedPassage, isTimed)?.draft;
      if (!storedDraft || !storedDraft.attemptId || storedDraft.attemptId === historyItem.id) {
        writeReadingDraft(selectedPassage.id, isTimed, null, historyItem.id);
      }
      return recorded ?? historyItem;
    };

    const writeResult = navigator.locks
      ? navigator.locks.request('ielts-reading-history', saveResult)
      : Promise.resolve().then(saveResult);
    void writeResult.then((result) => {
      if (attemptIdRef.current !== historyItem.id) return;
      if (result !== historyItem) {
        const submittedAnswers = result.evaluationResult.detailedAnswers;
        setUserAnswers(Object.fromEntries(
          selectedPassage.questionGroups
            .flatMap(({ questions }) => questions)
            .map(({ id, questionNumber }) => {
              const answer = submittedAnswers.find((entry) => entry.questionNumber === questionNumber)?.userAnswer;
              return [id, !answer || answer === '(unanswered)' ? '' : answer];
            })
        ));
        setTimerSeconds(isTimed
          ? Math.max(0, selectedPassage.recommendedTimeMinutes * 60 - result.timeSpentSeconds)
          : result.timeSpentSeconds);
      }
      setEvaluationResult(result.evaluationResult);
      setHistorySaved(true);
      onSaveReadingSubmission?.(result);
    }, (error) => {
      if (attemptIdRef.current === historyItem.id) setHistorySaved(false);
      console.error('Failed to save reading history:', error);
    });
  };

  const allQuestions = selectedPassage.questionGroups.flatMap((g) => g.questions);

  const guidedItems: GuidedReviewItem[] = evaluationResult
    ? selectedPassage.questionGroups.flatMap((group) => group.questions.flatMap((question) => {
        const explanation = READING_REVIEW_VI[question.id];
        const result = evaluationResult.detailedAnswers.find(({ questionNumber }) => questionNumber === question.questionNumber);
        if (!explanation || !result) return [];
        const chosenHeading = group.type === 'matching_headings' && !result.isCorrect
          ? group.questions.find((candidate) =>
              candidate.id !== question.id && (
                normalizeAnswer(candidate.correctAnswer) === normalizeAnswer(result.userAnswer) ||
                (candidate.acceptableAnswers || []).some((answer) => normalizeAnswer(answer) === normalizeAnswer(result.userAnswer))
              )
            )
          : undefined;
        return [{ question, result, explanation, instructions: group.instructions, chosenHeading }];
      }))
    : [];
  const missedGuidedItems = guidedItems.filter(({ result }) => !result.isCorrect);
  const guidedQueue = missedGuidedItems.length ? missedGuidedItems : guidedItems;
  const guidedItem = guidedIndex === null ? undefined : guidedQueue[guidedIndex];

  const openGuidedQuestion = (index: number) => {
    setGuidedIndex(index);
    setGuidedAnswerRevealed(false);
    setActiveConnection(null);
    setHighlightedPara(null);
    setMobilePane('questions');
    questionsScrollRef.current?.scrollTo({ top: 0 });
  };

  const exitGuidedReview = () => {
    setGuidedIndex(null);
    setActiveConnection(null);
    setHighlightedPara(null);
    setMobilePane('questions');
    requestAnimationFrame(() => document.getElementById('reading-guided-start')?.focus());
  };

  // Matching-headings slots: map paragraph letter -> its question and heading pool
  const headingSlotByParagraph = useMemo(() => {
    const slots: Record<string, { question: ReadingQuestion; pool: OptionsPoolItem[] }> = {};
    selectedPassage.questionGroups.forEach((group) => {
      if (group.type !== 'matching_headings' || !group.optionsPool) return;
      const pool = group.optionsPool;
      group.questions.forEach((question) => {
        const paragraphLetter = question.prompt.match(/^Paragraph\s+([A-Z])\b/i)?.[1]?.toUpperCase();
        if (!paragraphLetter) return;
        slots[paragraphLetter] = { question, pool };
      });
    });
    return slots;
  }, [selectedPassage]);

  const answeredCount = Object.keys(userAnswers).filter((k) => userAnswers[k]?.trim()).length;
  const flaggedCount = Object.keys(flaggedQuestions).filter((k) => flaggedQuestions[k]).length;
  const unansweredCount = allQuestions.length - answeredCount;

  // Next & Prev Question Navigation

  // Each question group is shown as its own page; the page follows the active question
  const activeGroupIndex = Math.max(
    0,
    selectedPassage.questionGroups.findIndex((g) => g.questions.some((q) => q.id === activeQuestionId))
  );
  const matchesReviewFilters = (question: ReadingQuestion, groupType?: QuestionType) => {
    if (!evaluationResult) return true;
    const detail = evaluationResult.detailedAnswers.find(({ questionNumber }) => questionNumber === question.questionNumber);
    if (reviewFilter === 'incorrect' && detail?.isCorrect) return false;
    if (reviewFilter === 'correct' && !detail?.isCorrect) return false;
    if (reviewFilter === 'flagged' && !flaggedQuestions[question.id]) return false;
    return reviewTypeFilter === 'all' || question.type === reviewTypeFilter || groupType === reviewTypeFilter;
  };
  const filteredReview = Boolean(evaluationResult) && (reviewFilter !== 'all' || reviewTypeFilter !== 'all');
  const showAllGroups = filteredReview;
  const navigableQuestions = filteredReview
    ? selectedPassage.questionGroups.flatMap((group) =>
        group.questions.filter((question) => matchesReviewFilters(question, group.type))
      )
    : allQuestions;
  const navigationIndex = navigableQuestions.findIndex(({ id }) => id === activeQuestionId);


  // Select a question, switching group page if needed, then scroll it into view once rendered
  const focusQuestion = (questionId: string) => {
    setMobilePane('questions');
    setActiveQuestionId(questionId);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = document.getElementById(`q-${questionId}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        else questionsScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      })
    );
  };

  const goToGroup = (groupIdx: number) => {
    const firstQ = selectedPassage.questionGroups[groupIdx]?.questions[0];
    if (!firstQ) return;
    setActiveQuestionId(firstQ.id);
    requestAnimationFrame(() => questionsScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' }));
  };

  const handleNavigateNext = () => {
    if (navigationIndex < navigableQuestions.length - 1) {
      focusQuestion(navigableQuestions[navigationIndex + 1].id);
    }
  };

  const handleNavigatePrev = () => {
    if (navigationIndex > 0) {
      focusQuestion(navigableQuestions[navigationIndex - 1].id);
    }
  };

  // Unique topics across tests for catalog pills
  const availableTopics = useMemo(() => {
    const set = new Set<string>();
    DEFAULT_READING_PASSAGES.forEach((p) => set.add(p.topic));
    return Array.from(set);
  }, []);

  useEffect(() => {
    if (!presetQuestionType) return;
    setCatalogTypes([presetQuestionType.type]);
    setCatalogFilter('all');
    setCatalogTopic('all');
    setCatalogStatus('all');
    setCatalogSearch('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetQuestionType?.nonce]);

  // Question types across tests (with test counts) for the catalog sidebar
  const availableQuestionTypes = useMemo(() => {
    const counts = new Map<QuestionType, number>();
    DEFAULT_READING_PASSAGES.forEach((p) =>
      getPassageQuestionTypes(p).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1))
    );
    return (Object.keys(QUESTION_TYPE_LABELS) as QuestionType[])
      .filter((t) => counts.has(t))
      .map((type) => ({ type, count: counts.get(type)! }));
  }, []);

  // Best past attempt per passage, refreshed whenever the catalog is shown
  useEffect(() => {
    if (readingMode !== 'catalog') return;
    try {
      const stored = localStorage.getItem(READING_HISTORY_KEY);
      const items: ReadingSubmissionHistoryItem[] = stored ? JSON.parse(stored) : [];
      const best: Record<string, ReadingSubmissionHistoryItem> = {};
      items.forEach((item) => {
        if (!best[item.passageId] || item.percentage > best[item.passageId].percentage) {
          best[item.passageId] = item;
        }
      });
      setBestResultByPassage(best);
      setDraftsByPassage(loadReadingDrafts());
    } catch (e) {
      console.error('Failed to load reading history:', e);
    }
  }, [readingMode]);

  // Filter passages in catalog view
  const filteredPassages = useMemo(() => {
    let result = DEFAULT_READING_PASSAGES.filter((p) => {
      // 1. Difficulty filter
      if (catalogFilter === 'p1' && !p.difficulty.toLowerCase().includes('passage 1')) return false;
      if (catalogFilter === 'p2' && !p.difficulty.toLowerCase().includes('passage 2')) return false;
      if (catalogFilter === 'p3' && !p.difficulty.toLowerCase().includes('passage 3')) return false;

      // 2. Topic filter
      if (catalogTopic !== 'all' && p.topic !== catalogTopic) return false;

      // 2b. Question type filter (passage must contain every selected type)
      if (catalogTypes.length > 0) {
        const types = getPassageQuestionTypes(p);
        if (!catalogTypes.every((t) => types.includes(t))) return false;
      }

      // 2c. Completion status filter
      if (catalogStatus === 'done' && !bestResultByPassage[p.id]) return false;
      if (catalogStatus === 'todo' && bestResultByPassage[p.id]) return false;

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
  }, [catalogFilter, catalogTopic, catalogSearch, catalogSort, catalogTypes, catalogStatus, bestResultByPassage]);

  const catalogFilterKey = [catalogFilter, catalogTopic, catalogSearch, catalogSort, catalogTypes.join('|'), catalogStatus].join('~');
  const catalogPage = catalogPageState.key === catalogFilterKey ? catalogPageState.page : 1;
  const setCatalogPage = (page: number) => setCatalogPageState({ key: catalogFilterKey, page });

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

  // Render question prompt with candidate bold keywords (DOL IELTS feature)
  // Render `str` (which starts at offset `from` inside block `label`) with that block's bold and highlight ranges
  const renderMarked = (str: string, from: number, label: string): React.ReactNode => {
    const bold = boldRanges[label] || [];
    const hls = highlightRanges[label] || [];
    if (!bold.length && !hls.length) return str;
    const to = from + str.length;
    const cuts = new Set<number>([from, to]);
    bold.forEach(([a, b]) => [a, b].forEach((x) => x > from && x < to && cuts.add(x)));
    hls.forEach(({ start, end }) => [start, end].forEach((x) => x > from && x < to && cuts.add(x)));
    const points = Array.from(cuts).sort((a, b) => a - b);

    const nodes: React.ReactNode[] = [];
    for (let i = 0; i < points.length - 1; i++) {
      const s = points[i];
      const e = points[i + 1];
      const piece = str.slice(s - from, e - from);
      const isBold = bold.some(([a, b]) => a <= s && e <= b);
      const hl = hls.find((r) => r.start <= s && e <= r.end);
      const key = `${label}-${s}`;
      if (hl) {
        nodes.push(
          <mark
            key={key}
            className={`${HIGHLIGHT_CLASSES[hl.color].bg} ${isBold ? 'hl-bold' : ''} cursor-pointer`}
            title="Click to change colour or erase"
            onClick={(ev) => {
              ev.stopPropagation();
              if (!window.getSelection()?.isCollapsed) return;
              // Clicking a highlight opens the toolbar for exactly that highlight
              const rect = ev.currentTarget.getBoundingClientRect();
              setFloatingAction({
                text: piece,
                coords: { top: rect.top - 48 > 10 ? rect.top - 48 : rect.bottom + 8, left: rect.left + rect.width / 2 },
                targets: [{ label, start: hl.start, end: hl.end }],
              });
            }}
          >
            {piece}
          </mark>
        );
      } else if (isBold) {
        nodes.push(
          <strong key={key} className="hl-bold">
            {piece}
          </strong>
        );
      } else {
        nodes.push(piece);
      }
    }
    return nodes;
  };

  const renderQuestionPrompt = (prompt: string, qId: string) => <>{renderMarked(prompt, 0, `q_${qId}`)}</>;

  // Render DOL IELTS LinearThinking® Rationale & Paraphrasing Table
  const renderLinearThinkingCard = (lt?: LinearThinkingStep) => {
    if (!lt) return null;
    const hasAnyContent = Boolean(
      lt.analyzePredict || lt.coreIdeaConnection || (lt.paraphrasePairs && lt.paraphrasePairs.length > 0) || lt.distractorAnalysis
    );
    if (!hasAnyContent) return null;

    return (
      <div className="bg-[#ffffff] border border-amber-200/80 rounded-xl p-3.5 sm:p-4 space-y-3 text-stone-700 font-sans shadow-xs animate-in fade-in duration-150">
        <div className="flex items-center justify-between border-b border-amber-100 pb-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#1d4ed8]" />
            <span>DOL LinearThinking® Rationale</span>
          </div>
          <span className="text-[10px] font-semibold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded-full border border-amber-300/60 font-mono">
            Tư duy tuyến tính
          </span>
        </div>

        {lt.analyzePredict && (
          <div className="text-xs space-y-1">
            <span className="font-bold block text-[11px] uppercase tracking-wide text-stone-600">
              Bước 1 • Phân tích câu hỏi & Dự đoán (Analyze & Predict):
            </span>
            <p className="text-stone-800 leading-relaxed bg-amber-50/60 p-2.5 rounded-lg border border-amber-200/70">
              {lt.analyzePredict}
            </p>
          </div>
        )}

        {lt.coreIdeaConnection && (
          <div className="text-xs space-y-1">
            <span className="font-bold block text-[11px] uppercase tracking-wide text-stone-600">
              Bước 2 • Rút gọn câu & Liên kết ý chính (Core Idea Connection):
            </span>
            <p className="text-stone-800 leading-relaxed bg-stone-50/80 p-2.5 rounded-lg border border-stone-200">
              {lt.coreIdeaConnection}
            </p>
          </div>
        )}

        {lt.paraphrasePairs && lt.paraphrasePairs.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <div className="text-[10px] font-bold uppercase text-stone-500 tracking-wide flex items-center justify-between">
              <span>Bảng Đối Chiếu Paraphrase (Paraphrasing Table):</span>
              <span className="text-[9px] font-normal lowercase text-stone-400">câu hỏi ↔ bài đọc</span>
            </div>
            <div className="rounded-lg border border-stone-200 overflow-hidden text-xs shadow-2xs">
              <div className="grid grid-cols-2 bg-stone-100/90 px-3 py-1.5 font-bold text-[10px] uppercase text-stone-600 border-b border-stone-200">
                <span className="text-[#1d4ed8]">Từ khóa trong Câu hỏi</span>
                <span className="text-stone-700">Từ tương đương trong Bài đọc</span>
              </div>
              <div className="divide-y divide-stone-100 bg-white">
                {lt.paraphrasePairs.map((pair, pIdx) => (
                  <div key={pIdx} className="grid grid-cols-2 px-3 py-2 text-[11px] hover:bg-stone-50 transition-colors">
                    <div className="pr-2 font-semibold text-stone-900 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] flex-shrink-0" />
                      <span>{pair.questionText}</span>
                    </div>
                    <div className="pl-2 italic text-stone-800 border-l border-stone-100">
                      {pair.passageText}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {lt.distractorAnalysis && (
          <div className="text-xs bg-rose-50/70 border border-rose-200 rounded-lg p-2.5 space-y-0.5">
            <span className="font-bold text-rose-900 block text-[11px] flex items-center gap-1">
              <AlertCircle className="w-3 h-3 text-rose-600 flex-shrink-0" />
              <span>Bẫy & Phân tích đáp án nhiễu (Distractor Trap):</span>
            </span>
            <p className="text-rose-950 italic leading-relaxed">
              {lt.distractorAnalysis}
            </p>
          </div>
        )}
      </div>
    );
  };

  // Render paragraph with candidate multi-color highlights, bold keywords, evidence connection highlights, and search stepper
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

    let cursor = 0;
    const leaf = (str: string): React.ReactNode => {
      const from = cursor;
      cursor += str.length;
      return renderMarked(str, from, paraLabel);
    };

    const startMatchIdx = paraStartMatchIndices[paraLabel] || 0;
    let localMatchOffset = 0;

    const renderSubText = (segment: string) => {
      const hasSearch = Boolean(passageSearchQuery.trim());
      if (!hasSearch) {
        return <span>{leaf(segment)}</span>;
      }

      const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const pattern = new RegExp(`(${escapeRegExp(passageSearchQuery.trim())})`, 'gi');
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
                  className={isCurrent ? 'hl-search-current' : 'hl-search'}
                >
                  {leaf(part)}
                </mark>
              );
            }

            return <span key={`text-${pIdx}`}>{leaf(part)}</span>;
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
                  id="evidence-active-connection"
                  className="hl-evidence inline"
                  title={`Evidence connection for Question ${activeConnection?.questionNumber}`}
                >
                  <span data-offset-ignore className="inline-flex items-center gap-1 mr-1.5 text-[10px] uppercase font-mono font-bold bg-[#e6a800] text-white px-1.5 py-0.2 rounded-xs align-middle">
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

  // Helper to jump to passage location and activate Evidence Connection Highlighting
  useEffect(() => {
    if (!evidenceTarget) return;
    const paragraph = document.getElementById(`para-${evidenceTarget.label}`);
    if (!paragraph) return;
    const frame = requestAnimationFrame(() => {
      paragraph.scrollIntoView({ block: 'center', inline: 'nearest' });
      paragraph.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [evidenceTarget]);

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
    setMobilePane('passage');
    setEvidenceTarget({ label: evidenceParagraph.replace(/^Paragraph\s*/i, '').trim() });
  };

  // Diagnostic breakdown by Question Type 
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
  // VIEW 1: CATALOG VIEW - READING TEST LIBRARY
  // =========================================================================
  if (readingMode === 'catalog') {
    const totalQuestionsInLibrary = DEFAULT_READING_PASSAGES.reduce(
      (sum, p) => sum + p.questionGroups.reduce((s, g) => s + g.questions.length, 0),
      0
    );
    const completedCount = DEFAULT_READING_PASSAGES.filter((p) => bestResultByPassage[p.id]).length;
    const hasActiveFilters =
      catalogFilter !== 'all' ||
      catalogTopic !== 'all' ||
      catalogStatus !== 'all' ||
      catalogTypes.length > 0 ||
      catalogSearch.trim() !== '';

    const totalPages = Math.max(1, Math.ceil(filteredPassages.length / CATALOG_PAGE_SIZE));
    const currentPage = Math.min(catalogPage, totalPages);
    const pagedPassages = filteredPassages.slice(
      (currentPage - 1) * CATALOG_PAGE_SIZE,
      currentPage * CATALOG_PAGE_SIZE
    );
    const featuredPassages = DEFAULT_READING_PASSAGES.filter((p) => p.isFeatured).slice(0, 3);
    const heroPassage = DEFAULT_READING_PASSAGES.find((p) => p.id === 'rd-urban-rewilding') || DEFAULT_READING_PASSAGES[0];
    const activeFilterCount =
      (catalogTopic !== 'all' ? 1 : 0) + (catalogStatus !== 'all' ? 1 : 0) + catalogTypes.length;

    const goToPage = (page: number) => {
      setCatalogPage(page);
      document.getElementById('reading-library')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const resetCatalogFilters = () => {
      setCatalogFilter('all');
      setCatalogTopic('all');
      setCatalogStatus('all');
      setCatalogTypes([]);
      setCatalogSearch('');
    };

    const passageTabs: { id: 'all' | 'p1' | 'p2' | 'p3'; label: string }[] = [
      { id: 'all', label: 'All' },
      { id: 'p1', label: 'Passage 1' },
      { id: 'p2', label: 'Passage 2' },
      { id: 'p3', label: 'Passage 3' },
    ];

    const filterSectionTitle = 'text-[11px] font-bold uppercase tracking-wider text-[#5b6b5f] mb-2.5';
    const filterRow = (active: boolean) =>
      `w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13px] text-left transition-colors cursor-pointer ${
        active ? 'bg-[#edf5f0] text-[#367451] font-semibold' : 'text-[#4b4b4b] hover:bg-stone-50'
      }`;

    return (
      <div className="practice-library reveal space-y-8">
        <LibraryHero
          subject="reading"
          title="A world of ideas. One passage at a time."
          description="From the natural world to the way we think. Build your reading skills with engaging passages, focused practice and explanations that make things click."
          stats={[
            { value: DEFAULT_READING_PASSAGES.length, label: 'Reading passages' },
            { value: totalQuestionsInLibrary, label: 'Practice questions' },
            { value: completedCount, label: 'Passages completed' },
          ]}
          featured={{
            title: heroPassage.title,
            imageUrl: heroPassage.imageUrl,
            imageAlt: heroPassage.imageAlt,
            label: 'Urban ecology · Passage 3',
            onSelect: () => handleStartExam(heroPassage, false),
          }}
        />

        {/* Featured picks */}
        {featuredPassages.length > 0 && !hasActiveFilters && (
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="library-section-heading">A good place to start</h2>
              <span className="hidden sm:inline text-xs text-[#5e7266]">A few picks from the library</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredPassages.map((passage) => {
                const level = passage.difficulty.match(/Passage (\d)/)?.[1] || '1';
                const levelStyle = PASSAGE_LEVEL_STYLES[level] || PASSAGE_LEVEL_STYLES['1'];
                const totalQ = passage.questionGroups.reduce((s, g) => s + g.questions.length, 0);
                const best = bestResultByPassage[passage.id];
                return (
                  <button
                    key={passage.id}
                    type="button"
                    onClick={() => handleStartExam(passage, true)}
                    className="library-pick group"
                  >
                    <span className="library-pick-image">
                      <PassageCover passage={passage} />
                    </span>
                    <span className="library-pick-copy">
                      <span className={`text-[10px] font-bold ${levelStyle.badge.split(' ')[1]}`}>
                        Passage {level} · {best ? `${best.correctAnswers}/${best.totalQuestions} correct` : levelStyle.label}
                      </span>
                      <span className="library-pick-title line-clamp-2">
                        {passage.title}
                      </span>
                      <span className="library-pick-meta">{totalQ} questions · {passage.recommendedTimeMinutes} min</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        <div id="reading-library" className="grid grid-cols-1 xl:grid-cols-[210px_minmax(0,1fr)] gap-6 items-start scroll-mt-24">
          {/* Mobile filter toggle */}
          <button
            type="button"
            onClick={() => setShowMobileFilters((v) => !v)}
            aria-expanded={showMobileFilters}
            aria-controls="reading-filters"
            className="xl:hidden flex items-center justify-between w-full bg-[#ffffff] rounded-xl border border-[#e5e7eb] px-4 py-3 text-sm font-bold text-[#3c3c3c] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <ListFilter className="w-4 h-4 text-[#367451]" />
              Filters
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#3d7a57] text-white text-[10px] leading-none">
                  {activeFilterCount}
                </span>
              )}
            </span>
            <ChevronDown className={`w-4 h-4 text-[#5b6b5f] transition-transform ${showMobileFilters ? 'rotate-180' : ''}`} />
          </button>

          {/* Filter Sidebar */}
          <aside
            id="reading-filters"
            className={`${showMobileFilters ? 'block' : 'hidden'} library-filter-panel xl:block xl:sticky xl:top-24 p-4 space-y-5`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-[#3c3c3c]">
                <ListFilter className="w-4 h-4 text-[#367451]" />
                Filters
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetCatalogFilters}
                  className="flex items-center gap-1 text-xs font-semibold text-[#5b6b5f] hover:text-[#367451] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-[#5b6b5f] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={catalogSearch}
                aria-label="Search reading passages"
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="Search tests..."
                className="library-search pr-8"
              />
              {catalogSearch && (
                <button
                  type="button"
                  onClick={() => setCatalogSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5b6b5f] hover:text-[#3c3c3c] p-0.5 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div>
              <div className={filterSectionTitle}>Status</div>
              <div className="space-y-0.5">
                {[
                  { id: 'all', label: 'All tests', count: DEFAULT_READING_PASSAGES.length },
                  { id: 'todo', label: 'Not started', count: DEFAULT_READING_PASSAGES.length - completedCount },
                  { id: 'done', label: 'Completed', count: completedCount },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCatalogStatus(s.id as 'all' | 'todo' | 'done')}
                    className={filterRow(catalogStatus === s.id)}
                  >
                    <span>{s.label}</span>
                    <span className="text-[11px] font-semibold text-[#5b6b5f] tabular-nums">{s.count}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className={filterSectionTitle}>Question type</div>
              <div className="space-y-0.5">
                {availableQuestionTypes.map(({ type, count }) => {
                  const checked = catalogTypes.includes(type);
                  return (
                    <label key={type} className={`${filterRow(checked)} select-none`}>
                      <span className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setCatalogTypes((prev) =>
                              checked ? prev.filter((t) => t !== type) : [...prev, type]
                            )
                          }
                          className="w-3.5 h-3.5 rounded accent-[#3d7a57] cursor-pointer flex-shrink-0"
                        />
                        <span className="leading-snug">{QUESTION_TYPE_LABELS[type]}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-[#5b6b5f] tabular-nums">{count}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <div className={filterSectionTitle}>Topic</div>
              <div className="flex flex-wrap gap-1.5">
                {['all', ...(showAllTopics ? availableTopics : availableTopics.slice(0, 6))].map((topic) => {
                  const active = catalogTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setCatalogTopic(topic)}
                      className={`max-w-full truncate px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#3d7a57] border-[#3d7a57] text-white'
                          : 'bg-[#ffffff] border-[#e5e7eb] text-[#6b6b6b] hover:border-[#3d7a57]/40 hover:text-[#367451]'
                      }`}
                    >
                      {topic === 'all' ? 'All topics' : topic}
                    </button>
                  );
                })}
              </div>
              {availableTopics.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAllTopics((v) => !v)}
                  className="mt-2 flex items-center gap-1 text-xs font-semibold text-[#367451] hover:underline cursor-pointer"
                >
                  {showAllTopics ? 'Show less' : `Show ${availableTopics.length - 6} more`}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllTopics ? 'rotate-180' : ''}`} />
                </button>
              )}
            </div>
          </aside>

          {/* Listing */}
          <section className="space-y-4 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="library-section-heading">Find your next passage</h2>
                <p className="text-xs text-[#5b6b5f] mt-1">
                  Showing <span className="font-semibold text-[#4b4b4b]">{filteredPassages.length}</span> of{' '}
                  {DEFAULT_READING_PASSAGES.length} tests
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#5b6b5f]" />
                <select
                  value={catalogSort}
                  aria-label="Sort reading passages"
                  onChange={(e) => setCatalogSort(e.target.value as typeof catalogSort)}
                  className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#4b4b4b] focus:outline-none focus:ring-2 focus:ring-[#3d7a57]/20 cursor-pointer"
                >
                  <option value="popular">Most attempted</option>
                  <option value="recommended">Recommended</option>
                  <option value="difficulty">Hardest first</option>
                </select>
              </div>
            </div>

            {/* Passage tabs */}
            <div className="library-filter-tabs">
              {passageTabs.map((tab) => {
                const active = catalogFilter === tab.id;
                const count =
                  tab.id === 'all'
                    ? DEFAULT_READING_PASSAGES.length
                    : DEFAULT_READING_PASSAGES.filter((p) =>
                        p.difficulty.toLowerCase().includes(`passage ${tab.id.slice(1)}`)
                      ).length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCatalogFilter(tab.id)}
                    aria-pressed={active}
                    className="library-filter-tab"
                  >
                    {tab.label}
                    <span className="ml-1.5 text-[11px] text-[#5b6b5f] font-semibold">{count}</span>
                  </button>
                );
              })}
            </div>

            {filteredPassages.length === 0 ? (
              <div className="bg-[#ffffff] rounded-2xl border border-dashed border-[#dcdfe4] py-16 px-6 text-center">
                <Search className="w-8 h-8 text-[#dcdfe4] mx-auto" />
                <h3 className="mt-3 font-bold text-[#3c3c3c]">No tests match your filters</h3>
                <p className="text-sm text-[#5b6b5f] mt-1">Try another keyword or clear some filters.</p>
                <button
                  type="button"
                  onClick={resetCatalogFilters}
                  className="mt-4 px-4 py-2 rounded-xl text-sm font-bold text-[#367451] bg-[#edf5f0] hover:bg-[#dbeafe] cursor-pointer"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {pagedPassages.map((passage) => {
                  const totalQ = passage.questionGroups.reduce((s, g) => s + g.questions.length, 0);
                  const types = getPassageQuestionTypes(passage);
                  const level = passage.difficulty.match(/Passage (\d)/)?.[1] || '1';
                  const levelStyle = PASSAGE_LEVEL_STYLES[level] || PASSAGE_LEVEL_STYLES['1'];
                  const best = bestResultByPassage[passage.id];
                  const practiceDraft = getReadingDraft(draftsByPassage, passage, false);
                  const timedDraft = getReadingDraft(draftsByPassage, passage, true);
                  const latestDraft = practiceDraft && timedDraft
                    ? (practiceDraft.draft.savedAt >= timedDraft.draft.savedAt ? practiceDraft : timedDraft)
                    : practiceDraft ?? timedDraft;

                  return (
                    <article
                      key={passage.id}
                      className="lesson-card group"
                    >
                      <button
                        type="button"
                        onClick={() => handleStartExam(passage, false)}
                        className="lesson-card-cover"
                        aria-label={`Practise ${passage.title}`}
                      >
                        <PassageCover passage={passage} />
                        <span className="lesson-cover-badges">
                          <span className="lesson-cover-badge">Passage {level}</span>
                          <span className={`lesson-cover-badge lesson-cover-badge--${levelStyle.label.toLowerCase()}`}>
                            <span aria-hidden="true">{level === '3' ? '●●●' : level === '2' ? '●●○' : '●○○'}</span>
                            {levelStyle.label}
                          </span>
                        </span>
                      </button>
                      <div className="lesson-card-body">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                          <span className="lesson-card-category">{passage.topic}</span>
                          {best && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700">
                              <CheckCircle2 className="w-3 h-3" />
                              Done · {best.correctAnswers}/{best.totalQuestions}
                            </span>
                          )}
                          {latestDraft && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-700">
                              <Clock className="w-3 h-3" />
                              {isReadingDraftExpired(latestDraft.draft) ? 'Time expired' : 'In progress'} · {latestDraft.answered}/{totalQ} answered
                            </span>
                          )}
                        </div>

                        <h3 className="lesson-card-title">
                          <button type="button" onClick={() => handleStartExam(passage, false)} className="lesson-title-button">
                            {passage.title}
                          </button>
                        </h3>
                        {passage.paragraphs[0] && (
                          <p className="lesson-card-excerpt line-clamp-2">{passage.paragraphs[0].text}</p>
                        )}

                        <div className="lesson-card-tags">
                          {types.map((t) => (
                            <span key={t}>
                              {QUESTION_TYPE_LABELS[t]}
                            </span>
                          ))}
                        </div>

                        <div className="lesson-card-meta">
                          <span><FileText size={13} aria-hidden="true" />{totalQ} questions</span>
                          <span><Clock size={13} aria-hidden="true" />{passage.recommendedTimeMinutes} min</span>
                        </div>
                        <div className="lesson-card-actions">
                            <button
                              type="button"
                              onClick={() => handleStartExam(passage, false)}
                              className="library-button"
                              title="Self-paced practice with instant check"
                            >
                              {practiceDraft ? 'Resume practice' : 'Practice'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStartExam(passage, true)}
                              className="library-button library-button--primary"
                              title={`Timed test — ${passage.recommendedTimeMinutes} minutes`}
                            >
                              {timedDraft ? (isReadingDraftExpired(timedDraft.draft) ? 'View result' : 'Resume test') : best ? 'Retake test' : 'Take test'}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="flex items-center justify-center gap-1.5 pt-2" aria-label="Pagination">
                <button
                  type="button"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="w-9 h-9 flex items-center justify-center rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-[#6b6b6b] hover:border-[#3d7a57]/40 hover:text-[#367451] disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => goToPage(page)}
                    aria-current={page === currentPage ? 'page' : undefined}
                    className={`w-9 h-9 rounded-xl text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                      page === currentPage
                        ? 'bg-[#3d7a57] text-white shadow-xs'
                        : 'bg-[#ffffff] border border-[#e5e7eb] text-[#4b4b4b] hover:border-[#3d7a57]/40 hover:text-[#367451]'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="w-9 h-9 flex items-center justify-center rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-[#6b6b6b] hover:border-[#3d7a57]/40 hover:text-[#367451] disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            )}

            {onNavigateHistory && (
              <div className="bg-[#edf5f0] border border-[#cedfcf] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#ffffff] text-[#367451] flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-[18px] h-[18px]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#3c3c3c]">Track your progress</h4>
                    <p className="text-xs text-[#6b6b6b] mt-0.5">
                      Review past attempts, band scores and accuracy by question type.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onNavigateHistory}
                  className="text-xs font-bold text-[#367451] hover:underline flex items-center gap-1 cursor-pointer flex-shrink-0"
                >
                  View practice history
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: REAL EXAM ROOM - IMMERSIVE FULL-SCREEN EXPERIENCE (CD-IELTS)
  // =========================================================================
  return (
    <div
      className="fixed inset-0 z-50 reading-room flex flex-col overflow-hidden select-none"
      style={{ '--reading-split': `${splitRatio}%` } as CSSProperties}
      data-mobile-pane={mobilePane}
      data-review={Boolean(evaluationResult)}
      data-contrast={isRealExam && examContrast !== 'standard' ? examContrast : undefined}
    >
      {/* Selection toolbar: shows as soon as text is selected — pen · note · look up */}
      {floatingAction &&
        (() => {
          const currentColor = highlightUnder(floatingAction.targets);
          const press = (run: () => void) => (e: React.MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            run();
          };
          const toolBtn =
            'w-8 h-8 flex items-center justify-center rounded-lg text-[#4b4b4b] hover:bg-[#f1f4f8] hover:text-[#3c3c3c] transition-colors cursor-pointer';
          return (
            <div
              id="passage-selection-toolbar"
              style={{
                position: 'fixed',
                top: `${floatingAction.coords.top}px`,
                left: `${floatingAction.coords.left}px`,
                transform: 'translateX(-50%)',
                zIndex: 9999,
              }}
              className="animate-in fade-in zoom-in-95 duration-100 flex items-center gap-0.5 p-1 bg-[#ffffff] border border-[#e5e7eb] rounded-xl shadow-lg"
            >
              {currentColor ? (
                <>
                  {/* Already highlighted: recolour or erase */}
                  <div className="flex items-center gap-1.5 px-1.5">
                    {(['yellow', 'green', 'blue', 'pink'] as HighlightColor[]).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onMouseDown={press(() => {
                          setPenColor(c);
                          handleAddHighlight(floatingAction.targets, c);
                        })}
                        className={`w-[18px] h-[18px] rounded-full ${HIGHLIGHT_CLASSES[c].swatch} cursor-pointer hover:scale-110 transition-transform ${
                          currentColor === c ? 'ring-2 ring-offset-1 ring-[#8a8a8a]' : ''
                        }`}
                        title={`Highlight in ${HIGHLIGHT_CLASSES[c].name}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onMouseDown={press(() => {
                      handleRemoveHighlight(floatingAction.targets);
                      setFloatingAction(null);
                      window.getSelection()?.removeAllRanges();
                    })}
                    className={toolBtn}
                    title="Remove highlight"
                  >
                    <Eraser className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onMouseDown={press(() => handleAddHighlight(floatingAction.targets, penColor))}
                  className={toolBtn}
                  title={`Highlight (${HIGHLIGHT_CLASSES[penColor].name})`}
                >
                  <PenLine className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onMouseDown={press(() => {
                  const label = floatingAction.targets[0]?.label;
                  if (label) setOpenNoteParagraph(label);
                  setFloatingAction(null);
                  window.getSelection()?.removeAllRanges();
                })}
                className={toolBtn}
                title="Add a note to this paragraph"
              >
                <StickyNote className="w-4 h-4" />
              </button>

              {!isRealExam && onOpenDictionary && (
                <>
                  <div className="mx-0.5 h-5 w-px bg-[#e5e7eb]" />
                  <button
                    type="button"
                    onMouseDown={press(() => {
                      onOpenDictionary(floatingAction.text);
                      setFloatingAction(null);
                    })}
                    className="h-8 px-2.5 flex items-center gap-1.5 rounded-lg text-[12px] font-bold uppercase tracking-[0.04em] text-[#4b4b4b] hover:bg-[#f1f4f8] hover:text-[#3c3c3c] transition-colors cursor-pointer"
                    title="Look up meaning, pronunciation and save the word"
                  >
                    <TextSearch className="w-4 h-4" />
                    <span>Tra nghĩa</span>
                  </button>
                </>
              )}
            </div>
          );
        })()}

      {/* IELTS Practice Top Header (Crisp White #FFFFFF, border-b #e5e7eb) */}
      <header className="reading-room-header flex-shrink-0 bg-white text-stone-900 border-b border-stone-200 z-30">
        {/* Left: Exit button, Badge, Title & Subtitle */}
        <div className="reading-room-title flex min-w-0 items-center gap-2 sm:gap-3.5">
          <button
            onClick={handleExitExam}
            className="shrink-0 w-9 h-9 rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-[#6b6b6b] hover:text-[#3c3c3c] hover:bg-stone-50 flex items-center justify-center transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-2xs"
            title="Return to Reading test catalog"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="hidden md:block shrink-0 px-2 py-0.5 rounded-md bg-[#245740] text-white font-semibold text-[11px] uppercase">
            Reading
          </div>

          <div className="h-6 w-px bg-[#e5e7eb] hidden sm:block" />

          <div>
            <h1 className="font-sans text-xs sm:text-sm font-bold text-[#3c3c3c] line-clamp-1 max-w-xs sm:max-w-md">
              {selectedPassage.title}
            </h1>
            <p className="text-[11px] text-[#6b6b6b] font-medium hidden md:block">
              {selectedPassage.difficulty} • {selectedPassage.topic}
            </p>
          </div>
        </div>

        {/* Center: Timer Readout Pill */}
        <div className="reading-room-timer flex shrink-0 items-center gap-2 bg-[#f5f7f7] px-3 py-1 rounded-full border border-[#e5e7eb] shadow-2xs">
          <Clock className={`w-3.5 h-3.5 ${isTimed && timerSeconds < 300 ? 'text-rose-500 animate-pulse' : 'text-[var(--reading-accent-text)]'}`} />
          <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#4b4b4b]">
            {isRealExam && isTimerHidden ? 'Time hidden' : isRealExam ? `${Math.ceil(timerSeconds / 60)} min left` : formatTime(timerSeconds)}
          </span>
          {isRealExam ? (
            <button
              type="button"
              onClick={() => setIsTimerHidden((h) => !h)}
              className="border-l border-[#e5e7eb] pl-2 text-[11px] font-semibold text-[#6b6b6b] hover:text-[#3c3c3c] cursor-pointer"
              title={isTimerHidden ? 'Show the time' : 'Hide the time'}
            >
              {isTimerHidden ? 'Show' : 'Hide'}
            </button>
          ) : (
          <div className="flex items-center gap-1 border-l border-[#e5e7eb] pl-2">
            <button
              disabled={Boolean(evaluationResult)}
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="p-0.5 hover:text-[var(--reading-accent-text)] text-stone-400 transition-colors cursor-pointer"
              title={isTimerRunning ? 'Pause timer' : 'Start timer'}
            >
              {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
            <button
              disabled={Boolean(evaluationResult)}
              onClick={() => {
                setIsTimerRunning(false);
                setTimerSeconds(isTimed ? selectedPassage.recommendedTimeMinutes * 60 : 0);
              }}
              className="p-0.5 hover:text-[var(--reading-accent-text)] text-stone-400 transition-colors cursor-pointer"
              title="Reset timer"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
          )}
        </div>

        {/* Right: In-Exam Controls & Action Buttons */}
        <div className="reading-room-tools flex items-center gap-2 sm:gap-2.5">
          {!isRealExam && (
          <>
          {/* Split Screen Layout Presets  */}
          <div className="hidden lg:flex items-center bg-[#f7f9fc] rounded-lg p-0.5 border border-[#e5e7eb] text-xs font-semibold">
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
                    ? 'bg-[#ffffff] text-[var(--reading-accent-text)] font-bold shadow-2xs border border-[#e5e7eb]'
                    : 'text-[#6b6b6b] hover:text-[#3c3c3c]'
                }`}
                title={`Layout preset ${p.label}`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Typography Size Switcher (A- / A / A+) */}
          <div className="flex items-center bg-[#f7f9fc] rounded-lg p-0.5 border border-[#e5e7eb] text-xs font-bold text-[#6b6b6b]">
            {(['sm', 'base', 'lg'] as const).map((sz, i) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                className={`px-2 py-1 rounded text-[11px] transition-all cursor-pointer ${
                  fontSize === sz
                    ? 'bg-[#ffffff] text-[var(--reading-accent-text)] font-bold shadow-2xs border border-[#e5e7eb]'
                    : 'hover:text-[#3c3c3c]'
                }`}
                title={i === 0 ? 'Small text' : i === 1 ? 'Standard text' : 'Large text'}
              >
                {i === 0 ? 'A-' : i === 1 ? 'A' : 'A+'}
              </button>
            ))}
          </div>

          {/* Vocabulary Drawer Toggle  */}
          <button
            type="button"
            onClick={() => setIsVocabDrawerOpen(!isVocabDrawerOpen)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-2xs ${
              isVocabDrawerOpen
                ? 'bg-amber-100 text-amber-900 border-amber-300 font-bold'
                : 'bg-[#f7f9fc] hover:bg-stone-100 text-stone-700 border-[#e5e7eb]'
            }`}
            title="Open Academic Vocabulary & Saved Notebook"
          >
            <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="hidden sm:inline">Notebook</span>
            <span className="px-1.5 py-0.2 bg-[#ffffff] rounded-full text-[10px] font-mono border border-[#e5e7eb]">
              {(selectedPassage.vocabularyList?.length || 0) + (savedVocabList.length > 0 ? ` · ${savedVocabList.length}★` : '')}
            </span>
          </button>

          {/* Instant Feedback Switch for Untimed Practice Mode */}
          {!isTimed && !evaluationResult && (
            <div className="hidden lg:flex items-center gap-1.5 bg-[#f7f9fc] px-2.5 py-1 rounded-xl border border-[#e5e7eb] text-xs">
              <Zap className={`w-3.5 h-3.5 ${instantCheckEnabled ? 'text-amber-500 fill-amber-500' : 'text-stone-400'}`} />
              <span className="font-semibold text-stone-700 text-[11px]">Instant Check:</span>
              <button
                type="button"
                onClick={() => setInstantCheckEnabled(!instantCheckEnabled)}
                className={`relative inline-flex h-4 w-7 flex-shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  instantCheckEnabled ? 'bg-[var(--reading-accent)]' : 'bg-stone-300'
                }`}
                title={instantCheckEnabled ? 'Disable instant answer check' : 'Enable instant answer check'}
              >
                <span
                  className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-[#ffffff] shadow-xs ring-0 transition duration-200 ease-in-out ${
                    instantCheckEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          )}

          {/* Candidate Scratchpad Toggle */}
          <button
            type="button"
            onClick={() => setIsScratchpadOpen(!isScratchpadOpen)}
            className={`flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-xl border transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-2xs ${
              isScratchpadOpen
                ? 'bg-[var(--reading-accent)] text-white border-[#2563eb] font-bold'
                : 'bg-[#f7f9fc] hover:bg-stone-100 text-stone-700 border-[#e5e7eb]'
            }`}
            title="Candidate Scratchpad for test notes & outlines"
          >
            <FileEdit className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes</span>
            {scratchpadNotes.trim() && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            )}
          </button>
          </>
          )}

          {/* Real exam: the test software's Settings and Help */}
          {isRealExam && (
            <>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsExamSettingsOpen((o) => !o)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-[#e5e7eb] bg-[#f7f9fc] hover:bg-stone-100 text-stone-700 cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Settings
                </button>
                {isExamSettingsOpen && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-[#ffffff] border border-stone-300 rounded-lg shadow-xl p-3 z-50 text-sm text-stone-900 space-y-3">
                    <div>
                      <div className="text-xs font-bold text-stone-500 mb-1.5">Text size</div>
                      {([
                        ['standard', 'Standard'],
                        ['large', 'Large'],
                        ['xlarge', 'Extra large'],
                      ] as const).map(([id, label]) => (
                        <label key={id} className="flex items-center gap-2 py-1 cursor-pointer">
                          <input type="radio" name="exam-text-size" checked={examTextSize === id} onChange={() => setExamTextSize(id)} />
                          {label}
                        </label>
                      ))}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-500 mb-1.5">Colour contrast</div>
                      {([
                        ['standard', 'Black on white'],
                        ['wob', 'White on black'],
                        ['yob', 'Yellow on black'],
                      ] as const).map(([id, label]) => (
                        <label key={id} className="flex items-center gap-2 py-1 cursor-pointer">
                          <input type="radio" name="exam-contrast" checked={examContrast === id} onChange={() => setExamContrast(id)} />
                          {label}
                        </label>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsExamSettingsOpen(false)}
                      className="w-full py-1.5 rounded-md bg-[var(--reading-accent-deep)] text-white text-xs font-bold cursor-pointer"
                    >
                      OK
                    </button>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsExamHelpOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-[#e5e7eb] bg-[#f7f9fc] hover:bg-stone-100 text-stone-700 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Help
              </button>
            </>
          )}

          {/* Fullscreen Mode Toggle */}
          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="p-1.5 rounded-xl border border-[#e5e7eb] bg-[#f7f9fc] hover:bg-stone-100 text-[#6b6b6b] hover:text-[#3c3c3c] transition-colors cursor-pointer shadow-2xs"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Exam Mode'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          <ThemeToggle className="!w-8 !h-8" />
        </div>
      </header>

      {/* Real exam help: how the test software works */}
      {isExamHelpOpen && (
        <div className="fixed inset-0 z-[9998] bg-black/40 flex items-center justify-center p-4" onClick={() => setIsExamHelpOpen(false)}>
          <div className="bg-[#ffffff] rounded-lg shadow-2xl max-w-lg w-full p-6 text-sm text-stone-800 space-y-3" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-base font-bold text-stone-900">Help</h2>
            <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
              <li>Select text in the passage and a small toolbar appears: use the <strong>pen</strong> to highlight or the <strong>note</strong> icon to add a note. Click a highlight to change its colour or erase it.</li>
              <li>Click a question number at the bottom to go to that question. Use the arrows to move to the next or previous question.</li>
              <li>Tick <strong>Review</strong> on a question to mark it; marked questions show a dot in the navigation bar.</li>
              <li>Use <strong>Settings</strong> to change the text size and colour contrast.</li>
              <li>The clock shows the time left. You can hide it, and you will be alerted when 5 minutes remain. Answers are submitted automatically when time runs out.</li>
              <li>Practice mode (from the test list) adds learning tools: bold, dictionary, notebook and instant answer check.</li>
            </ul>
            <button
              type="button"
              onClick={() => setIsExamHelpOpen(false)}
              className="px-4 py-1.5 rounded-md bg-[var(--reading-accent-deep)] text-white text-xs font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <nav className="reading-pane-switch lg:hidden" aria-label="Reading workspace">
        <button type="button" aria-pressed={mobilePane === 'passage'} aria-controls="reading-passage-pane" onClick={() => setMobilePane('passage')}>
          Passage
        </button>
        <button type="button" aria-pressed={mobilePane === 'questions'} aria-controls="reading-questions-pane" onClick={() => setMobilePane('questions')}>
          {guidedItem ? <span lang="vi">Chữa câu {guidedItem.question.questionNumber}</span> : evaluationResult ? 'Results & questions' : `Questions · ${answeredCount}/${allQuestions.length}`}
        </button>
      </nav>

      {/* Exam notice: resumed attempt or automatic submission */}
      {examNotice && (
        <div className="bg-[var(--reading-accent-deep)] text-white px-4 sm:px-8 py-2 flex items-center justify-between gap-3 text-xs font-medium animate-in slide-in-from-top duration-200">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            {examNotice}
          </span>
          <button
            type="button"
            onClick={() => setExamNotice(null)}
            className="p-1 rounded hover:bg-white/10 cursor-pointer"
            aria-label="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 5-Minute Warning Toast Alert */}
      {showTimeWarning && (
        <div className="bg-amber-50 text-amber-950 border-b border-amber-200 px-4 sm:px-8 py-2 flex flex-wrap gap-x-3 gap-y-1 items-center justify-between z-40 text-xs font-medium">
          <span role="status" className="sr-only">Five minutes or less remaining.</span>
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-800 flex-shrink-0" />
            <span>
              <strong>Time remaining:</strong> {timerSeconds < 60 ? 'Under 1 minute' : `${Math.ceil(timerSeconds / 60)} min`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {flaggedCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  const firstFlag = allQuestions.find((question) => flaggedQuestions[question.id]);
                  if (firstFlag) focusQuestion(firstFlag.id);
                  setWarningDismissed(true);
                }}
                className="min-h-9 px-2 text-amber-950 rounded-lg text-xs font-semibold hover:bg-amber-100 cursor-pointer"
              >
                Review flags ({flaggedCount})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setWarningDismissed(true);
              }}
              className="min-h-9 min-w-9 grid place-items-center hover:bg-amber-100 rounded text-amber-950 cursor-pointer"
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
        className="reading-room-content flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden relative w-full"
        style={isRealExam ? { zoom: examTextSize === 'xlarge' ? 1.25 : examTextSize === 'large' ? 1.12 : 1 } : undefined}
      >
        {/* Left Pane: Reading Passage */}
        <div
          id="reading-passage-pane"
          data-active={mobilePane === 'passage'}
          className="reading-pane reading-passage-pane bg-white lg:border-r border-stone-200"
        >
          {/* Passage Fixed Sub-Header */}
          <div className="h-12 border-b border-stone-200 bg-[#ffffff] px-5 sm:px-8 flex items-center justify-between flex-shrink-0 z-10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--reading-accent)]" />
              <h2 className="font-sans text-sm font-semibold text-stone-800">
                Passage
              </h2>
              <span className="text-xs text-stone-400">{selectedPassage.wordCount} words</span>
            </div>

            {/* In-Passage Tools: Search & Clear Highlights */}
            <div className="flex items-center gap-2">
              {!isRealExam && (
              <button
                type="button"
                onClick={() => {
                  setIsPassageSearchOpen(!isPassageSearchOpen);
                  if (isPassageSearchOpen) setPassageSearchQuery('');
                }}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isPassageSearchOpen
                    ? 'bg-[#eff6ff] text-[var(--reading-accent-text)] border-[#2563eb]/40 font-bold'
                    : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                }`}
                title="Search keywords inside this passage"
              >
                <Search className="w-3.5 h-3.5 text-[var(--reading-accent-text)]" />
                <span>Find in Text</span>
              </button>
              )}

              {!isRealExam && (Object.keys(highlightRanges).length > 0 || Object.keys(boldRanges).length > 0) && (
                <button
                  type="button"
                  onClick={handleClearAllHighlights}
                  className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-md border border-rose-200 transition-colors cursor-pointer"
                  title="Remove all marker highlights"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Clear Highlights & Bold ({Object.values(highlightRanges).reduce((n, r) => n + r.length, 0) + Object.values(boldRanges).reduce((n, r) => n + r.length, 0)})</span>
                  <span className="sm:hidden">Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* Evidence Connection Highlight Indicator Banner */}
          {activeConnection && (
            <div className="bg-[#FFF1B8] border-b border-[#e0a100] px-5 sm:px-8 py-2 flex items-center justify-between text-xs text-[#3d2a00] animate-in fade-in duration-150 flex-shrink-0 shadow-2xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#e6a800] animate-ping flex-shrink-0" />
                <span className="font-semibold">
                  <strong>Evidence Connection:</strong> Question {activeConnection.questionNumber} evidence located in <strong>{activeConnection.evidenceParagraph}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveConnection(null);
                  setHighlightedPara(null);
                }}
                className="text-xs font-bold text-[#5c3d00] hover:text-[#3d2a00] bg-white/70 hover:bg-[#ffffff] px-2.5 py-0.5 rounded-lg border border-[#e0a100] transition-all cursor-pointer shadow-2xs"
              >
                Clear
              </button>
            </div>
          )}

          {/* Collapsible Search Input Box with Match Stepper */}
          {isPassageSearchOpen && (
            <div className="bg-[#eff6ff] border-b border-orange-200 px-5 sm:px-8 py-2.5 flex items-center justify-between gap-3 text-xs animate-in fade-in duration-150 flex-shrink-0">
              <div className="flex min-w-0 items-center gap-2 flex-1">
                <Search className="w-4 h-4 text-[var(--reading-accent-text)]" />
                <input
                  type="text"
                  autoFocus
                  value={passageSearchQuery}
                  onChange={(e) => {
                    setPassageSearchQuery(e.target.value);
                    setActiveSearchMatchIndex(0);
                  }}
                  aria-label="Find in passage"
                  placeholder="Find in passage"
                  className="min-w-0 flex-1 bg-[#ffffff] border border-orange-200 rounded-lg px-2.5 py-1 text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2563eb] font-sans"
                />
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums text-stone-600">
                {passageSearchQuery.trim() && (
                  <div className="flex items-center gap-1.5 bg-[#ffffff] rounded-lg border border-orange-200 px-2.5 py-0.5 text-[11px] font-bold text-[var(--reading-accent-text)] shadow-2xs">
                    <span>
                      {searchMatches.length > 0
                        ? `${activeSearchMatchIndex + 1} of ${searchMatches.length}`
                        : '0 matches'}
                    </span>
                    <div className="flex items-center ml-1 border-l border-stone-200 pl-1 gap-0.5">
                      <button
                        type="button"
                        disabled={searchMatches.length === 0}
                        onClick={handlePrevSearchMatch}
                        className="p-0.5 hover:bg-stone-100 rounded text-stone-600 disabled:opacity-30 cursor-pointer"
                        title="Previous match (▲)"
                      >
                        <ChevronUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={searchMatches.length === 0}
                        onClick={handleNextSearchMatch}
                        className="p-0.5 hover:bg-stone-100 rounded text-stone-600 disabled:opacity-30 cursor-pointer"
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
                  className="p-1 hover:bg-orange-200/60 rounded text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Scrollable Passage Body */}
          <div
            id="reading-passage-text"
            className={`flex-1 overflow-y-auto px-6 sm:px-10 py-6 space-y-1 text-[#3c3c3c] ${fontClass} select-text`}
          >
            {selectedPassage.paragraphs.map((para) => {
              const isTargeted = highlightedPara === `Paragraph ${para.label}`;
              const note = userNotes[para.label];
              const isNoteOpen = openNoteParagraph === para.label;
              const headingSlot = headingSlotByParagraph[para.label.toUpperCase()];
              const headingAnswer = headingSlot ? userAnswers[headingSlot.question.id] || '' : '';
              const headingDetailed = headingSlot && evaluationResult
                ? evaluationResult.detailedAnswers.find(
                    (d) => d.questionNumber === headingSlot.question.questionNumber
                  )
                : undefined;
              const headingIsCorrect = Boolean(headingDetailed?.isCorrect);
              const isHeadingDragOver = dragOverHeadingParagraph === para.label;

              return (
                <div
                  key={para.label}
                  id={`para-${para.label}`} tabIndex={-1}
                  className={`px-3 py-3 rounded-xl transition-all relative group ${
                    isTargeted
                      ? 'bg-[#fffaeb] border border-[#ecd28a] shadow-sm'
                      : 'hover:bg-stone-50/70 border border-transparent'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex flex-col items-center gap-1 flex-shrink-0">
                      <span className="w-6 text-[15px] font-bold text-[var(--reading-accent-text)] text-center leading-[1.8]">
                        {para.label}
                      </span>

                      {/* Note Toggle Button */}
                      <button
                        type="button"
                        onClick={() => setOpenNoteParagraph(isNoteOpen ? null : para.label)}
                        className={`p-1 rounded hover:bg-stone-200 text-stone-400 hover:text-stone-700 transition-colors ${
                          note ? 'text-amber-500 font-bold' : 'opacity-0 group-hover:opacity-100'
                        }`}
                        title={note ? 'View paragraph note' : 'Add marginal note to paragraph'}
                      >
                        <StickyNote className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="min-w-0 flex-1 space-y-2 break-words">
                      {headingSlot && (
                        <div className="space-y-1">
                          <div
                            data-heading-slot={para.label}
                            onDragOver={(e) => {
                              if (evaluationResult) return;
                              e.preventDefault();
                              e.dataTransfer.dropEffect = 'copy';
                              setDragOverHeadingParagraph(para.label);
                            }}
                            onDragLeave={(e) => {
                              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                                setDragOverHeadingParagraph((prev) => (prev === para.label ? null : prev));
                              }
                            }}
                            onDrop={(e) => {
                              e.preventDefault();
                              setDragOverHeadingParagraph(null);
                              if (evaluationResult) return;
                              const dropped = e.dataTransfer.getData('text/plain');
                              if (headingSlot.pool.some((opt) => opt.label === dropped)) {
                                handleSelectAnswer(headingSlot.question.id, dropped);
                              }
                            }}
                            className={`relative h-10 rounded-lg border flex items-center gap-2 px-2.5 transition-colors focus-within:ring-2 focus-within:ring-[#2563eb]/30 ${
                              evaluationResult
                                ? headingIsCorrect
                                  ? 'bg-emerald-50 border-emerald-300'
                                  : 'bg-rose-50 border-rose-300'
                                : isHeadingDragOver
                                ? 'border-[#2563eb] bg-[#ffffff] ring-2 ring-[#2563eb]/30'
                                : headingAnswer
                                ? 'border-[#bfdbfe] bg-[#f5f9ff]'
                                : 'border-dashed border-[#cfd4da] bg-[#ffffff]'
                            }`}
                          >
                            <span className="min-w-[22px] h-[22px] px-1 rounded-full bg-[#eff6ff] text-[var(--reading-accent-text)] text-[11px] font-semibold flex items-center justify-center flex-shrink-0">
                              {headingSlot.question.questionNumber}
                            </span>
                            <span
                              className={`min-w-0 flex-1 truncate text-[12px] pointer-events-none ${
                                headingAnswer
                                  ? evaluationResult
                                    ? headingIsCorrect
                                      ? 'text-emerald-900 font-medium'
                                      : 'text-rose-900'
                                    : 'text-[#3c3c3c] font-medium'
                                  : 'text-[#8a8a8a]'
                              }`}
                            >
                              {headingAnswer || 'Drop or select a heading'}
                            </span>
                            {headingAnswer && !evaluationResult && (
                              <button
                                type="button"
                                title="Clear heading"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectAnswer(headingSlot.question.id, '');
                                }}
                                className="relative z-10 p-0.5 rounded text-[#a6a6a6] hover:text-[var(--reading-accent-text)] hover:bg-[#eff6ff] cursor-pointer flex-shrink-0"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {evaluationResult && (
                              <span className="relative z-10 pointer-events-none flex-shrink-0">
                                {headingIsCorrect ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-rose-600" />
                                )}
                              </span>
                            )}
                            <select
                              disabled={Boolean(evaluationResult)}
                              value={headingAnswer}
                              onChange={(e) => handleSelectAnswer(headingSlot.question.id, e.target.value)}
                              aria-label={`Heading for paragraph ${para.label}`}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-default"
                            >
                              <option value="">Choose a heading…</option>
                              {headingSlot.pool.map((opt) => (
                                <option key={opt.key} value={opt.label}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          {evaluationResult && !headingIsCorrect && (
                            <p className="pl-1 text-[11px] text-rose-700">
                              Correct: <span className="font-semibold">{headingSlot.question.correctAnswer}</span>
                            </p>
                          )}
                        </div>
                      )}
                      <p className="text-[#3c3c3c]" data-para-text={para.label}>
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
                              className="text-stone-400 hover:text-stone-700"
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
                            className="w-full bg-[#ffffff] border border-amber-200 rounded p-1.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-400 resize-none font-sans"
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

        {/* Resizer Divider Bar (Desktop only, drag to resize) */}
        <div
          onMouseDown={() => setIsDraggingSplitter(true)}
          className="hidden lg:flex w-2.5 items-center justify-center cursor-col-resize hover:bg-[var(--reading-accent)]/20 active:bg-[var(--reading-accent)]/40 transition-colors z-20 flex-shrink-0 bg-[#f1f4f8] border-r border-l border-[#e5e7eb] group select-none"
          title="Drag to resize passage and questions"
        >
          <div className="flex flex-col gap-1 items-center">
            <div className="w-1 h-1 rounded-full bg-stone-400 group-hover:bg-[var(--reading-accent)] transition-colors" />
            <div className="w-1 h-1 rounded-full bg-stone-400 group-hover:bg-[var(--reading-accent)] transition-colors" />
            <div className="w-1 h-1 rounded-full bg-stone-400 group-hover:bg-[var(--reading-accent)] transition-colors" />
          </div>
        </div>

        {/* Right Pane: Questions Pane */}
        <div
          id="reading-questions-pane"
          data-active={mobilePane === 'questions'}
          className="reading-pane reading-questions-pane bg-white"
        >
          {/* Questions Fixed Sub-Header */}
          <div className="h-12 border-b border-[#e5e7eb] bg-[#ffffff] px-5 sm:px-8 flex items-center justify-between flex-shrink-0 z-10">
            <div className="flex items-center gap-2">
              <h2 className="font-sans text-sm font-semibold text-stone-800 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[var(--reading-accent-text)]" />
                <span>Questions</span>
              </h2>
              {flaggedCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-300 flex items-center gap-1">
                  <Flag className="w-2.5 h-2.5 fill-amber-500 text-amber-600" />
                  <span>{flaggedCount} Flagged</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold text-stone-600 tabular-nums">
                {answeredCount} / {allQuestions.length} answered
              </span>
            </div>
          </div>

          {/* Question Part Tabs (one page per question type) */}
          {!guidedItem && selectedPassage.questionGroups.length > 1 && !showAllGroups && (
            <div className="border-b border-[#e5e7eb] bg-[#ffffff] px-3 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto flex-shrink-0">
              {selectedPassage.questionGroups.map((group, groupIdx) => {
                const nums = group.questions.map((q) => q.questionNumber);
                const first = Math.min(...nums);
                const last = Math.max(...nums);
                const done = group.questions.filter((q) => userAnswers[q.id]?.trim()).length;
                const isCurrent = groupIdx === activeGroupIndex;
                const isComplete = done === group.questions.length;
                return (
                  <button
                    key={groupIdx}
                    type="button"
                    onClick={() => goToGroup(groupIdx)}
                    aria-pressed={isCurrent}
                    aria-label={`Questions ${first}${last !== first ? `–${last}` : ''}: ${QUESTION_TYPE_LABELS[group.type]}, ${done} of ${group.questions.length} answered`}
                    className={`flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[var(--reading-accent-deep)] text-white font-bold shadow-2xs'
                        : 'text-[#6b6b6b] font-semibold hover:bg-[#f1f4f8] hover:text-[#3c3c3c]'
                    }`}
                  >
                    <span>
                      Q{first}
                      {last !== first ? `–${last}` : ''}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${
                        isComplete
                          ? 'bg-emerald-500 text-white'
                          : isCurrent
                          ? 'bg-white/15 text-white'
                          : 'bg-[#f1f4f8] text-[#8a8a8a]'
                      }`}
                    >
                      {done}/{group.questions.length}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Scrollable Questions Body */}
          <div
            ref={questionsScrollRef}
            id="reading-questions-body"
            className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-6 select-text"
          >
            {guidedItem && guidedIndex !== null ? (
              <ReadingGuidedReview
                item={guidedItem}
                index={guidedIndex}
                total={guidedQueue.length}
                active={mobilePane === 'questions'}
                showAnswer={guidedAnswerRevealed}
                onReveal={() => setGuidedAnswerRevealed(true)}
                onNavigate={(direction) => openGuidedQuestion(guidedIndex + direction)}
                onEvidence={() => handleLocateInPassage(
                  guidedItem.result.evidenceParagraph,
                  guidedItem.result.evidenceSentence,
                  guidedItem.question.questionNumber
                )}
                onExit={exitGuidedReview}
              />
            ) : (
              <>
            {/* Evaluation Result Banner  */}
            {evaluationResult && (
              <div className="bg-[#ffffff] rounded-2xl border border-stone-200 p-6 shadow-sm animate-in zoom-in-95 duration-200 space-y-5">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
                  <div className="flex items-center gap-4 text-center sm:text-left">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 id="reading-result-title" tabIndex={-1} className="text-lg font-bold text-stone-900">
                          {evaluationResult.correctAnswers}/{evaluationResult.totalQuestions} correct · {evaluationResult.percentage}%
                        </h3>
                        <span role="status" className={`inline-flex items-center gap-1 text-[11px] font-semibold border px-2 py-0.5 rounded-full ${
                          historySaved === null ? 'text-stone-700 bg-stone-50 border-stone-200'
                            : historySaved ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                            : 'text-rose-800 bg-rose-50 border-rose-200'
                        }`}>
                          {historySaved && <Check className="w-3 h-3" aria-hidden="true" />}
                          {historySaved === null ? 'Saving result…' : historySaved ? 'Saved to history' : 'Could not save to history'}
                        </span>
                      </div>
                      {/* Pace & Time Metrics */}
                      {(() => {
                        const timeSpent = isTimed
                          ? Math.max(0, selectedPassage.recommendedTimeMinutes * 60 - timerSeconds)
                          : timerSeconds;
                        const avgSec = Math.round(timeSpent / evaluationResult.totalQuestions);
                        return (
                          <div className="flex items-center gap-3 text-xs text-stone-600 font-mono mt-1">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-stone-400" />
                              <span>Total: <strong>{formatTime(timeSpent)}</strong></span>
                            </span>
                            <span>•</span>
                            <span>Pace: <strong>{formatTime(avgSec)}/Q</strong></span>
                            <span className="hidden md:inline text-stone-400">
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
                      className={`study-button ${guidedItems.length ? 'study-button--quiet' : 'study-button--primary'}`}
                    >
                      Retake Test
                    </button>
                    <button
                      onClick={handleExitExam}
                      className="px-3 py-2 rounded-xl font-bold text-xs text-stone-700 bg-stone-100 hover:bg-stone-200 border border-stone-200 shadow-xs transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5 text-stone-500" />
                      <span>Test Bank</span>
                    </button>
                  </div>
                </div>

                {guidedItems.length > 0 && (
                  <div className="border-t border-stone-200 pt-4" lang="vi">
                    <button id="reading-guided-start" type="button" className="study-button study-button--primary" onClick={() => openGuidedQuestion(0)}>
                      {missedGuidedItems.length ? 'Chữa câu sai đầu tiên' : 'Xem cách giải từng câu'}
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                )}

                {evaluationResult.correctAnswers < evaluationResult.totalQuestions && (
                  <div className="flex flex-wrap items-center gap-3 border-t border-stone-200 pt-4">
                    <button
                      type="button"
                      className={`study-button ${guidedItems.length ? 'study-button--quiet' : 'study-button--primary'}`}
                      onClick={() => {
                        setReviewFilter('incorrect');
                        setReviewTypeFilter('all');
                        requestAnimationFrame(() => {
                          const review = document.getElementById('reading-answer-review');
                          review?.scrollIntoView({ block: 'start' });
                          review?.focus({ preventScroll: true });
                        });
                      }}
                    >
                      Review missed questions
                    </button>
                    {historySaved && (
                      <button type="button" className="study-button study-button--quiet" onClick={onNavigateMistakes}>
                        Open mistake notebook
                      </button>
                    )}
                  </div>
                )}

                {/* Accuracy by question type */}
                {typeDiagnostics.length > 0 && (
                  <div className="space-y-2.5 pt-3 border-t border-stone-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5 text-[var(--reading-accent-text)]" />
                        <span>Accuracy by question type</span>
                      </span>
                      <span className="text-[11px] text-stone-500 font-medium">Select a type to filter</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-2.5">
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
                          <button
                            type="button"
                            key={diag.type}
                            aria-pressed={isSelected}
                            onClick={() => setReviewTypeFilter(isSelected ? 'all' : diag.type)}
                            className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#e9f2ec] border-[#285c43] shadow-xs'
                                : 'bg-stone-50 hover:bg-stone-100/80 border-stone-200'
                            }`}
                          >
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold mb-1.5">
                              <span className="text-stone-800">{diag.typeName}</span>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${badgeColor}`}>
                                {diag.correct}/{diag.total} ({diag.percentage}%)
                              </span>
                            </div>
                            <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${barColor}`}
                                style={{ width: `${diag.percentage}%` }}
                              />
                            </div>
                            <div className="text-[10px] text-stone-500 font-mono mt-1 flex items-center justify-between">
                              <span>Q: {diag.questionNumbers.join(', ')}</span>
                              {isSelected && <span className="font-bold text-[var(--reading-accent-text)]">Filtering</span>}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Actionable Strategy Advice */}
                {(() => {
                  const weakTypes = typeDiagnostics.filter((d) => d.percentage < 80);
                  if (weakTypes.length === 0) {
                    return (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-950 font-sans flex items-start gap-2.5">
                        <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong>Exceptional Diagnostic Consistency:</strong> High mastery across all tested question types. Maintain your scanning habits and paraphrase identification for official test day.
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
                        <strong>Priority Strategy ({lowest.typeName}):</strong> {tip}
                      </div>
                    </div>
                  );
                })()}

                {/* Review Filter Pills */}
                <div id="reading-answer-review" tabIndex={-1} className="flex items-center gap-2 pt-3 border-t border-stone-100 overflow-x-auto pb-1">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1 mr-1 flex-shrink-0">
                    <ListFilter className="w-3.5 h-3.5 text-stone-400" />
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
                        ? 'bg-[var(--reading-accent)] text-white shadow-xs font-bold'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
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
                      className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#eff6ff] text-[var(--reading-accent-text)] border border-[#2563eb]/30 flex items-center gap-1 flex-shrink-0"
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
              if (!showAllGroups && groupIdx !== activeGroupIndex) return null;
              const isMatchingHeadings = group.type === 'matching_headings';
              const isMatchingFeatures = group.type === 'matching_features';
              const isFillInBlank = group.type === 'fill_in_blank';
              const groupStrategy = READING_STRATEGIES.find((s) => s.type === group.type);
              const guideKey = `${selectedPassage.id}-${groupIdx}`;
              const isGuideOpen = Boolean(openGuides[guideKey]);
              const guideButton = !isRealExam && groupStrategy ? (
                <button
                  type="button"
                  onClick={() => setOpenGuides((prev) => ({ ...prev, [guideKey]: !prev[guideKey] }))}
                  aria-expanded={isGuideOpen}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--reading-accent-text)] hover:underline cursor-pointer flex-shrink-0"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  How to answer
                </button>
              ) : null;

              return (
                <div key={groupIdx} className="space-y-4">
                  {/* Group Instruction Header */}
                  <div className="space-y-2">
                    {group.groupTitle && (
                      <h4 className="flex items-center gap-2.5 text-[15px] font-semibold text-[#3c3c3c]">
                        {(() => {
                          const nums = group.questions.map((q) => q.questionNumber);
                          const first = Math.min(...nums);
                          const last = Math.max(...nums);
                          return (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#eff6ff] text-[var(--reading-accent-text)] text-[12px] font-bold whitespace-nowrap">
                              Question {first === last ? first : `${first} – ${last}`}
                            </span>
                          );
                        })()}
                        <span>{group.groupTitle.replace(/^Questions?\s*[\d\s–-]+:\s*/i, '')}</span>
                        {guideButton && <span className="ml-auto">{guideButton}</span>}
                      </h4>
                    )}
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[14px] text-[#6b6b6b] leading-relaxed">
                        {group.instructions}
                      </p>
                      {!group.groupTitle && guideButton}
                    </div>
                    {/* Official IELTS NB Note */}
                    {(group.note || group.type === 'matching_information') && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                        <span className="font-bold text-amber-800 font-mono">NB</span>
                        <span className="font-medium">{group.note || 'You may use any letter more than once.'}</span>
                      </div>
                    )}
                    {!isRealExam && isGuideOpen && groupStrategy && (
                      <div className="rounded-xl border border-[#e5e7eb] bg-[#fafbfc] p-4 text-[13px] space-y-3">
                        <p className="text-[#4b4b4b] leading-relaxed">{groupStrategy.summary}</p>
                        <ol className="space-y-2">
                          {groupStrategy.steps.map((step, stepIdx) => (
                            <li key={stepIdx} className="flex gap-2">
                              <span className="w-5 h-5 rounded-full bg-[var(--reading-accent-deep)] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                                {stepIdx + 1}
                              </span>
                              <span className="text-[#4b4b4b] leading-relaxed">{step}</span>
                            </li>
                          ))}
                        </ol>
                        {groupStrategy.checklist && groupStrategy.checklist.length > 0 && (
                          <div>
                            <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#8a8a8a]">Compare these</h5>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {groupStrategy.checklist.map((item) => (
                                <span key={item} className="px-2 py-0.5 rounded-full bg-[#eff6ff] border border-[#bfdbfe] text-[11px] font-semibold text-[var(--reading-accent-text)]">
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        <ul className="space-y-1.5">
                          {groupStrategy.traps.map((trap, trapIdx) => (
                            <li key={trapIdx} className="flex gap-2 text-[#4b4b4b] leading-relaxed">
                              <AlertTriangle className="w-3.5 h-3.5 text-[var(--reading-accent-text)] flex-shrink-0 mt-0.5" />
                              <span>{trap}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex gap-2 rounded-lg bg-[#fff7e6] border border-[#ffe9a8] px-3 py-2">
                          <Lightbulb className="w-4 h-4 text-[#e6a800] flex-shrink-0 mt-0.5" />
                          <p className="text-[#7a5c00] leading-relaxed">{groupStrategy.timeTip}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Options Pool Legend for Matching Headings / Matching Features */}
                  {group.optionsPool && (
                    <div className="bg-[#f5f7fa] rounded-2xl p-4">
                      <div className="mb-3 text-[13px] font-semibold text-[#3c3c3c] flex items-center justify-between">
                        <span>{isMatchingHeadings ? 'List of headings' : 'List of options'}</span>
                        <span className="text-[11px] font-normal text-[#8a8a8a]">Used ones are crossed out</span>
                      </div>
                      <div className="flex flex-col items-start gap-2 text-[13.5px]">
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
                              draggable={isMatchingHeadings && !evaluationResult}
                              onDragStart={(e) => {
                                if (!isMatchingHeadings || evaluationResult) return;
                                e.dataTransfer.setData('text/plain', opt.label);
                                e.dataTransfer.effectAllowed = 'copy';
                              }}
                              className={`max-w-full pl-1.5 pr-3.5 py-1.5 rounded-full border flex items-center gap-2.5 transition-colors ${
                                isAssigned
                                  ? 'border-[#e5e7eb] bg-transparent text-[#a6a6a6]'
                                  : 'border-dashed border-[#cfd4da] bg-[#ffffff] text-[#3c3c3c]'
                              } ${isMatchingHeadings && !evaluationResult ? 'cursor-grab active:cursor-grabbing' : ''}`}
                            >
                              {opt.key.length <= 5 ? (
                                <span className={`min-w-[26px] h-[22px] px-1.5 rounded-full font-semibold text-[11px] flex items-center justify-center flex-shrink-0 ${
                                  isAssigned ? 'bg-[#efe9e1] text-[#a6a6a6]' : 'bg-[#eff6ff] text-[var(--reading-accent-text)]'
                                }`}>
                                  {opt.key}
                                </span>
                              ) : (
                                <span className="w-1" />
                              )}
                              <span className={`min-w-0 leading-snug ${isAssigned ? 'line-through' : ''}`}>{opt.label.replace(/^[ivxlA-Z]+\.\s*/, '')}</span>
                              {isAssigned && matchingQ && (
                                <span className="text-[11px] font-medium text-[#8a8a8a] flex-shrink-0 whitespace-nowrap">
                                  · {matchingQ.prompt.length <= 14 ? matchingQ.prompt : `Q${matchingQ.questionNumber}`}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* SUMMARY COMPLETION INLINE PARAGRAPH  */}
                  {isFillInBlank && group.summaryTemplate ? (
                    <div className="bg-[#ffffff] border border-stone-200 rounded-2xl p-5 shadow-xs space-y-4">
                      {group.summaryHeading && (
                        <h5 className="font-bold text-sm text-stone-900 border-b border-stone-200 pb-2">
                          {group.summaryHeading}
                        </h5>
                      )}

                      <div className="text-xs sm:text-sm text-stone-800 leading-loose font-sans">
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
                            <span key={cIdx} id={evaluationResult ? undefined : `q-${q.id}`} className="inline-flex items-center gap-1.5 mx-1.5 align-middle">
                              <span className="min-w-[22px] h-[22px] px-1 rounded-full bg-[#eff6ff] text-[var(--reading-accent-text)] font-semibold text-[11px] flex items-center justify-center flex-shrink-0">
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
                                    : 'bg-[#ffffff] border-stone-300 focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb] text-stone-900 shadow-xs'
                                }`}
                              />
                              {/* Flag button for blank */}
                              {!evaluationResult && (
                                <button
                                  type="button"
                                  onClick={() => handleToggleFlag(q.id)}
                                  className={`p-1 rounded hover:bg-stone-200 transition-colors cursor-pointer ${
                                    isFlagged ? 'text-amber-500' : 'text-stone-300 hover:text-stone-500'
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

                      {/* Instant Feedback Check Button for Summary Completion */}
                      {!evaluationResult && !isTimed && instantCheckEnabled && (
                        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
                          <span className="text-[11px] text-stone-500 flex items-center gap-1">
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
                              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[var(--reading-accent)] hover:bg-[var(--reading-accent-deep)] text-white rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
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
                                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 hover:bg-stone-100 border border-stone-200 cursor-pointer"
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
                          <div className="space-y-3 pt-3 border-t border-stone-200">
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
                                        <span className="font-bold text-stone-900">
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
                                          className="flex items-center gap-1 text-[var(--reading-accent-text)] hover:text-[var(--reading-accent-text)] font-bold underline cursor-pointer"
                                        >
                                          <Sparkles className="w-3 h-3 text-[#e6a800]" />
                                          <span>Locate Evidence ({q.evidenceParagraph})</span>
                                        </button>
                                      )}
                                    </div>
                                    <p className="text-stone-700 leading-relaxed font-sans">
                                      {q.explanation}
                                    </p>
                                    {renderLinearThinkingCard(q.linearThinking)}
                                  </div>
                                );
                              })}
                          </div>
                        )}

                      {/* Review Explanations for Summary Blanks */}
                      {evaluationResult && (
                        <div className="space-y-3 pt-3 border-t border-stone-200">
                          {group.questions.map((q) => {
                            const detailed = evaluationResult.detailedAnswers.find(
                              (d) => d.questionNumber === q.questionNumber
                            );
                            if (!detailed || !matchesReviewFilters(q, group.type)) return null;

                            return (
                              <div
                                key={q.id}
                                id={`q-${q.id}`}
                                className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                                  detailed.isCorrect
                                    ? 'bg-emerald-50/50 border-emerald-200'
                                    : 'bg-rose-50/50 border-rose-200'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-stone-900">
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
                                      className="flex items-center gap-1 text-[var(--reading-accent-text)] hover:text-[var(--reading-accent-text)] font-bold underline cursor-pointer"
                                    >
                                      <Search className="w-3 h-3" />
                                      <span>Locate ({detailed.evidenceParagraph})</span>
                                    </button>
                                  )}
                                </div>
                                <p className="text-stone-700 leading-relaxed font-sans">
                                  {detailed.explanation}
                                </p>
                                {renderLinearThinkingCard(detailed.linearThinking)}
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

                      if (!matchesReviewFilters(q, group.type)) return null;

                      return (
                        <div
                          key={q.id}
                          id={`q-${q.id}`}
                          onClick={() => setActiveQuestionId(q.id)}
                          className={`px-5 py-4 rounded-2xl border transition-colors ${
                            detailed
                              ? detailed.isCorrect
                                ? 'bg-emerald-50/60 border-emerald-200'
                                : 'bg-rose-50/60 border-rose-200'
                              : isInstantMode && isInstantChecked
                              ? isInstantCorrect
                                ? 'bg-emerald-50/60 border-emerald-200'
                                : 'bg-rose-50/60 border-rose-200'
                              : isActive
                              ? 'bg-[#ffffff] border-[#bfdbfe]'
                              : 'bg-[#ffffff] border-[#efe8df] hover:border-[#e2d9cd]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 min-w-0">
                              <span
                                className={`min-w-[28px] h-7 px-1.5 rounded-full font-semibold text-[13px] flex items-center justify-center flex-shrink-0 transition-colors ${
                                  userAnswer ? 'bg-[var(--reading-accent)] text-white' : 'bg-[#f1f4f8] text-[#6b6b6b]'
                                }`}
                              >
                                {q.questionNumber}
                              </span>
                              <p
                                className="text-[15px] font-medium text-[#3c3c3c] leading-relaxed pt-0.5 select-text"
                                data-question-prompt={q.id}
                              >{renderQuestionPrompt(q.prompt, q.id)}</p>
                            </div>

                            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                              {/* In-Exam Review / Flag Button */}
                              {!evaluationResult && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleFlag(q.id);
                                  }}
                                  className={`flex items-center gap-1.5 h-7 px-2.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                                    isFlagged
                                      ? 'bg-amber-100 text-amber-800'
                                      : 'text-[#a6a6a6] hover:text-[#6b6b6b] hover:bg-[#f1f4f8]'
                                  }`}
                                  title="Flag this question to review later"
                                >
                                  <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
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
                            <div className="mt-3 sm:pl-10">
                              <div className="relative">
                                <select
                                  disabled={Boolean(evaluationResult)}
                                  value={userAnswer || ''}
                                  onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                                  onDragOver={(e) => {
                                    if (!evaluationResult) e.preventDefault();
                                  }}
                                  onDrop={(e) => {
                                    if (evaluationResult) return;
                                    e.preventDefault();
                                    const dropped = e.dataTransfer.getData('text/plain');
                                    if (group.optionsPool?.some((opt) => opt.label === dropped)) {
                                      handleSelectAnswer(q.id, dropped);
                                    }
                                  }}
                                  className={`w-full appearance-none pl-3.5 pr-10 h-10 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#60a5fa] cursor-pointer ${
                                    detailed
                                      ? detailed.isCorrect
                                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-medium'
                                        : 'bg-rose-50 border-rose-300 text-rose-900'
                                      : userAnswer
                                      ? 'bg-[#f5f9ff] border-[#bfdbfe] text-[#3c3c3c] font-medium'
                                      : 'bg-[#ffffff] border-dashed border-[#cfd4da] text-[#8a8a8a] hover:border-[#c2c7ce]'
                                  }`}
                                >
                                  <option value="">Choose a heading…</option>
                                  {group.optionsPool.map((opt) => (
                                    <option key={opt.key} value={opt.label}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                                <ChevronDown className="w-4 h-4 text-[#a6a6a6] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                              </div>
                            </div>
                          )}

                          {/* MATCHING FEATURES / STUDIES PILL BUTTONS */}
                          {isMatchingFeatures && group.optionsPool && (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3.5 sm:pl-10">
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
                                    data-option={opt.key}
                                    onClick={() => handleSelectAnswer(q.id, opt.key)}
                                    className={`h-10 px-3 rounded-lg text-[13px] font-semibold tracking-wide transition-colors border text-center cursor-pointer ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-50 border-rose-400 text-rose-800'
                                          : 'bg-[#eff6ff] border-[#60a5fa] text-[var(--reading-accent-text)]'
                                        : 'bg-[#ffffff] border-[#e5e7eb] hover:border-[#c2c7ce] hover:bg-[#fafbfc] text-[#4b4b4b]'
                                    }`}
                                  >
                                    {opt.label.length <= 40 ? opt.label : opt.key}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* TRUE / FALSE / NOT GIVEN */}
                          {(q.type === 'true_false_not_given' || q.type === 'yes_no_not_given') && (
                            <div className="grid grid-cols-3 gap-2 mt-3.5 sm:pl-10">
                              {(q.type === 'yes_no_not_given' ? ['YES', 'NO', 'NOT GIVEN'] : ['TRUE', 'FALSE', 'NOT GIVEN']).map((opt) => {
                                const isChosen = userAnswer === opt;
                                const isTheRightAnswer = evaluationResult && q.correctAnswer === opt;

                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    disabled={Boolean(evaluationResult)}
                                    onClick={() => handleSelectAnswer(q.id, opt)}
                                    className={`h-10 px-3 rounded-lg text-[13px] font-semibold tracking-wide transition-colors border cursor-pointer ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-50 border-rose-400 text-rose-800'
                                          : 'bg-[#eff6ff] border-[#60a5fa] text-[var(--reading-accent-text)]'
                                        : 'bg-[#ffffff] border-[#e5e7eb] hover:border-[#c2c7ce] hover:bg-[#fafbfc] text-[#4b4b4b]'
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
                            <div className="space-y-2 mt-3.5 sm:pl-10">
                              {q.options.map((opt) => {
                                const letter = opt.substring(0, 1).toUpperCase();
                                const isChosen = userAnswer === letter;
                                const isTheRightAnswer = evaluationResult && q.correctAnswer === letter;

                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    disabled={Boolean(evaluationResult)}
                                    aria-pressed={isChosen}
                                    onClick={() => !evaluationResult && handleSelectAnswer(q.id, letter)}
                                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-[14px] leading-relaxed cursor-pointer transition-colors flex items-start gap-3 ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-50 border-rose-400 text-rose-900'
                                          : 'bg-[#f5f9ff] border-[#60a5fa] text-[#3c3c3c]'
                                        : 'bg-[#ffffff] border-[#e5e7eb] hover:border-[#c2c7ce] hover:bg-[#fafbfc] text-[#4b4b4b]'
                                    }`}
                                  >
                                    <span className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-[12px] font-semibold ${isChosen ? 'bg-[var(--reading-accent)] text-white' : 'bg-[#f1f4f8] text-[#6b6b6b]'}`}>{letter}</span>
                                    <span className="pt-px">{opt.substring(2).trim()}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* MATCHING INFORMATION (WHICH PARAGRAPH CONTAINS THE STATEMENT) */}
                          {q.type === 'matching_information' && (
                            <div className="mt-3.5 space-y-2 sm:pl-10">
                              <div className="flex items-center justify-between text-[11px] font-semibold text-[#6b6b6b]">
                                <span>Select Matching Paragraph:</span>
                                {userAnswer && (
                                  <span className="text-xs font-bold text-[var(--reading-accent-text)] bg-[#eff6ff] px-2 py-0.5 rounded-md border border-[#2563eb]/20">
                                    Selected: Paragraph {userAnswer}
                                  </span>
                                )}
                              </div>
                              <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5">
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
                                      className={`h-9 rounded-lg text-[13px] font-semibold transition-colors border flex items-center justify-center cursor-pointer ${
                                        isTheRightAnswer
                                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                                          : isChosen
                                          ? evaluationResult && !detailed?.isCorrect
                                            ? 'bg-rose-50 border-rose-400 text-rose-800'
                                            : 'bg-[#eff6ff] border-[#60a5fa] text-[var(--reading-accent-text)]'
                                          : 'bg-[#ffffff] border-[#e5e7eb] text-[#4b4b4b] hover:border-[#c2c7ce] hover:bg-[#fafbfc]'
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
                            <div className="space-y-2 mt-3.5 sm:pl-10">
                              <div className="flex items-center justify-between text-[11px] font-semibold text-stone-500 mb-1">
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
                                        : 'bg-stone-100 text-stone-600'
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
                                  <button
                                    key={opt}
                                    type="button"
                                    disabled={Boolean(evaluationResult)}
                                    aria-pressed={isChosen}
                                    onClick={() => handleToggleMultiOption(q.id, letter)}
                                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-[14px] leading-relaxed cursor-pointer transition-colors flex items-start gap-3 ${
                                      isTheRightAnswer
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                        : isChosen
                                        ? evaluationResult && !detailed?.isCorrect
                                          ? 'bg-rose-50 border-rose-400 text-rose-900'
                                          : 'bg-[#f5f9ff] border-[#60a5fa] text-[#3c3c3c]'
                                        : 'bg-[#ffffff] border-[#e5e7eb] hover:border-[#c2c7ce] hover:bg-[#fafbfc] text-[#4b4b4b]'
                                    }`}
                                  >
                                    <div className={`w-4 h-4 rounded mt-0.5 border flex items-center justify-center flex-shrink-0 text-[10px] font-mono ${
                                      isChosen
                                        ? 'bg-[var(--reading-accent)] text-white border-[#2563eb] font-bold'
                                        : 'border-stone-400 bg-[#ffffff]'
                                    }`}>
                                      {isChosen && '✓'}
                                    </div>
                                    <span className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-[12px] font-semibold ${isChosen ? 'bg-[var(--reading-accent)] text-white' : 'bg-[#f1f4f8] text-[#6b6b6b]'}`}>{letter}</span>
                                    <span className="pt-px">{opt.substring(2).trim()}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* Instant Feedback Check Button (When unanswered or ready to check) */}
                          {isInstantMode && !isInstantChecked && Boolean(userAnswer?.trim()) && (
                            <div className="mt-3.5 pt-3 border-t border-stone-100 flex items-center justify-between">
                              <span className="text-[11px] text-stone-500 flex items-center gap-1">
                                <Zap className="w-3.5 h-3.5 text-amber-500" />
                                <span>Answer chosen. Verify immediately?</span>
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCheckInstantAnswer(q.id);
                                }}
                                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[var(--reading-accent)] hover:bg-[var(--reading-accent-deep)] text-white rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Check Answer</span>
                              </button>
                            </div>
                          )}

                          {/* INSTANT FEEDBACK CARD (UNTIMED PRACTICE) */}
                          {isInstantMode && isInstantChecked && (
                            <div className="mt-3.5 pt-3.5 border-t border-stone-200/90 space-y-2.5 text-xs animate-in fade-in duration-150">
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
                                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors cursor-pointer"
                                  title="Re-attempt question"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  <span>Try Again</span>
                                </button>
                              </div>

                              {/* Locate in Passage Button with Evidence Connection Highlight */}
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
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#3d2a00] bg-[#FFF1B8] hover:bg-[#fbe38a] border border-[#e0a100] transition-all cursor-pointer shadow-2xs"
                                  title="Highlight evidence connection in passage"
                                >
                                  <Sparkles className="w-3.5 h-3.5 text-[#e6a800]" />
                                  <span>Find evidence ({q.evidenceParagraph})</span>
                                </button>
                              )}

                              {q.evidenceSentence && (
                                <blockquote className="italic text-stone-700 bg-[#ffffff] p-3 rounded-xl border-l-4 border-[#2563eb] text-[11px] font-sans shadow-xs">
                                  "{q.evidenceSentence}"
                                </blockquote>
                              )}

                              {renderLinearThinkingCard(q.linearThinking)}

                              <div className="p-3 rounded-xl bg-[#ffffff] border border-stone-200 text-stone-700 leading-relaxed font-sans">
                                <span className="font-bold text-stone-900 block mb-0.5">Examiner Rationale:</span>
                                {q.explanation}
                              </div>
                            </div>
                          )}

                          {/* ANSWER BREAKDOWN & EVIDENCE CARD (POST-SUBMISSION) */}
                          {detailed && (
                            <div className="mt-3.5 pt-3.5 border-t border-stone-200/90 space-y-2.5 text-xs">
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
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#3d2a00] bg-[#FFF1B8] hover:bg-[#fbe38a] border border-[#e0a100] transition-all cursor-pointer shadow-2xs"
                                  title="Jump directly to this paragraph in the passage and view connection"
                                >
                                  <Sparkles className="w-3.5 h-3.5 text-[#e6a800]" />
                                  <span>Find evidence ({detailed.evidenceParagraph})</span>
                                </button>
                              )}

                              {/* Exact Quoted Sentence */}
                              {detailed.evidenceSentence && (
                                <blockquote className="italic text-stone-700 bg-[#ffffff] p-3 rounded-xl border-l-4 border-[#2563eb] text-[11px] font-sans shadow-xs">
                                  "{detailed.evidenceSentence}"
                                </blockquote>
                              )}

                              {/* Answer Breakdown Card (DOL LinearThinking) */}
                              {renderLinearThinkingCard(detailed.linearThinking)}

                              {/* Examiner Explanation Summary */}
                              <div className="p-3 rounded-xl bg-[#ffffff] border border-stone-200 text-stone-700 leading-relaxed font-sans">
                                <span className="font-bold text-stone-900 block mb-0.5">Examiner Rationale:</span>
                                {detailed.explanation}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}

                  {/* Part navigation footer */}
                  {!showAllGroups && selectedPassage.questionGroups.length > 1 && (
                    <div className="flex items-center justify-between gap-3 pt-2">
                      {groupIdx > 0 ? (
                        <button
                          type="button"
                          onClick={() => goToGroup(groupIdx - 1)}
                          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-xs font-semibold text-[#6b6b6b] hover:text-[#3c3c3c] hover:bg-[#f1f4f8] cursor-pointer transition-colors"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                          Previous part
                        </button>
                      ) : (
                        <span />
                      )}
                      {groupIdx < selectedPassage.questionGroups.length - 1 && (() => {
                        const nextGroup = selectedPassage.questionGroups[groupIdx + 1];
                        const nextNums = nextGroup.questions.map((q) => q.questionNumber);
                        return (
                          <button
                            type="button"
                            onClick={() => goToGroup(groupIdx + 1)}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--reading-accent-deep)] text-white text-xs font-bold hover:bg-[var(--reading-accent-deep)] shadow-xs cursor-pointer transition-colors active:scale-[0.98]"
                          >
                            <span>
                              Next: Questions {Math.min(...nextNums)}–{Math.max(...nextNums)}
                            </span>
                            <span className="hidden sm:inline font-medium text-white/70">
                              {QUESTION_TYPE_LABELS[nextGroup.type]}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        );
                      })()}
                    </div>
                  )}
                </div>
              );
            })}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar  */}
      {!guidedItem && <footer className="reading-room-footer h-16 flex-shrink-0 bg-[#ffffff] border-t border-[#e5e7eb] px-4 sm:px-6 flex items-center justify-between z-30 shadow-[0_-4px_8px_rgba(0,0,0,0.04)]">
        {/* Left: Test Status & Answered Progress */}
        <div className="flex items-center gap-3.5">
          <div className="hidden sm:block">
            <p className="text-xs font-bold text-[#4b4b4b] leading-tight">
              {evaluationResult ? 'Review Mode' : isTimed ? 'Timed Exam' : 'Practice Test'}
            </p>
            <p className="text-[11px] text-[#6b6b6b] font-medium leading-tight mt-0.5">
              Answered {answeredCount} / {allQuestions.length}
            </p>
          </div>

          {/* Palette Filter Pills */}
          {!evaluationResult && (
            <div className="hidden md:flex items-center bg-[#f7f9fc] rounded-lg p-0.5 border border-[#e5e7eb] text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setPaletteFilter('all')}
                className={`px-2.5 py-0.5 rounded transition-all cursor-pointer ${
                  paletteFilter === 'all' ? 'bg-[#ffffff] text-[var(--reading-accent-text)] font-bold shadow-2xs border border-[#e5e7eb]' : 'text-[#6b6b6b] hover:text-[#3c3c3c]'
                }`}
              >
                All ({allQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => setPaletteFilter('unanswered')}
                className={`px-2.5 py-0.5 rounded transition-all cursor-pointer ${
                  paletteFilter === 'unanswered' ? 'bg-[#ffffff] text-[var(--reading-accent-text)] font-bold shadow-2xs border border-[#e5e7eb]' : 'text-[#6b6b6b] hover:text-[#3c3c3c]'
                }`}
              >
                Unanswered ({unansweredCount})
              </button>
              {flaggedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setPaletteFilter('flagged')}
                  className={`px-2.5 py-0.5 rounded transition-all flex items-center gap-1 cursor-pointer ${
                    paletteFilter === 'flagged' ? 'bg-[#ffffff] text-amber-900 font-bold shadow-2xs border border-[#e5e7eb]' : 'text-amber-700 hover:text-amber-900'
                  }`}
                >
                  <Flag className="w-2.5 h-2.5 fill-amber-500" />
                  <span>Flagged ({flaggedCount})</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Center: Question Number Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-[50vw] sm:max-w-[45vw] py-1 px-1">
          {allQuestions.map((q) => {
            const isAnswered = Boolean(userAnswers[q.id]?.trim());
            const isFlagged = Boolean(flaggedQuestions[q.id]);
            const detailed = evaluationResult?.detailedAnswers.find(
              (d) => d.questionNumber === q.questionNumber
            );
            const isActive = activeQuestionId === q.id;
            const isInstantChecked = Boolean(checkedQuestions[q.id]);
            const isInstantCorrect = isInstantChecked && checkIsQuestionCorrect(q, userAnswers[q.id]);

            if (!matchesReviewFilters(q, selectedPassage.questionGroups.find((group) => group.questions.includes(q))?.type)) return null;
            if (!evaluationResult && paletteFilter === 'unanswered' && isAnswered) return null;
            if (!evaluationResult && paletteFilter === 'flagged' && !isFlagged) return null;

            return (
              <button
                key={q.id}
                onClick={() => focusQuestion(q.id)}
                className={`w-10 h-10 rounded-lg text-sm font-semibold tabular-nums transition-colors flex items-center justify-center relative flex-shrink-0 cursor-pointer ${
                  isActive ? 'ring-2 ring-offset-2 ring-[var(--reading-accent)]' : ''
                } ${
                  detailed
                    ? !isAnswered
                      ? 'bg-stone-100 border border-stone-200 text-stone-600'
                      : detailed.isCorrect
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'reading-palette-incorrect'
                    : isInstantChecked
                    ? isInstantCorrect
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-rose-600 text-white shadow-xs'
                    : isAnswered
                    ? 'bg-[var(--reading-accent-deep)] border border-[#cfd4da] text-white'
                    : 'bg-[#ffffff] border border-[#e5e7eb] text-[#6b6b6b] hover:border-stone-400 hover:bg-stone-50'
                }`}
                aria-label={`Question ${q.questionNumber}${detailed ? (!isAnswered ? ', unanswered' : detailed.isCorrect ? ', correct' : ', incorrect') : ''}${isFlagged ? ', flagged' : ''}`}
              >
                {q.questionNumber}
                {isFlagged && !evaluationResult && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full ring-1 ring-white" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Prev / Next Navigation & Submit Button */}
        <div className="flex items-center gap-2">
          {!evaluationResult && !isRealExam && (
            <span
              className="hidden xl:inline text-[11px] text-[#8a8a8a] mr-1"
              title="Alt+← / Alt+→: previous / next question · 1–9: choose an option · Alt+F: flag"
            >
              <kbd className="px-1 py-0.5 rounded border border-[#e5e7eb] font-sans">Alt</kbd>+
              <kbd className="px-1 py-0.5 rounded border border-[#e5e7eb] font-sans">←/→</kbd> move ·{' '}
              <kbd className="px-1 py-0.5 rounded border border-[#e5e7eb] font-sans">1–9</kbd> answer
            </span>
          )}
          <button
            type="button"
            onClick={handleNavigatePrev}
            aria-label="Previous question"
            disabled={navigationIndex <= 0}
            className="flex items-center gap-1 px-3 py-2 rounded-xl border border-[#e5e7eb] text-xs font-semibold text-[#6b6b6b] hover:text-[#3c3c3c] hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-95 shadow-2xs"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <button
            type="button"
            onClick={handleNavigateNext}
            aria-label="Next question"
            disabled={navigationIndex >= navigableQuestions.length - 1}
            className="flex items-center gap-1 px-3 py-2 rounded-xl border border-[#e5e7eb] text-xs font-semibold text-[#6b6b6b] hover:text-[#3c3c3c] hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-95 shadow-2xs"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          {!evaluationResult && (
            <button
              type="button"
              onClick={() => {
                if (unansweredCount > 0) {
                  setIsSubmitModalOpen(true);
                } else {
                  handleConfirmSubmit();
                }
              }}
              disabled={answeredCount === 0}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[var(--reading-accent)] hover:bg-[var(--reading-accent-deep)] transition-all shadow-xs cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span>Submit Test</span>
            </button>
          )}
        </div>
      </footer>}

      {/* Submit Confirmation Modal */}
      {isSubmitModalOpen && (
        <dialog
          ref={submitDialogRef}
          aria-labelledby="reading-submit-title"
          onClose={() => setIsSubmitModalOpen(false)}
          className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-transparent backdrop:bg-stone-900/60"
        >
          <div className="bg-[#ffffff] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 id="reading-submit-title" className="font-bold text-base text-stone-900">
                  Ready to Submit Your Test?
                </h3>
                <p className="text-xs text-stone-500">
                  {selectedPassage.title}
                </p>
              </div>
            </div>

            {/* Test Summary Stats */}
            <div className="bg-stone-50 rounded-xl p-3.5 space-y-2 border border-stone-200 text-xs font-sans">
              <div className="flex items-center justify-between text-stone-700">
                <span>Total Questions:</span>
                <span className="font-bold text-stone-900 font-mono">{allQuestions.length}</span>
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
              <p className="text-xs text-stone-600 leading-relaxed font-sans">
                You still have <strong>{unansweredCount} unanswered questions</strong>. Once submitted, you cannot edit your answers.
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100">
              <button
                type="button"
                autoFocus
                onClick={() => submitDialogRef.current?.close()}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                Return to Exam
              </button>
              <button
                type="button"
                onClick={() => {
                  submitDialogRef.current?.close();
                  handleConfirmSubmit();
                }}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[var(--reading-accent)] hover:bg-[var(--reading-accent-deep)] transition-all shadow-xs cursor-pointer active:scale-95"
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        </dialog>
      )}

      {/* Vocabulary Slide-over Drawer  */}
      {isVocabDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-[#ffffff] h-full shadow-2xl flex flex-col border-l border-stone-200 animate-in slide-in-from-right duration-200">
            {/* Header */}
            <div className="p-4 border-b border-stone-200 bg-stone-50 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-amber-600" />
                  <h3 className="font-bold text-stone-900 text-sm">
                    Academic Vocabulary & Notebook
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsVocabDrawerOpen(false)}
                  className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tab Switcher: Passage Vocab vs My Saved Notebook */}
              <div className="grid grid-cols-2 bg-stone-200/80 p-0.5 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setVocabTab('passage')}
                  className={`py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    vocabTab === 'passage'
                      ? 'bg-[#ffffff] text-stone-900 font-bold shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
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
                      ? 'bg-[#ffffff] text-stone-900 font-bold shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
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
                        className="p-3.5 rounded-xl border border-stone-200 bg-[#ffffff] hover:border-stone-300 shadow-xs space-y-2 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-stone-900 text-sm">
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
                                  ? 'text-[#1d4ed8] bg-[#eff6ff]'
                                  : 'text-stone-400 hover:text-[#1d4ed8] hover:bg-stone-100'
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
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                            title={isSaved ? 'Saved in personal Notebook' : 'Save to personal Notebook'}
                          >
                            <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-500 text-amber-600' : 'text-stone-400'}`} />
                            <span>{isSaved ? 'Saved ★' : 'Save'}</span>
                          </button>
                        </div>

                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="font-semibold text-stone-500 font-mono">
                            {item.phonetic}
                          </span>
                          <span>•</span>
                          <span className="font-bold text-[#1d4ed8] uppercase tracking-wide">
                            {item.partOfSpeech}
                          </span>
                        </div>

                        <p className="text-sm text-stone-600 leading-relaxed">
                          {item.definition}
                        </p>

                        <blockquote className="italic text-[11px] text-stone-600 bg-stone-50 p-2 rounded border-l-2 border-stone-300 font-sans">
                          "{item.contextSentence}"
                        </blockquote>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-xs text-stone-500">
                    No predefined vocabulary list for this passage. Highlight any word in the text to bookmark it to your Notebook.
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: MY SAVED NOTEBOOK  */}
            {vocabTab === 'notebook' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Search & Actions Bar */}
                <div className="p-3 border-b border-stone-200 bg-[#ffffff] space-y-2.5">
                  <div className="flex items-center gap-2">
                    <Search className="w-3.5 h-3.5 text-stone-400" />
                    <input
                      type="text"
                      value={notebookSearch}
                      onChange={(e) => setNotebookSearch(e.target.value)}
                      placeholder="Search saved words..."
                      className="flex-1 text-xs text-stone-900 bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-[#2563eb] font-sans"
                    />
                    {notebookSearch && (
                      <button
                        type="button"
                        onClick={() => setNotebookSearch('')}
                        className="p-1 text-stone-400 hover:text-stone-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[11px] text-stone-500 font-mono">
                      {savedVocabList.length} total saved
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyNotebook}
                        disabled={savedVocabList.length === 0}
                        className="flex items-center gap-1 text-[11px] font-bold text-[#1d4ed8] hover:text-[#1d4ed8] disabled:opacity-30 cursor-pointer"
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
                      <h4 className="font-bold text-sm text-stone-800">
                        Your Vocabulary Notebook is Empty
                      </h4>
                      <p className="text-xs text-stone-500 leading-relaxed font-sans max-w-xs mx-auto">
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
                          <div className="p-8 text-center text-xs text-stone-500">
                            No saved words match "{notebookSearch}".
                          </div>
                        );
                      }

                      return filtered.map((word) => (
                        <div
                          key={word.id}
                          className="p-3.5 rounded-xl border border-stone-200 bg-[#ffffff] hover:border-stone-300 shadow-xs space-y-2 transition-colors relative group"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-stone-900 text-sm">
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
                                    ? 'text-[#1d4ed8] bg-[#eff6ff]'
                                    : 'text-stone-400 hover:text-[#1d4ed8] hover:bg-stone-100'
                                }`}
                                title="Listen to pronunciation"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveSavedVocab(word.id)}
                              className="p-1 text-stone-400 hover:text-rose-600 rounded transition-colors cursor-pointer opacity-70 group-hover:opacity-100"
                              title="Remove from notebook"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2 text-[11px]">
                            {word.phonetic && (
                              <span className="font-semibold text-stone-500 font-mono">
                                {word.phonetic}
                              </span>
                            )}
                            {word.partOfSpeech && (
                              <span className="font-bold text-[#1d4ed8] uppercase tracking-wide">
                                {word.partOfSpeech}
                              </span>
                            )}
                          </div>

                          {word.definition && (
                            <p className="text-sm text-stone-600 leading-relaxed">
                              {word.definition}
                            </p>
                          )}

                          {word.contextSentence && (
                            <blockquote className="italic text-[11px] text-stone-600 bg-stone-50 p-2 rounded border-l-2 border-stone-300 font-sans">
                              "{word.contextSentence}"
                            </blockquote>
                          )}

                          {word.passageTitle && (
                            <div className="text-[10px] text-stone-400 flex items-center gap-1 font-mono pt-1">
                              <BookOpen className="w-3 h-3 text-stone-400" />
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
            <div className="p-3 border-t border-stone-200 bg-stone-50 text-center">
              <span className="text-[11px] text-stone-500 font-medium">
                Official definitions compiled from Oxford Advanced Learner's & Cambridge Academic Dictionaries.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Candidate Scratchpad Drawer */}
      {isScratchpadOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-[#ffffff] h-full shadow-2xl flex flex-col border-l border-stone-200 animate-in slide-in-from-right duration-200">
            {/* Header */}
            <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
              <div className="flex items-center gap-2">
                <FileEdit className="w-4 h-4 text-[#1d4ed8]" />
                <h3 className="font-bold text-stone-900 text-sm">
                  Candidate Test Scratchpad
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsScratchpadOpen(false)}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scratchpad Content */}
            <div className="flex-1 p-4 flex flex-col space-y-3">
              <p className="text-xs text-stone-500 leading-relaxed font-sans">
                Use this rough workspace to draft keyword paraphrases, structure paragraph notes, or map answers. Notes persist throughout your exam session.
              </p>
              <textarea
                value={scratchpadNotes}
                onChange={(e) => setScratchpadNotes(e.target.value)}
                placeholder="Candidate notes:
• Paragraph A: key experiment findings
• Paragraph B: contrast in statistical data
• Target keywords: horticulture, artificial pollination..."
                className="flex-1 w-full p-3.5 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:bg-[#ffffff] resize-none font-mono leading-relaxed"
              />
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-stone-200 bg-stone-50 flex items-center justify-between text-xs text-stone-500">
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
