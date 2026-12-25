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

  const averageReadingAccuracy = useMemo(() => {
    if (readingHistory.length === 0) return 0;
    const sum = readingHistory.reduce((acc, curr) => acc + curr.percentage, 0);
    return Math.round(sum / readingHistory.length);
  }, [readingHistory]);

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
    if (mins === 0) return `${remainingSec} giây`;
    return `${mins} phút ${remainingSec} giây`;
  };
  const formatDifficulty = (difficulty: string) =>
    difficulty
      .replace('Passage', 'Bài đọc')
      .replace('(Easy)', '(Dễ)')
      .replace('(Medium)', '(Trung bình)')
      .replace('(Hard)', '(Khó)');

  if (totalTests === 0) {
    return (
      <div className="workspace-empty-state p-8 sm:p-14 max-w-xl mx-auto my-8 space-y-6">
        <div className="workspace-empty-icon">
          <History size={24} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[var(--ui-heading)] mb-2">Chưa có kết quả nào</h3>
          <p className="text-sm text-[var(--ui-muted)] leading-relaxed">
            Kết quả bài Đọc và bài Viết đã hoàn thành sẽ được lưu tại đây, kèm điểm band và phần phân tích chi tiết.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={onGoToReading}
            className="study-button study-button--primary"
          >
            <BookOpen size={16} aria-hidden="true" />
            <span>Luyện Đọc</span>
          </button>
          <button
            onClick={onGoToWriting}
            className="study-button study-button--quiet"
          >
            <PenTool size={16} aria-hidden="true" />
            <span>Luyện Viết</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7 animate-in fade-in duration-200">
      {/* Editorial Header */}
      <div className="bg-[var(--ui-surface)] rounded-2xl border border-[var(--ui-line)]/90 shadow-xs p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[var(--ui-tint)] text-[var(--ui-accent)] border border-[var(--ui-accent)]/20 uppercase tracking-wide flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[var(--ui-accent)]" />
              <span>Tiến độ và kết quả học tập</span>
            </span>
            <span className="text-xs text-[var(--ui-muted)] hidden sm:inline">
              Lưu trữ kết quả IELTS
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--ui-heading)] tracking-tight">
            Lịch sử làm bài và phân tích điểm
          </h1>
          <p className="text-sm text-[var(--ui-muted)] mt-1 max-w-2xl leading-relaxed">
            Xem lại câu trả lời, nhận xét, lỗi thường gặp và tiến trình điểm band qua các lần luyện tập.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={handleExportData}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[var(--ui-heading)] bg-[var(--ui-subtle)] hover:bg-[var(--ui-subtle)] rounded-xl border border-[var(--ui-line)] transition-all cursor-pointer shadow-xs active:scale-95"
            title="Tải bản sao lưu kết quả dưới dạng JSON"
          >
            <Download className="w-3.5 h-3.5 text-[var(--ui-muted)]" />
            <span>Xuất dữ liệu</span>
          </button>

          <button
            type="button"
            onClick={onClearHistory}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[var(--ui-danger)] hover:text-[var(--ui-danger)] bg-[var(--ui-danger-tint)] hover:bg-[var(--ui-danger-tint)] rounded-xl transition-all border border-[var(--ui-danger)] cursor-pointer shadow-xs active:scale-95"
            title="Xóa toàn bộ kết quả đã lưu trên thiết bị"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Xóa lịch sử</span>
          </button>
        </div>
      </div>

      {/* Analytics Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {/* Reading Metric Card */}
        <div className="bg-[var(--ui-surface)] rounded-2xl border border-[var(--ui-line)]/90 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[var(--ui-tint)] text-[var(--ui-accent)] border border-[var(--ui-accent)]/20 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6 text-[var(--ui-accent)]" />
          </div>
          <div>
            <div className="text-xs font-bold text-[var(--ui-muted)] uppercase tracking-wider">
              Độ chính xác phần Đọc
            </div>
            <p className="text-lg font-bold text-[var(--ui-heading)] font-mono">
              {readingHistory.length ? `${averageReadingAccuracy}%` : '–'}
            </p>
            <span className="text-[11px] text-[var(--ui-muted)] font-medium">
              {readingHistory.length} bài đã làm
            </span>
          </div>
        </div>

        {/* Writing Metric Card */}
        <div className="bg-[var(--ui-surface)] rounded-2xl border border-[var(--ui-line)]/90 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[var(--ui-subtle)] text-[var(--ui-foreground)] border border-[var(--ui-line)] flex items-center justify-center flex-shrink-0">
            <PenTool className="w-5 h-5 text-[var(--ui-heading)]" />
          </div>
          <div>
            <div className="text-xs font-bold text-[var(--ui-muted)] uppercase tracking-wider">
              Điểm Viết trung bình
            </div>
            <div className="text-lg font-bold text-[var(--ui-heading)] font-mono">
              {averageWritingBand > 0 ? `Band ${averageWritingBand.toFixed(1)}` : '--'}
            </div>
            <span className="text-[11px] text-[var(--ui-muted)] font-medium">
              {writingHistory.length} bài luận đã chấm
            </span>
          </div>
        </div>

        {/* Total Sessions Card */}
        <div className="bg-[var(--ui-surface)] rounded-2xl border border-[var(--ui-line)]/90 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[var(--ui-success-tint)] text-[var(--ui-success)] border border-[var(--ui-success)] flex items-center justify-center flex-shrink-0">
            <BarChart3 className="w-5 h-5 text-[var(--ui-success)]" />
          </div>
          <div>
            <div className="text-xs font-bold text-[var(--ui-muted)] uppercase tracking-wider">
              Tổng số bài
            </div>
            <div className="text-lg font-bold text-[var(--ui-heading)] font-mono">
              {totalTests} đã hoàn thành
            </div>
            <span className="text-[11px] text-[var(--ui-muted)] font-medium">
              Lần luyện mô phỏng
            </span>
          </div>
        </div>
      </div>

      {/* Main Records Filter & Search Header */}
      <div className="bg-[var(--ui-surface)] rounded-2xl border border-[var(--ui-line)]/90 p-4 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Tabs Filter */}
          <div className="flex items-center gap-1.5 bg-[var(--ui-subtle)] rounded-xl p-1 border border-[var(--ui-line)] text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[var(--ui-surface)] text-[var(--ui-heading)] font-bold shadow-xs'
                  : 'text-[var(--ui-muted)] hover:text-[var(--ui-heading)]'
              }`}
            >
              Tất cả ({totalTests})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reading')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'reading'
                  ? 'bg-[var(--ui-surface)] text-[var(--ui-accent)] font-bold shadow-xs'
                  : 'text-[var(--ui-muted)] hover:text-[var(--ui-heading)]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Đọc ({readingHistory.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('writing')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'writing'
                  ? 'bg-[var(--ui-surface)] text-[var(--ui-heading)] font-bold shadow-xs'
                  : 'text-[var(--ui-muted)] hover:text-[var(--ui-heading)]'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Viết ({writingHistory.length})</span>
            </button>
          </div>

          {/* Search Box */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="w-4 h-4 text-[var(--ui-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm bài đã làm theo tên..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-[var(--ui-subtle)] border border-[var(--ui-line)] rounded-xl text-[var(--ui-heading)] placeholder:text-[var(--ui-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]/30 focus:border-[var(--ui-accent)] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--ui-muted)] hover:text-[var(--ui-heading)]"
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
          <div className="bg-[var(--ui-surface)] rounded-2xl border border-[var(--ui-line)] p-8 text-center text-[var(--ui-muted)] text-xs">
            Không tìm thấy kết quả phù hợp với “{searchQuery}”.
          </div>
        ) : (
          timelineItems.map((item) => {
            if (item.type === 'writing') {
              const w = item.data;
              return (
                <div
                  key={w.id}
                  onClick={() => onSelectWritingItem(w)}
                  className="bg-[var(--ui-surface)] p-5 rounded-2xl border border-[var(--ui-line)]/90 hover:border-[var(--ui-accent)] hover:shadow-sm cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap text-xs text-[var(--ui-muted)]">
                      <span className="px-2 py-0.5 rounded-md bg-[var(--ui-subtle)] font-bold text-[var(--ui-heading)] flex items-center gap-1">
                        <PenTool className="w-3 h-3 text-[var(--ui-muted)]" />
                        <span>
                          {w.taskType === 'task2'
                            ? 'Bài Viết Task 2'
                            : w.taskType === 'task1_academic'
                            ? 'Task 1 Học thuật'
                            : 'Task 1 Tổng quát'}
                        </span>
                      </span>
                      <span className="flex items-center gap-1 font-sans">
                        <Calendar className="w-3.5 h-3.5 text-[var(--ui-muted)]" />
                        {new Date(w.timestamp).toLocaleDateString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit',
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span>•</span>
                      <span className="font-mono text-[var(--ui-muted)]">{w.result.word_count} từ</span>
                    </div>

                    <h4 className="font-bold text-[var(--ui-heading)] group-hover:text-[var(--ui-accent)] transition-colors">
                      {w.topicTitle}
                    </h4>
                    <p className="text-xs text-[var(--ui-muted)] line-clamp-1 italic font-serif">
                      "{w.essay.substring(0, 130)}..."
                    </p>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] uppercase font-bold text-[var(--ui-muted)]">Điểm tổng</span>
                      <div className="px-3 py-1 rounded-xl bg-[var(--ui-accent)] text-white font-black text-lg font-mono">
                        {w.result.overall_band.toFixed(1)}
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[var(--ui-muted)] group-hover:text-[var(--ui-accent)] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              );
            } else {
              const r = item.data;
              return (
                <div
                  key={r.id}
                  onClick={() => setSelectedReadingItem(r)}
                  className="bg-[var(--ui-surface)] p-5 rounded-2xl border border-[var(--ui-line)]/90 hover:border-[var(--ui-accent)]/50 hover:bg-[var(--ui-tint)]/20 hover:shadow-sm cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap text-xs text-[var(--ui-muted)]">
                      <span className="px-2 py-0.5 rounded-md bg-[var(--ui-tint)] font-bold text-[var(--ui-accent)] border border-[var(--ui-accent)]/20 flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-[var(--ui-accent)]" />
                        <span>Luyện Đọc</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[var(--ui-subtle)] font-semibold text-[var(--ui-muted)]">
                        {formatDifficulty(r.difficulty)}
                      </span>
                      <span className="flex items-center gap-1 font-sans">
                        <Calendar className="w-3.5 h-3.5 text-[var(--ui-muted)]" />
                        {new Date(r.timestamp).toLocaleDateString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit',
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-mono text-[var(--ui-muted)]">
                        <Clock className="w-3 h-3 text-[var(--ui-muted)]" />
                        {formatSeconds(r.timeSpentSeconds)}
                      </span>
                    </div>

                    <h4 className="font-bold text-[var(--ui-heading)] group-hover:text-[var(--ui-accent)] transition-colors">
                      {r.passageTitle}
                    </h4>
                    <p className="text-xs text-[var(--ui-muted)] font-medium">
                      Điểm: <strong className="text-[var(--ui-foreground)]">{r.correctAnswers} / {r.totalQuestions}</strong> câu đúng ({r.percentage}%) • Chủ đề: {r.topic}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] uppercase font-bold text-[var(--ui-muted)]">Câu trả lời đúng</span>
                      <div className="px-3 py-1 rounded-xl bg-[var(--ui-accent)] text-white font-black text-lg font-mono shadow-xs">
                        {r.correctAnswers}/{r.totalQuestions}
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[var(--ui-muted)] group-hover:text-[var(--ui-accent)] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              );
            }
          })
        )}
      </div>

      {/* Reading Test Detailed Breakdown Modal */}
      {selectedReadingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--ui-heading)]/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-[var(--ui-surface)] rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-[var(--ui-line)] animate-in zoom-in-95 duration-200 overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-[var(--ui-line)] bg-[var(--ui-subtle)] flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[var(--ui-tint)] text-[var(--ui-accent)] border border-[var(--ui-accent)]/20 uppercase">
                    Báo cáo bài Đọc
                  </span>
                  <span className="text-xs text-[var(--ui-muted)]">
                    {new Date(selectedReadingItem.timestamp).toLocaleDateString('vi-VN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--ui-heading)]">
                  {selectedReadingItem.passageTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedReadingItem(null)}
                className="p-1.5 rounded-lg text-[var(--ui-muted)] hover:text-[var(--ui-heading)] hover:bg-[var(--ui-subtle)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Score Banner in Modal */}
            <div className="p-5 bg-[var(--ui-surface)] border-b border-[var(--ui-line)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div>
                  <h4 className="font-bold text-[var(--ui-heading)] text-sm">
                    {selectedReadingItem.correctAnswers} / {selectedReadingItem.totalQuestions} câu đúng ({selectedReadingItem.percentage}%)
                  </h4>
                  <p className="text-xs text-[var(--ui-muted)]">
                    Độ khó: {formatDifficulty(selectedReadingItem.difficulty)} • Thời gian: {formatSeconds(selectedReadingItem.timeSpentSeconds)}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono font-bold text-[var(--ui-muted)] bg-[var(--ui-subtle)] px-2.5 py-1 rounded-lg">
                  {selectedReadingItem.isTimed ? 'Luyện có tính giờ' : 'Luyện không giới hạn giờ'}
                </span>
              </div>
            </div>

            {/* Question Breakdown List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <h5 className="text-xs font-bold uppercase tracking-wider text-[var(--ui-muted)]">
                Chi tiết câu hỏi ({selectedReadingItem.evaluationResult.detailedAnswers.length}):
              </h5>

              {selectedReadingItem.evaluationResult.detailedAnswers.map((ans, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border space-y-2 text-xs font-sans ${
                    ans.isCorrect
                      ? 'bg-[var(--ui-success-tint)]/70 border-[var(--ui-success)] text-[var(--ui-success)]'
                      : 'bg-[var(--ui-danger-tint)]/70 border-[var(--ui-danger)] text-[var(--ui-danger)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-[var(--ui-accent)] text-white font-mono font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                        {ans.questionNumber}
                      </span>
                      <span className="font-bold text-[var(--ui-heading)] text-xs sm:text-sm">
                        {ans.prompt}
                      </span>
                    </div>

                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                      ans.isCorrect ? 'bg-[var(--ui-success-tint)] text-[var(--ui-success)]' : 'bg-[var(--ui-danger-tint)] text-[var(--ui-danger)]'
                    }`}>
                      {ans.isCorrect ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      <span>{ans.isCorrect ? 'Đúng' : 'Chưa đúng'}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-[var(--ui-surface)] p-3 rounded-lg border border-[var(--ui-line)]">
                    <div>
                      <span className="font-bold text-[var(--ui-muted)]">Bạn trả lời: </span>
                      <span className={ans.isCorrect ? 'font-bold text-[var(--ui-success)]' : 'font-bold text-[var(--ui-danger)] line-through'}>
                        {ans.userAnswer}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-[var(--ui-muted)]">Đáp án đúng: </span>
                      <span className="font-bold text-[var(--ui-success)]">{ans.correctAnswer}</span>
                    </div>
                  </div>

                  {ans.evidenceParagraph && (
                    <div className="text-[11px] text-[var(--ui-muted)] italic">
                      <strong>Vị trí bằng chứng:</strong> {ans.evidenceParagraph} {ans.evidenceSentence ? `— "${ans.evidenceSentence}"` : ''}
                    </div>
                  )}

                  {ans.linearThinking && (
                    <div className="bg-[var(--ui-surface)]/80 p-2.5 rounded-lg border border-[var(--ui-line)] space-y-1 text-[11px] text-[var(--ui-heading)]">
                      <div className="font-bold text-[var(--ui-accent)] uppercase text-[10px] flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>Phân tích đáp án</span>
                      </div>
                      {ans.linearThinking.analyzePredict && (
                        <div><strong>Bước 1:</strong> {ans.linearThinking.analyzePredict}</div>
                      )}
                      {ans.linearThinking.coreIdeaConnection && (
                        <div><strong>Bước 2:</strong> {ans.linearThinking.coreIdeaConnection}</div>
                      )}
                      {ans.linearThinking.distractorAnalysis && (
                        <div className="italic text-[var(--ui-muted)]"><strong>Phương án gây nhiễu:</strong> {ans.linearThinking.distractorAnalysis}</div>
                      )}
                    </div>
                  )}

                  <p className="text-[var(--ui-heading)] text-xs leading-relaxed bg-[var(--ui-surface)]/70 p-2 rounded">
                    <strong>Giải thích:</strong> {ans.explanation}
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-[var(--ui-line)] bg-[var(--ui-subtle)] flex items-center justify-end">
              <button
                type="button"
                onClick={() => setSelectedReadingItem(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[var(--ui-accent)] hover:bg-[var(--ui-accent)] transition-all cursor-pointer"
              >
                Đóng báo cáo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
