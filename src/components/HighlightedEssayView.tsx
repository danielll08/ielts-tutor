'use client';

import React, { useState } from 'react';
import { HighlightItem } from '@/types/ielts';
import type { EssayFeedbackError } from '@/types/ielts';
import { Sparkles, AlertCircle, AlertTriangle, Check, ArrowRight, X, Star, PenLine } from 'lucide-react';

interface EssayErrorSpan extends EssayFeedbackError {
  start: number;
  end: number;
}

interface HighlightedEssayViewProps {
  essay: string;
  highlights: HighlightItem[];
  errors?: EssayFeedbackError[];
  compact?: boolean;
  onAcceptError?: (error: EssayFeedbackError) => void;
  onDiscardError?: (error: EssayFeedbackError) => void;
}

const findEssayErrorSpans = (essay: string, errors: EssayFeedbackError[]): EssayErrorSpan[] => {
  const spans: EssayErrorSpan[] = [];
  const reserved: Array<{ start: number; end: number }> = [];

  for (const error of errors) {
    const needle = error.wrong.trim();
    if (!needle) continue;
    let start = essay.indexOf(needle);
    while (
      start !== -1 &&
      reserved.some((span) => start < span.end && start + needle.length > span.start)
    ) {
      start = essay.indexOf(needle, start + 1);
    }
    if (start === -1) continue;
    const span = { start, end: start + needle.length };
    reserved.push(span);
    spans.push({ ...error, ...span });
  }

  return spans.sort((a, b) => a.start - b.start);
};

