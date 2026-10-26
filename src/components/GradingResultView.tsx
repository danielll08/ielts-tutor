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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedRewrite(true);
    setTimeout(() => setCopiedRewrite(false), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 7.5) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (score >= 6.5) return 'text-brand-700 bg-brand-50 border-brand-200';
    if (score >= 5.5) return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-rose-700 bg-rose-50 border-rose-200';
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
        return { label: 'Grammar', bg: 'bg-rose-50 text-rose-700 border-rose-200' };
      case 'vocabulary':
        return { label: 'Vocabulary', bg: 'bg-purple-50 text-purple-700 border-purple-200' };
      case 'cohesion':
        return { label: 'Cohesion', bg: 'bg-brand-50 text-brand-700 border-brand-200' };
      case 'punctuation':
        return { label: 'Punctuation', bg: 'bg-amber-50 text-amber-700 border-amber-200' };
      default:
        return { label: 'Academic Tone', bg: 'bg-stone-100 text-stone-700 border-stone-200' };
    }
  };

  const filteredCorrections = result.detailed_corrections.filter((c) => {
    if (filterErrorType === 'all') return true;
    return c.type === filterErrorType;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner: Overall Band & Executive Summary */}
      <div className="bg-[#ffffff] rounded-2xl border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 pb-6 border-b border-stone-100">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            {/* Big Band Score Seal */}
            <div className="w-24 h-24 rounded-2xl bg-[#3e9102] border border-stone-800 flex flex-col items-center justify-center text-white shadow-md ring-1 ring-stone-900/10 flex-shrink-0">
              <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400">Overall</span>
              <span className="text-3xl font-black tracking-tight text-white font-mono tabular-nums">{result.overall_band.toFixed(1)}</span>
              <span className="text-[10px] font-medium text-stone-400">IELTS Band</span>
            </div>

            <div>
              <div className="flex items-center gap-2 justify-center sm:justify-start flex-wrap mb-1.5">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-stone-100 text-stone-800 border border-stone-200">
                  {result.estimated_level}
                </span>
                <span className="text-xs text-stone-500 font-medium font-mono tabular-nums">
                  {result.word_count} words ({result.word_count_assessment})
                </span>
                <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-stone-100 text-stone-700 border border-stone-200 font-mono">
                  Examiner Verified
                </span>
              </div>
              <h1 className="text-2xl font-bold text-stone-900 tracking-tight">
                Candidate Performance Report
              </h1>
              <p className="text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed">
                {result.summary_critique}
              </p>
            </div>
          </div>

          <button
            onClick={onRetake}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 transition-all duration-150 ease-out active:scale-[0.98] whitespace-nowrap shadow-sm border border-stone-200 cursor-pointer"
          >
            Return to Examination
          </button>
        </div>

        {/* 4 Criteria Scores Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {/* Task Achievement / Response */}
          <div className="p-4 rounded-xl border border-stone-200/90 bg-stone-50/50 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wide">
                  Task Response
                </span>
                <span className={`px-2 py-0.5 text-sm font-black rounded-lg border font-mono tabular-nums ${getScoreColor(result.criteria_scores.task_achievement_or_response.score)}`}>
                  {result.criteria_scores.task_achievement_or_response.score.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {result.criteria_scores.task_achievement_or_response.feedback}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-stone-200/60 text-[11px] text-stone-500 italic">
              {result.criteria_scores.task_achievement_or_response.band_descriptor_summary}
            </div>
          </div>

          {/* Coherence and Cohesion */}
          <div className="p-4 rounded-xl border border-stone-200/90 bg-stone-50/50 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wide">
                  Coherence & Cohesion
                </span>
                <span className={`px-2 py-0.5 text-sm font-black rounded-lg border font-mono tabular-nums ${getScoreColor(result.criteria_scores.coherence_and_cohesion.score)}`}>
                  {result.criteria_scores.coherence_and_cohesion.score.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {result.criteria_scores.coherence_and_cohesion.feedback}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-stone-200/60 text-[11px] text-stone-500 italic">
              {result.criteria_scores.coherence_and_cohesion.band_descriptor_summary}
            </div>
          </div>

          {/* Lexical Resource */}
          <div className="p-4 rounded-xl border border-stone-200/90 bg-stone-50/50 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wide">
                  Lexical Resource
                </span>
                <span className={`px-2 py-0.5 text-sm font-black rounded-lg border font-mono tabular-nums ${getScoreColor(result.criteria_scores.lexical_resource.score)}`}>
                  {result.criteria_scores.lexical_resource.score.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {result.criteria_scores.lexical_resource.feedback}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-stone-200/60 text-[11px] text-stone-500 italic">
              {result.criteria_scores.lexical_resource.band_descriptor_summary}
            </div>
          </div>

          {/* Grammatical Range & Accuracy */}
          <div className="p-4 rounded-xl border border-stone-200/90 bg-stone-50/50 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wide">
                  Grammar & Accuracy
                </span>
                <span className={`px-2 py-0.5 text-sm font-black rounded-lg border font-mono tabular-nums ${getScoreColor(result.criteria_scores.grammatical_range_and_accuracy.score)}`}>
                  {result.criteria_scores.grammatical_range_and_accuracy.score.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {result.criteria_scores.grammatical_range_and_accuracy.feedback}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-stone-200/60 text-[11px] text-stone-500 italic">
              {result.criteria_scores.grammatical_range_and_accuracy.band_descriptor_summary}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-stone-200 bg-[#ffffff] rounded-t-xl px-6 pt-3 gap-2 sm:gap-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('highlight')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'highlight'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Highlighter className="w-4 h-4 text-emerald-600" />
          <span>Annotated Script (Score Boosters & Errors)</span>
        </button>

        <button
          onClick={() => setActiveTab('corrections')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'corrections'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <FileCheck2 className="w-4 h-4 text-stone-700" />
          <span>Detailed Corrections ({result.detailed_corrections.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('rewrite')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'rewrite'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <BookOpen className="w-4 h-4 text-brand-700" />
          <span>Band 8.5+ Model Rewrite</span>
        </button>

        <button
          onClick={() => setActiveTab('strategy')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'strategy'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Lightbulb className="w-4 h-4 text-amber-600" />
          <span>Priority Improvements</span>
        </button>

        {result.examiner_thinking && (
          <button
            onClick={() => setActiveTab('thinking')}
            className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'thinking'
                ? 'border-stone-900 text-stone-900'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Brain className="w-4 h-4 text-stone-600" />
            <span>Examiner Rationale</span>
          </button>
        )}
      </div>

      {/* Tab Content 0: Highlighted Essay View */}
      {activeTab === 'highlight' && (
        <div className="bg-[#ffffff] rounded-b-2xl border-x border-b border-stone-200 p-6">
          <HighlightedEssayView
            essay={originalEssay}
            highlights={
              result.highlighted_elements && result.highlighted_elements.length > 0
                ? result.highlighted_elements
                : result.detailed_corrections.map((c, i) => ({
                    id: `h-fallback-${i}`,
                    phrase: c.original_text,
                    type: (c.severity === 'major' ? 'major_error' : 'minor_error') as any,
                    tag: c.type === 'grammar' ? 'Grammar Accuracy' : c.type === 'vocabulary' ? 'Lexical Choice' : 'Cohesive Device',
                    comment: c.explanation,
                    suggested_replacement: c.corrected_text,
                  }))
            }
          />
        </div>
      )}

      {/* Tab Content 1: Detailed Corrections */}
      {activeTab === 'corrections' && (
        <div className="bg-[#ffffff] rounded-b-2xl border-x border-b border-stone-200 p-6 space-y-4">
          {/* Filter options */}
          <div className="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2 text-xs font-bold text-stone-600 uppercase">
              <Filter className="w-3.5 h-3.5" />
              <span>Category Filter:</span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'all', label: 'All Categories' },
                { id: 'grammar', label: 'Grammar' },
                { id: 'vocabulary', label: 'Vocabulary' },
                { id: 'cohesion', label: 'Cohesion' },
                { id: 'punctuation', label: 'Punctuation' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterErrorType(f.id)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors ${
                    filterErrorType === f.id
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredCorrections.length === 0 ? (
            <div className="text-center py-12 text-stone-400">
              <CheckCircle className="w-10 h-10 mx-auto mb-2 text-emerald-500" />
              <p className="text-stone-700 font-medium">No errors detected in this specific category!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCorrections.map((item, idx) => {
                const badge = getErrorTypeBadge(item.type);
                return (
                  <div
                    key={item.id || idx}
                    className="p-4 sm:p-5 rounded-xl border border-stone-200 bg-stone-50/40 hover:bg-[#ffffff] hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className={`px-2.5 py-0.5 text-xs font-bold rounded-lg border ${badge.bg}`}>
                        {badge.label}
                      </span>
                      {item.severity && (
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                          item.severity === 'major'
                            ? 'bg-rose-100 text-rose-700'
                            : item.severity === 'moderate'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-stone-100 text-stone-600'
                        }`}>
                          {item.severity === 'major' ? 'Major Error' : item.severity === 'moderate' ? 'Moderate Issue' : 'Minor Polish'}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                      {/* Original */}
                      <div className="p-3 rounded-lg bg-rose-50/70 border border-rose-200 text-xs sm:text-sm">
                        <span className="block text-[11px] font-bold text-rose-700 uppercase mb-1">
                          Original Candidate Phrasing:
                        </span>
                        <p className="line-through text-rose-900 font-mono">
                          {item.original_text}
                        </p>
                      </div>

                      {/* Corrected */}
                      <div className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm">
                        <span className="block text-[11px] font-bold text-emerald-700 uppercase mb-1 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Examiner Suggested Revision:
                        </span>
                        <p className="text-emerald-950 font-semibold font-mono">
                          {item.corrected_text}
                        </p>
                      </div>
                    </div>

                    {/* Explanation */}
                    <div className="text-xs text-stone-700 bg-[#ffffff] p-3 rounded-lg border border-stone-200 flex items-start gap-2">
                      <span className="font-bold text-brand-700 flex-shrink-0">Rationale:</span>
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
        <div className="bg-[#ffffff] rounded-b-2xl border-x border-b border-stone-200 p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-stone-100">
            <div>
              <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                Band 8.5+ Model Rewrite
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Preserves your exact ideas and structure while showcasing advanced academic vocabulary and syntactic variety.
              </p>
            </div>

            <button
              onClick={() => copyToClipboard(result.band_8_rewrite)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors shadow-sm"
            >
              {copiedRewrite ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Model Essay
                </>
              )}
            </button>
          </div>

          {/* The Essay Text */}
          <div className="bg-gradient-to-br from-brand-50/40 via-purple-50/20 to-white p-6 sm:p-8 rounded-2xl border border-brand-100/80 text-stone-800 text-sm sm:text-base leading-relaxed whitespace-pre-line font-serif shadow-inner">
            {result.band_8_rewrite}
          </div>

          {/* Commentary */}
          {result.rewrite_commentary && (
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600 mb-2 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                Key Upgrades in the Model Rewrite:
              </h4>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {result.rewrite_commentary}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab Content 3: Action Strategy */}
      {activeTab === 'strategy' && (
        <div className="bg-[#ffffff] rounded-b-2xl border-x border-b border-stone-200 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-6">
              <h3 className="text-base font-bold text-emerald-900 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                Demonstrated Strengths
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-950">
                {result.key_strengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Priority Improvements */}
            <div className="bg-brand-50/50 border border-brand-200 rounded-2xl p-6">
              <h3 className="text-base font-bold text-brand-900 mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-brand-600" />
                Priority Actions to Reach Next Band
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-brand-950">
                {result.priority_improvements.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-brand-600 font-bold">•</span>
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
        <div className="bg-[#ffffff] rounded-b-2xl border-x border-b border-stone-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div>
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-600" />
                Examiner Chain of Thought (Claude Sonnet 5.5 - Effort: xhigh)
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Raw internal deliberations and rubric boundary considerations evaluated before rendering the final band marks.
              </p>
            </div>
            <span className="px-2.5 py-1 text-xs font-mono font-bold bg-purple-50 text-purple-700 border border-purple-200 rounded-lg">
              Reasoning Effort: xhigh
            </span>
          </div>

          <div className="bg-[#3e9102] text-stone-200 p-5 rounded-xl font-mono text-xs leading-relaxed whitespace-pre-wrap max-h-[600px] overflow-y-auto border border-stone-800 shadow-inner">
            {result.examiner_thinking}
          </div>
        </div>
      )}
    </div>
  );
};
