'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Check, GraduationCap, RotateCcw, Target } from 'lucide-react';
import { QuestionType } from '@/types/reading';
import { MistakeItem, getMistakes, getReviewed, markReviewed, questionTypeName, unmarkReviewed } from '@/lib/mistakes';
import { EditorialHero } from './EditorialHero';

interface MistakesViewProps {
  onPractiseType: (type: QuestionType) => void;
  onGoGuides: () => void;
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
    <div className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <EditorialHero
        kicker="Mistake notebook"
        title={
          <>
            Learn from <em>every miss.</em>
          </>
        }
        subtitle="Every Reading question you got wrong, with the right answer, the evidence and why. Questions you later answer correctly drop out by themselves."
        tone="green"
        icon={<Target className="w-7 h-7" />}
        stats={[
          { value: openCount, label: 'Open mistakes' },
          { value: reviewedCount, label: 'Reviewed' },
          { value: typeChips.length, label: 'Question types' },
        ]}
      />

      {loaded && mistakes.length === 0 ? (
        <section className="rounded-3xl border-2 border-[#e5e7eb] bg-white p-10 text-center animate-pop-in">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#14b8a6] text-white">
            <BookOpen className="w-7 h-7" />
          </div>
          <p className="mt-4 font-black text-lg text-[#3c3c3c]">
            No mistakes yet — finish a Reading test to start your notebook.
          </p>
          <button
            type="button"
            onClick={onGoReading}
            className="btn-3d mt-5 inline-flex h-11 items-center gap-2 rounded-2xl border-[#0d9488] bg-[#14b8a6] px-5 text-sm font-extrabold uppercase tracking-wide text-white cursor-pointer"
          >
            Go to Reading
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            {[{ key: 'all', type: null, count: pool.length, label: 'All' }, ...typeChips.map((c) => ({ ...c, label: questionTypeName(c.type) }))].map(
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
                        ? 'border-[#bfdbfe] bg-[#eff6ff] font-bold text-[#1d4ed8]'
                        : 'border-[#e5e7eb] bg-white font-semibold text-[#6b6b6b] hover:bg-[#f7f9fc]'
                    }`}
                  >
                    {chip.label}
                    <span className={`text-xs tabular-nums ${active ? 'text-[#1d4ed8]' : 'text-[#a6a6a6]'}`}>{chip.count}</span>
                  </button>
                );
              }
            )}

            <label className="ml-auto flex h-9 items-center gap-2 rounded-full px-2 text-sm font-semibold text-[#6b6b6b] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showReviewed}
                onChange={(e) => setShowReviewed(e.target.checked)}
                className="h-4 w-4 accent-[#2563eb] cursor-pointer"
              />
              Show reviewed
            </label>
          </div>

          {visible.length === 0 ? (
            <p className="rounded-3xl border-2 border-dashed border-[#e5e7eb] bg-white p-8 text-center text-sm font-semibold text-[#8a8a8a]">
              Nothing left to review here. Toggle &lsquo;Show reviewed&rsquo; to see the ones you have ticked off.
            </p>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {visible.map((m) => {
                const isReviewed = reviewed.has(m.key);
                return (
                  <article
                    key={m.key}
                    className={`rounded-3xl border-2 border-[#e5e7eb] bg-white p-5 sm:p-6 animate-pop-in ${isReviewed ? 'opacity-70' : ''}`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-extrabold uppercase tracking-wider text-[#8a8a8a] truncate max-w-full">
                        {m.passageTitle}
                      </span>
                      <span className="rounded-full bg-[#f1f4f8] px-2 py-0.5 font-black text-[#3c3c3c]">Q{m.questionNumber}</span>
                      <span className="rounded-full border border-[#99f6e4] bg-[#f0fdfa] px-2 py-0.5 font-bold text-[#0d9488]">
                        {questionTypeName(m.type)}
                      </span>
                      {isReviewed && (
                        <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">
                          <Check className="w-3 h-3" />
                          Reviewed
                        </span>
                      )}
                    </div>

                    <p className="mt-3 font-bold leading-snug text-[#3c3c3c]">{m.prompt}</p>

                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5">
                        <dt className="w-24 flex-shrink-0 text-xs font-extrabold uppercase tracking-wide text-rose-600">Your answer</dt>
                        <dd className="min-w-0 break-words font-semibold text-rose-800">{m.userAnswer || 'No answer'}</dd>
                      </div>
                      <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
                        <dt className="w-24 flex-shrink-0 text-xs font-extrabold uppercase tracking-wide text-emerald-600">Correct</dt>
                        <dd className="min-w-0 break-words font-semibold text-emerald-800">{m.correctAnswer}</dd>
                      </div>
                    </dl>

                    {m.explanation && <p className="mt-4 text-sm leading-relaxed text-[#6b6b6b]">{m.explanation}</p>}

                    {m.evidenceSentence && (
                      <blockquote className="mt-4 rounded-2xl border-l-4 border-[#2563eb] bg-[#f7f9fc] px-4 py-3 text-sm italic leading-relaxed text-[#4b4b4b]">
                        &ldquo;{m.evidenceSentence}&rdquo;
                        {m.evidenceParagraph && (
                          <span className="mt-1 block text-xs font-bold not-italic text-[#8a8a8a]">{m.evidenceParagraph}</span>
                        )}
                      </blockquote>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleReviewed(m.key)}
                        className="btn-3d flex h-10 items-center gap-1.5 rounded-2xl border-2 border-[#e5e7eb] border-b-[#dcdfe4] bg-white px-3.5 text-xs font-extrabold uppercase tracking-wide text-[#4b4b4b] hover:bg-[#f7f9fc] cursor-pointer whitespace-nowrap"
                      >
                        {isReviewed ? <RotateCcw className="w-4 h-4" /> : <Check className="w-4 h-4" />}
                        {isReviewed ? 'Mark as open' : 'Mark as reviewed'}
                      </button>
                      {m.type && (
                        <button
                          type="button"
                          onClick={() => onPractiseType(m.type as QuestionType)}
                          className="btn-3d flex h-10 items-center gap-1.5 rounded-2xl border-[#1d4ed8] bg-[#2563eb] px-3.5 text-xs font-extrabold uppercase tracking-wide text-white cursor-pointer whitespace-nowrap"
                        >
                          Practise {questionTypeName(m.type)}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={onGoGuides}
                        className="flex h-10 items-center gap-1.5 px-2 text-sm font-bold text-[#1d4ed8] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <GraduationCap className="w-4 h-4" />
                        How to answer
                      </button>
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
