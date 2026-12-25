'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { AppTab } from '@/components/Navbar';
import { GuidesView } from '@/components/GuidesView';
import { MistakesView } from '@/components/MistakesView';
import { AchievementsView } from '@/components/AchievementsView';
import { VocabTrainer } from '@/components/VocabTrainer';
import { ThemeToggle } from '@/components/ThemeToggle';
import FigmaDashboard from '@/figma/views/Dashboard';
import FigmaHeader from '@/figma/Header';
import { GlobalFx, ParticleField } from '@/figma/fx';
import { Provider as FigmaProvider, useApp as useFigmaApp } from '@/figma/store';
import { LessonCover } from '@/components/LessonCover';
import { WritingChartPreview } from '@/components/WritingChartPreview';
import { EssayEditor } from '@/components/EssayEditor';
import { GradingResultView } from '@/components/GradingResultView';
import { TopicLibraryModal } from '@/components/TopicLibraryModal';
import { SettingsModal } from '@/components/SettingsModal';
import { AuthModal } from '@/components/AuthModal';
import { OnboardingWizard } from '@/components/OnboardingWizard';
import { ProfileView } from '@/components/ProfileView';
import { HistoryView } from '@/components/HistoryView';
import { ReadingModule } from '@/components/ReadingModule';
import { Task1Chart } from '@/components/Task1Chart';
import { DictionaryModal } from '@/components/DictionaryModal';
import { SelectionLookupTooltip } from '@/components/SelectionLookupTooltip';
import { ExamModeModal } from '@/components/ExamModeModal';
import { usePracticeLocale } from '@/components/PracticeLocaleProvider';
import { DEFAULT_TOPICS } from '@/data/defaultTopics';
import { IELTSTopic, IELTSGradingResult, SubmissionHistoryItem, EssayFeedback, EssayFeedbackError } from '@/types/ielts';
import { ReadingSubmissionHistoryItem, QuestionType } from '@/types/reading';
import { playPronunciation } from '@/lib/speech';
import { useCurrentUser } from '@/lib/useCurrentUser';
import {
  AlertCircle,
  X,
  BookOpen,
  Clock,
  FileText,
  BarChart2,
  LogOut,
  ChevronLeft,
  RotateCw,
  Play,
  Volume2,
  PenTool,
  Sparkles,
  ArrowRight,
  Search,
  Award,
  ChevronDown,
  ListFilter
} from 'lucide-react';

const FEATURED_WRITING_TOPIC = DEFAULT_TOPICS.find((topic) => topic.id === 't2-remote-working') || DEFAULT_TOPICS[0];

const WRITING_COPY = {
  vi: {
    title: 'Luyện IELTS Writing',
    description: 'Luyện viết báo cáo biểu đồ, bài luận và thư. Nhận phản hồi theo các tiêu chí chấm IELTS sau khi nộp bài.',
    task2: 'Task 2 · Bài luận',
    task1Academic: 'Task 1 · Học thuật',
    task1General: 'Task 1 · Tổng quát',
    featured: 'Công việc & lối sống · Task 2',
    topics: 'đề Writing',
    submissions: 'bài đã nộp',
    averageBand: 'band trung bình',
    chooseTopic: 'Chọn đề Writing',
    topicCount: 'đề',
    createTopic: 'Tạo đề mới',
    creatingTopic: 'Đang tạo đề...',
    all: 'Tất cả',
    searchLabel: 'Tìm kiếm đề Writing',
    searchPlaceholder: 'Tìm đề luyện viết...',
    noResults: 'Không tìm thấy đề phù hợp với',
    clearSearch: 'Xóa nội dung tìm kiếm',
    academicEssay: 'Bài luận học thuật',
    chartTask: 'Dạng bài biểu đồ',
    best: 'Tốt nhất',
    savedDraft: 'Đã lưu bản nháp',
    minutes: 'phút',
    minWords: 'Tối thiểu',
    words: 'từ',
    timedPractice: 'Làm bài tính giờ',
    timedTitle: 'Mô phỏng kỳ thi với đồng hồ đếm ngược',
    untimedPractice: 'Luyện tập',
    resumeDraft: 'Tiếp tục bản nháp',
    untimedTitle: 'Luyện tập không giới hạn thời gian',
    calloutTitle: 'Lập dàn ý trước, viết tự tin hơn.',
    calloutDescription: 'Hãy luyện không giới hạn thời gian để sắp xếp ý trước khi thử sức với đồng hồ đếm ngược.',
    history: 'Xem lịch sử luyện tập',
    exit: 'Thoát bài thi',
    computerIELTS: 'IELTS trên máy tính',
    candidate: 'Mã thí sinh mẫu: 041832',
    timedMode: 'Tính giờ',
    untimedMode: 'Không giới hạn giờ',
    timedModeTitle: 'Chế độ thi có giới hạn thời gian',
    untimedModeTitle: 'Chế độ luyện tập không giới hạn thời gian',
    dictionary: 'Tra từ điển',
    dictionaryTitle: 'Tra cứu từ trong từ điển Oxford và Cambridge',
    taskInstructions: 'Hướng dẫn đề thi',
    minimumLength: 'Tối thiểu',
    vocabulary: 'Từ vựng học thuật:',
    hearPronunciation: 'Nghe cách phát âm từ',
    backToCatalog: 'Quay lại danh sách đề',
    gradingComplete: 'Đã hoàn tất đánh giá theo tiêu chí IELTS',
    notice: 'Lưu ý:',
    closeNotice: 'Đóng thông báo',
    emptyEssay: 'Hãy viết bài trước khi nộp để nhận phản hồi.',
    shortEssay: (count: number) => `Bài viết hiện có ${count} từ. Hãy viết ít nhất 50 từ để nhận đánh giá.`,
    grammarEmpty: 'Hãy viết nội dung trước khi kiểm tra ngữ pháp.',
    grammarTooLong: 'Kiểm tra ngữ pháp hỗ trợ tối đa 10.000 ký tự. Hãy rút gọn bài viết rồi thử lại.',
    grammarHttpError: (status: number) => `Không thể kiểm tra ngữ pháp (HTTP ${status}).`,
    grammarInvalid: 'Phản hồi kiểm tra không đúng định dạng. Vui lòng thử lại.',
    grammarFailed: 'Không thể kiểm tra ngữ pháp. Vui lòng thử lại.',
    topicFailed: 'Không thể tạo đề mới. Vui lòng thử lại.',
    gradeFailed: 'Đã xảy ra lỗi khi chấm bài. Vui lòng thử lại hoặc liên hệ quản trị viên để kiểm tra cấu hình AI.',
    topicHttpError: (status: number) => `Không thể tạo đề (HTTP ${status}).`,
    gradeHttpError: (status: number) => `Chấm bài không thành công (HTTP ${status}).`,
    exitConfirm: 'Rời khỏi bài này? Bản nháp đã được lưu — hãy mở lại đề này để tiếp tục viết.',
  },
  en: {
    title: 'IELTS Writing practice',
    description: 'Practise reports, essays, and letters. Get feedback against IELTS assessment criteria when you submit.',
    task2: 'Task 2 · Essay',
    task1Academic: 'Task 1 · Academic',
    task1General: 'Task 1 · General Training',
    featured: 'Work & lifestyle · Task 2',
    topics: 'Writing topics',
    submissions: 'submissions',
    averageBand: 'average band',
    chooseTopic: 'Choose a Writing prompt',
    topicCount: 'topics',
    createTopic: 'Create a topic',
    creatingTopic: 'Creating topic...',
    all: 'All',
    searchLabel: 'Search Writing topics',
    searchPlaceholder: 'Search prompts...',
    noResults: 'No topics match',
    clearSearch: 'Clear search',
    academicEssay: 'Academic essay',
    chartTask: 'Chart report',
    best: 'Best',
    savedDraft: 'Draft saved',
    minutes: 'min',
    minWords: 'Minimum',
    words: 'words',
    timedPractice: 'Timed practice',
    timedTitle: 'Simulate the exam with a countdown timer',
    untimedPractice: 'Practice',
    resumeDraft: 'Resume draft',
    untimedTitle: 'Practise without a time limit',
    calloutTitle: 'Plan first. Write with confidence.',
    calloutDescription: 'Practise without a time limit to organise your ideas before trying a timed session.',
    history: 'View practice history',
    exit: 'Exit task',
    computerIELTS: 'IELTS on computer',
    candidate: 'Sample candidate: 041832',
    timedMode: 'Timed',
    untimedMode: 'Untimed',
    timedModeTitle: 'Practise with a time limit',
    untimedModeTitle: 'Practise without a time limit',
    dictionary: 'Dictionary',
    dictionaryTitle: 'Look up a word in the Oxford and Cambridge dictionaries',
    taskInstructions: 'Task instructions',
    minimumLength: 'Minimum',
    vocabulary: 'Academic vocabulary:',
    hearPronunciation: 'Hear pronunciation of',
    backToCatalog: 'Back to prompts',
    gradingComplete: 'Assessment against IELTS criteria is complete',
    notice: 'Notice:',
    closeNotice: 'Close notice',
    emptyEssay: 'Write your essay before submitting it for feedback.',
    shortEssay: (count: number) => `Your essay has ${count} words. Write at least 50 words to receive an assessment.`,
    grammarEmpty: 'Write something before checking grammar.',
    grammarTooLong: 'Grammar checking supports up to 10,000 characters. Shorten your essay and try again.',
    grammarHttpError: (status: number) => `Grammar check failed (HTTP ${status}).`,
    grammarInvalid: 'The grammar-check response was invalid. Please try again.',
    grammarFailed: 'Grammar checking failed. Please try again.',
    topicFailed: 'Could not create a topic. Please try again.',
    gradeFailed: 'Assessment failed. Please try again or contact support to check the AI configuration.',
    topicHttpError: (status: number) => `Could not create topic (HTTP ${status}).`,
    gradeHttpError: (status: number) => `Assessment failed (HTTP ${status}).`,
    exitConfirm: 'Leave this task? Your draft has been saved—open the prompt again to continue writing.',
  },
} as const;

const isObjectRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value && typeof value === 'object' && !Array.isArray(value));

const isEssayFeedback = (value: unknown): value is EssayFeedback => {
  if (!isObjectRecord(value)) return false;
  const feedback = value;
  return (
    Object.keys(feedback).length === 4 &&
    ['score', 'errors', 'suggested_vocab', 'overall_feedback'].every((key) => key in feedback) &&
    typeof feedback.score === 'number' &&
    Number.isFinite(feedback.score) &&
    feedback.score >= 0 &&
    feedback.score <= 9 &&
    Math.round(feedback.score * 2) === feedback.score * 2 &&
    typeof feedback.overall_feedback === 'string' &&
    Array.isArray(feedback.errors) &&
    feedback.errors.length <= 20 &&
    feedback.errors.every((item) =>
      Boolean(
        isObjectRecord(item) &&
          Object.keys(item).length === 3 &&
          ['wrong', 'correction', 'reason'].every((key) => key in item) &&
          typeof item.wrong === 'string' &&
          typeof item.correction === 'string' &&
          typeof item.reason === 'string'
      )
    ) &&
    Array.isArray(feedback.suggested_vocab) &&
    feedback.suggested_vocab.length <= 12 &&
    feedback.suggested_vocab.every((item) =>
      Boolean(
        isObjectRecord(item) &&
          Object.keys(item).length === 3 &&
          ['original', 'better', 'example'].every((key) => key in item) &&
          typeof item.original === 'string' &&
          typeof item.better === 'string' &&
          typeof item.example === 'string'
      )
    )
  );
};

function TopicPromptVisual({ topic, onSelect }: { topic: IELTSTopic; onSelect: () => void }) {
  const { locale } = usePracticeLocale();
  const chartConfig = topic.type === 'task1_academic' ? topic.chart_config : undefined;

  return (
    <button
      type="button"
      onClick={onSelect}
      className="writing-prompt-cover"
      aria-label={`${locale === 'vi' ? 'Chọn chủ đề' : 'Choose topic'}: ${topic.title}${chartConfig && topic.chart_type ? `, ${topic.chart_type}` : ''}`}
    >
      {chartConfig ? (
        <>
          <WritingChartPreview config={chartConfig} />
          <span className="writing-prompt-cover-label">
            <BarChart2 size={13} aria-hidden="true" />
            {topic.chart_type}
          </span>
        </>
      ) : (
        <LessonCover
          src={topic.imageUrl}
          alt={topic.imageAlt}
          subject="writing"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          className="writing-prompt-photo"
        />
      )}
    </button>
  );
}

const WRITING_DRAFTS_KEY = 'ielts_writing_drafts';

const loadWritingDrafts = (): Record<string, string> => {
  try {
    return JSON.parse(localStorage.getItem(WRITING_DRAFTS_KEY) || '{}');
  } catch {
    return {};
  }
};