export const HighlightedEssayView: React.FC<HighlightedEssayViewProps> = ({
  essay,
  highlights = [],
  errors = [],
  compact = false,
  onAcceptError,
  onDiscardError,
}) => {
  const [selectedHighlight, setSelectedHighlight] = useState<HighlightItem | null>(null);
  const [selectedError, setSelectedError] = useState<EssayErrorSpan | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'score_booster' | 'major_error' | 'minor_error'>('all');

  const boosterCount = highlights.filter((h) => h.type === 'score_booster').length;
  const majorErrorCount = highlights.filter((h) => h.type === 'major_error').length;
  const minorErrorCount = highlights.filter((h) => h.type === 'minor_error').length;
  const errorSpans = findEssayErrorSpans(essay, errors);
  const visibleSelectedError = selectedError
    ? errorSpans.find(
        (error) =>
          error.wrong === selectedError.wrong &&
          error.correction === selectedError.correction &&
          error.reason === selectedError.reason
      ) ?? null
    : null;

  // Render essay with highlighted spans
  const renderAnnotatedText = () => {
    const activeHighlights = highlights.filter(
      (h) => filterType === 'all' || h.type === filterType
    );

    const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const phrases = activeHighlights.map((h) => escapeRegExp(h.phrase.trim())).filter(Boolean);
    if (errorSpans.length > 0) {
      type AnnotationSpan =
        | { start: number; end: number; kind: 'error'; item: EssayErrorSpan }
        | { start: number; end: number; kind: 'highlight'; item: HighlightItem };

      const annotations: AnnotationSpan[] = errorSpans.map((item) => ({
        start: item.start,
        end: item.end,
        kind: 'error',
        item,
      }));

      if (phrases.length > 0) {
        phrases.sort((a, b) => b.length - a.length);
        const regex = new RegExp(`(${phrases.join('|')})`, 'gi');
        let match: RegExpExecArray | null;
        while ((match = regex.exec(essay)) !== null) {
          const matchedText = match[0];
          const start = match.index;
          const item = activeHighlights.find(
            (highlight) => highlight.phrase.trim().toLowerCase() === matchedText.trim().toLowerCase()
          );
          const end = start + matchedText.length;
          if (item && !errorSpans.some((span) => start < span.end && end > span.start)) {
            annotations.push({ start, end, kind: 'highlight', item });
          }
        }
      }

      annotations.sort((a, b) => a.start - b.start);
      const parts: React.ReactNode[] = [];
      let cursor = 0;
      annotations.forEach((annotation, index) => {
        if (annotation.start > cursor) {
          parts.push(<span key={`text-${index}`}>{essay.slice(cursor, annotation.start)}</span>);
        }

        if (annotation.kind === 'error') {
          const isSelected =
            visibleSelectedError?.start === annotation.start &&
            visibleSelectedError.end === annotation.end;
          parts.push(
            <button
              key={`error-${index}`}
              type="button"
              onClick={() => {
                setSelectedHighlight(null);
                setSelectedError(annotation.item);
              }}
              aria-label={`Lỗi: ${annotation.item.wrong}. Mở gợi ý chỉnh sửa`}
              aria-pressed={isSelected}
              className={`inline cursor-pointer rounded-sm text-left text-[var(--ui-danger)] underline decoration-[var(--ui-danger)] decoration-wavy underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-danger)] ${
                isSelected ? 'rounded-sm bg-[var(--ui-danger-tint)] ring-2 ring-[var(--ui-danger)] ring-offset-1' : ''
              }`}
            >
              {essay.slice(annotation.start, annotation.end)}
            </button>
          );
        } else {
          const highlight = annotation.item;
          const isSelected = selectedHighlight?.id === highlight.id;
          let styleClasses = '';
          let badgeIcon = null;

          if (highlight.type === 'score_booster') {
            styleClasses = `bg-[var(--ui-success-tint)]/90 text-[var(--ui-success)] border-b-2 border-[var(--ui-success)] hover:bg-[var(--ui-success)] font-semibold ${
              isSelected ? 'ring-2 ring-[var(--ui-success)] ring-offset-1' : ''
            }`;
            badgeIcon = <Star size={12} className="ml-0.5 inline-block text-[var(--ui-success)]" aria-hidden="true" />;
          } else if (highlight.type === 'major_error') {
            styleClasses = `bg-[var(--ui-danger-tint)] text-[var(--ui-danger)] line-through decoration-rose-600 decoration-2 border-b-2 border-[var(--ui-danger)] hover:bg-[var(--ui-danger)] ${
              isSelected ? 'ring-2 ring-[var(--ui-danger)] ring-offset-1' : ''
            }`;
            badgeIcon = <AlertTriangle size={12} className="ml-0.5 inline-block text-[var(--ui-danger)]" aria-hidden="true" />;
          } else {
            styleClasses = `bg-[var(--ui-caution-tint)] text-[var(--ui-caution)] border-b-2 border-[var(--ui-caution)] hover:bg-[var(--ui-caution)] ${
              isSelected ? 'ring-2 ring-[var(--ui-caution)] ring-offset-1' : ''
            }`;
            badgeIcon = <PenLine size={12} className="ml-0.5 inline-block text-[var(--ui-caution)]" aria-hidden="true" />;
          }

          parts.push(
            <mark
              key={`highlight-${index}`}
              onClick={() => {
                setSelectedError(null);
                setSelectedHighlight(highlight);
              }}
              className={`mx-0.5 inline cursor-pointer rounded px-1 py-0.5 transition-all ${styleClasses}`}
              title="Click to inspect examiner rationale"
            >
              {essay.slice(annotation.start, annotation.end)}
              {badgeIcon}
            </mark>
          );
        }
        cursor = annotation.end;
      });
      if (cursor < essay.length) {
        parts.push(<span key="text-end">{essay.slice(cursor)}</span>);
      }

      return (
        <div className="select-text whitespace-pre-line font-serif text-base leading-relaxed text-[var(--ui-foreground)]">
          {parts}
        </div>
      );
    }

    if (!highlights || highlights.length === 0) {
      return <p className="whitespace-pre-line text-[var(--ui-foreground)] leading-relaxed font-serif text-base">{essay}</p>;
    }

    if (phrases.length === 0) {
      return <p className="whitespace-pre-line text-[var(--ui-foreground)] leading-relaxed font-serif text-base">{essay}</p>;
    }

    phrases.sort((a, b) => b.length - a.length);

    const regex = new RegExp(`(${phrases.join('|')})`, 'gi');
    const parts = essay.split(regex);

    return (
      <div className="whitespace-pre-line text-[var(--ui-foreground)] leading-relaxed font-serif text-base select-text">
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
            styleClasses = `bg-[var(--ui-success-tint)]/90 text-[var(--ui-success)] border-b-2 border-[var(--ui-success)] hover:bg-[var(--ui-success)] font-semibold ${
              isSelected ? 'ring-2 ring-[var(--ui-success)] ring-offset-1' : ''
            }`;
            badgeIcon = <Star size={12} className="ml-0.5 inline-block text-[var(--ui-success)]" aria-hidden="true" />;
          } else if (matchItem.type === 'major_error') {
            styleClasses = `bg-[var(--ui-danger-tint)] text-[var(--ui-danger)] line-through decoration-rose-600 decoration-2 border-b-2 border-[var(--ui-danger)] hover:bg-[var(--ui-danger)] ${
              isSelected ? 'ring-2 ring-[var(--ui-danger)] ring-offset-1' : ''
            }`;
            badgeIcon = <AlertTriangle size={12} className="ml-0.5 inline-block text-[var(--ui-danger)]" aria-hidden="true" />;
          } else {
            styleClasses = `bg-[var(--ui-caution-tint)] text-[var(--ui-caution)] border-b-2 border-[var(--ui-caution)] hover:bg-[var(--ui-caution)] ${
              isSelected ? 'ring-2 ring-[var(--ui-caution)] ring-offset-1' : ''
            }`;
            badgeIcon = <PenLine size={12} className="ml-0.5 inline-block text-[var(--ui-caution)]" aria-hidden="true" />;
          }

          return (
            <mark
              key={index}
              onClick={() => {
                setSelectedError(null);
                setSelectedHighlight(matchItem);
              }}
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
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      {/* Legend & Filter Bar */}
      {!compact && (
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-[var(--ui-subtle)] border border-[var(--ui-line)] rounded-xl">
        <div className="flex items-center gap-2 text-xs font-bold text-[var(--ui-heading)] uppercase tracking-wide">
          <span>Annotation Filter:</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
              filterType === 'all'
                ? 'bg-[var(--ui-accent)] text-white shadow-sm'
                : 'bg-[var(--ui-surface)] text-[var(--ui-heading)] border border-[var(--ui-line)] hover:bg-[var(--ui-subtle)]'
            }`}
          >
            All Annotations ({highlights.length})
          </button>

          <button
            type="button"
            onClick={() => setFilterType('score_booster')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
              filterType === 'score_booster'
                ? 'bg-[var(--ui-success)] text-white shadow-sm'
                : 'bg-[var(--ui-success-tint)] text-[var(--ui-success)] border border-[var(--ui-success)] hover:bg-[var(--ui-success-tint)]'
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
                ? 'bg-[var(--ui-danger)] text-white shadow-sm'
                : 'bg-[var(--ui-danger-tint)] text-[var(--ui-danger)] border border-[var(--ui-danger)] hover:bg-[var(--ui-danger-tint)]'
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
                  ? 'bg-[var(--ui-caution)] text-white shadow-sm'
                  : 'bg-[var(--ui-caution-tint)] text-[var(--ui-caution)] border border-[var(--ui-caution)] hover:bg-[var(--ui-caution-tint)]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Minor Issues ({minorErrorCount})</span>
            </button>
          )}
        </div>
      </div>
      )}

      {/* Main Annotated Essay Container */}
      <div className={`grid grid-cols-1 gap-5 ${compact ? '' : 'lg:grid-cols-3'}`}>
        {/* Essay Display */}
        <div className={`${compact ? '' : 'lg:col-span-2'} rounded-2xl border border-[var(--ui-line)] bg-[var(--ui-surface)] shadow-sm ${compact ? 'p-4 sm:p-5' : 'p-6 sm:p-7'}`}>
          {!compact && (
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--ui-line)]">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--ui-muted)]">
              Candidate Essay (Click any highlighted item for examiner feedback):
            </span>
            <span className="text-xs text-[var(--ui-muted)] font-mono">
              {highlights.length + errorSpans.length} elements annotated
            </span>
          </div>
          )}

          <div className={`rounded-xl border border-[var(--ui-line)] bg-[var(--ui-subtle)]/50 ${compact ? 'p-4' : 'min-h-[300px] p-5'}`}>
            {renderAnnotatedText()}
            {compact && errors.length === 0 && (
              <p className="mt-3 text-xs text-[var(--ui-muted)]" role="status">
                Không có lỗi cần chỉnh sửa trong bài viết.
              </p>
            )}
          </div>
        </div>

        {/* Selected Annotation Detail Box */}
        <div className={compact ? '' : 'lg:col-span-1'}>
          {visibleSelectedError ? (
            <div className="rounded-2xl border border-[var(--ui-danger)] bg-[var(--ui-danger-tint)]/70 p-5 shadow-sm">
              <div className="mb-3 flex items-center justify-between gap-3 border-b border-[var(--ui-line)]/60 pb-2">
                <span className="flex items-center gap-1.5 rounded-lg bg-[var(--ui-danger)] px-2.5 py-1 text-xs font-bold text-white">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Lỗi cần chỉnh sửa
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedError(null)}
                  aria-label="Đóng chi tiết lỗi"
                  className="rounded-lg p-2 text-[var(--ui-muted)] hover:bg-[var(--ui-surface)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-danger)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="mb-3">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-[var(--ui-muted)]">
                  Đoạn cần sửa
                </span>
                <p className="rounded-lg border border-[var(--ui-line)] bg-[var(--ui-surface)] p-3 font-mono text-sm font-semibold text-[var(--ui-danger)]">
                  {visibleSelectedError.wrong}
                </p>
              </div>
              <div className="mb-3">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-[var(--ui-success)]">
                  Gợi ý chỉnh sửa
                </span>
                <p className="rounded-lg border border-[var(--ui-line)] bg-[var(--ui-surface)] p-3 font-mono text-sm font-semibold text-[var(--ui-success)]">
                  {visibleSelectedError.correction}
                </p>
              </div>
              <div className="rounded-lg border border-[var(--ui-line)] bg-[var(--ui-surface)] p-3 text-xs leading-relaxed text-[var(--ui-heading)]">
                <span className="mb-1 block font-bold">Lý do</span>
                <p>{visibleSelectedError.reason}</p>
              </div>
              {(onAcceptError || onDiscardError) && (
                <div className="mt-4 flex items-center gap-2">
                  {onAcceptError && (
                    <button
                      type="button"
                      onClick={() => onAcceptError(visibleSelectedError)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--ui-success)] px-3 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-success)]"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Chấp nhận
                    </button>
                  )}
                  {onDiscardError && (
                    <button
                      type="button"
                      onClick={() => onDiscardError(visibleSelectedError)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--ui-line)] bg-[var(--ui-surface)] px-3 py-2.5 text-sm font-bold text-[var(--ui-heading)] transition-colors hover:bg-[var(--ui-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent)]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                      Bỏ qua
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : selectedHighlight ? (
            <div
              className={`rounded-2xl border p-5 shadow-md transition-all sticky top-24 ${
                selectedHighlight.type === 'score_booster'
                  ? 'bg-[var(--ui-success-tint)]/70 border-[var(--ui-success)] ring-2 ring-[var(--ui-success)]'
                  : selectedHighlight.type === 'major_error'
                  ? 'bg-[var(--ui-danger-tint)]/70 border-[var(--ui-danger)] ring-2 ring-[var(--ui-danger)]'
                  : 'bg-[var(--ui-caution-tint)]/70 border-[var(--ui-caution)] ring-2 ring-[var(--ui-caution)]'
              }`}
            >
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-[var(--ui-line)]/60">
                <span
                  className={`px-2.5 py-1 text-xs font-black rounded-lg uppercase tracking-wide flex items-center gap-1.5 ${
                    selectedHighlight.type === 'score_booster'
                      ? 'bg-[var(--ui-success)] text-white'
                      : selectedHighlight.type === 'major_error'
                      ? 'bg-[var(--ui-danger)] text-white'
                      : 'bg-[var(--ui-caution)] text-white'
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
                  type="button"
                  onClick={() => setSelectedHighlight(null)}
                  aria-label="Đóng chi tiết chú giải"
                  className="text-[var(--ui-muted)] hover:text-[var(--ui-muted)] p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mb-3">
                <span className="text-[11px] font-bold text-[var(--ui-muted)] uppercase tracking-wide block mb-1">
                  Candidate Phrase:
                </span>
                <p className="font-mono text-sm font-bold text-[var(--ui-heading)] bg-[var(--ui-surface)]/90 p-2.5 rounded-lg border border-[var(--ui-line)]">
                  "{selectedHighlight.phrase}"
                </p>
              </div>

              {selectedHighlight.tag && (
                <div className="mb-3">
                  <span className="inline-block px-2 py-0.5 text-xs font-bold rounded bg-[var(--ui-subtle)] text-[var(--ui-heading)] border border-[var(--ui-line)]">
                    Category: {selectedHighlight.tag}
                  </span>
                </div>
              )}

              {selectedHighlight.suggested_replacement && (
                <div className="mb-3 p-3 bg-[var(--ui-surface)] rounded-xl border border-[var(--ui-success)]">
                  <span className="text-[11px] font-bold text-[var(--ui-success)] uppercase flex items-center gap-1 mb-1">
                    <Check className="w-3.5 h-3.5" /> Suggested Academic Upgrade:
                  </span>
                  <p className="font-mono text-sm font-bold text-[var(--ui-success)]">
                    {selectedHighlight.suggested_replacement}
                  </p>
                </div>
              )}

              <div className="text-xs text-[var(--ui-heading)] bg-[var(--ui-surface)]/80 p-3.5 rounded-xl border border-[var(--ui-line)] leading-relaxed">
                <span className="font-bold block mb-1 text-[var(--ui-heading)]">Examiner Analysis:</span>
                <p>{selectedHighlight.comment}</p>
              </div>
            </div>
          ) : !compact ? (
            <div className="bg-[var(--ui-subtle)] border-2 border-dashed border-[var(--ui-line)] rounded-2xl p-6 text-center text-[var(--ui-muted)]">
              <Sparkles className="w-8 h-8 mx-auto mb-2 text-[var(--ui-accent)] opacity-60" />
              <h4 className="text-sm font-bold text-[var(--ui-foreground)] mb-1">Annotation Inspector</h4>
              <p className="text-xs text-[var(--ui-muted)] leading-relaxed">
                Click any highlighted text on the left to inspect why that expression earned credit or how it can be upgraded to Band 8+.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
