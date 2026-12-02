'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Navbar, AppTab } from '@/components/Navbar';
import { GuidesView } from '@/components/GuidesView';
import { MistakesView } from '@/components/MistakesView';
import { AchievementsView } from '@/components/AchievementsView';
import { VocabTrainer } from '@/components/VocabTrainer';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Dashboard } from '@/components/Dashboard';
import { LibraryHero } from '@/components/LibraryHero';
import { LessonCover } from '@/components/LessonCover';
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
import { DEFAULT_TOPICS } from '@/data/defaultTopics';
import { IELTSTopic, IELTSGradingResult, SubmissionHistoryItem } from '@/types/ielts';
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
  Award
} from 'lucide-react';

const FEATURED_WRITING_TOPIC = DEFAULT_TOPICS.find((topic) => topic.id === 't2-remote-working') || DEFAULT_TOPICS[0];

function TopicPromptVisual({ topic, onSelect }: { topic: IELTSTopic; onSelect: () => void }) {
  const taskLabel = topic.type === 'task2' ? 'Task 2 · Essay' : topic.type === 'task1_academic' ? 'Task 1 · Academic' : 'Task 1 · General';

  return (
    <button type="button" onClick={onSelect} className="lesson-card-cover" aria-label={`Choose ${topic.title}`}>
      <LessonCover src={topic.imageUrl} alt={topic.imageAlt} subject="writing" />
      <span className="lesson-cover-badges">
        <span className="lesson-cover-badge lesson-cover-badge--writing">{taskLabel}</span>
        {topic.chart_type && <span className="lesson-cover-badge"><BarChart2 size={12} aria-hidden="true" />{topic.chart_type}</span>}
      </span>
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

export default function Home() {
  const [selectedTopic, setSelectedTopic] = useState<IELTSTopic>(DEFAULT_TOPICS[0]);
  const [essay, setEssay] = useState<string>('');
  const [gradingResult, setGradingResult] = useState<IELTSGradingResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);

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

  // API Key & Local Storage
  const [apiKey, setApiKey] = useState<string>('');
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
      const savedKey = localStorage.getItem('ielts_anthropic_api_key');
      if (savedKey) setApiKey(savedKey);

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
    if (modal === 'topics') {
      setActiveTab('writing');
      setIsTopicModalOpen(true);
    }
    if (modal === 'mode') {
      setActiveTab('writing');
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

  const handleSaveApiKey = (newKey: string) => {
    setApiKey(newKey);
    try {
      localStorage.setItem('ielts_anthropic_api_key', newKey);
    } catch (e) {
      console.error('Failed to save API key:', e);
    }
  };

  const handleStartExamWithMode = (topic: IELTSTopic, isTimed: boolean) => {
    setActiveTab('writing');
    setSelectedTopic(topic);
    setIsTimedMode(isTimed);
    setEssay(loadWritingDrafts()[topic.id] || '');
    setGradingResult(null);
    setExamMode('exam');
  };

  const handlePromptSelectMode = (topic: IELTSTopic) => {
    setPendingTopic(topic);
    setIsModeModalOpen(true);
  };

  const handleExitExam = () => {
    if (essay.trim().length > 0) {
      const confirmed = window.confirm('Leave this task? Your draft is saved — open the same task again to continue writing.');
      if (!confirmed) return;
    }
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
          customApiKey: apiKey || undefined,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Failed to generate topic (HTTP ${res.status})`);
      }

      const newTopic: IELTSTopic = await res.json();
      setSelectedTopic(newTopic);
      setPendingTopic(newTopic);
      setIsModeModalOpen(true);
    } catch (err: any) {
      setErrorBanner(err.message || 'Failed to generate topic.');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleSubmitEssay = async () => {
    if (!essay.trim()) {
      setErrorBanner('Please write your essay before submitting.');
      return;
    }

    const wordCount = essay.trim().split(/\s+/).filter(Boolean).length;
    if (wordCount < 50) {
      setErrorBanner(`Your essay contains only ${wordCount} words. Please write at least 50 words to receive an evaluation.`);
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
          customApiKey: apiKey || undefined,
          chartData: selectedTopic.chart_config ? JSON.stringify(selectedTopic.chart_config) : undefined,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Grading failed (HTTP ${res.status})`);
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
    } catch (err: any) {
      setErrorBanner(err.message || 'An error occurred during evaluation. Please verify your API key.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to delete all historical submissions?')) {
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
      category: 'Archived Submission',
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

  return (
    <div className={`min-h-screen flex flex-col text-stone-900 ${examMode !== 'exam' && !isReadingExam ? 'workspace-shell' : ''}`}>
      {/* Navbar: only rendered when not in live exam mode to keep exam distraction-free */}
      {examMode !== 'exam' && !isReadingExam && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'writing') setExamMode('catalog');
            if (tab === 'reading') setReadingPreset(null);
            if (tab === 'guides') setGuideType(undefined);
            if (tab === 'vocab') setVocabPassageId(undefined);
          }}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
          hasApiKey={Boolean(apiKey)}
        />
      )}

      {/* Main Container */}
      <main className="flex-1 w-full mx-auto">
        {/* Error Notification */}
        {errorBanner && (
          <div className="max-w-7xl mx-auto px-4 mt-6">
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-start justify-between gap-3 text-rose-800 text-sm shadow-sm">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Attention: </span>
                  <span>{errorBanner}</span>
                </div>
              </div>
              <button
                onClick={() => setErrorBanner(null)}
                className="text-rose-500 hover:text-rose-800 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'home' && (
          <Dashboard
            onStartReading={(passageId, timed) => {
              setReadingPreset(null);
              setReadingLaunch({ passageId, timed });
              setActiveTab('reading');
            }}
            readingHistory={readingHistory}
            writingHistory={history}
            onGoReading={() => {
              setReadingPreset(null);
              setActiveTab('reading');
            }}
            onGoWriting={() => {
              setActiveTab('writing');
              setExamMode('catalog');
            }}
            onGoHistory={() => setActiveTab('history')}
            onGoVocab={() => { setVocabPassageId(undefined); setActiveTab('vocab'); }}
            onGoGuides={() => { setGuideType(undefined); setActiveTab('guides'); }}
            onGoAchievements={() => setActiveTab('achievements')}
            onGoMistakes={() => setActiveTab('mistakes')}
          />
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
              <div className="practice-library practice-library--writing harmonize reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <LibraryHero
                  subject="writing"
                  title="IELTS Writing practice"
                  description="Practise visual reports, essays and letters. Get feedback against the IELTS Writing criteria after submitting."
                  stats={[
                    { value: DEFAULT_TOPICS.length, label: 'Writing prompts' },
                    { value: history.length, label: 'Essays submitted' },
                    {
                      value: history.length
                        ? (Math.round((history.reduce((s, h) => s + h.result.overall_band, 0) / history.length) * 2) / 2).toFixed(1)
                        : '–',
                      label: 'Average band',
                    },
                  ]}
                  featured={{
                    title: FEATURED_WRITING_TOPIC.title,
                    imageUrl: FEATURED_WRITING_TOPIC.imageUrl,
                    imageAlt: FEATURED_WRITING_TOPIC.imageAlt,
                    label: 'Work & lifestyle · Task 2',
                    onSelect: () => handlePromptSelectMode(FEATURED_WRITING_TOPIC),
                  }}
                />

                {/* Section Toolbar: "Browse writing prompts" + "+ Draft New Topic" */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2 className="library-section-heading">
                        Browse writing prompts
                      </h2>
                      <span className="text-xs text-[var(--ui-muted)]">
                        {searchedTopics.length} prompts
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleGenerateAITopic}
                        disabled={isGeneratingAI}
                        className="library-button library-button--primary"
                      >
                        <RotateCw className={`w-3.5 h-3.5 ${isGeneratingAI ? 'animate-spin' : ''}`} />
                        <span>{isGeneratingAI ? 'Creating prompt...' : 'Create a new prompt'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Filter Tabs + Search */}
                  <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                    <div className="library-filter-tabs flex-1 min-w-0">
                      {[
                        { id: 'all', label: `All Tasks (${DEFAULT_TOPICS.length})` },
                        { id: 'task2', label: `Task 2 Essay (${DEFAULT_TOPICS.filter((x) => x.type === 'task2').length})` },
                        { id: 'task1_academic', label: `Task 1 Academic (${DEFAULT_TOPICS.filter((x) => x.type === 'task1_academic').length})` },
                        { id: 'task1_general', label: `Task 1 General (${DEFAULT_TOPICS.filter((x) => x.type === 'task1_general').length})` },
                      ].map((f) => {
                        const isActive = catalogFilter === f.id;
                        return (
                          <button
                            key={f.id}
                            onClick={() => setCatalogFilter(f.id as typeof catalogFilter)}
                            aria-pressed={isActive}
                            className="library-filter-tab"
                          >
                            {f.label}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                      <div className="relative flex-1 min-w-0 sm:flex-none sm:w-56">
                        <Search className="w-3.5 h-3.5 text-[var(--ui-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={writingSearch}
                          aria-label="Search writing prompts"
                          onChange={(e) => setWritingSearch(e.target.value)}
                          placeholder="Search prompts..."
                          className="library-search"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cards Grid with Timed & Untimed Options */}
                {searchedTopics.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[var(--ui-field-line)] bg-[var(--ui-surface)] px-6 py-12 text-center">
                    <p className="text-sm font-semibold text-[var(--ui-muted)]">
                      No prompts match &quot;{writingSearch.trim()}&quot;
                    </p>
                    <button
                      type="button"
                      onClick={() => setWritingSearch('')}
                      className="mt-2 text-sm font-bold text-[var(--ui-accent)] hover:underline cursor-pointer"
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 pt-2">
                    {searchedTopics.map((item) => {
                      const bestBand = bestBandByTitle[item.title];
                      return (
                        <div
                          key={item.id}
                          className="lesson-card group"
                        >
                          {/* Top Visual Box */}
                          <TopicPromptVisual topic={item} onSelect={() => handlePromptSelectMode(item)} />

                          {/* Card Body */}
                          <div className="lesson-card-body">
                            <div className="space-y-3">
                              {/* Category & Stats */}
                              <div>
                                <span className="lesson-card-category">
                                  {item.category || (item.type === 'task2' ? 'Academic Essay' : 'Visual Task')}
                                </span>
                              </div>

                              {/* Best Band */}
                              {bestBand !== undefined && (
                                <div>
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--ui-tint)] text-[11px] font-bold text-[var(--ui-accent)]">
                                    <Award className="w-3 h-3" />
                                    Best · Band {bestBand.toFixed(1)}
                                  </span>
                                </div>
                              )}

                              {/* Saved draft */}
                              {writingDraftIds.has(item.id) && (
                                <div>
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--ui-subtle)] text-[11px] font-bold text-[var(--ui-muted)]">
                                    <FileText className="w-3 h-3" />
                                    Draft saved
                                  </span>
                                </div>
                              )}

                              {/* Title */}
                              <h3 className="lesson-card-title">
                                <button type="button" onClick={() => handlePromptSelectMode(item)} className="lesson-title-button">
                                  {item.title}
                                </button>
                              </h3>

                              {/* Prompt Excerpt */}
                              <p className="lesson-card-excerpt line-clamp-2">
                                {item.prompt}
                              </p>
                            </div>
                            <div className="lesson-card-meta">
                              <span><Clock size={13} aria-hidden="true" />{item.time_limit_minutes} min</span>
                              <span><FileText size={13} aria-hidden="true" />At least {item.min_words} words</span>
                            </div>

                            {/* 2 Options Direct on Each Card */}
                            <div className="lesson-card-actions">
                              <button
                                type="button"
                                onClick={() => handleStartExamWithMode(item, true)}
                                className="library-button library-button--primary"
                                title="Simulate official exam with countdown timer"
                              >
                                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Timed test</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleStartExamWithMode(item, false)}
                                className="library-button"
                                title={writingDraftIds.has(item.id) ? 'Continue your saved draft' : 'Self-paced practice without time limits'}
                              >
                                <BookOpen className="w-3.5 h-3.5 text-[var(--ui-muted)]" />
                                <span>{writingDraftIds.has(item.id) ? 'Resume draft' : 'Practice'}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Bottom Callout Banner (Figma Design) */}
                <div className="bg-[var(--ui-tint)] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[var(--ui-surface)] text-[var(--ui-accent)] flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-[var(--ui-accent)]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[var(--ui-heading)]">
                        A little planning goes a long way.
                      </h4>
                      <p className="text-xs text-[var(--ui-muted)] mt-0.5">
                        Use Untimed Practice to organize your ideas before you challenge yourself against the clock.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('history')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-3.5 py-2 rounded-lg bg-[var(--ui-accent)] hover:bg-[var(--ui-accent-hover)] transition-all flex-shrink-0 cursor-pointer"
                  >
                    <span>View practice records</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* 1B. REAL EXAM ROOM: ONLY THIS TEST APPEARS ON SCREEN */}
            {examMode === 'exam' && (
              <div className="harmonize min-h-screen lg:h-screen bg-[var(--ui-surface)] flex flex-col lg:overflow-hidden">
                {/* Official Exam Header - deep green brand bar */}
                <div className="bg-[var(--ui-accent-deep)] text-white px-6 py-3 flex items-center justify-between z-30 shadow-md border-b border-white/10 flex-wrap gap-3 flex-shrink-0">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleExitExam}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-stone-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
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
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-emerald-200 font-mono tabular-nums">
                          Candidate ID: 041832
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
                        title="Countdown timer mode"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Timed ({selectedTopic.time_limit_minutes}m)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsTimedMode(false)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                          !isTimedMode ? 'bg-[#ffffff] text-stone-900 shadow-sm' : 'text-stone-300 hover:text-white'
                        }`}
                        title="Untimed practice mode"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Untimed</span>
                      </button>
                    </div>

                    <button
                      onClick={() => handleOpenDictionary()}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-50 bg-white/10 hover:bg-white/20 rounded-lg border border-white/20 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                      title="Look up words in Oxford & Cambridge Dictionaries"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-emerald-200" />
                      <span>Lexicon (OALD / CALD)</span>
                    </button>

                    <ThemeToggle className="!w-8 !h-8 !bg-white/10 !border-white/20 !text-stone-200 hover:!text-white" />
                  </div>
                </div>

                {/* Exam Split Screen: one full-height workspace, task on the left, writing on the right */}
                <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
                  {/* Left Panel: Examination Task Prompt & Chart */}
                  <section className="lg:w-[44%] lg:min-h-0 lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-stone-200 bg-[var(--ui-surface)]">
                    <div className="max-w-2xl mx-auto px-6 sm:px-8 py-6 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                        <span className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-stone-700" />
                          Task Instructions
                        </span>
                        <span className="text-xs font-mono font-semibold text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                          Minimum {selectedTopic.min_words} words
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-stone-900 tracking-tight">
                        {selectedTopic.title}
                      </h2>

                      {/* Prompt wording styled like real paper booklet */}
                      <div className="bg-[var(--ui-subtle)] rounded-[var(--ui-radius-media)] p-4 text-[var(--ui-heading)] text-sm leading-relaxed whitespace-pre-line font-serif">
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
                            Academic Vocabulary Reference:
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
                                  title={`Listen to pronunciation of ${v.term}`}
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
                  <section className="flex-1 min-h-0 flex flex-col">
                      <EssayEditor
                        topic={selectedTopic}
                        essay={essay}
                        onChangeEssay={setEssay}
                        onSubmit={handleSubmitEssay}
                        isLoading={isLoading}
                        hasApiKey={Boolean(apiKey)}
                        onOpenSettings={() => setIsSettingsOpen(true)}
                        isTimed={isTimedMode}
                      />
                  </section>
                </div>
              </div>
            )}

            {/* 1C. RESULT REPORT VIEW: Deep Feedback & Band Descriptors */}
            {examMode === 'results' && gradingResult && (
              <div className="harmonize max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                  <button
                    onClick={() => setExamMode('catalog')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-stone-700 bg-[#ffffff] hover:bg-stone-100 transition-colors border border-stone-200 shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Return to Test Bank</span>
                  </button>

                  <span className="text-xs font-mono font-medium text-stone-500">
                    Official Rubric Assessment Complete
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
          <div className={isReadingExam ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'}>
            <ReadingModule
              onOpenDictionary={handleOpenDictionary}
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
          <div className="harmonize max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

      {/* Workspace footer */}
      {examMode !== 'exam' && !isReadingExam && (
        <footer className="workspace-footer">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
            <span>IELTS Tutor</span>
            <div>Your practice. Your pace.</div>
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
        customApiKey={apiKey}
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
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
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
    </div>
  );
}
