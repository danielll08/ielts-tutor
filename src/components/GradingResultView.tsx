'use client';

import React, { useState } from 'react';
import { IELTSGradingResult } from '@/types/ielts';
import {
  Award,
  CheckCircle,
  AlertTriangle,
  BookOpen,
  Sparkles,
  Copy,
  Check,
  ArrowRight,
  TrendingUp,
  FileCheck2,
  Filter,
  BarChart,
  Lightbulb,
  Brain,
  Highlighter
} from 'lucide-react';
import { HighlightedEssayView } from './HighlightedEssayView';

interface GradingResultViewProps {
  result: IELTSGradingResult;
  onRetake: () => void;
  originalEssay: string;
}

export const GradingResultView: React.FC<GradingResultViewProps> = ({
  result,
  onRetake,
  originalEssay,
}) => {
  const [activeTab, setActiveTab] = useState<'highlight' | 'corrections' | 'rewrite' | 'strategy' | 'thinking'>('highlight');
  const [copiedRewrite, setCopiedRewrite] = useState(false);
  const [filterErrorType, setFilterErrorType] = useState<string>('all');
  const essayFeedback = result.essay_feedback;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedRewrite(true);
    setTimeout(() => setCopiedRewrite(false), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 7.5) return 'text-[var(--ui-success)] bg-[var(--ui-success-tint)] border-[var(--ui-success)]';
    if (score >= 6.5) return 'text-[var(--ui-accent)] bg-[var(--ui-accent)] border-[var(--ui-accent)]';
    if (score >= 5.5) return 'text-[var(--ui-caution)] bg-[var(--ui-caution-tint)] border-[var(--ui-caution)]';
    return 'text-[var(--ui-danger)] bg-[var(--ui-danger-tint)] border-[var(--ui-danger)]';
  };

  const getScoreBadgeBg = (score: number) => {
    if (score >= 7.5) return 'from-emerald-500 to-teal-600';
    if (score >= 6.5) return 'from-brand-600 to-brand-600';
    if (score >= 5.5) return 'from-amber-500 to-orange-500';
    return 'from-rose-500 to-red-600';
  };

  const getErrorTypeBadge = (type: string) => {
    switch (type) {
      case 'grammar':
        return { label: 'Ngữ pháp', bg: 'bg-[var(--ui-danger-tint)] text-[var(--ui-danger)] border-[var(--ui-danger)]' };
      case 'vocabulary':
        return { label: 'Từ vựng', bg: 'bg-[var(--ui-tint)] text-[var(--ui-accent)] border-[var(--ui-accent)]' };
      case 'cohesion':
        return { label: 'Tính liên kết', bg: 'bg-[var(--ui-accent)] text-[var(--ui-accent)] border-[var(--ui-accent)]' };
      case 'punctuation':
        return { label: 'Dấu câu', bg: 'bg-[var(--ui-caution-tint)] text-[var(--ui-caution)] border-[var(--ui-caution)]' };
      default:
        return { label: 'Văn phong học thuật', bg: 'bg-[var(--ui-subtle)] text-[var(--ui-heading)] border-[var(--ui-line)]' };
    }
  };

  const filteredCorrections = result.detailed_corrections.filter((c) => {
    if (filterErrorType === 'all') return true;
    return c.type === filterErrorType;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner: Overall Band & Executive Summary */}
      <div className="bg-[var(--ui-surface)] rounded-2xl border border-[var(--ui-line)]/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 pb-6 border-b border-[var(--ui-line)]">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            {/* Big Band Score Seal */}
            <div className="w-24 h-24 rounded-2xl bg-[var(--ui-accent)] border border-[var(--ui-line)] flex flex-col items-center justify-center text-white shadow-md ring-1 ring-[var(--ui-line)] flex-shrink-0">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--ui-muted)]">Tổng quan</span>
              <span className="text-3xl font-black tracking-tight text-white font-mono tabular-nums">{result.overall_band.toFixed(1)}</span>
              <span className="text-[10px] font-medium text-[var(--ui-muted)]">Band IELTS</span>
            </div>

            <div>
              <div className="flex items-center gap-2 justify-center sm:justify-start flex-wrap mb-1.5">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[var(--ui-subtle)] text-[var(--ui-foreground)] border border-[var(--ui-line)]">
                  {result.estimated_level}
                </span>
                <span className="text-xs text-[var(--ui-muted)] font-medium font-mono tabular-nums">
                  {result.word_count} từ ({result.word_count_assessment})
                </span>
                <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--ui-subtle)] text-[var(--ui-heading)] border border-[var(--ui-line)] font-mono">
                  Đã được chấm
                </span>
              </div>
              <h1 className="text-2xl font-bold text-[var(--ui-heading)] tracking-tight">
                Báo cáo kết quả bài Viết
              </h1>
              <p className="text-sm text-[var(--ui-muted)] mt-2 max-w-2xl leading-relaxed">
                {result.summary_critique}
              </p>
            </div>
          </div>

          <button
            onClick={onRetake}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[var(--ui-heading)] bg-[var(--ui-subtle)] hover:bg-[var(--ui-subtle)] transition-all duration-150 ease-out active:scale-[0.98] whitespace-nowrap shadow-sm border border-[var(--ui-line)] cursor-pointer"
          >
            Quay lại bài làm
          </button>
        </div>

        {/* 4 Criteria Scores Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {/* Task Achievement / Response */}
          <div className="p-4 rounded-xl border border-[var(--ui-line)]/90 bg-[var(--ui-subtle)]/50 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[var(--ui-muted)] uppercase tracking-wide">
                  Task Response
                </span>
                <span className={`px-2 py-0.5 text-sm font-black rounded-lg border font-mono tabular-nums ${getScoreColor(result.criteria_scores.task_achievement_or_response.score)}`}>
                  {result.criteria_scores.task_achievement_or_response.score.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-[var(--ui-heading)] leading-relaxed font-medium">
                {result.criteria_scores.task_achievement_or_response.feedback}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[var(--ui-line)]/60 text-[11px] text-[var(--ui-muted)] italic">
              {result.criteria_scores.task_achievement_or_response.band_descriptor_summary}
            </div>
          </div>

          {/* Coherence and Cohesion */}
          <div className="p-4 rounded-xl border border-[var(--ui-line)]/90 bg-[var(--ui-subtle)]/50 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[var(--ui-muted)] uppercase tracking-wide">
                  Coherence & Cohesion
                </span>
                <span className={`px-2 py-0.5 text-sm font-black rounded-lg border font-mono tabular-nums ${getScoreColor(result.criteria_scores.coherence_and_cohesion.score)}`}>
                  {result.criteria_scores.coherence_and_cohesion.score.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-[var(--ui-heading)] leading-relaxed font-medium">
                {result.criteria_scores.coherence_and_cohesion.feedback}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[var(--ui-line)]/60 text-[11px] text-[var(--ui-muted)] italic">
              {result.criteria_scores.coherence_and_cohesion.band_descriptor_summary}
            </div>
          </div>

          {/* Lexical Resource */}
          <div className="p-4 rounded-xl border border-[var(--ui-line)]/90 bg-[var(--ui-subtle)]/50 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[var(--ui-muted)] uppercase tracking-wide">
                  Lexical Resource
                </span>
                <span className={`px-2 py-0.5 text-sm font-black rounded-lg border font-mono tabular-nums ${getScoreColor(result.criteria_scores.lexical_resource.score)}`}>
                  {result.criteria_scores.lexical_resource.score.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-[var(--ui-heading)] leading-relaxed font-medium">
                {result.criteria_scores.lexical_resource.feedback}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[var(--ui-line)]/60 text-[11px] text-[var(--ui-muted)] italic">
              {result.criteria_scores.lexical_resource.band_descriptor_summary}
            </div>
          </div>

          {/* Grammatical Range & Accuracy */}
          <div className="p-4 rounded-xl border border-[var(--ui-line)]/90 bg-[var(--ui-subtle)]/50 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[var(--ui-muted)] uppercase tracking-wide">
                  Grammar & Accuracy
                </span>
                <span className={`px-2 py-0.5 text-sm font-black rounded-lg border font-mono tabular-nums ${getScoreColor(result.criteria_scores.grammatical_range_and_accuracy.score)}`}>
                  {result.criteria_scores.grammatical_range_and_accuracy.score.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-[var(--ui-heading)] leading-relaxed font-medium">
                {result.criteria_scores.grammatical_range_and_accuracy.feedback}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[var(--ui-line)]/60 text-[11px] text-[var(--ui-muted)] italic">
              {result.criteria_scores.grammatical_range_and_accuracy.band_descriptor_summary}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-[var(--ui-line)] bg-[var(--ui-surface)] rounded-t-xl px-6 pt-3 gap-2 sm:gap-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('highlight')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'highlight'
              ? 'border-[var(--ui-heading)] text-[var(--ui-heading)]'
              : 'border-transparent text-[var(--ui-muted)] hover:text-[var(--ui-foreground)]'
          }`}
        >
          <Highlighter className="w-4 h-4 text-[var(--ui-success)]" />
          <span>Bài viết có chú giải (điểm mạnh & lỗi sai)</span>
        </button>

        <button
          onClick={() => setActiveTab('corrections')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'corrections'
              ? 'border-[var(--ui-heading)] text-[var(--ui-heading)]'
              : 'border-transparent text-[var(--ui-muted)] hover:text-[var(--ui-foreground)]'
          }`}
        >
          <FileCheck2 className="w-4 h-4 text-[var(--ui-heading)]" />
          <span>Chi tiết chỉnh sửa ({result.detailed_corrections.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('rewrite')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'rewrite'
              ? 'border-[var(--ui-heading)] text-[var(--ui-heading)]'
              : 'border-transparent text-[var(--ui-muted)] hover:text-[var(--ui-foreground)]'
          }`}
        >
          <BookOpen className="w-4 h-4 text-[var(--ui-accent)]" />
          <span>Bài viết mẫu band 8.5+</span>
        </button>

        <button
          onClick={() => setActiveTab('strategy')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'strategy'
              ? 'border-[var(--ui-heading)] text-[var(--ui-heading)]'
              : 'border-transparent text-[var(--ui-muted)] hover:text-[var(--ui-foreground)]'
          }`}
        >
          <Lightbulb className="w-4 h-4 text-[var(--ui-caution)]" />
          <span>Ưu tiên cải thiện</span>
        </button>

        {result.examiner_thinking && (
          <button
            onClick={() => setActiveTab('thinking')}
            className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'thinking'
                ? 'border-[var(--ui-heading)] text-[var(--ui-heading)]'
                : 'border-transparent text-[var(--ui-muted)] hover:text-[var(--ui-foreground)]'
            }`}
          >
            <Brain className="w-4 h-4 text-[var(--ui-muted)]" />
            <span>Nhận xét của giám khảo</span>
          </button>
        )}
      </div>

      {/* Tab Content 0: Highlighted Essay View */}
      {activeTab === 'highlight' && (
        <div className="bg-[var(--ui-surface)] rounded-b-2xl border-x border-b border-[var(--ui-line)] p-6">
          <HighlightedEssayView
            essay={originalEssay}
            errors={essayFeedback?.errors}
            highlights={
              result.highlighted_elements && result.highlighted_elements.length > 0
                ? result.highlighted_elements
                : result.detailed_corrections.map((c, i) => ({
                    id: `h-fallback-${i}`,
                    phrase: c.original_text,
                    type: (c.severity === 'major' ? 'major_error' : 'minor_error') as any,
                    tag: c.type === 'grammar' ? 'Độ chính xác ngữ pháp' : c.type === 'vocabulary' ? 'Lựa chọn từ vựng' : 'Phương tiện liên kết',
                    comment: c.explanation,
                    suggested_replacement: c.corrected_text,
                  }))
            }
          />
          {essayFeedback && (
            <section
              aria-labelledby="essay-feedback-summary-title"
              className="mt-5 space-y-5 rounded-2xl border border-[var(--ui-line)] bg-[var(--ui-subtle)]/60 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="essay-feedback-summary-title" className="text-base font-bold text-[var(--ui-heading)]">
                  Góp ý bổ sung cho bài viết
                </h2>
                <span className="rounded-lg border border-[var(--ui-line)] bg-[var(--ui-surface)] px-3 py-1.5 text-sm font-bold tabular-nums text-[var(--ui-heading)]">
                  {essayFeedback.score.toFixed(1)} / 9
                </span>
              </div>

              <div>
                <h3 className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--ui-muted)]">
                  Nhận xét chung
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ui-heading)]">
                  {essayFeedback.overall_feedback}
                </p>
              </div>

              {essayFeedback.suggested_vocab.length > 0 && (
                <div>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--ui-muted)]">
                    Gợi ý từ vựng
                  </h3>
                  <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {essayFeedback.suggested_vocab.map((item, index) => (
                      <li
                        key={`${item.original}-${item.better}-${index}`}
                        className="rounded-xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-4"
                      >
                        <p className="text-sm font-semibold text-[var(--ui-heading)]">
                          <span className="text-[var(--ui-muted)]">{item.original}</span>
                          <ArrowRight className="mx-1 inline h-3.5 w-3.5 text-[var(--ui-accent)]" aria-hidden="true" />
                          <span className="text-[var(--ui-accent)]">{item.better}</span>
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ui-muted)]">
                          {item.example}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {/* Tab Content 1: Detailed Corrections */}
      {activeTab === 'corrections' && (
        <div className="bg-[var(--ui-surface)] rounded-b-2xl border-x border-b border-[var(--ui-line)] p-6 space-y-4">
          {/* Filter options */}
          <div className="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-[var(--ui-line)]">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--ui-muted)] uppercase">
              <Filter className="w-3.5 h-3.5" />
              <span>Lọc theo nhóm lỗi:</span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'all', label: 'Tất cả nhóm lỗi' },
                { id: 'grammar', label: 'Ngữ pháp' },
                { id: 'vocabulary', label: 'Từ vựng' },
                { id: 'cohesion', label: 'Tính liên kết' },
                { id: 'punctuation', label: 'Dấu câu' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterErrorType(f.id)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
                    filterErrorType === f.id
                      ? 'bg-[var(--ui-accent)] text-white shadow-sm'
                      : 'bg-[var(--ui-subtle)] text-[var(--ui-muted)] hover:bg-[var(--ui-subtle)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredCorrections.length === 0 ? (
            <div className="text-center py-12 text-[var(--ui-muted)]">
              <CheckCircle className="w-10 h-10 mx-auto mb-2 text-[var(--ui-success)]" />
              <p className="text-[var(--ui-heading)] font-medium">Không tìm thấy lỗi nào trong nhóm này.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCorrections.map((item, idx) => {
                const badge = getErrorTypeBadge(item.type);
                return (
                  <div
                    key={item.id || idx}
                    className="p-4 sm:p-5 rounded-xl border border-[var(--ui-line)] bg-[var(--ui-subtle)]/40 hover:bg-[var(--ui-surface)] hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className={`px-2.5 py-0.5 text-xs font-bold rounded-lg border ${badge.bg}`}>
                        {badge.label}
                      </span>
                      {item.severity && (
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                          item.severity === 'major'
                            ? 'bg-[var(--ui-danger-tint)] text-[var(--ui-danger)]'
                            : item.severity === 'moderate'
                            ? 'bg-[var(--ui-caution-tint)] text-[var(--ui-caution)]'
                            : 'bg-[var(--ui-subtle)] text-[var(--ui-muted)]'
                        }`}>
                          {item.severity === 'major' ? 'Lỗi nghiêm trọng' : item.severity === 'moderate' ? 'Cần cải thiện' : 'Tinh chỉnh nhỏ'}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                      {/* Original */}
                      <div className="p-3 rounded-lg bg-[var(--ui-danger-tint)]/70 border border-[var(--ui-danger)] text-xs sm:text-sm">
                        <span className="block text-[11px] font-bold text-[var(--ui-danger)] uppercase mb-1">
                          Cách diễn đạt ban đầu:
                        </span>
                        <p className="line-through text-[var(--ui-danger)] font-mono">
                          {item.original_text}
                        </p>
                      </div>

                      {/* Corrected */}
                      <div className="p-3 rounded-lg bg-[var(--ui-success-tint)]/70 border border-[var(--ui-success)] text-xs sm:text-sm">
                        <span className="block text-[11px] font-bold text-[var(--ui-success)] uppercase mb-1 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Gợi ý chỉnh sửa:
                        </span>
                        <p className="text-[var(--ui-success)] font-semibold font-mono">
                          {item.corrected_text}
                        </p>
                      </div>
                    </div>

                    {/* Explanation */}
                    <div className="text-xs text-[var(--ui-heading)] bg-[var(--ui-surface)] p-3 rounded-lg border border-[var(--ui-line)] flex items-start gap-2">
                      <span className="font-bold text-[var(--ui-accent)] flex-shrink-0">Giải thích:</span>
                      <p className="leading-relaxed">{item.explanation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab Content 2: Band 8.5+ Rewrite */}
      {activeTab === 'rewrite' && (
        <div className="bg-[var(--ui-surface)] rounded-b-2xl border-x border-b border-[var(--ui-line)] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--ui-line)]">
            <div>
              <h3 className="text-lg font-bold text-[var(--ui-heading)] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[var(--ui-accent)]" />
                Bài viết mẫu band 8.5+
              </h3>
              <p className="text-xs text-[var(--ui-muted)] mt-1">
                Giữ nguyên ý tưởng và bố cục của bạn, đồng thời minh họa cách sử dụng từ vựng học thuật và cấu trúc câu đa dạng hơn.
              </p>
            </div>

            <button
              onClick={() => copyToClipboard(result.band_8_rewrite)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[var(--ui-heading)] bg-[var(--ui-subtle)] hover:bg-[var(--ui-subtle)] rounded-lg transition-colors shadow-sm"
            >
              {copiedRewrite ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--ui-success)]" />
                  Đã sao chép!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Sao chép bài mẫu
                </>
              )}
            </button>
          </div>

          {/* The Essay Text */}
          <div className="bg-gradient-to-br from-brand-50/40 via-purple-50/20 to-white p-6 sm:p-8 rounded-2xl border border-[var(--ui-accent)]/80 text-[var(--ui-foreground)] text-sm sm:text-base leading-relaxed whitespace-pre-line font-serif shadow-inner">
            {result.band_8_rewrite}
          </div>

          {/* Commentary */}
          {result.rewrite_commentary && (
            <div className="bg-[var(--ui-subtle)] border border-[var(--ui-line)] rounded-xl p-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--ui-muted)] mb-2 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-[var(--ui-caution)]" />
                Những điểm được nâng cấp trong bài mẫu:
              </h4>
              <p className="text-xs sm:text-sm text-[var(--ui-heading)] leading-relaxed">
                {result.rewrite_commentary}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab Content 3: Action Strategy */}
      {activeTab === 'strategy' && (
        <div className="bg-[var(--ui-surface)] rounded-b-2xl border-x border-b border-[var(--ui-line)] p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-[var(--ui-success-tint)]/50 border border-[var(--ui-success)] rounded-2xl p-6">
              <h3 className="text-base font-bold text-[var(--ui-success)] mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[var(--ui-success)]" />
                Điểm mạnh đã thể hiện
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--ui-success)]">
                {result.key_strengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[var(--ui-success)] font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Priority Improvements */}
            <div className="bg-[var(--ui-accent)]/50 border border-[var(--ui-accent)] rounded-2xl p-6">
              <h3 className="text-base font-bold text-[var(--ui-accent)] mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[var(--ui-accent)]" />
                Ưu tiên cải thiện để lên band tiếp theo
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--ui-accent)]">
                {result.priority_improvements.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[var(--ui-accent)] font-bold">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 4: Deep Examiner Reasoning */}
      {activeTab === 'thinking' && result.examiner_thinking && (
        <div className="bg-[var(--ui-surface)] rounded-b-2xl border-x border-b border-[var(--ui-line)] p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--ui-line)]">
            <div>
              <h3 className="text-base font-bold text-[var(--ui-heading)] flex items-center gap-2">
                <Brain className="w-5 h-5 text-[var(--ui-accent)]" />
                Nhận định AI
              </h3>
              <p className="text-xs text-[var(--ui-muted)] mt-1">
                Phần phân tích tiêu chí và các cân nhắc được dùng trước khi đưa ra điểm band cuối cùng.
              </p>
            </div>
            <span className="px-2.5 py-1 text-xs font-mono font-bold bg-[var(--ui-tint)] text-[var(--ui-accent)] border border-[var(--ui-accent)] rounded-lg">
              Mức độ phân tích: cao
            </span>
          </div>

          <div className="bg-[var(--ui-accent)] text-[var(--ui-surface)] p-5 rounded-xl font-mono text-xs leading-relaxed whitespace-pre-wrap max-h-[600px] overflow-y-auto border border-[var(--ui-line)] shadow-inner">
            {result.examiner_thinking}
          </div>
        </div>
      )}
    </div>
  );
};
