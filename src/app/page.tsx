'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { TopicCard } from '@/components/TopicCard';
import { EssayEditor } from '@/components/EssayEditor';
import { GradingResultView } from '@/components/GradingResultView';
import { TopicLibraryModal } from '@/components/TopicLibraryModal';
import { SettingsModal } from '@/components/SettingsModal';
import { HistoryView } from '@/components/HistoryView';
import { ReadingModule } from '@/components/ReadingModule';
import { Task1Chart } from '@/components/Task1Chart';
import { DictionaryModal } from '@/components/DictionaryModal';
import { SelectionLookupTooltip } from '@/components/SelectionLookupTooltip';
import { ExamModeModal } from '@/components/ExamModeModal';
import { DEFAULT_TOPICS } from '@/data/defaultTopics';
import { IELTSTopic, IELTSGradingResult, SubmissionHistoryItem } from '@/types/ielts';
import { ReadingSubmissionHistoryItem } from '@/types/reading';
import { playPronunciation } from '@/lib/speech';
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
  Workflow
} from 'lucide-react';

function TopicPromptVisual({ topic }: { topic: IELTSTopic }) {
  if (topic.type === 'task1_academic') {
    const isLine = topic.chart_type?.toLowerCase().includes('line') || topic.chart_config?.type === 'line';
    const isBar = topic.chart_type?.toLowerCase().includes('bar') || topic.chart_config?.type === 'bar';
    const isPie = topic.chart_type?.toLowerCase().includes('pie') || topic.chart_config?.type === 'pie';
    const isProcess = topic.chart_type?.toLowerCase().includes('process') || topic.chart_config?.type === 'process';

    return (
      <div className="relative h-36 w-full bg-slate-900 overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#ebe6df] group-hover:bg-slate-950 transition-colors">
        {/* Top Badges */}
        <div className="flex items-center justify-between z-10">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-400 bg-sky-950/80 border border-sky-800/80 px-2 py-0.5 rounded">
            TASK 1 VISUAL PROMPT
          </span>
          <span className="text-[10px] font-bold text-slate-300 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60">
            {topic.chart_type || 'Academic Visual'}
          </span>
        </div>

        {/* Center SVG Graphic Preview */}
        <div className="flex-1 flex items-center justify-center py-1">
          {isLine && (
            <svg viewBox="0 0 200 60" className="w-full h-full opacity-90 stroke-current">
              <line x1="10" y1="10" x2="190" y2="10" stroke="#334155" strokeDasharray="3 3" strokeWidth="0.8" />
              <line x1="10" y1="30" x2="190" y2="30" stroke="#334155" strokeDasharray="3 3" strokeWidth="0.8" />
              <line x1="10" y1="50" x2="190" y2="50" stroke="#334155" strokeDasharray="3 3" strokeWidth="0.8" />
              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="15,48 50,38 90,26 130,22 165,15 185,12"
              />
              <polyline
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="15,16 50,22 90,32 130,36 165,42 185,46"
              />
              <circle cx="90" cy="26" r="3" fill="#38bdf8" />
              <circle cx="165" cy="15" r="3" fill="#38bdf8" />
              <circle cx="90" cy="32" r="3" fill="#34d399" />
              <circle cx="165" cy="42" r="3" fill="#34d399" />
            </svg>
          )}

          {isBar && (
            <svg viewBox="0 0 200 60" className="w-full h-full opacity-90">
              <line x1="10" y1="54" x2="190" y2="54" stroke="#475569" strokeWidth="1" />
              <rect x="25" y="24" width="12" height="30" rx="2" fill="#38bdf8" />
              <rect x="39" y="14" width="12" height="40" rx="2" fill="#818cf8" />
              <rect x="70" y="30" width="12" height="24" rx="2" fill="#38bdf8" />
              <rect x="84" y="20" width="12" height="34" rx="2" fill="#818cf8" />
              <rect x="115" y="18" width="12" height="36" rx="2" fill="#38bdf8" />
              <rect x="129" y="8" width="12" height="46" rx="2" fill="#818cf8" />
              <rect x="160" y="34" width="12" height="20" rx="2" fill="#38bdf8" />
              <rect x="174" y="22" width="12" height="32" rx="2" fill="#818cf8" />
            </svg>
          )}

          {isPie && (
            <div className="flex items-center justify-center gap-6 w-full h-full">
              <svg viewBox="0 0 60 60" className="w-14 h-14 transform -rotate-90 flex-shrink-0">
                <circle cx="30" cy="30" r="22" fill="none" stroke="#334155" strokeWidth="10" />
                <circle
                  cx="30"
                  cy="30"
                  r="22"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="10"
                  strokeDasharray="42 100"
                  strokeDashoffset="0"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="22"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="10"
                  strokeDasharray="32 100"
                  strokeDashoffset="-42"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="22"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="10"
                  strokeDasharray="26 100"
                  strokeDashoffset="-74"
                />
              </svg>
              <div className="space-y-0.5 text-[10px] text-slate-300 font-sans">
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-xs bg-sky-400" />Housing (35%)</div>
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
                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-1.5 text-center flex-1">
                    <span className="text-[8px] font-extrabold text-indigo-400 block uppercase">STEP {s.n}</span>
                    <span className="text-[10px] font-bold text-slate-200 block truncate">{s.l}</span>
                  </div>
                  {idx < 3 && <span className="text-slate-500 text-xs font-bold">→</span>}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* Bottom subtle bar */}
        <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between z-10 pt-1 border-t border-slate-800/80">
          <span>Figure 1 • Source: National Statistics</span>
          <span className="text-sky-400 font-semibold">Ready to synthesize</span>
        </div>
      </div>
    );
  }

  if (topic.type === 'task2') {
    return (
      <div className="relative h-36 w-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#ebe6df] group-hover:from-slate-950 group-hover:to-slate-950 transition-colors">
        <div className="flex items-center justify-between z-10">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-300 bg-purple-950/80 border border-purple-800/80 px-2 py-0.5 rounded">
            TASK 2 ESSAY PROMPT
          </span>
          <span className="text-[10px] font-bold text-slate-300 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60">
            {topic.category || 'Discursive Essay'}
          </span>
        </div>

        {/* Center Graphic */}
        <div className="flex items-center justify-center gap-4 py-1">
          <div className="w-11 h-11 rounded-xl bg-purple-900/40 border border-purple-500/30 flex items-center justify-center text-purple-300 shadow-xs">
            <PenTool className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-slate-100 block">Structured Academic Argument</span>
            <span className="text-[10px] text-slate-400 block">Introduction • Body Arguments • Balanced Conclusion</span>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between z-10 pt-1 border-t border-slate-800/80">
          <span>Minimum 250 Words</span>
          <span className="text-purple-400 font-semibold">40 Minutes Target</span>
        </div>
      </div>
    );
  }

  // Task 1 General (Letters)
  return (
    <div className="relative h-36 w-full bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#ebe6df] group-hover:from-slate-950 group-hover:to-slate-950 transition-colors">
      <div className="flex items-center justify-between z-10">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded">
          TASK 1 LETTER PROMPT
        </span>
        <span className="text-[10px] font-bold text-slate-300 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60">
          General Training
        </span>
      </div>

      <div className="flex items-center justify-center gap-4 py-1">
        <div className="w-11 h-11 rounded-xl bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center text-emerald-300 shadow-xs">
          <Mail className="w-5 h-5" />
        </div>
        <div className="space-y-0.5">
          <span className="text-xs font-bold text-slate-100 block">Formal / Semi-formal Correspondence</span>
          <span className="text-[10px] text-slate-400 block">Purpose • Specific Details • Requested Resolution</span>
        </div>
      </div>

      <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between z-10 pt-1 border-t border-slate-800/80">
        <span>Minimum 150 Words</span>
        <span className="text-emerald-400 font-semibold">20 Minutes Target</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [selectedTopic, setSelectedTopic] = useState<IELTSTopic>(DEFAULT_TOPICS[0]);
  const [essay, setEssay] = useState<string>('');
  const [gradingResult, setGradingResult] = useState<IELTSGradingResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);

  // Global Navigation: 'writing' | 'reading' | 'history'
  const [activeTab, setActiveTab] = useState<'writing' | 'reading' | 'history'>('writing');

  // Exam Workflow State: 'catalog' | 'exam' | 'results'
  const [examMode, setExamMode] = useState<'catalog' | 'exam' | 'results'>('catalog');
  const [isReadingExam, setIsReadingExam] = useState<boolean>(false);

  // Timing Mode: Timed (true) vs Untimed (false)
  const [isTimedMode, setIsTimedMode] = useState<boolean>(true);
  const [pendingTopic, setPendingTopic] = useState<IELTSTopic | null>(null);
  const [isModeModalOpen, setIsModeModalOpen] = useState<boolean>(false);

  // Filter in Catalog
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'task2' | 'task1_academic' | 'task1_general'>('all');

  // Modals
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isTopicModalOpen, setIsTopicModalOpen] = useState<boolean>(false);
  const [isDictionaryOpen, setIsDictionaryOpen] = useState<boolean>(false);
  const [dictionaryWord, setDictionaryWord] = useState<string>('');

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
    setEssay('');
    setGradingResult(null);
    setExamMode('exam');
  };

  const handlePromptSelectMode = (topic: IELTSTopic) => {
    setPendingTopic(topic);
    setIsModeModalOpen(true);
  };

  const handleExitExam = () => {
    if (essay.trim().length > 0) {
      const confirmed = window.confirm('Are you sure you want to quit the current exam? Any unsaved progress will be lost.');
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

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-slate-900">
      {/* Navbar: only rendered when not in live exam mode to keep exam distraction-free */}
      {examMode !== 'exam' && !isReadingExam && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'writing') setExamMode('catalog');
          }}
          onOpenSettings={() => setIsSettingsOpen(true)}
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

        {/* ======================================================== */}
        {/* VIEW 1: WRITING MODULE                                  */}
        {/* ======================================================== */}
        {activeTab === 'writing' && (
          <>
            {/* 1A. CATALOG VIEW: Browse & Select Test Prompt */}
            {examMode === 'catalog' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
                {/* Editorial Hero Header (Figma Design) */}
                <div className="flex flex-col lg:flex-row items-start justify-between gap-8 pt-2 pb-2">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-5 h-[2px] bg-[#2563eb] inline-block" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">
                        Official Item Pool
                      </span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#181c22] tracking-tight leading-[1.15]">
                      IELTS Writing<br />Examination
                    </h1>
                    <p className="text-xs sm:text-sm text-[#575e6d] mt-3.5 max-w-xl leading-relaxed">
                      Choose an authentic exam task below. You can take it under <strong>Timed Exam</strong> conditions (countdown timer) or as <strong>Untimed Practice</strong> at your own pace.
                    </p>
                  </div>

                  {/* Right Floating Card: "Make every word count." */}
                  <div className="bg-white rounded-2xl border border-[#ebe6df] p-5 sm:p-6 shadow-xs max-w-sm w-full space-y-4 flex-shrink-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm sm:text-base text-[#181c22]">
                        Make every word count.
                      </h3>
                      <PenTool className="w-4 h-4 text-[#2563eb]" />
                    </div>

                    <div className="space-y-3.5 pt-1">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#e8effe] text-[#2563eb] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Clock className="w-4 h-4 text-[#2563eb]" />
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-[#181c22]">Timed Exam</h4>
                          <p className="text-[11px] text-[#575e6d] leading-snug">
                            Build speed and stamina under test conditions.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <BookOpen className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-[#181c22]">Untimed Practice</h4>
                          <p className="text-[11px] text-[#575e6d] leading-snug">
                            Focus on cohesion, vocabulary, and structure.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section Toolbar: "Choose your writing challenge" + "+ Draft New Topic" */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-xl font-bold text-[#181c22] tracking-tight">
                        Choose your writing challenge
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#e8effe] text-[#2563eb] border border-[#dbe4fc]">
                        {filteredTopics.length} Topics Ready
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#8c94a4] font-medium hidden md:inline">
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

                  {/* Filter Tabs */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {[
                      { id: 'all', label: `All Tasks (${DEFAULT_TOPICS.length})` },
                      { id: 'task2', label: 'Task 2 (Essay)' },
                      { id: 'task1_academic', label: 'Task 1 Academic (Charts & Graphs)' },
                      { id: 'task1_general', label: 'Task 1 General (Letters)' },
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
                </div>

                {/* Cards Grid with Timed & Untimed Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                  {filteredTopics.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-[#ebe6df] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-slate-350 transition-all duration-200 flex flex-col justify-between group"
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
                            <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wide">
                              {item.category || (item.type === 'task2' ? 'Academic Essay' : 'Visual Task')}
                            </span>
                            <div className="flex items-center gap-2 text-xs text-[#8c94a4] font-mono tabular-nums">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-slate-400" />
                                {item.time_limit_minutes}m
                              </span>
                              <span>•</span>
                              <span>{item.min_words}w</span>
                            </div>
                          </div>

                          {/* Title */}
                          <h3 className="font-extrabold text-[#181c22] text-base leading-snug group-hover:text-[#2563eb] transition-colors line-clamp-2">
                            {item.title}
                          </h3>

                          {/* Prompt Excerpt */}
                          <p className="text-xs text-[#575e6d] line-clamp-3 leading-relaxed">
                            {item.prompt}
                          </p>
                        </div>

                        {/* 2 Options Direct on Each Card */}
                        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => handleStartExamWithMode(item, true)}
                            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-[#2563eb] hover:bg-[#1d4ed8] shadow-xs transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                            title="Simulate official exam with countdown timer"
                          >
                            <Clock className="w-3.5 h-3.5 text-white/90" />
                            <span>Timed ({item.time_limit_minutes}m)</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleStartExamWithMode(item, false)}
                            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-[#ebe6df] shadow-2xs transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                            title="Self-paced practice without time limits"
                          >
                            <BookOpen className="w-3.5 h-3.5 text-slate-600" />
                            <span>Untimed</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Callout Banner (Figma Design) */}
                <div className="bg-[#edf7f2] border border-[#cbe4d6] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-emerald-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#181c22]">
                        A little planning goes a long way.
                      </h4>
                      <p className="text-xs text-[#575e6d] mt-0.5">
                        Use Untimed Practice to organize your ideas before you challenge yourself against the clock.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('history')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 px-3.5 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all flex-shrink-0 cursor-pointer"
                  >
                    <span>View practice records</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* 1B. REAL EXAM ROOM: ONLY THIS TEST APPEARS ON SCREEN */}
            {examMode === 'exam' && (
              <div className="min-h-screen bg-[#f1f5f9] flex flex-col">
                {/* Official Exam Header - Authentic British Council / IDP CD-IELTS styling */}
                <div className="bg-[#0c2340] text-white px-6 py-3 flex items-center justify-between sticky top-0 z-30 shadow-md border-b border-white/10 flex-wrap gap-3">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleExitExam}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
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
                          isTimedMode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-300 hover:text-white'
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
                          !isTimedMode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-300 hover:text-white'
                        }`}
                        title="Untimed practice mode"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Untimed</span>
                      </button>
                    </div>

                    <button
                      onClick={() => handleOpenDictionary()}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-200 bg-sky-900/70 hover:bg-sky-800 rounded-lg border border-sky-700/60 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-sm"
                      title="Look up words in Oxford & Cambridge Dictionaries"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-sky-300" />
                      <span>Lexicon (OALD / CALD)</span>
                    </button>
                  </div>
                </div>

                {/* Exam Split Screen */}
                <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left Panel: Examination Task Prompt & Chart */}
                    <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 shadow-sm space-y-4 max-h-[85vh] overflow-y-auto">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-slate-700" />
                          Task Instructions
                        </span>
                        <span className="text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          Minimum {selectedTopic.min_words} words
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                        {selectedTopic.title}
                      </h2>

                      {/* Prompt wording styled like real paper booklet */}
                      <div className="bg-slate-50 border-l-4 border-slate-800 rounded-r-lg p-4 text-slate-800 text-sm leading-relaxed whitespace-pre-line font-serif">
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
                        <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                          <span className="font-bold text-slate-800 block mb-2">
                            Academic Vocabulary Reference:
                          </span>
                          <div className="space-y-1.5">
                            {selectedTopic.suggested_vocabulary.map((v, i) => (
                              <div key={i} className="text-slate-600 flex items-start justify-between gap-2">
                                <div>
                                  <strong className="text-slate-900">{v.term}:</strong> {v.definition}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => playPronunciation(v.term)}
                                  className="p-1 rounded text-slate-400 hover:text-[#2b52d4] hover:bg-slate-200 transition-colors flex-shrink-0 cursor-pointer"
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

                    {/* Right Panel: Clean Exam Writing Area */}
                    <div className="lg:col-span-7">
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
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 1C. RESULT REPORT VIEW: Deep Feedback & Band Descriptors */}
            {examMode === 'results' && gradingResult && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <button
                    onClick={() => setExamMode('catalog')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 transition-colors border border-slate-200 shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Return to Test Bank</span>
                  </button>

                  <span className="text-xs font-mono font-medium text-slate-500">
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
      </main>

      {/* Footer (Figma Style) */}
      {examMode !== 'exam' && !isReadingExam && (
        <footer className="border-t border-[#ebe6df] bg-white py-6 mt-12 text-xs text-[#8c94a4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
            <div className="flex items-center gap-2">
              <strong className="text-[#181c22]">IELTS™ Portal</strong>
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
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
    </div>
  );
}
