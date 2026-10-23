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
  Volume2
} from 'lucide-react';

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
                {/* Clean Editorial Header */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200 uppercase tracking-wide">
                        Official Item Pool
                      </span>
                      <span className="text-xs text-slate-500">
                        Select a task with Timed Exam or Untimed Practice
                      </span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      IELTS Writing Examination
                    </h1>
                    <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                      Choose an authentic exam task below. You can take it under <strong>Timed Exam</strong> conditions (countdown timer) or as <strong>Untimed Practice</strong> at your own pace.
                    </p>
                  </div>

                  <button
                    onClick={handleGenerateAITopic}
                    disabled={isGeneratingAI}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-bold text-xs sm:text-sm text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm transition-all disabled:opacity-50 whitespace-nowrap active:scale-95"
                  >
                    <RotateCw className={`w-4 h-4 text-sky-700 ${isGeneratingAI ? 'animate-spin' : ''}`} />
                    <span>{isGeneratingAI ? 'Drafting Topic...' : 'Draft New Topic'}</span>
                  </button>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {[
                    { id: 'all', label: 'All Tasks' },
                    { id: 'task2', label: 'Task 2 (Essay)' },
                    { id: 'task1_academic', label: 'Task 1 Academic (Charts & Graphs)' },
                    { id: 'task1_general', label: 'Task 1 General (Letters)' },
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

                {/* Cards Grid with Timed & Untimed Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTopics.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_24px_-8px_rgba(15,23,42,0.08),0_4px_6px_-2px_rgba(15,23,42,0.03)] hover:border-slate-350 transition-all duration-200 group"
                    >
                      <div
                        onClick={() => handlePromptSelectMode(item)}
                        className="cursor-pointer"
                      >
                        {/* Meta Tags */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-md border ${
                            item.type === 'task2'
                              ? 'bg-purple-50 text-purple-800 border-purple-200'
                              : item.type === 'task1_academic'
                              ? 'bg-sky-50 text-sky-800 border-sky-200'
                              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          }`}>
                            {item.type === 'task2' ? 'Task 2 Essay' : item.type === 'task1_academic' ? 'Task 1 Academic' : 'Task 1 General'}
                          </span>

                          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              {item.time_limit_minutes}m
                            </span>
                            <span>•</span>
                            <span>{item.min_words}w</span>
                          </div>
                        </div>

                        {item.chart_type && (
                          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 mb-2.5">
                            <BarChart2 className="w-3 h-3 text-sky-700" />
                            {item.chart_type}
                          </div>
                        )}

                        <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-sky-800 transition-colors line-clamp-2">
                          {item.title}
                        </h3>

                        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                          {item.prompt}
                        </p>
                      </div>

                      {/* 2 Options Direct on Each Card */}
                      <div className="grid grid-cols-2 gap-2 mt-2 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleStartExamWithMode(item, true)}
                          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                          title="Simulate official exam with countdown timer"
                        >
                          <Clock className="w-3.5 h-3.5 text-sky-400" />
                          <span>Timed ({item.time_limit_minutes}m)</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStartExamWithMode(item, false)}
                          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 shadow-sm transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                          title="Self-paced practice without time limits"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-slate-600" />
                          <span>Untimed</span>
                        </button>
                      </div>
                    </div>
                  ))}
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

      {/* Global Floating Selection Lookup Tooltip */}
      <SelectionLookupTooltip onLookup={handleOpenDictionary} />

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
