'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Navbar, AppTab } from '@/components/Navbar';
import { GuidesView } from '@/components/GuidesView';
import { MistakesView } from '@/components/MistakesView';
import { AchievementsView } from '@/components/AchievementsView';
import { VocabTrainer } from '@/components/VocabTrainer';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Dashboard } from '@/components/Dashboard';
import { EditorialHero } from '@/components/EditorialHero';
import { TopicCard } from '@/components/TopicCard';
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
  Mail,
  Workflow,
  Search,
  Award
} from 'lucide-react';

function TopicPromptVisual({ topic }: { topic: IELTSTopic }) {
  if (topic.type === 'task1_academic') {
    const isLine = topic.chart_type?.toLowerCase().includes('line') || topic.chart_config?.type === 'line';
    const isBar = topic.chart_type?.toLowerCase().includes('bar') || topic.chart_config?.type === 'bar';
    const isPie = topic.chart_type?.toLowerCase().includes('pie') || topic.chart_config?.type === 'pie';
    const isProcess = topic.chart_type?.toLowerCase().includes('process') || topic.chart_config?.type === 'process';

    return (
      <div className="relative h-36 w-full bg-[#f1f4f8] overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#e5e7eb] group-hover:bg-[#eff6ff] transition-colors">
        {/* Top Badges */}
        <div className="flex items-center justify-between z-10">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8] bg-[#eff6ff] border border-[#bfdbfe] px-2 py-0.5 rounded">
            TASK 1 VISUAL PROMPT
          </span>
          <span className="text-[10px] font-bold text-[#6b6b6b] bg-[#ffffff] px-2 py-0.5 rounded border border-[#e5e7eb]">
            {topic.chart_type || 'Academic Visual'}
          </span>
        </div>

        {/* Center SVG Graphic Preview */}
        <div className="flex-1 flex items-center justify-center py-1">
          {isLine && (
            <svg viewBox="0 0 200 60" className="w-full h-full opacity-90 stroke-current">
              <line x1="10" y1="10" x2="190" y2="10" stroke="#dcdfe4" strokeDasharray="3 3" strokeWidth="0.8" />
              <line x1="10" y1="30" x2="190" y2="30" stroke="#dcdfe4" strokeDasharray="3 3" strokeWidth="0.8" />
              <line x1="10" y1="50" x2="190" y2="50" stroke="#dcdfe4" strokeDasharray="3 3" strokeWidth="0.8" />
              <polyline
                fill="none"
                stroke="#93c5fd"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="15,48 50,38 90,26 130,22 165,15 185,12"
              />
              <polyline
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="15,16 50,22 90,32 130,36 165,42 185,46"
              />
              <circle cx="90" cy="26" r="3" fill="#93c5fd" />
              <circle cx="165" cy="15" r="3" fill="#93c5fd" />
              <circle cx="90" cy="32" r="3" fill="#60a5fa" />
              <circle cx="165" cy="42" r="3" fill="#60a5fa" />
            </svg>
          )}

          {isBar && (
            <svg viewBox="0 0 200 60" className="w-full h-full opacity-90">
              <line x1="10" y1="54" x2="190" y2="54" stroke="#a6a6a6" strokeWidth="1" />
              <rect x="25" y="24" width="12" height="30" rx="2" fill="#93c5fd" />
              <rect x="39" y="14" width="12" height="40" rx="2" fill="#ffd84d" />
              <rect x="70" y="30" width="12" height="24" rx="2" fill="#93c5fd" />
              <rect x="84" y="20" width="12" height="34" rx="2" fill="#ffd84d" />
              <rect x="115" y="18" width="12" height="36" rx="2" fill="#93c5fd" />
              <rect x="129" y="8" width="12" height="46" rx="2" fill="#ffd84d" />
              <rect x="160" y="34" width="12" height="20" rx="2" fill="#93c5fd" />
              <rect x="174" y="22" width="12" height="32" rx="2" fill="#ffd84d" />
            </svg>
          )}

          {isPie && (
            <div className="flex items-center justify-center gap-6 w-full h-full">
              <svg viewBox="0 0 60 60" className="w-14 h-14 transform -rotate-90 flex-shrink-0">
                <circle cx="30" cy="30" r="22" fill="none" stroke="#dcdfe4" strokeWidth="10" />
                <circle
                  cx="30"
                  cy="30"
                  r="22"
                  fill="none"
                  stroke="#93c5fd"
                  strokeWidth="10"
                  strokeDasharray="42 100"
                  strokeDashoffset="0"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="22"
                  fill="none"
                  stroke="#ffc800"
                  strokeWidth="10"
                  strokeDasharray="32 100"
                  strokeDashoffset="-42"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="22"
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth="10"
                  strokeDasharray="26 100"
                  strokeDashoffset="-74"
                />
              </svg>
              <div className="space-y-0.5 text-[10px] text-[#6b6b6b] font-sans">
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-xs bg-brand-400" />Housing (35%)</div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-xs bg-amber-400" />Food & Dining (28%)</div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-xs bg-emerald-400" />Transport (22%)</div>
              </div>
            </div>
          )}

          {isProcess && (
            <div className="flex items-center justify-center gap-1.5 w-full px-2">
              {[
                { n: '1', l: 'Plucking' },
                { n: '2', l: 'Withering' },
                { n: '3', l: 'Rolling' },
                { n: '4', l: 'Drying' },
              ].map((s, idx) => (
                <React.Fragment key={s.n}>
                  <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-1.5 text-center flex-1">
                    <span className="text-[8px] font-bold text-[#1d4ed8] block uppercase">STEP {s.n}</span>
                    <span className="text-[10px] font-bold text-[#4b4b4b] block truncate">{s.l}</span>
                  </div>
                  {idx < 3 && <span className="text-[#a6a6a6] text-xs font-bold">→</span>}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* Bottom subtle bar */}
        <div className="text-[10px] text-[#8a8a8a] font-mono flex items-center justify-between z-10 pt-1 border-t border-[#e5e7eb]">
          <span>Figure 1 • Source: National Statistics</span>
          <span className="text-[#1d4ed8] font-semibold">Ready to synthesize</span>
        </div>
      </div>
    );
  }

  if (topic.type === 'task2') {
    return (
      <div className="relative h-36 w-full bg-gradient-to-br from-[#ce82ff] to-[#a560e8] overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#e5e7eb] group-hover:from-[#c06cf7] transition-colors">
        <div className="flex items-center justify-between z-10">
          <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-white/20 border border-white/30 px-2 py-0.5 rounded">
            TASK 2 ESSAY PROMPT
          </span>
          <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-0.5 rounded border border-white/30">
            {topic.category || 'Discursive Essay'}
          </span>
        </div>

        {/* Center Graphic */}
        <div className="flex items-center justify-center gap-4 py-1">
          <div className="w-11 h-11 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center text-white shadow-xs">
            <PenTool className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-white block">Structured Academic Argument</span>
            <span className="text-[10px] text-white/80 block">Introduction • Body Arguments • Balanced Conclusion</span>
          </div>
        </div>

        <div className="text-[10px] text-white/80 font-mono flex items-center justify-between z-10 pt-1 border-t border-white/20">
          <span>Minimum 250 Words</span>
          <span className="text-white font-semibold">40 Minutes Target</span>
        </div>
      </div>
    );
  }

  // Task 1 General (Letters)
  return (
    <div className="relative h-36 w-full bg-gradient-to-br from-[#14b8a6] to-[#0d9488] overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#e5e7eb] group-hover:from-[#0fa597] transition-colors">
      <div className="flex items-center justify-between z-10">
        <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-white/20 border border-white/30 px-2 py-0.5 rounded">
          TASK 1 LETTER PROMPT
        </span>
        <span className="text-[10px] font-bold text-white bg-white/20 px-2 py-0.5 rounded border border-white/30">
          General Training
        </span>
      </div>

      <div className="flex items-center justify-center gap-4 py-1">
        <div className="w-11 h-11 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center text-white shadow-xs">
          <Mail className="w-5 h-5" />
        </div>
        <div className="space-y-0.5">
          <span className="text-xs font-bold text-white block">Formal / Semi-formal Correspondence</span>
          <span className="text-[10px] text-white/80 block">Purpose • Specific Details • Requested Resolution</span>
        </div>
      </div>

      <div className="text-[10px] text-white/80 font-mono flex items-center justify-between z-10 pt-1 border-t border-white/20">
        <span>Minimum 150 Words</span>
        <span className="text-white font-semibold">20 Minutes Target</span>
      </div>
    </div>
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
    <div className="min-h-screen flex flex-col bg-[#f7f9fc] text-stone-900">
      {/* Navbar: only rendered when not in live exam mode to keep exam distraction-free */}
      {examMode !== 'exam' && !isReadingExam && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'writing') setExamMode('catalog');
            if (tab === 'reading') setReadingPreset(null);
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
            onGoVocab={() => setActiveTab('vocab')}
            onGoGuides={() => setActiveTab('guides')}
            onGoAchievements={() => setActiveTab('achievements')}
            onGoMistakes={() => setActiveTab('mistakes')}
            onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
          />
        )}

        {activeTab === 'guides' && (
          <GuidesView
            onPractiseType={handlePractiseType}
            onGoWriting={() => {
              setActiveTab('writing');
              setExamMode('catalog');
            }}
          />
        )}

        {activeTab === 'mistakes' && (
          <MistakesView
            onPractiseType={handlePractiseType}
            onGoGuides={() => setActiveTab('guides')}
            onGoReading={() => {
              setReadingPreset(null);
              setActiveTab('reading');
            }}
          />
        )}

        {activeTab === 'achievements' && <AchievementsView />}

        {activeTab === 'vocab' && <VocabTrainer onOpenDictionary={(w) => handleOpenDictionary(w)} />}

        {/* ======================================================== */}
        {/* VIEW 1: WRITING MODULE                                  */}
        {/* ======================================================== */}
        {activeTab === 'writing' && (
          <>
            {/* 1A. CATALOG VIEW: Browse & Select Test Prompt */}
            {examMode === 'catalog' && (
              <div className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
                <EditorialHero
                  kicker="Academic & General Writing"
                  title={
                    <>
                      Write with an <em>examiner’s eye.</em>
                    </>
                  }
                  subtitle="Write under real exam conditions or at your own pace, then get band scores for all four criteria, line-by-line corrections and an upgraded model answer."
                  stats={[
                    { value: DEFAULT_TOPICS.length, label: 'Prompts' },
                    { value: history.length, label: 'Submitted' },
                    {
                      value: history.length
                        ? (Math.round((history.reduce((s, h) => s + h.result.overall_band, 0) / history.length) * 2) / 2).toFixed(1)
                        : '–',
                      label: 'Average band',
                    },
                  ]}
                  tone="purple"
                  icon={<PenTool className="w-7 h-7" />}
                />

                {/* Section Toolbar: "Choose your writing challenge" + "+ Draft New Topic" */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-xl font-bold text-[#3c3c3c] tracking-tight">
                        Choose your writing challenge
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#eff6ff] text-[#1d4ed8] border border-[#bfdbfe]">
                        {searchedTopics.length} Topics Ready
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#8a8a8a] font-medium hidden md:inline">
                        One task. A little more mastery.
                      </span>
                      <button
                        onClick={handleGenerateAITopic}
                        disabled={isGeneratingAI}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#2563eb] hover:bg-[#1d4ed8] shadow-xs transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer disabled:opacity-50"
                      >
                        <RotateCw className={`w-3.5 h-3.5 ${isGeneratingAI ? 'animate-spin' : ''}`} />
                        <span>{isGeneratingAI ? 'Drafting Topic...' : '+ Draft New Topic'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Filter Tabs + Search */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 flex-1 min-w-0">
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
                            onClick={() => setCatalogFilter(f.id as any)}
                            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 ease-out whitespace-nowrap active:scale-[0.98] cursor-pointer ${
                              isActive
                                ? 'bg-[#1e40af] text-white shadow-xs font-bold'
                                : 'bg-[#ffffff] border border-[#e5e7eb] text-stone-700 hover:bg-stone-50'
                            }`}
                          >
                            {f.label}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                      <div className="relative flex-1 min-w-0 sm:flex-none sm:w-56">
                        <Search className="w-3.5 h-3.5 text-[#8a8a8a] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={writingSearch}
                          onChange={(e) => setWritingSearch(e.target.value)}
                          placeholder="Search prompts..."
                          className="h-9 w-full rounded-lg border border-[#e5e7eb] bg-[#ffffff] text-sm pl-9 pr-3 text-[#3c3c3c] placeholder:text-[#8a8a8a] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#60a5fa]"
                        />
                      </div>
                      <span className="text-[11px] text-[#8a8a8a] whitespace-nowrap flex-shrink-0">
                        Showing {searchedTopics.length} of {filteredTopics.length}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cards Grid with Timed & Untimed Options */}
                {searchedTopics.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#bfdbfe] bg-[#ffffff] px-6 py-12 text-center">
                    <p className="text-sm font-semibold text-[#6b6b6b]">
                      No prompts match &quot;{writingSearch.trim()}&quot;
                    </p>
                    <button
                      type="button"
                      onClick={() => setWritingSearch('')}
                      className="mt-2 text-sm font-bold text-[#1d4ed8] hover:underline cursor-pointer"
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                    {searchedTopics.map((item) => {
                      const bestBand = bestBandByTitle[item.title];
                      return (
                        <div
                          key={item.id}
                          className="bg-[#ffffff] border border-[#e5e7eb] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-stone-350 transition-all duration-200 flex flex-col justify-between group"
                        >
                          {/* Top Visual Box */}
                          <TopicPromptVisual topic={item} />

                          {/* Card Body */}
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
                            <div
                              onClick={() => handlePromptSelectMode(item)}
                              className="cursor-pointer space-y-2"
                            >
                              {/* Category & Stats */}
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold text-[#1d4ed8] uppercase tracking-wide">
                                  {item.category || (item.type === 'task2' ? 'Academic Essay' : 'Visual Task')}
                                </span>
                                <div className="flex items-center gap-2 text-xs text-[#8a8a8a] font-mono tabular-nums">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-stone-400" />
                                    {item.time_limit_minutes}m
                                  </span>
                                  <span>•</span>
                                  <span>{item.min_words}w</span>
                                </div>
                              </div>

                              {/* Best Band */}
                              {bestBand !== undefined && (
                                <div>
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#eff6ff] border border-[#bfdbfe] text-[11px] font-bold text-[#1d4ed8]">
                                    <Award className="w-3 h-3" />
                                    Best · Band {bestBand.toFixed(1)}
                                  </span>
                                </div>
                              )}

                              {/* Title */}
                              <h3 className="font-bold text-[#3c3c3c] text-base leading-snug group-hover:text-[#1d4ed8] transition-colors line-clamp-2">
                                {item.title}
                              </h3>

                              {/* Prompt Excerpt */}
                              <p className="text-xs text-[#6b6b6b] line-clamp-3 leading-relaxed">
                                {item.prompt}
                              </p>
                            </div>

                            {/* 2 Options Direct on Each Card */}
                            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-stone-100">
                              <button
                                type="button"
                                onClick={() => handleStartExamWithMode(item, true)}
                                className="btn-3d flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold uppercase tracking-wide text-white bg-[#ce82ff] border-[#a560e8] cursor-pointer"
                                title="Simulate official exam with countdown timer"
                              >
                                <Clock className="w-3.5 h-3.5 text-white/90" />
                                <span>Timed ({item.time_limit_minutes}m)</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleStartExamWithMode(item, false)}
                                className="btn-3d flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold uppercase tracking-wide text-[#4b4b4b] bg-white border-2 border-[#e5e7eb] border-b-[#dcdfe4] hover:bg-[#f7f9fc] cursor-pointer"
                                title="Self-paced practice without time limits"
                              >
                                <BookOpen className="w-3.5 h-3.5 text-[#6b6b6b]" />
                                <span>Untimed</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Bottom Callout Banner (Figma Design) */}
                <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#ffffff] text-[#1d4ed8] flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-[#1d4ed8]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#3c3c3c]">
                        A little planning goes a long way.
                      </h4>
                      <p className="text-xs text-[#6b6b6b] mt-0.5">
                        Use Untimed Practice to organize your ideas before you challenge yourself against the clock.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('history')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-3.5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] transition-all flex-shrink-0 cursor-pointer"
                  >
                    <span>View practice records</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* 1B. REAL EXAM ROOM: ONLY THIS TEST APPEARS ON SCREEN */}
            {examMode === 'exam' && (
              <div className="min-h-screen lg:h-screen bg-[#ffffff] flex flex-col lg:overflow-hidden">
                {/* Official Exam Header - CD-IELTS styling */}
                <div className="bg-[#1e40af] text-white px-6 py-3 flex items-center justify-between z-30 shadow-md border-b border-white/10 flex-wrap gap-3 flex-shrink-0">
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
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-brand-300 font-mono tabular-nums">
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
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand-200 bg-brand-900/70 hover:bg-brand-800 rounded-lg border border-brand-700/60 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-sm"
                      title="Look up words in Oxford & Cambridge Dictionaries"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-brand-300" />
                      <span>Lexicon (OALD / CALD)</span>
                    </button>

                    <ThemeToggle className="!w-8 !h-8 !bg-white/10 !border-white/20 !text-stone-200 hover:!text-white" />
                  </div>
                </div>

                {/* Exam Split Screen: one full-height workspace, task on the left, writing on the right */}
                <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
                  {/* Left Panel: Examination Task Prompt & Chart */}
                  <section className="lg:w-[44%] lg:min-h-0 lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-stone-200 bg-[#ffffff]">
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
                      <div className="bg-stone-50 border-l-4 border-stone-800 rounded-r-lg p-4 text-stone-800 text-sm leading-relaxed whitespace-pre-line font-serif">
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
                                  className="p-1 rounded text-stone-400 hover:text-[#1d4ed8] hover:bg-stone-200 transition-colors flex-shrink-0 cursor-pointer"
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
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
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
                setReadingHistory((prev) => [item, ...prev]);
              }}
              onNavigateHistory={() => setActiveTab('history')}
              presetQuestionType={readingPreset}
            />
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW 3: SUBMISSION ARCHIVE (HISTORY)                    */}
        {/* ======================================================== */}
        {activeTab === 'history' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
          <ProfileView
            readingHistory={readingHistory}
            writingHistory={history}
            onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
            onGoHistory={() => setActiveTab('history')}
            onRestartOnboarding={() => setOnboardingOpen(true)}
          />
        )}
      </main>

      {/* Footer (Figma Style) */}
      {examMode !== 'exam' && !isReadingExam && (
        <footer className="border-t border-[#e5e7eb] bg-[#ffffff] py-6 mt-12 text-xs text-[#8a8a8a]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
            <div className="flex items-center gap-2">
              <strong className="text-[#3c3c3c]">IELTS™ Portal</strong>
              <span className="text-[10px] font-bold tracking-wider uppercase text-stone-400">
                OFFICIAL STANDARD
              </span>
            </div>
            <div>Computer-Delivered IELTS Simulation & Assessment</div>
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
