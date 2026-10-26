'use client';

import React, { useState, useMemo } from 'react';
import { SubmissionHistoryItem } from '@/types/ielts';
import { ReadingSubmissionHistoryItem } from '@/types/reading';
import {
  History,
  Calendar,
  Trash2,
  ArrowRight,
  BookOpen,
  PenTool,
  Clock,
  CheckCircle2,
  XCircle,
  Award,
  Sparkles,
  BarChart3,
  X,
  Download,
  Search,
  Filter
} from 'lucide-react';

interface HistoryViewProps {
  writingHistory: SubmissionHistoryItem[];
  readingHistory: ReadingSubmissionHistoryItem[];
  onSelectWritingItem: (item: SubmissionHistoryItem) => void;
  onClearHistory: () => void;
  onGoToWriting: () => void;
  onGoToReading: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  writingHistory,
  readingHistory,
  onSelectWritingItem,
  onClearHistory,
  onGoToWriting,
  onGoToReading,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'writing' | 'reading'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReadingItem, setSelectedReadingItem] = useState<ReadingSubmissionHistoryItem | null>(null);

  const totalTests = writingHistory.length + readingHistory.length;

  // Calculate Average Band Scores
  const averageWritingBand = useMemo(() => {
    if (writingHistory.length === 0) return 0;
    const sum = writingHistory.reduce((acc, curr) => acc + curr.result.overall_band, 0);
    return Math.round((sum / writingHistory.length) * 2) / 2; // IELTS rounds to nearest 0.5
  }, [writingHistory]);

  const averageReadingBand = useMemo(() => {
    if (readingHistory.length === 0) return 0;
    const sum = readingHistory.reduce((acc, curr) => acc + curr.bandScore, 0);
    return Math.round((sum / readingHistory.length) * 2) / 2;
  }, [readingHistory]);

  const averageReadingAccuracy = useMemo(() => {
    if (readingHistory.length === 0) return 0;
    const sum = readingHistory.reduce((acc, curr) => acc + curr.percentage, 0);
    return Math.round(sum / readingHistory.length);
  }, [readingHistory]);

  const estimatedOverallBand = useMemo(() => {
    const scores: number[] = [];
    if (averageWritingBand > 0) scores.push(averageWritingBand);
    if (averageReadingBand > 0) scores.push(averageReadingBand);
    if (scores.length === 0) return 0;
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    return Math.round(avg * 2) / 2;
  }, [averageWritingBand, averageReadingBand]);

  // Combined and sorted timeline
  type TimelineItem =
    | { type: 'writing'; date: number; data: SubmissionHistoryItem }
    | { type: 'reading'; date: number; data: ReadingSubmissionHistoryItem };

  const timelineItems: TimelineItem[] = useMemo(() => {
    const items: TimelineItem[] = [];
    writingHistory.forEach((item) => {
      items.push({
        type: 'writing',
        date: new Date(item.timestamp).getTime(),
        data: item,
      });
    });
    readingHistory.forEach((item) => {
      items.push({
        type: 'reading',
        date: new Date(item.timestamp).getTime(),
        data: item,
      });
    });

    items.sort((a, b) => b.date - a.date);

    return items.filter((item) => {
      if (activeTab === 'writing' && item.type !== 'writing') return false;
      if (activeTab === 'reading' && item.type !== 'reading') return false;

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        if (item.type === 'writing') {
          return (
            item.data.topicTitle.toLowerCase().includes(query) ||
            item.data.prompt.toLowerCase().includes(query) ||
            item.data.taskType.toLowerCase().includes(query)
          );
        } else {
          return (
            item.data.passageTitle.toLowerCase().includes(query) ||
            item.data.topic.toLowerCase().includes(query) ||
            item.data.difficulty.toLowerCase().includes(query)
          );
        }
      }
      return true;
    });
  }, [writingHistory, readingHistory, activeTab, searchQuery]);

  // Export history JSON
  const handleExportData = () => {
    const exportData = {
      exportedAt: new Date().toISOString(),
      writingSubmissions: writingHistory,
      readingSubmissions: readingHistory,
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ielts-tutor-records-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainingSec = sec % 60;
    if (mins === 0) return `${remainingSec}s`;
    return `${mins}m ${remainingSec}s`;
  };

  if (totalTests === 0) {
    return (
      <div className="bg-[#fffdf9] rounded-2xl border border-stone-200/90 shadow-xs p-10 sm:p-14 text-center max-w-xl mx-auto my-8 space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#f6ece3] border border-[#b0643f]/20 flex items-center justify-center text-[#b0643f] mx-auto">
          <History className="w-8 h-8 text-[#b0643f]" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-stone-900 mb-2">No Examination Records Found</h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            Your completed IELTS Reading tests and Writing evaluations will be automatically archived here with comprehensive band breakdowns and diagnostic reports.
          </p>
        </div>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={onGoToReading}
            className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#b0643f] hover:bg-[#8f4f31] transition-all shadow-xs active:scale-95 cursor-pointer flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Practice Reading</span>
          </button>
          <button
            onClick={onGoToWriting}
            className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-all shadow-xs active:scale-95 cursor-pointer flex items-center gap-2"
          >
            <PenTool className="w-4 h-4 text-stone-700" />
            <span>Practice Writing</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7 animate-in fade-in duration-200">
      {/* Editorial Header */}
      <div className="bg-[#fffdf9] rounded-2xl border border-stone-200/90 shadow-xs p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#f6ece3] text-[#b0643f] border border-[#b0643f]/20 uppercase tracking-wide flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#b0643f]" />
              <span>Candidate Analytics & Performance</span>
            </span>
            <span className="text-xs text-stone-500 hidden sm:inline">
              Official IELTS Evaluation Archive
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
            Assessment Records & Score Analytics
          </h1>
          <p className="text-sm text-stone-600 mt-1 max-w-2xl leading-relaxed">
            Review detailed question logs, examiner critiques, error diagnostics, and band score trajectories across your completed test sessions.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={handleExportData}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-700 bg-stone-50 hover:bg-stone-100 rounded-xl border border-stone-200 transition-all cursor-pointer shadow-xs active:scale-95"
            title="Download test records as JSON backup"
          >
            <Download className="w-3.5 h-3.5 text-stone-600" />
            <span>Export Data</span>
          </button>

          <button
            type="button"
            onClick={onClearHistory}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-all border border-rose-200 cursor-pointer shadow-xs active:scale-95"
            title="Clear all local submission records"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Archive</span>
          </button>
        </div>
      </div>

      {/* Analytics Summary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Estimated Overall Band */}
        <div className="bg-[#fffdf9] rounded-2xl border border-stone-200/90 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#7a4a33] text-white flex flex-col items-center justify-center flex-shrink-0 font-bold border border-stone-700">
            <span className="text-[8px] uppercase tracking-wider text-stone-400">Band</span>
            <span className="text-xl text-brand-400 font-mono">
              {estimatedOverallBand > 0 ? estimatedOverallBand.toFixed(1) : '--'}
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Est. Overall Band
            </div>
            <div className="text-sm font-semibold text-stone-800">
              {estimatedOverallBand >= 7.0
                ? 'Good / Expert User'
                : estimatedOverallBand >= 6.0
                ? 'Competent User'
                : 'In Progress'}
            </div>
          </div>
        </div>

        {/* Reading Metric Card */}
        <div className="bg-[#fffdf9] rounded-2xl border border-stone-200/90 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#f6ece3] text-[#b0643f] border border-[#b0643f]/20 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6 text-[#b0643f]" />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Reading Avg
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-stone-900 font-mono">
                {averageReadingBand > 0 ? `Band ${averageReadingBand.toFixed(1)}` : '--'}
              </span>
              {readingHistory.length > 0 && (
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  {averageReadingAccuracy}%
                </span>
              )}
            </div>
            <span className="text-[11px] text-stone-500 font-medium">
              {readingHistory.length} test{readingHistory.length === 1 ? '' : 's'} recorded
            </span>
          </div>
        </div>

        {/* Writing Metric Card */}
        <div className="bg-[#fffdf9] rounded-2xl border border-stone-200/90 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-stone-100 text-stone-800 border border-stone-200 flex items-center justify-center flex-shrink-0">
            <PenTool className="w-5 h-5 text-stone-700" />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Writing Avg
            </div>
            <div className="text-lg font-bold text-stone-900 font-mono">
              {averageWritingBand > 0 ? `Band ${averageWritingBand.toFixed(1)}` : '--'}
            </div>
            <span className="text-[11px] text-stone-500 font-medium">
              {writingHistory.length} essay{writingHistory.length === 1 ? '' : 's'} evaluated
            </span>
          </div>
        </div>

        {/* Total Sessions Card */}
        <div className="bg-[#fffdf9] rounded-2xl border border-stone-200/90 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center flex-shrink-0">
            <BarChart3 className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Total Tests
            </div>
            <div className="text-lg font-bold text-stone-900 font-mono">
              {totalTests} Completed
            </div>
            <span className="text-[11px] text-stone-500 font-medium">
              Simulation hall sessions
            </span>
          </div>
        </div>
      </div>

      {/* Main Records Filter & Search Header */}
      <div className="bg-[#fffdf9] rounded-2xl border border-stone-200/90 p-4 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Tabs Filter */}
          <div className="flex items-center gap-1.5 bg-stone-100 rounded-xl p-1 border border-stone-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#fffdf9] text-stone-900 font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Records ({totalTests})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reading')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'reading'
                  ? 'bg-[#fffdf9] text-[#b0643f] font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Reading ({readingHistory.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('writing')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'writing'
                  ? 'bg-[#fffdf9] text-stone-900 font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Writing ({writingHistory.length})</span>
            </button>
          </div>

          {/* Search Box */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search past tests by title..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#b0643f]/30 focus:border-[#b0643f] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Timeline List */}
      <div className="space-y-4">
        {timelineItems.length === 0 ? (
          <div className="bg-[#fffdf9] rounded-2xl border border-stone-200 p-8 text-center text-stone-500 text-xs">
            No matching records found for "{searchQuery}".
          </div>
        ) : (
          timelineItems.map((item) => {
            if (item.type === 'writing') {
              const w = item.data;
              return (
                <div
                  key={w.id}
                  onClick={() => onSelectWritingItem(w)}
                  className="bg-[#fffdf9] p-5 rounded-2xl border border-stone-200/90 hover:border-stone-400 hover:shadow-sm cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap text-xs text-stone-500">
                      <span className="px-2 py-0.5 rounded-md bg-stone-100 font-bold text-stone-700 flex items-center gap-1">
                        <PenTool className="w-3 h-3 text-stone-600" />
                        <span>
                          {w.taskType === 'task2'
                            ? 'Writing Task 2'
                            : w.taskType === 'task1_academic'
                            ? 'Task 1 Academic'
                            : 'Task 1 General'}
                        </span>
                      </span>
                      <span className="flex items-center gap-1 font-sans">
                        <Calendar className="w-3.5 h-3.5 text-stone-400" />
                        {new Date(w.timestamp).toLocaleDateString('en-GB', {
                          hour: '2-digit',
                          minute: '2-digit',
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span>•</span>
                      <span className="font-mono text-stone-600">{w.result.word_count} words</span>
                    </div>

                    <h4 className="font-bold text-stone-900 group-hover:text-[#b0643f] transition-colors">
                      {w.topicTitle}
                    </h4>
                    <p className="text-xs text-stone-500 line-clamp-1 italic font-serif">
                      "{w.essay.substring(0, 130)}..."
                    </p>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] uppercase font-bold text-stone-400">Overall Band</span>
                      <div className="px-3 py-1 rounded-xl bg-[#7a4a33] text-white font-black text-lg font-mono">
                        {w.result.overall_band.toFixed(1)}
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-stone-400 group-hover:text-[#b0643f] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              );
            } else {
              const r = item.data;
              return (
                <div
                  key={r.id}
                  onClick={() => setSelectedReadingItem(r)}
                  className="bg-[#fffdf9] p-5 rounded-2xl border border-stone-200/90 hover:border-[#b0643f]/50 hover:bg-[#f6ece3]/20 hover:shadow-sm cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap text-xs text-stone-500">
                      <span className="px-2 py-0.5 rounded-md bg-[#f6ece3] font-bold text-[#b0643f] border border-[#b0643f]/20 flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-[#b0643f]" />
                        <span>Reading Practice</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-stone-100 font-semibold text-stone-600">
                        {r.difficulty}
                      </span>
                      <span className="flex items-center gap-1 font-sans">
                        <Calendar className="w-3.5 h-3.5 text-stone-400" />
                        {new Date(r.timestamp).toLocaleDateString('en-GB', {
                          hour: '2-digit',
                          minute: '2-digit',
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-mono text-stone-600">
                        <Clock className="w-3 h-3 text-stone-400" />
                        {formatSeconds(r.timeSpentSeconds)}
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 group-hover:text-[#b0643f] transition-colors">
                      {r.passageTitle}
                    </h4>
                    <p className="text-xs text-stone-500 font-medium">
                      Score: <strong className="text-stone-800">{r.correctAnswers} / {r.totalQuestions}</strong> correct ({r.percentage}%) • Topic: {r.topic}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] uppercase font-bold text-stone-400">Reading Band</span>
                      <div className="px-3 py-1 rounded-xl bg-[#b0643f] text-white font-black text-lg font-mono shadow-xs">
                        {r.bandScore.toFixed(1)}
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-stone-400 group-hover:text-[#b0643f] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              );
            }
          })
        )}
      </div>

      {/* Reading Test Detailed Breakdown Modal */}
      {selectedReadingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-[#fffdf9] rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-200 overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#f6ece3] text-[#b0643f] border border-[#b0643f]/20 uppercase">
                    Reading Test Report
                  </span>
                  <span className="text-xs text-stone-500">
                    {new Date(selectedReadingItem.timestamp).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-stone-900">
                  {selectedReadingItem.passageTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedReadingItem(null)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Score Banner in Modal */}
            <div className="p-5 bg-[#fffdf9] border-b border-stone-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#7a4a33] text-white flex flex-col items-center justify-center flex-shrink-0 font-bold border border-stone-700">
                  <span className="text-[8px] uppercase tracking-wider text-stone-400">Band</span>
                  <span className="text-xl text-brand-400 font-mono">
                    {selectedReadingItem.bandScore.toFixed(1)}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-sm">
                    {selectedReadingItem.correctAnswers} / {selectedReadingItem.totalQuestions} Questions Correct ({selectedReadingItem.percentage}%)
                  </h4>
                  <p className="text-xs text-stone-500">
                    Difficulty: {selectedReadingItem.difficulty} • Time: {formatSeconds(selectedReadingItem.timeSpentSeconds)}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono font-bold text-stone-600 bg-stone-100 px-2.5 py-1 rounded-lg">
                  {selectedReadingItem.isTimed ? 'Timed Simulation' : 'Untimed Practice'}
                </span>
              </div>
            </div>

            {/* Question Breakdown List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <h5 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Detailed Question Itemization ({selectedReadingItem.evaluationResult.detailedAnswers.length}):
              </h5>

              {selectedReadingItem.evaluationResult.detailedAnswers.map((ans, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border space-y-2 text-xs font-sans ${
                    ans.isCorrect
                      ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50/70 border-rose-300 text-rose-950'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-[#7a4a33] text-white font-mono font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                        {ans.questionNumber}
                      </span>
                      <span className="font-bold text-stone-900 text-xs sm:text-sm">
                        {ans.prompt}
                      </span>
                    </div>

                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                      ans.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {ans.isCorrect ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      <span>{ans.isCorrect ? 'Correct' : 'Incorrect'}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-[#fffdf9] p-3 rounded-lg border border-stone-200">
                    <div>
                      <span className="font-bold text-stone-500">Your Answer: </span>
                      <span className={ans.isCorrect ? 'font-bold text-emerald-700' : 'font-bold text-rose-600 line-through'}>
                        {ans.userAnswer}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-stone-500">Correct Answer: </span>
                      <span className="font-bold text-emerald-700">{ans.correctAnswer}</span>
                    </div>
                  </div>

                  {ans.evidenceParagraph && (
                    <div className="text-[11px] text-stone-600 italic">
                      <strong>Evidence Location:</strong> {ans.evidenceParagraph} {ans.evidenceSentence ? `— "${ans.evidenceSentence}"` : ''}
                    </div>
                  )}

                  {ans.linearThinking && (
                    <div className="bg-white/80 p-2.5 rounded-lg border border-stone-200 space-y-1 text-[11px] text-stone-700">
                      <div className="font-bold text-[#b0643f] uppercase text-[10px] flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>Answer Breakdown</span>
                      </div>
                      {ans.linearThinking.analyzePredict && (
                        <div><strong>Step 1:</strong> {ans.linearThinking.analyzePredict}</div>
                      )}
                      {ans.linearThinking.coreIdeaConnection && (
                        <div><strong>Step 2:</strong> {ans.linearThinking.coreIdeaConnection}</div>
                      )}
                      {ans.linearThinking.distractorAnalysis && (
                        <div className="italic text-stone-500"><strong>Distractor:</strong> {ans.linearThinking.distractorAnalysis}</div>
                      )}
                    </div>
                  )}

                  <p className="text-stone-700 text-xs leading-relaxed bg-white/70 p-2 rounded">
                    <strong>Rationale:</strong> {ans.explanation}
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-stone-200 bg-stone-50 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setSelectedReadingItem(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#7a4a33] hover:bg-[#8f4f31] transition-all cursor-pointer"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
