'use client';

import React, { useState } from 'react';
import { HighlightItem } from '@/types/ielts';
import { Sparkles, AlertCircle, AlertTriangle, Check, ArrowRight, X, Star, PenLine } from 'lucide-react';

interface HighlightedEssayViewProps {
  essay: string;
  highlights: HighlightItem[];
}

export const HighlightedEssayView: React.FC<HighlightedEssayViewProps> = ({ essay, highlights = [] }) => {
  const [selectedHighlight, setSelectedHighlight] = useState<HighlightItem | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'score_booster' | 'major_error' | 'minor_error'>('all');

  const boosterCount = highlights.filter((h) => h.type === 'score_booster').length;
  const majorErrorCount = highlights.filter((h) => h.type === 'major_error').length;
  const minorErrorCount = highlights.filter((h) => h.type === 'minor_error').length;

  // Render essay with highlighted spans
  const renderAnnotatedText = () => {
    if (!highlights || highlights.length === 0) {
      return <p className="whitespace-pre-line text-stone-800 leading-relaxed font-serif text-base">{essay}</p>;
    }

    const activeHighlights = highlights.filter(
      (h) => filterType === 'all' || h.type === filterType
    );

    const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const phrases = activeHighlights.map((h) => escapeRegExp(h.phrase.trim())).filter(Boolean);
    if (phrases.length === 0) {
      return <p className="whitespace-pre-line text-stone-800 leading-relaxed font-serif text-base">{essay}</p>;
    }

    phrases.sort((a, b) => b.length - a.length);

    const regex = new RegExp(`(${phrases.join('|')})`, 'gi');
    const parts = essay.split(regex);

    return (
      <div className="whitespace-pre-line text-stone-800 leading-relaxed font-serif text-base select-text">
        {parts.map((part, index) => {
          const matchItem = activeHighlights.find(
            (h) => h.phrase.trim().toLowerCase() === part.trim().toLowerCase()
          );

          if (!matchItem) {
            return <span key={index}>{part}</span>;
          }

          const isSelected = selectedHighlight?.id === matchItem.id;

          let styleClasses = '';
          let badgeIcon = null;

          if (matchItem.type === 'score_booster') {
            styleClasses = `bg-emerald-100/90 text-emerald-950 border-b-2 border-emerald-600 hover:bg-emerald-200 font-semibold ${
              isSelected ? 'ring-2 ring-emerald-500 ring-offset-1' : ''
            }`;
            badgeIcon = <Star size={12} className="ml-0.5 inline-block text-emerald-700" aria-hidden="true" />;
          } else if (matchItem.type === 'major_error') {
            styleClasses = `bg-rose-100 text-rose-950 line-through decoration-rose-600 decoration-2 border-b-2 border-rose-500 hover:bg-rose-200 ${
              isSelected ? 'ring-2 ring-rose-500 ring-offset-1' : ''
            }`;
            badgeIcon = <AlertTriangle size={12} className="ml-0.5 inline-block text-rose-600" aria-hidden="true" />;
          } else {
            styleClasses = `bg-amber-100 text-amber-950 border-b-2 border-amber-500 hover:bg-amber-200 ${
              isSelected ? 'ring-2 ring-amber-500 ring-offset-1' : ''
            }`;
            badgeIcon = <PenLine size={12} className="ml-0.5 inline-block text-amber-600" aria-hidden="true" />;
          }

          return (
            <mark
              key={index}
              onClick={() => setSelectedHighlight(matchItem)}
              className={`px-1 py-0.5 mx-0.5 rounded cursor-pointer transition-all inline ${styleClasses}`}
              title="Click to inspect examiner rationale"
            >
              {part}
              {badgeIcon}
            </mark>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Legend & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-stone-50 border border-stone-200 rounded-xl">
        <div className="flex items-center gap-2 text-xs font-bold text-stone-700 uppercase tracking-wide">
          <span>Annotation Filter:</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
              filterType === 'all'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-[#ffffff] text-stone-700 border border-stone-200 hover:bg-stone-100'
            }`}
          >
            All Annotations ({highlights.length})
          </button>

          <button
            type="button"
            onClick={() => setFilterType('score_booster')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
              filterType === 'score_booster'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Score Boosters ({boosterCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setFilterType('major_error')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
              filterType === 'major_error'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Major Errors ({majorErrorCount})</span>
          </button>

          {minorErrorCount > 0 && (
            <button
              type="button"
              onClick={() => setFilterType('minor_error')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                filterType === 'minor_error'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Minor Issues ({minorErrorCount})</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Annotated Essay Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Essay Display */}
        <div className="lg:col-span-2 bg-[#ffffff] rounded-2xl border border-stone-200 p-6 sm:p-7 shadow-sm">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-100">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Candidate Essay (Click any highlighted item for examiner feedback):
            </span>
            <span className="text-xs text-stone-400 font-mono">
              {highlights.length} elements annotated
            </span>
          </div>

          <div className="bg-stone-50/50 p-5 rounded-xl border border-stone-100 min-h-[300px]">
            {renderAnnotatedText()}
          </div>
        </div>

        {/* Selected Annotation Detail Box */}
        <div className="lg:col-span-1">
          {selectedHighlight ? (
            <div
              className={`rounded-2xl border p-5 shadow-md transition-all sticky top-24 ${
                selectedHighlight.type === 'score_booster'
                  ? 'bg-emerald-50/70 border-emerald-300 ring-2 ring-emerald-200'
                  : selectedHighlight.type === 'major_error'
                  ? 'bg-rose-50/70 border-rose-300 ring-2 ring-rose-200'
                  : 'bg-amber-50/70 border-amber-300 ring-2 ring-amber-200'
              }`}
            >
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-stone-200/60">
                <span
                  className={`px-2.5 py-1 text-xs font-black rounded-lg uppercase tracking-wide flex items-center gap-1.5 ${
                    selectedHighlight.type === 'score_booster'
                      ? 'bg-emerald-600 text-white'
                      : selectedHighlight.type === 'major_error'
                      ? 'bg-rose-600 text-white'
                      : 'bg-amber-600 text-white'
                  }`}
                >
                  {selectedHighlight.type === 'score_booster' ? (
                    <>
                      <Sparkles className="w-3.5 h-3.5" /> Score Booster
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3.5 h-3.5" /> Error Requiring Revision
                    </>
                  )}
                </span>

                <button
                  onClick={() => setSelectedHighlight(null)}
                  className="text-stone-400 hover:text-stone-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mb-3">
                <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wide block mb-1">
                  Candidate Phrase:
                </span>
                <p className="font-mono text-sm font-bold text-stone-900 bg-white/90 p-2.5 rounded-lg border border-stone-200">
                  "{selectedHighlight.phrase}"
                </p>
              </div>

              {selectedHighlight.tag && (
                <div className="mb-3">
                  <span className="inline-block px-2 py-0.5 text-xs font-bold rounded bg-stone-100 text-stone-700 border border-stone-200">
                    Category: {selectedHighlight.tag}
                  </span>
                </div>
              )}

              {selectedHighlight.suggested_replacement && (
                <div className="mb-3 p-3 bg-[#ffffff] rounded-xl border border-emerald-200">
                  <span className="text-[11px] font-bold text-emerald-800 uppercase flex items-center gap-1 mb-1">
                    <Check className="w-3.5 h-3.5" /> Suggested Academic Upgrade:
                  </span>
                  <p className="font-mono text-sm font-bold text-emerald-950">
                    {selectedHighlight.suggested_replacement}
                  </p>
                </div>
              )}

              <div className="text-xs text-stone-700 bg-white/80 p-3.5 rounded-xl border border-stone-200 leading-relaxed">
                <span className="font-bold block mb-1 text-stone-900">Examiner Analysis:</span>
                <p>{selectedHighlight.comment}</p>
              </div>
            </div>
          ) : (
            <div className="bg-stone-50 border-2 border-dashed border-stone-200 rounded-2xl p-6 text-center text-stone-500">
              <Sparkles className="w-8 h-8 mx-auto mb-2 text-brand-400 opacity-60" />
              <h4 className="text-sm font-bold text-stone-800 mb-1">Annotation Inspector</h4>
              <p className="text-xs text-stone-500 leading-relaxed">
                Click any highlighted text on the left to inspect why that expression earned credit or how it can be upgraded to Band 8+.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
