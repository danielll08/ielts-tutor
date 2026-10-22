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
import { DEFAULT_TOPICS } from '@/data/defaultTopics';
import { IELTSTopic, IELTSGradingResult, SubmissionHistoryItem } from '@/types/ielts';
import {
  AlertCircle,
  X,
  Sparkles,
  ArrowRight,
  BookOpen,
  Clock,
  FileText,
  BarChart2,
  CheckCircle2,
  LogOut,
  ChevronLeft,
  PenTool,
  Play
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

  const handleStartExam = (topic: IELTSTopic) => {
    setSelectedTopic(topic);
    setEssay('');
    setGradingResult(null);
    setExamMode('exam');
  };

  const handleExitExam = () => {
    if (essay.trim().length > 0) {
      const confirmed = window.confirm('Are you sure you want to exit the current exam? Any unsaved progress will be lost.');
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
          category: 'Contemporary Global Affairs',
          customApiKey: apiKey || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate topic with Claude.');
      }

      setSelectedTopic(data);
      setEssay('');
      setGradingResult(null);
      setExamMode('exam');
    } catch (err: any) {
      setErrorBanner(err.message || 'Unable to generate examination prompt. Please verify your API key.');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleSubmitEssay = async () => {
    if (!essay.trim()) return;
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
          chartData: selectedTopic.data_description,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Grading failed.');
      }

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
      try {
        localStorage.removeItem('ielts_submission_history');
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
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      {/* Navbar: only rendered when not in live exam mode to keep exam distraction-free */}
      {examMode !== 'exam' && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'writing') setExamMode('catalog');
          }}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenTopicModal={() => setIsTopicModalOpen(true)}
          onOpenDictionary={() => handleOpenDictionary()}
          hasApiKey={Boolean(apiKey)}
        />
      )}

      {/* Main Container */}
      <main className="flex-1 w-full mx-auto">
        {/* Error Notification */}
        {errorBanner && (
          <div className="max-w-7xl mx-auto px-4 mt-6">
            <div className="bg-rose-950/80 border border-rose-500/50 rounded-2xl p-4 flex items-start justify-between gap-3 text-rose-200 text-sm animate-in fade-in duration-200 shadow-lg">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Error: </span>
                  <span>{errorBanner}</span>
                </div>
              </div>
              <button
                onClick={() => setErrorBanner(null)}
                className="text-rose-400 hover:text-rose-200 p-1"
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
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
                {/* Hero Header */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-950 text-indigo-400 border border-indigo-800 flex items-center gap-1.5 font-mono">
                        <PenTool className="w-3.5 h-3.5" /> Official Test Bank
                      </span>
                      <span className="text-xs text-slate-400">
                        Select a task to enter the real exam simulation
                      </span>
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-tight">
                      IELTS Writing Examination Portal
                    </h1>
                    <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                      Choose any official IELTS prompt below. Once selected, you will enter a clean, distraction-free computer-delivered exam room.
                    </p>
                  </div>

                  <button
                    onClick={handleGenerateAITopic}
                    disabled={isGeneratingAI}
                    className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 hover:from-purple-500 hover:to-indigo-600 shadow-lg shadow-indigo-950 border border-indigo-500/30 transition-all disabled:opacity-50 whitespace-nowrap active:scale-95"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isGeneratingAI ? 'Generating Prompt...' : 'AI Generate Fresh Prompt'}</span>
                  </button>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {[
                    { id: 'all', label: 'All Tasks' },
                    { id: 'task2', label: 'Task 2 (Essay)' },
                    { id: 'task1_academic', label: 'Task 1 Academic (Charts & Graphs)' },
                    { id: 'task1_general', label: 'Task 1 General (Letters)' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setCatalogFilter(f.id as any)}
                      className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap ${
                        catalogFilter === f.id
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900 border border-indigo-500'
                          : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTopics.map((item) => (
                    <div
                      key={item.id}
                      className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/60 hover:bg-slate-800 transition-all shadow-md group"
                    >
                      <div>
                        {/* Meta Tags */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border ${
                            item.type === 'task2'
                              ? 'bg-purple-950/80 text-purple-300 border-purple-800'
                              : item.type === 'task1_academic'
                              ? 'bg-blue-950/80 text-blue-300 border-blue-800'
                              : 'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                          }`}>
                            {item.type === 'task2' ? 'Task 2 Essay' : item.type === 'task1_academic' ? 'Task 1 Academic' : 'Task 1 General'}
                          </span>

                          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-indigo-400" />
                              {item.time_limit_minutes}m
                            </span>
                            <span>•</span>
                            <span>{item.min_words}w</span>
                          </div>
                        </div>

                        {item.chart_type && (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-bold bg-blue-900/40 text-blue-300 border border-blue-700/60 mb-2">
                            <BarChart2 className="w-3 h-3" />
                            {item.chart_type}
                          </div>
                        )}

                        <h3 className="font-bold text-white text-base mb-2 group-hover:text-indigo-400 transition-colors">
                          {item.title}
                        </h3>

                        <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
                          {item.prompt}
                        </p>
                      </div>

                      <button
                        onClick={() => handleStartExam(item)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md transition-all group-hover:translate-y-[-1px] active:scale-95"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Take Official Exam</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 1B. REAL EXAM ROOM: ONLY THIS TEST APPEARS ON SCREEN */}
            {examMode === 'exam' && (
              <div className="min-h-screen bg-slate-950 flex flex-col">
                {/* Official Exam Header */}
                <div className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleExitExam}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg border border-slate-800 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Quit Exam</span>
                    </button>

                    <div className="h-5 w-px bg-slate-800 hidden sm:block" />

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white tracking-wide uppercase">
                          IELTS Computer-Delivered Examination
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-950 text-indigo-400 border border-indigo-800 font-mono">
                          Candidate 0418
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium">
                        {selectedTopic.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleOpenDictionary()}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-300 bg-sky-950/80 hover:bg-sky-900 rounded-lg border border-sky-800 transition-colors"
                      title="Look up words in Oxford & Cambridge Dictionaries"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                      <span>Lexicon (OALD & CALD)</span>
                    </button>

                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider hidden md:inline">
                      Official Rubric Evaluation: Claude Sonnet 5.5 (xhigh)
                    </span>
                  </div>
                </div>

                {/* Exam Split Screen */}
                <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left Panel: Examination Task Prompt & Chart */}
                    <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 max-h-[85vh] overflow-y-auto">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                          <FileText className="w-4 h-4" />
                          Examination Task Instructions
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          Minimum {selectedTopic.min_words} words
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-white tracking-tight">
                        {selectedTopic.title}
                      </h2>

                      {/* Prompt wording */}
                      <div className="bg-slate-950 border-l-4 border-indigo-500 rounded-r-xl p-4 text-slate-200 text-sm leading-relaxed whitespace-pre-line font-medium shadow-inner">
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

                      {/* Outline and Vocab tips if candidate wants guidance */}
                      {selectedTopic.suggested_vocabulary && selectedTopic.suggested_vocabulary.length > 0 && (
                        <div className="mt-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
                          <span className="font-bold text-slate-300 block mb-2">
                            💡 High-Band Collocation Hints:
                          </span>
                          <div className="space-y-1.5">
                            {selectedTopic.suggested_vocabulary.map((v, i) => (
                              <div key={i} className="text-slate-400">
                                <strong className="text-purple-300">{v.term}:</strong> {v.definition}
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
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 1C. RESULT REPORT VIEW: Deep Feedback & Band Descriptors */}
            {examMode === 'results' && gradingResult && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <button
                    onClick={() => setExamMode('catalog')}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back to Examination Catalog</span>
                  </button>

                  <span className="text-xs font-mono text-slate-400">
                    Graded by Claude Sonnet 5.5 (effort: xhigh)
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <ReadingModule onOpenDictionary={handleOpenDictionary} />
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW 3: SUBMISSION ARCHIVE (HISTORY)                    */}
        {/* ======================================================== */}
        {activeTab === 'history' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <HistoryView
              history={history}
              onSelectHistoryItem={handleSelectHistoryItem}
              onClearHistory={handleClearHistory}
              onGoToPractice={() => {
                setActiveTab('writing');
                setExamMode('catalog');
              }}
            />
          </div>
        )}
      </main>

      {/* Footer (Only in catalog or results) */}
      {examMode !== 'exam' && (
        <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-xs text-slate-500 mt-auto">
          <p className="flex items-center justify-center gap-2 font-medium">
            <span>Official Computer-Delivered IELTS Test Environment</span>
            <span>•</span>
            <span>Scored by Claude Sonnet 5.5 with Adaptive Reasoning (xhigh)</span>
            <span>•</span>
            <span>Oxford & Cambridge Lexical Reference</span>
          </p>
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

      {/* Modals */}
      <TopicLibraryModal
        isOpen={isTopicModalOpen}
        onClose={() => setIsTopicModalOpen(false)}
        onSelectTopic={(topic) => {
          setSelectedTopic(topic);
          setExamMode('exam');
          setEssay('');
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
