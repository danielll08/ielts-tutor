'use client';

import React, { useState } from 'react';
import { IELTSTopic } from '@/types/ielts';
import { Sparkles, BookOpen, Clock, FileText, ChevronDown, ChevronUp, BarChart2, Tag, HelpCircle, RefreshCw } from 'lucide-react';
import { Task1Chart } from './Task1Chart';

interface TopicCardProps {
  topic: IELTSTopic;
  onOpenLibrary: () => void;
  onGenerateAITopic: () => void;
  isGeneratingAI: boolean;
}

export const TopicCard: React.FC<TopicCardProps> = ({
  topic,
  onOpenLibrary,
  onGenerateAITopic,
  isGeneratingAI,
}) => {
  const [showOutline, setShowOutline] = useState(false);
  const [showVocab, setShowVocab] = useState(false);

  const getTaskBadge = (type: IELTSTopic['type']) => {
    switch (type) {
      case 'task1_academic':
        return { label: 'Task 1 Academic', color: 'bg-brand-50 text-brand-700 border-brand-200' };
      case 'task1_general':
        return { label: 'Task 1 General Training', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case 'task2':
      default:
        return { label: 'Writing Task 2 (Essay)', color: 'bg-purple-50 text-purple-700 border-purple-200' };
    }
  };

  const badge = getTaskBadge(topic.type);

  return (
    <div className="bg-[#ffffff] rounded-2xl border border-stone-200 shadow-sm overflow-hidden mb-6 transition-all hover:shadow-md">
      {/* Header bar */}
      <div className="px-6 py-4 bg-gradient-to-r from-stone-50 via-white to-stone-50 border-b border-stone-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${badge.color}`}>
            {badge.label}
          </span>
          <span className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-stone-600 bg-stone-100 rounded-lg">
            <Tag className="w-3 h-3 text-stone-500" />
            {topic.category}
          </span>
          {topic.chart_type && (
            <span className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-brand-700 bg-brand-50 border border-brand-200 rounded-lg">
              <BarChart2 className="w-3.5 h-3.5 text-brand-600" />
              {topic.chart_type}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-stone-500 font-mono">
          <span className="flex items-center gap-1 font-semibold text-stone-700">
            <Clock className="w-3.5 h-3.5 text-brand-500" />
            {topic.time_limit_minutes} mins
          </span>
          <span>•</span>
          <span className="flex items-center gap-1 font-semibold text-stone-700">
            <FileText className="w-3.5 h-3.5 text-brand-500" />
            Min. {topic.min_words} words
          </span>
        </div>
      </div>

      {/* Main Topic Question */}
      <div className="p-6">
        <h2 className="text-xl font-bold text-stone-900 mb-3 tracking-tight">
          {topic.title}
        </h2>
        
        <div className="bg-brand-50/50 border-l-4 border-brand-600 rounded-r-xl p-4.5 mb-4 text-stone-800 text-base leading-relaxed whitespace-pre-line font-medium">
          {topic.prompt}
        </div>

        {/* Visual Chart for Task 1 Academic */}
        {topic.chart_config && (
          <Task1Chart
            config={topic.chart_config}
            title={topic.title}
            chartType={topic.chart_type}
          />
        )}

        {/* Data description for Task 1 Academic */}
        {topic.data_description && !topic.chart_config && (
          <div className="mb-4 bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm text-stone-700 leading-relaxed">
            <div className="font-semibold text-stone-900 mb-1 flex items-center gap-1.5">
              <BarChart2 className="w-4 h-4 text-brand-600" />
              Chart Data Summary:
            </div>
            {topic.data_description}
          </div>
        )}

        {/* Expandable Helpers: Outline & Vocabulary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Outline Helper */}
          {topic.sample_outline && topic.sample_outline.length > 0 && (
            <div className="border border-stone-200 rounded-xl overflow-hidden bg-stone-50/50">
              <button
                type="button"
                onClick={() => setShowOutline(!showOutline)}
                className="w-full px-4 py-2.5 text-left text-xs font-bold text-stone-700 flex items-center justify-between hover:bg-stone-100/70 transition-colors"
              >
                <span className="flex items-center gap-1.5 text-brand-700">
                  <HelpCircle className="w-3.5 h-3.5" />
                  Suggested Structural Outline
                </span>
                {showOutline ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
              </button>
              {showOutline && (
                <div className="px-4 pb-3.5 pt-1 text-xs text-stone-600 space-y-1.5 border-t border-stone-100 bg-[#ffffff]">
                  {topic.sample_outline.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-brand-600 select-none">•</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Vocabulary Helper */}
          {topic.suggested_vocabulary && topic.suggested_vocabulary.length > 0 && (
            <div className="border border-stone-200 rounded-xl overflow-hidden bg-stone-50/50">
              <button
                type="button"
                onClick={() => setShowVocab(!showVocab)}
                className="w-full px-4 py-2.5 text-left text-xs font-bold text-stone-700 flex items-center justify-between hover:bg-stone-100/70 transition-colors"
              >
                <span className="flex items-center gap-1.5 text-purple-700">
                  <Sparkles className="w-3.5 h-3.5" />
                  Band 7.5+ Lexical Collocations
                </span>
                {showVocab ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
              </button>
              {showVocab && (
                <div className="px-4 pb-3.5 pt-1 text-xs text-stone-600 space-y-2 border-t border-stone-100 bg-[#ffffff]">
                  {topic.suggested_vocabulary.map((v, idx) => (
                    <div key={idx} className="border-b border-stone-100 pb-1.5 last:border-b-0 last:pb-0">
                      <span className="font-bold text-purple-800">{v.term}: </span>
                      <span className="text-stone-700">{v.definition}</span>
                      <p className="text-[11px] text-stone-500 italic mt-0.5">"{v.example}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons to Switch / Generate Topic */}
        <div className="mt-5 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onOpenLibrary}
            className="flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors"
          >
            <BookOpen className="w-4 h-4 text-stone-600" />
            Choose From Official Test Bank
          </button>

          <button
            onClick={onGenerateAITopic}
            disabled={isGeneratingAI}
            className="flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-purple-600 to-brand-600 hover:from-purple-700 hover:to-brand-700 rounded-xl shadow-sm hover:shadow transition-all disabled:opacity-50"
          >
            {isGeneratingAI ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Claude is Generating Question...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                AI Generate Fresh Question
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
