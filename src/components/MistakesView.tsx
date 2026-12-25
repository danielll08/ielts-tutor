'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Check, GraduationCap, RotateCcw, Target } from 'lucide-react';
import { QuestionType } from '@/types/reading';
import { MistakeItem, getMistakes, getReviewed, markReviewed, questionTypeName, unmarkReviewed } from '@/lib/mistakes';
import { EditorialHero } from './EditorialHero';

interface MistakesViewProps {
  onPractiseType: (type: QuestionType) => void;
  onGoGuides: (type: QuestionType) => void;
  onGoReading: () => void;
}

const typeKey = (type: QuestionType | null) => type || 'other';

export const MistakesView: React.FC<MistakesViewProps> = ({ onPractiseType, onGoGuides, onGoReading }) => {
  const [mistakes, setMistakes] = useState<MistakeItem[]>([]);
  const [reviewed, setReviewed] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [showReviewed, setShowReviewed] = useState(false);

  useEffect(() => {
    setMistakes(getMistakes());
    setReviewed(getReviewed());
    setLoaded(true);
  }, []);

  const toggleReviewed = (key: string) => {
    if (reviewed.has(key)) unmarkReviewed(key);
    else markReviewed(key);
    setReviewed(getReviewed());
  };

  const openCount = mistakes.filter((m) => !reviewed.has(m.key)).length;
  const reviewedCount = mistakes.length - openCount;

  // Chip counts follow the 'Show reviewed' toggle so they match the visible list
  const pool = useMemo(
    () => (showReviewed ? mistakes : mistakes.filter((m) => !reviewed.has(m.key))),
    [mistakes, reviewed, showReviewed]
  );

  const typeChips = useMemo(() => {
    const counts = new Map<string, { type: QuestionType | null; count: number }>();
    mistakes.forEach((m) => {
      const k = typeKey(m.type);
      if (!counts.has(k)) counts.set(k, { type: m.type, count: 0 });
    });
    pool.forEach((m) => {
      counts.get(typeKey(m.type))!.count += 1;
    });
    return Array.from(counts.entries()).map(([k, v]) => ({ key: k, ...v }));
  }, [mistakes, pool]);

  const visible = typeFilter === 'all' ? pool : pool.filter((m) => typeKey(m.type) === typeFilter);

  return (
    <div className="reveal w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <EditorialHero
        title={
          <>
            Học tốt hơn từ <em>mỗi lỗi sai.</em>
          </>
        }
        subtitle="Xem lại câu Đọc bạn đã trả lời sai, đáp án đúng và bằng chứng trong bài. Những câu bạn đã làm đúng sẽ tự được gỡ khỏi danh sách cần ôn."
        tone="green"
        icon={<Target className="w-7 h-7" />}
        stats={[
          { value: openCount, label: 'Cần ôn' },
          { value: reviewedCount, label: 'Đã xem lại' },
          { value: typeChips.length, label: 'Dạng câu hỏi' },
        ]}
      />

      {loaded && mistakes.length === 0 ? (
        <section className="workspace-empty-state p-8 sm:p-10 animate-pop-in">
          <div className="workspace-empty-icon">
            <BookOpen size={24} aria-hidden="true" />
          </div>
          <p className="mt-4 font-black text-lg text-[var(--ui-heading)]">
            Chưa có câu sai nào — hãy hoàn thành một bài Đọc để bắt đầu sổ ôn tập.
          </p>
          <button
            type="button"
            onClick={onGoReading}
            className="study-button study-button--primary mt-5"
          >
            Đến phần Đọc
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            {[{ key: 'all', type: null, count: pool.length, label: 'Tất cả' }, ...typeChips.map((c) => ({ ...c, label: questionTypeName(c.type) }))].map(
              (chip) => {
                const active = typeFilter === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => setTypeFilter(chip.key)}
                    aria-pressed={active}
                    className={`flex h-9 flex-shrink-0 items-center gap-1.5 rounded-full border-2 px-3.5 text-sm whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--ui-accent)] bg-[var(--ui-tint)] font-bold text-[var(--ui-accent)]'
                        : 'border-[var(--ui-line)] bg-[var(--ui-surface)] font-semibold text-[var(--ui-muted)] hover:bg-[var(--ui-subtle)]'
                    }`}
                  >
                    {chip.label}
                    <span className={`text-xs tabular-nums ${active ? 'text-[var(--ui-accent)]' : 'text-[var(--ui-muted)]'}`}>{chip.count}</span>
                  </button>
                );
              }
            )}

            <label className="ml-auto flex h-9 items-center gap-2 rounded-full px-2 text-sm font-semibold text-[var(--ui-muted)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showReviewed}
                onChange={(e) => setShowReviewed(e.target.checked)}
                className="h-4 w-4 accent-[var(--ui-accent)] cursor-pointer"
              />
              Hiện câu đã xem lại
            </label>
          </div>

          {visible.length === 0 ? (
            <p className="rounded-3xl border-2 border-dashed border-[var(--ui-line)] bg-[var(--ui-surface)] p-8 text-center text-sm font-semibold text-[var(--ui-muted)]">
              Không còn câu nào cần ôn ở đây. Bật “Hiện câu đã xem lại” để xem các câu bạn đã đánh dấu.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {visible.map((m) => {
                const isReviewed = reviewed.has(m.key);
                const type = m.type;
                return (
                  <article
                    key={m.key}
                    className={`min-w-0 rounded-3xl border-2 border-[var(--ui-line)] bg-[var(--ui-surface)] p-5 sm:p-6 animate-pop-in ${isReviewed ? 'opacity-70' : ''}`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-extrabold uppercase tracking-wider text-[var(--ui-muted)] truncate max-w-full">
                        {m.passageTitle}
                      </span>
                      <span className="rounded-full bg-[var(--ui-subtle)] px-2 py-0.5 font-black text-[var(--ui-heading)]">Q{m.questionNumber}</span>
                      <span className="rounded-full border border-[var(--ui-success)] bg-[var(--ui-success-tint)] px-2 py-0.5 font-bold text-[var(--ui-success)]">
                        {questionTypeName(m.type)}
                      </span>
                      {isReviewed && (
                        <span className="flex items-center gap-1 rounded-full bg-[var(--ui-success-tint)] px-2 py-0.5 font-bold text-[var(--ui-success)]">
                          <Check className="w-3 h-3" />
                          Đã xem lại
                        </span>
                      )}
                    </div>

                    <p className="mt-3 break-words font-bold leading-snug text-[var(--ui-heading)]">{m.prompt}</p>

                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex items-start gap-3 rounded-2xl border border-[var(--ui-danger)] bg-[var(--ui-danger-tint)] px-3.5 py-2.5">
                        <dt className="w-24 flex-shrink-0 text-xs font-extrabold uppercase tracking-wide text-[var(--ui-danger)]">Bạn trả lời</dt>
                        <dd className="min-w-0 break-words font-semibold text-[var(--ui-danger)]">{m.userAnswer || 'Chưa trả lời'}</dd>
                      </div>
                      <div className="flex items-start gap-3 rounded-2xl border border-[var(--ui-success)] bg-[var(--ui-success-tint)] px-3.5 py-2.5">
                        <dt className="w-24 flex-shrink-0 text-xs font-extrabold uppercase tracking-wide text-[var(--ui-success)]">Đáp án đúng</dt>
                        <dd className="min-w-0 break-words font-semibold text-[var(--ui-success)]">{m.correctAnswer}</dd>
                      </div>
                    </dl>

                    {m.explanation && <p className="mt-4 text-sm leading-relaxed text-[var(--ui-muted)]">{m.explanation}</p>}

                    {m.evidenceSentence && (
                      <blockquote className="mt-4 rounded-2xl border-l border-[var(--ui-accent)] bg-[var(--ui-subtle)] px-4 py-3 text-sm italic leading-relaxed text-[var(--ui-muted)]">
                        &ldquo;{m.evidenceSentence}&rdquo;
                        {m.evidenceParagraph && (
                          <span className="mt-1 block text-xs font-bold not-italic text-[var(--ui-muted)]">{m.evidenceParagraph}</span>
                        )}
                      </blockquote>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleReviewed(m.key)}
                        className="btn-3d flex h-10 items-center gap-1.5 rounded-2xl border-2 border-[var(--ui-line)] border-b-[var(--ui-line)] bg-[var(--ui-surface)] px-3.5 text-xs font-extrabold uppercase tracking-wide text-[var(--ui-muted)] hover:bg-[var(--ui-subtle)] cursor-pointer whitespace-nowrap"
                      >
                        {isReviewed ? <RotateCcw className="w-4 h-4" /> : <Check className="w-4 h-4" />}
                        {isReviewed ? 'Đánh dấu cần ôn' : 'Đánh dấu đã xem'}
                      </button>
                      {m.type && (
                        <button
                          type="button"
                          onClick={() => onPractiseType(m.type as QuestionType)}
                          className="study-button study-button--primary max-w-full text-left"
                        >
                          Luyện {questionTypeName(m.type)}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                      {m.type && <button
                        type="button"
                        onClick={() => type && onGoGuides(type)}
                        className="flex h-10 items-center gap-1.5 px-2 text-sm font-bold text-[var(--ui-accent)] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <GraduationCap className="w-4 h-4" />
                        Cách làm
                      </button>}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};