const saveWritingDraft = (topicId: string, text: string) => {
  try {
    const drafts = loadWritingDrafts();
    if (text.trim()) drafts[topicId] = text;
    else delete drafts[topicId];
    localStorage.setItem(WRITING_DRAFTS_KEY, JSON.stringify(drafts));
  } catch (e) {
    console.error('Failed to save writing draft:', e);
  }
};

function HomeContent() {
  const router = useRouter();
  const { locale } = usePracticeLocale();
  const writingCopy = WRITING_COPY[locale];
  const {
    s: figmaSettings,
    set: setFigmaSettings,
    toast: figmaToast,
  } = useFigmaApp();
  const [selectedTopic, setSelectedTopic] = useState<IELTSTopic>(DEFAULT_TOPICS[0]);
  const [essay, setEssay] = useState<string>('');
  const [gradingResult, setGradingResult] = useState<IELTSGradingResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [grammarFeedback, setGrammarFeedback] = useState<EssayFeedback | null>(null);
  const [grammarLoading, setGrammarLoading] = useState(false);
  const grammarRequestIdRef = useRef(0);

  // Global Navigation: 'home' | 'writing' | 'reading' | 'history'
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [guideType, setGuideType] = useState<QuestionType>();
  const [vocabPassageId, setVocabPassageId] = useState<string>();
  const [readingLaunch, setReadingLaunch] = useState<{ passageId: string; timed: boolean } | null>(null);
  const [readingPreset, setReadingPreset] = useState<{ type: QuestionType; nonce: number } | null>(null);

  // Exam Workflow State: 'catalog' | 'exam' | 'results'
  const [examMode, setExamMode] = useState<'catalog' | 'exam' | 'results'>('catalog');
  const [isReadingExam, setIsReadingExam] = useState<boolean>(false);

  // Timing Mode: Timed (true) vs Untimed (false)
  const [isTimedMode, setIsTimedMode] = useState<boolean>(true);
  const [pendingTopic, setPendingTopic] = useState<IELTSTopic | null>(null);
  const [isModeModalOpen, setIsModeModalOpen] = useState<boolean>(false);

  // Filter in Catalog
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'task2' | 'task1_academic' | 'task1_general'>('all');
  const [writingSearch, setWritingSearch] = useState('');
  const [showWritingFilters, setShowWritingFilters] = useState(false);

  // Modals
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isTopicModalOpen, setIsTopicModalOpen] = useState<boolean>(false);
  const [isDictionaryOpen, setIsDictionaryOpen] = useState<boolean>(false);
  const [dictionaryWord, setDictionaryWord] = useState<string>('');
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'signin' | 'signup' }>({
    open: false,
    mode: 'signin',
  });
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const onboardingShownRef = useRef(false);

  const currentUser = useCurrentUser();

  useEffect(() => {
    if (!currentUser || currentUser.profile.onboarded) return;
    if (onboardingShownRef.current) return;
    onboardingShownRef.current = true;
    setOnboardingOpen(true);
  }, [currentUser]);

  // Local practice history
  const [history, setHistory] = useState<SubmissionHistoryItem[]>([]);
  const [readingHistory, setReadingHistory] = useState<ReadingSubmissionHistoryItem[]>([]);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const handleOpenDictionary = (word?: string) => {
    if (word && typeof word === 'string') {
      setDictionaryWord(word);
    }
    setIsDictionaryOpen(true);
  };

  // Keyboard shortcut: Ctrl+K or Alt+D to toggle dictionary
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey && e.key.toLowerCase() === 'k') || (e.altKey && e.key.toLowerCase() === 'd')) {
        e.preventDefault();
        setIsDictionaryOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Load persisted state on mount
  useEffect(() => {
    try {
      localStorage.removeItem('ielts_anthropic_api_key');
      const savedHistory = localStorage.getItem('ielts_submission_history');
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }

      const savedReadingHistory = localStorage.getItem('ielts_reading_history');
      if (savedReadingHistory) {
        setReadingHistory(JSON.parse(savedReadingHistory));
      }
    } catch (e) {
      console.error('Failed to load local storage:', e);
    }
  }, []);

  // Deep links: ?tab=<module> opens a module directly; ?tab=writing&exam=1 opens
  // the writing room on the featured topic.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab') as AppTab | null;
    const tabs: AppTab[] = ['home', 'writing', 'reading', 'history', 'vocab', 'guides', 'profile', 'mistakes', 'achievements'];
    if (!tab || !tabs.includes(tab)) return;
    setActiveTab(tab);
    if (tab === 'writing' && params.get('exam') === '1') {
      setSelectedTopic(FEATURED_WRITING_TOPIC);
      setIsTimedMode(true);
      setEssay(loadWritingDrafts()[FEATURED_WRITING_TOPIC.id] || '');
      setExamMode('exam');
    }
  }, []);

  // Deep links for dialogs: ?modal=dictionary|settings|topics|mode
  useEffect(() => {
    const modal = new URLSearchParams(window.location.search).get('modal');
    if (modal === 'dictionary') setIsDictionaryOpen(true);
    if (modal === 'settings') setIsSettingsOpen(true);
    if (modal === 'topics') setIsTopicModalOpen(true);
    if (modal === 'mode') {
      setPendingTopic(FEATURED_WRITING_TOPIC);
      setIsModeModalOpen(true);
    }
  }, []);

  // Surface saved essay drafts on catalog cards ("Resume draft")
  const [writingDraftIds, setWritingDraftIds] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (examMode === 'catalog') setWritingDraftIds(new Set(Object.keys(loadWritingDrafts())));
  }, [examMode]);

  // Autosave the essay draft for the open task, and warn before closing the tab mid-exam
  useEffect(() => {
    if (examMode !== 'exam') return;
    const id = setTimeout(() => saveWritingDraft(selectedTopic.id, essay), 400);
    return () => clearTimeout(id);
  }, [essay, examMode, selectedTopic.id]);

  useEffect(() => {
    if (examMode !== 'exam' || !essay.trim()) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [examMode, essay]);

  const handleStartExamWithMode = (topic: IELTSTopic, isTimed: boolean) => {
    grammarRequestIdRef.current += 1;
    setActiveTab('writing');
    setSelectedTopic(topic);
    setIsTimedMode(isTimed);
    setEssay(loadWritingDrafts()[topic.id] || '');
    setGradingResult(null);
    setGrammarFeedback(null);
    setGrammarLoading(false);
    setExamMode('exam');
  };

  const handleChangeEssay = (value: string) => {
    grammarRequestIdRef.current += 1;
    setEssay(value);
    setGrammarFeedback(null);
    setGrammarLoading(false);
  };

  const handleCheckGrammar = async () => {
    if (!essay.trim()) {
      setErrorBanner(writingCopy.grammarEmpty);
      return;
    }
    if (essay.length > 10_000) {
      setErrorBanner(writingCopy.grammarTooLong);
      return;
    }
    const requestId = ++grammarRequestIdRef.current;
    setGrammarLoading(true);
    setErrorBanner(null);
    try {
      const response = await fetch('/api/grammar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ essayText: essay }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(
          result && typeof result.error === 'string'
            ? result.error
            : writingCopy.grammarHttpError(response.status)
        );
      }
      if (!isEssayFeedback(result)) {
        throw new Error(writingCopy.grammarInvalid);
      }
      if (requestId === grammarRequestIdRef.current) setGrammarFeedback(result);
    } catch (error) {
      const detail = error instanceof Error ? error.message : '';
      if (requestId === grammarRequestIdRef.current) {
        setErrorBanner(detail || writingCopy.grammarFailed);
      }
    } finally {
      if (requestId === grammarRequestIdRef.current) setGrammarLoading(false);
    }
  };

  const handleAcceptGrammarError = (error: EssayFeedbackError) => {
    grammarRequestIdRef.current += 1;
    setEssay((current) => {
      const index = current.indexOf(error.wrong);
      if (index === -1) return current;
      return `${current.slice(0, index)}${error.correction}${current.slice(index + error.wrong.length)}`;
    });
    setGrammarFeedback((current) =>
      current
        ? {
            ...current,
            errors: current.errors.filter((item) =>
              item.wrong !== error.wrong ||
              item.correction !== error.correction ||
              item.reason !== error.reason
            ),
          }
        : null
    );
  };

  const handleDiscardGrammarError = (error: EssayFeedbackError) => {
    grammarRequestIdRef.current += 1;
    setGrammarFeedback((current) =>
      current
        ? {
            ...current,
            errors: current.errors.filter((item) =>
              item.wrong !== error.wrong ||
              item.correction !== error.correction ||
              item.reason !== error.reason
            ),
          }
        : null
    );
  };

  const handleAcceptAllGrammarErrors = () => {
    grammarRequestIdRef.current += 1;
    setEssay((current) => {
      let updated = current;
      for (const error of grammarFeedback?.errors ?? []) {
        const index = updated.indexOf(error.wrong);
        if (index === -1) continue;
        updated = `${updated.slice(0, index)}${error.correction}${updated.slice(index + error.wrong.length)}`;
      }
      return updated;
    });
    setGrammarFeedback((current) =>
      current ? { ...current, errors: [] } : null
    );
  };

  const handleDiscardAllGrammarErrors = () => {
    grammarRequestIdRef.current += 1;
    setGrammarFeedback((current) =>
      current ? { ...current, errors: [] } : null
    );
  };

  const handlePromptSelectMode = (topic: IELTSTopic) => {
    setPendingTopic(topic);
    setIsModeModalOpen(true);
  };

  const handleExitExam = () => {
    if (essay.trim().length > 0) {
      const confirmed = window.confirm(writingCopy.exitConfirm);
      if (!confirmed) return;
    }
    grammarRequestIdRef.current += 1;
    setGrammarFeedback(null);
    setGrammarLoading(false);
    setExamMode('catalog');
    setGradingResult(null);
  };

  const handleGenerateAITopic = async () => {
    setIsGeneratingAI(true);
    setErrorBanner(null);
    try {
      const res = await fetch('/api/generate-topic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskType: catalogFilter === 'all' ? 'task2' : catalogFilter,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || writingCopy.topicHttpError(res.status));
      }

      const newTopic: IELTSTopic = await res.json();
      setSelectedTopic(newTopic);
      setPendingTopic(newTopic);
      setIsModeModalOpen(true);
    } catch (err) {
      const detail = err instanceof Error ? err.message : '';
      setErrorBanner(detail
        ? `${locale === 'vi' ? 'Không thể tạo đề mới' : 'Could not create a topic'}: ${detail}`
        : writingCopy.topicFailed);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleSubmitEssay = async () => {
    if (!essay.trim()) {
      setErrorBanner(writingCopy.emptyEssay);
      return;
    }

    const wordCount = essay.trim().split(/\s+/).filter(Boolean).length;
    if (wordCount < 50) {
      setErrorBanner(writingCopy.shortEssay(wordCount));
      return;
    }

    setIsLoading(true);
    setErrorBanner(null);

    try {
      const res = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicPrompt: selectedTopic.prompt,
          taskType: selectedTopic.type,
          essayText: essay,
          chartData: selectedTopic.chart_config ? JSON.stringify(selectedTopic.chart_config) : undefined,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || writingCopy.gradeHttpError(res.status));
      }

      const data: IELTSGradingResult = await res.json();
      setGradingResult(data);
      saveWritingDraft(selectedTopic.id, '');
      setExamMode('results');

      // Save to submission history
      const historyItem: SubmissionHistoryItem = {
        id: `sub-${Date.now()}`,
        timestamp: new Date().toISOString(),
        topicTitle: selectedTopic.title,
        taskType: selectedTopic.type,
        prompt: selectedTopic.prompt,
        essay,
        result: data,
      };

      const updatedHistory = [historyItem, ...history];
      setHistory(updatedHistory);
      try {
        localStorage.setItem('ielts_submission_history', JSON.stringify(updatedHistory));
      } catch (e) {
        console.error('Failed to save history to localStorage:', e);
      }
    } catch (err) {
      const detail = err instanceof Error ? err.message : '';
      setErrorBanner(detail
        ? `${locale === 'vi' ? 'Không thể chấm bài' : 'Assessment failed'}: ${detail}`
        : writingCopy.gradeFailed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Bạn có chắc muốn xóa toàn bộ kết quả đã lưu không?')) {
      setHistory([]);
      setReadingHistory([]);
      try {
        localStorage.removeItem('ielts_submission_history');
        localStorage.removeItem('ielts_reading_history');
      } catch (e) {
        console.error('Failed to clear history:', e);
      }
    }
  };

  const handleSelectHistoryItem = (item: SubmissionHistoryItem) => {
    setSelectedTopic({
      id: `hist-${item.id}`,
      title: item.topicTitle,
      category: 'Bài đã lưu',
      type: item.taskType,
      prompt: item.prompt,
      min_words: item.taskType === 'task2' ? 250 : 150,
      time_limit_minutes: item.taskType === 'task2' ? 40 : 20,
    });
    setEssay(item.essay);
    setGradingResult(item.result);
    setActiveTab('writing');
    setExamMode('results');
  };

  const filteredTopics = DEFAULT_TOPICS.filter((t) => {
    if (catalogFilter === 'all') return true;
    return t.type === catalogFilter;
  });

  const writingQuery = writingSearch.trim().toLowerCase();
  const searchedTopics = filteredTopics.filter((t) => {
    if (!writingQuery) return true;
    return (
      (t.title || '').toLowerCase().includes(writingQuery) ||
      (t.category || '').toLowerCase().includes(writingQuery) ||
      (t.prompt || '').toLowerCase().includes(writingQuery)
    );
  });

  // Open Reading pre-filtered to one question type (from Guides and the mistake notebook)
  const leaveReadingRoom = (tab: 'history' | 'mistakes') => {
    setIsReadingExam(false);
    setActiveTab(tab);
  };

  const handlePractiseType = (type: QuestionType) => {
    setReadingPreset({ type, nonce: Date.now() });
    setActiveTab('reading');
  };

  const navigateFigma = (view: string) => {
    switch (view) {
      case 'home':
        setActiveTab('home');
        break;
      case 'reading':
        setReadingPreset(null);
        setActiveTab('reading');
        break;
      case 'writing':
        setExamMode('catalog');
        setActiveTab('writing');
        break;
      case 'listening':
        router.push('/listening');
        break;
      case 'speaking':
        router.push('/speaking');
        break;
      case 'vocab':
        setVocabPassageId(undefined);
        setActiveTab('vocab');
        break;
      case 'guide':
        setGuideType(undefined);
        setActiveTab('guides');
        break;
      case 'mistakes':
      case 'history':
      case 'achievements':
      case 'profile':
        setActiveTab(view);
        break;
      default:
        return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const toggleFigmaTheme = () => {
    const dark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', dark);
    setFigmaSettings({ dark });
    try {
      localStorage.setItem('ielts_exam_theme', dark ? 'dark' : 'light');
    } catch (error) {
      console.error('Failed to save theme preference:', error);
    }
  };

  const bestBandByTitle = useMemo(() => {
    const best: Record<string, number> = {};
    history.forEach((entry) => {
      const band = entry.result.overall_band;
      if (best[entry.topicTitle] === undefined || band > best[entry.topicTitle]) {
        best[entry.topicTitle] = band;
      }
    });
    return best;
  }, [history]);

  const examRoomOpen = examMode === 'exam' || isReadingExam;
  const headerView = activeTab === 'guides' ? 'guide' : activeTab;

  useEffect(() => {
    if (examRoomOpen) return;
    setFigmaSettings({
      dark: document.documentElement.classList.contains('dark'),
    });
  }, [examRoomOpen, setFigmaSettings]);

  return (
    <div
      className={`min-h-screen flex flex-col text-[var(--foreground)] ${
        examRoomOpen
          ? ''
          : `figma-shell ${figmaSettings.dark ? 'dark' : ''} ${figmaSettings.calm ? 'calm' : ''}`
      }`}
      style={
        examRoomOpen
          ? undefined
          : {
              fontSize: { sm: '15px', md: '16px', lg: '18px' }[
                figmaSettings.size
              ],
            }
      }
    >
      {!examRoomOpen && (
        <>
          <GlobalFx />
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <ParticleField
              className="opacity-50"
              dot={
                figmaSettings.dark
                  ? 'rgba(255,255,255,.6)'
                  : 'rgba(124,58,237,.55)'
              }
              line={figmaSettings.dark ? '198,255,61' : '124,58,237'}
            />
            <div className="drift absolute -left-24 top-1/4 size-72 rounded-full bg-[#c6ff3d]/20 blur-3xl" />
            <div
              className="drift absolute -right-24 top-2/3 size-80 rounded-full bg-fuchsia-500/20 blur-3xl"
              style={{ animationDelay: '-7s' }}
            />
            <div className="spin-slow absolute right-[6%] top-[18%] size-24 rounded-3xl border-[3px] border-violet-500/30" />
            <div
              className="spin-slow absolute bottom-[12%] left-[5%] size-16 rounded-full border-[3px] border-dashed border-pink-500/40"
              style={{ animationDirection: 'reverse' }}
            />
          </div>
          <FigmaHeader
            view={headerView}
            go={navigateFigma}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
            onToggleTheme={toggleFigmaTheme}
          />
          <div className="overflow-hidden border-b-[3px] border-[#14121f] bg-[#c6ff3d] py-2 text-[#14121f] dark:border-violet-400">
            <div className="marquee font-display text-sm uppercase tracking-widest">
              {[0, 1].map((repeat) => (
                <span key={repeat} className="flex shrink-0">
                  {[
                    'Reading',
                    'Writing',
                    'Listening',
                    'Speaking',
                    'Band 7+',
                    'One step every day',
                    'Vocabulary',
                  ].map((label) => (
                    <span
                      key={label}
                      className="mx-5 flex items-center gap-10"
                    >
                      {label}
                      <span>✦</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Main Container */}
      <main className="flex-1 w-full mx-auto">
        {/* Error Notification */}
        {errorBanner && (
          <div className="w-full mx-auto px-4 mt-6">
            <div className={`${activeTab === 'writing' ? 'writing-error-banner' : ''} bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-start justify-between gap-3 text-rose-800 text-sm shadow-sm`} role="alert">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">{activeTab === 'writing' ? writingCopy.notice : 'Lưu ý:'} </span>
                  <span>{errorBanner}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setErrorBanner(null)}
                aria-label={activeTab === 'writing' ? writingCopy.closeNotice : 'Đóng thông báo'}
                className="text-rose-500 hover:text-rose-800 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'home' && (
          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-8">
            <FigmaDashboard go={navigateFigma} />
          </div>
        )}

        {activeTab === 'guides' && (
          <div className="harmonize">
          <GuidesView
            initialType={guideType}
            onPractiseType={handlePractiseType}
            onGoWriting={() => {
              setActiveTab('writing');
              setExamMode('catalog');
            }}
          />
          </div>
        )}

        {activeTab === 'mistakes' && (
          <div className="harmonize">
          <MistakesView
            onPractiseType={handlePractiseType}
            onGoGuides={(type) => { setGuideType(type); setActiveTab('guides'); }}
            onGoReading={() => {
              setReadingPreset(null);
              setActiveTab('reading');
            }}
          />
          </div>
        )}

        {activeTab === 'achievements' && <div className="harmonize"><AchievementsView /></div>}

        {activeTab === 'vocab' && <div className="harmonize"><VocabTrainer passageId={vocabPassageId} onOpenDictionary={(w) => handleOpenDictionary(w)} /></div>}

        {/* ======================================================== */}
        {/* VIEW 1: WRITING MODULE                                  */}
        {/* ======================================================== */}
        {activeTab === 'writing' && (
          <>
            {/* 1A. CATALOG VIEW: Browse & Select Test Prompt */}
            {examMode === 'catalog' && (
              <div className="practice-library practice-library--writing reading-catalog writing-catalog writing-catalog-figma harmonize reveal w-full mx-auto">
                <header className="reading-catalog-header writing-catalog-header">
                  <button
                    type="button"
                    onClick={() => setActiveTab('home')}
                    aria-label={locale === 'vi' ? 'Về trang chủ' : 'Back to home'}
                    className="reading-catalog-back"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <span className="reading-catalog-mark" aria-hidden="true">
                    <PenTool size={26} aria-hidden="true" />
                  </span>
                  <div>
                    <h1>{writingCopy.title}</h1>
                    <p>{writingCopy.description}</p>
                  </div>
                </header>

                <div className="reading-catalog-toolbar writing-catalog-toolbar">
                  <p>
                    <strong>{searchedTopics.length}</strong> / {DEFAULT_TOPICS.length} {writingCopy.topicCount}
                  </p>
                  <div className="reading-catalog-toolbar-actions">
                    <label className="reading-catalog-search">
                      <Search size={16} aria-hidden="true" />
                      <span className="sr-only">{writingCopy.searchLabel}</span>
                      <input
                        type="text"
                        value={writingSearch}
                        aria-label={writingCopy.searchLabel}
                        onChange={(e) => setWritingSearch(e.target.value)}
                        placeholder={writingCopy.searchPlaceholder}
                      />
                      {writingSearch && (
                        <button
                          type="button"
                          onClick={() => setWritingSearch('')}
                          aria-label={writingCopy.clearSearch}
                        >
                          <X size={15} aria-hidden="true" />
                        </button>
                      )}
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowWritingFilters((open) => !open)}
                      aria-expanded={showWritingFilters}
                      aria-controls="writing-filters"
                      className="reading-catalog-filter-toggle"
                    >
                      <ListFilter size={16} aria-hidden="true" />
                      {locale === 'vi' ? 'Bộ lọc' : 'Filters'}
                      {catalogFilter !== 'all' && <span>1</span>}
                      <ChevronDown
                        size={15}
                        aria-hidden="true"
                        className={showWritingFilters ? 'rotate-180' : ''}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={handleGenerateAITopic}
                      disabled={isGeneratingAI}
                      className="writing-catalog-create"
                    >
                      <RotateCw className={isGeneratingAI ? 'animate-spin' : ''} size={15} aria-hidden="true" />
                      <span>{isGeneratingAI ? writingCopy.creatingTopic : writingCopy.createTopic}</span>
                    </button>
                  </div>
                </div>

                <div className="reading-catalog-content writing-catalog-content">
                  <aside
                    id="writing-filters"
                    className={`${showWritingFilters ? 'block' : 'hidden'} library-filter-panel`}
                    aria-label={writingCopy.chooseTopic}
                  >
                    <div className="reading-catalog-filter-heading">
                      <PenTool size={16} aria-hidden="true" />
                      {writingCopy.chooseTopic}
                    </div>
                    <div>
                      <div className="reading-catalog-filter-label">
                        {locale === 'vi' ? 'Dạng bài' : 'Task type'}
                      </div>
                      {[
                        { id: 'all', label: writingCopy.all, count: DEFAULT_TOPICS.length },
                        { id: 'task2', label: writingCopy.task2, count: DEFAULT_TOPICS.filter((item) => item.type === 'task2').length },
                        { id: 'task1_academic', label: writingCopy.task1Academic, count: DEFAULT_TOPICS.filter((item) => item.type === 'task1_academic').length },
                        { id: 'task1_general', label: writingCopy.task1General, count: DEFAULT_TOPICS.filter((item) => item.type === 'task1_general').length },
                      ].map((filter) => (
                        <button
                          key={filter.id}
                          type="button"
                          onClick={() => setCatalogFilter(filter.id as typeof catalogFilter)}
                          aria-pressed={catalogFilter === filter.id}
                          className={`reading-catalog-filter-option ${catalogFilter === filter.id ? 'is-active' : ''}`}
                        >
                          <span>{filter.label}</span>
                          <span>{filter.count}</span>
                        </button>
                      ))}
                    </div>
                    {(catalogFilter !== 'all' || writingSearch) && (
                      <button
                        type="button"
                        className="reading-catalog-reset"
                        onClick={() => {
                          setCatalogFilter('all');
                          setWritingSearch('');
                        }}
                      >
                        <RotateCw size={13} aria-hidden="true" />
                        {locale === 'vi' ? 'Xóa bộ lọc' : 'Clear filters'}
                      </button>
                    )}
                  </aside>

                  <section className="reading-catalog-listing" aria-label={writingCopy.chooseTopic}>
                    {searchedTopics.length === 0 ? (
                      <div className="reading-catalog-empty">
                        <Search size={22} aria-hidden="true" />
                        <h3>{writingCopy.noResults} &quot;{writingSearch.trim()}&quot;</h3>
                        <button type="button" onClick={() => setWritingSearch('')} className="reading-catalog-clear-filters">
                          {writingCopy.clearSearch}
                        </button>
                      </div>
                    ) : (
                      <div className="writing-prompt-grid">
                        {searchedTopics.map((item) => {
                          const bestBand = bestBandByTitle[item.title];
                          return (
                            <article key={item.id} className="writing-prompt-card">
                              <div className="writing-prompt-main">
                                <TopicPromptVisual topic={item} onSelect={() => handlePromptSelectMode(item)} />
                                <div className="writing-prompt-content">
                                  <div className="writing-prompt-badges">
                                    <span className="writing-prompt-category">
                                      {item.type === 'task2'
                                        ? writingCopy.task2
                                        : item.type === 'task1_academic'
                                          ? writingCopy.task1Academic
                                          : writingCopy.task1General}
                                    </span>
                                    {item.category && (
                                      <span className="writing-prompt-topic">{item.category}</span>
                                    )}
                                    {bestBand !== undefined && (
                                      <span className="writing-prompt-status">
                                        <Award size={12} aria-hidden="true" />
                                        {writingCopy.best} · {bestBand.toFixed(1)}
                                      </span>
                                    )}
                                    {writingDraftIds.has(item.id) && (
                                      <span className="writing-prompt-status">
                                        <FileText size={12} aria-hidden="true" />
                                        {writingCopy.savedDraft}
                                      </span>
                                    )}
                                  </div>
                                  <h3 className="writing-prompt-title">
                                    <button type="button" onClick={() => handlePromptSelectMode(item)}>
                                      {item.title}
                                    </button>
                                  </h3>
                                  <p className="writing-prompt-excerpt line-clamp-2">{item.prompt}</p>
                                  <div className="writing-prompt-meta">
                                    <span><Clock size={13} aria-hidden="true" />{item.time_limit_minutes} {writingCopy.minutes}</span>
                                    <span><FileText size={13} aria-hidden="true" />{writingCopy.minWords} {item.min_words} {writingCopy.words}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="writing-prompt-actions">
                                <button
                                  type="button"
                                  onClick={() => handleStartExamWithMode(item, true)}
                                  className="library-button library-button--primary"
                                  title={writingCopy.timedTitle}
                                >
                                  <Clock size={14} aria-hidden="true" />
                                  <span>{writingCopy.timedPractice}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleStartExamWithMode(item, false)}
                                  className="library-button"
                                  title={writingDraftIds.has(item.id) ? writingCopy.resumeDraft : writingCopy.untimedTitle}
                                >
                                  <BookOpen size={14} aria-hidden="true" />
                                  <span>{writingDraftIds.has(item.id) ? writingCopy.resumeDraft : writingCopy.untimedPractice}</span>
                                </button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </section>
                </div>

                <div className="writing-catalog-note">
                  <div>
                    <Sparkles size={18} aria-hidden="true" />
                    <div>
                      <h4>{writingCopy.calloutTitle}</h4>
                      <p>{writingCopy.calloutDescription}</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => setActiveTab('history')}>
                    {writingCopy.history}
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* 1B. REAL EXAM ROOM: ONLY THIS TEST APPEARS ON SCREEN */}
            {examMode === 'exam' && (
              <div className="exam-room writing-exam-room harmonize min-h-screen lg:h-screen bg-[var(--ui-surface)] flex flex-col lg:overflow-hidden">
                {/* Official Exam Header - deep green brand bar */}
                <div className="writing-exam-header bg-[var(--ui-accent-deep)] text-white px-6 py-3 flex items-center justify-between z-30 shadow-md border-b border-white/10 flex-wrap gap-3 flex-shrink-0">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleExitExam}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-stone-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{writingCopy.exit}</span>
                    </button>

                    <div className="h-5 w-px bg-white/20 hidden sm:block" />

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white tracking-wide uppercase">
                          {writingCopy.computerIELTS}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-emerald-200 font-mono tabular-nums">
                          {writingCopy.candidate}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-300 font-medium line-clamp-1">
                        {selectedTopic.title}
                      </p>
                    </div>
                  </div>

                  {/* Mode Switcher + Lexicon Action in Exam Header */}
                  <div className="flex items-center gap-3">
                    {/* Live Timing Mode Toggle */}
                    <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/20 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setIsTimedMode(true)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                          isTimedMode ? 'bg-[#ffffff] text-stone-900 shadow-sm' : 'text-stone-300 hover:text-white'
                        }`}
                        title={writingCopy.timedModeTitle}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>{writingCopy.timedMode} ({selectedTopic.time_limit_minutes} {writingCopy.minutes})</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsTimedMode(false)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                          !isTimedMode ? 'bg-[#ffffff] text-stone-900 shadow-sm' : 'text-stone-300 hover:text-white'
                        }`}
                        title={writingCopy.untimedModeTitle}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{writingCopy.untimedMode}</span>
                      </button>
                    </div>

                    <button
                      onClick={() => handleOpenDictionary()}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-50 bg-white/10 hover:bg-white/20 rounded-lg border border-white/20 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                      title={writingCopy.dictionaryTitle}
                    >
                      <BookOpen className="w-3.5 h-3.5 text-emerald-200" />
                      <span>{writingCopy.dictionary}</span>
                    </button>

                    <ThemeToggle className="!w-8 !h-8 !bg-white/10 !border-white/20 !text-stone-200 hover:!text-white" />
                  </div>
                </div>

                {/* Exam Split Screen: one full-height workspace, task on the left, writing on the right */}
                <div className="writing-exam-workspace flex-1 min-h-0 flex flex-col lg:flex-row">
                  {/* Left Panel: Examination Task Prompt & Chart */}
                  <section className="writing-prompt-panel lg:w-[44%] lg:min-h-0 lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-stone-200 bg-[var(--ui-surface)]">
                    <div className="max-w-2xl mx-auto px-6 sm:px-8 py-6 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                        <span className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-stone-700" />
                          {writingCopy.taskInstructions}
                        </span>
                        <span className="text-xs font-mono font-semibold text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                          {writingCopy.minimumLength} {selectedTopic.min_words} {writingCopy.words}
                        </span>
                      </div>

                      <h2 lang="en" className="writing-prompt-title text-lg font-bold text-stone-900 tracking-tight">
                        {selectedTopic.title}
                      </h2>

                      {/* Prompt wording styled like real paper booklet */}
                      <div lang="en" className="writing-prompt-paper bg-[var(--ui-subtle)] rounded-[var(--ui-radius-media)] p-4 text-[var(--ui-heading)] text-sm leading-relaxed whitespace-pre-line font-serif">
                        {selectedTopic.prompt}
                      </div>

                      {/* Visual Chart for Task 1 */}
                      {selectedTopic.chart_config && (
                        <div className="mt-4">
                          <Task1Chart
                            config={selectedTopic.chart_config}
                            title={selectedTopic.title}
                            chartType={selectedTopic.chart_type}
                          />
                        </div>
                      )}

                      {/* Outline and Vocab tips */}
                      {selectedTopic.suggested_vocabulary && selectedTopic.suggested_vocabulary.length > 0 && (
                        <div className="mt-4 p-4 rounded-lg bg-stone-50 border border-stone-200 text-xs">
                          <span className="font-bold text-stone-800 block mb-2">
                            {writingCopy.vocabulary}
                          </span>
                          <div className="space-y-1.5">
                            {selectedTopic.suggested_vocabulary.map((v, i) => (
                              <div key={i} className="text-stone-600 flex items-start justify-between gap-2">
                                <div>
                                  <strong className="text-stone-900">{v.term}:</strong> {v.definition}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => playPronunciation(v.term)}
                                  className="p-1 rounded text-stone-400 hover:text-[var(--ui-accent)] hover:bg-[var(--ui-tint)] transition-colors flex-shrink-0 cursor-pointer"
                                  title={`${writingCopy.hearPronunciation} ${v.term}`}
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </section>

                  {/* Right Panel: Clean Exam Writing Area */}
                  <section className="writing-essay-panel flex-1 min-h-0 flex flex-col">
                      <EssayEditor
                        topic={selectedTopic}
                        essay={essay}
                        onChangeEssay={handleChangeEssay}
                        onSubmit={handleSubmitEssay}
                        isLoading={isLoading}
                        onCheckGrammar={handleCheckGrammar}
                        grammarLoading={grammarLoading}
                        grammarFeedback={grammarFeedback}
                        onDismissGrammar={() => setGrammarFeedback(null)}
                        onAcceptGrammarError={handleAcceptGrammarError}
                        onDiscardGrammarError={handleDiscardGrammarError}
                        onAcceptAllGrammarErrors={handleAcceptAllGrammarErrors}
                        onDiscardAllGrammarErrors={handleDiscardAllGrammarErrors}
                        isTimed={isTimedMode}
                      />
                  </section>
                </div>
              </div>
            )}

            {/* 1C. RESULT REPORT VIEW: Deep Feedback & Band Descriptors */}
            {examMode === 'results' && gradingResult && (
              <div className="writing-results harmonize w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                  <button
                    onClick={() => setExamMode('catalog')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-stone-700 bg-[#ffffff] hover:bg-stone-100 transition-colors border border-stone-200 shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{writingCopy.backToCatalog}</span>
                  </button>

                  <span className="text-xs font-mono font-medium text-stone-500">
                    {writingCopy.gradingComplete}
                  </span>
                </div>

                <GradingResultView
                  result={gradingResult}
                  onRetake={() => {
                    setEssay('');
                    setGradingResult(null);
                    setExamMode('exam');
                  }}
                  originalEssay={essay}
                />
              </div>
            )}
          </>
        )}

        {/* ======================================================== */}
        {/* VIEW 2: READING MODULE                                  */}
        {/* ======================================================== */}
        {activeTab === 'reading' && (
          <div className={isReadingExam ? '' : 'w-full mx-auto px-4 sm:px-6 lg:px-8 py-8'}>
            <ReadingModule
              onOpenDictionary={handleOpenDictionary}
              onNavigateHome={() => setActiveTab('home')}
              onExamModeChange={(inExam) => setIsReadingExam(inExam)}
              onSaveReadingSubmission={(item) => {
                setReadingHistory((prev) => [item, ...prev.filter(({ id }) => id !== item.id)]);
              }}
              onNavigateHistory={() => leaveReadingRoom('history')}
              presetQuestionType={readingPreset}
              launch={readingLaunch}
              onLaunchHandled={() => setReadingLaunch(null)}
              onNavigateMistakes={() => leaveReadingRoom('mistakes')}
              onReviewPassageWords={(passageId) => {
                setVocabPassageId(passageId);
                setIsReadingExam(false);
                setActiveTab('vocab');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
            />
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW 3: SUBMISSION ARCHIVE (HISTORY)                    */}
        {/* ======================================================== */}
        {activeTab === 'history' && (
          <div className="harmonize w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <HistoryView
              writingHistory={history}
              readingHistory={readingHistory}
              onSelectWritingItem={handleSelectHistoryItem}
              onClearHistory={handleClearHistory}
              onGoToWriting={() => {
                setActiveTab('writing');
                setExamMode('catalog');
              }}
              onGoToReading={() => {
                setActiveTab('reading');
              }}
            />
          </div>
        )}
        {/* ======================================================== */}
        {/* VIEW 4: PROFILE (ACCOUNT)                               */}
        {/* ======================================================== */}
        {activeTab === 'profile' && (
          <div className="harmonize">
          <ProfileView
            readingHistory={readingHistory}
            writingHistory={history}
            onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
            onGoHistory={() => setActiveTab('history')}
            onRestartOnboarding={() => setOnboardingOpen(true)}
          />
          </div>
        )}
      </main>

      {!examRoomOpen && (
        <footer className="relative z-10 mt-10 overflow-hidden border-t-[3px] border-[#14121f] bg-[#14121f] py-5 text-[#c6ff3d] dark:border-violet-400">
          <div className="marquee font-display text-4xl uppercase tracking-tight">
            {[0, 1].map((repeat) => (
              <span key={repeat} className="flex shrink-0">
                {[
                  'Read more',
                  'Write better',
                  'Listen closely',
                  'Speak with confidence',
                  `Aim for band ${figmaSettings.target}`,
                ].map((label) => (
                  <span
                    key={label}
                    className="mx-6 flex items-center gap-12"
                  >
                    {label}
                    <span className="text-pink-400">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </footer>
      )}

      {/* Global Floating Selection Lookup Tooltip (only for Writing/general text; ReadingModule has its own dedicated toolbar) */}
      {activeTab !== 'reading' && !isReadingExam && (
        <SelectionLookupTooltip onLookup={handleOpenDictionary} />
      )}

      {/* Oxford & Cambridge Lexicon Modal */}
      <DictionaryModal
        isOpen={isDictionaryOpen}
        onClose={() => setIsDictionaryOpen(false)}
        initialWord={dictionaryWord}
      />

      {/* Exam Mode Confirmation Dialog (Timed vs Untimed) */}
      <ExamModeModal
        isOpen={isModeModalOpen}
        onClose={() => setIsModeModalOpen(false)}
        topic={pendingTopic}
        onSelectMode={(isTimed) => {
          if (pendingTopic) {
            handleStartExamWithMode(pendingTopic, isTimed);
          }
        }}
      />

      {/* Modals */}
      <TopicLibraryModal
        isOpen={isTopicModalOpen}
        onClose={() => setIsTopicModalOpen(false)}
        onSelectTopic={(topic) => {
          handlePromptSelectMode(topic);
        }}
        currentTopicId={selectedTopic.id}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <AuthModal
        open={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onSignedUp={() => {
          setAuthModal((prev) => ({ ...prev, open: false }));
          onboardingShownRef.current = true;
          setOnboardingOpen(true);
        }}
        onSignedIn={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />

      {onboardingOpen && currentUser && (
        <OnboardingWizard
          open={onboardingOpen}
          user={currentUser}
          onDone={() => {
            setOnboardingOpen(false);
            setActiveTab('home');
          }}
        />
      )}
      {figmaToast && !examRoomOpen && (
        <div className="pop fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-slate-900 px-5 py-3 text-sm text-white shadow-2xl dark:bg-white dark:text-slate-900">
          {figmaToast}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <FigmaProvider>
      <HomeContent />
    </FigmaProvider>
  );
}
