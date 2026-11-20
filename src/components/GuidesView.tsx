'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { QuestionType } from '@/types/reading';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { EXAM_DAY_TIPS, READING_STRATEGIES, WRITING_CRITERIA, WRITING_GUIDES } from '@/data/strategyGuides';
import { getMistakes, getReviewed } from '@/lib/mistakes';
import { READING_GUIDE_EXAMPLES } from '@/data/readingGuideExamples';

interface GuidesViewProps {
  onPractiseType: (type: QuestionType) => void;
  onGoWriting: () => void;
  initialType?: QuestionType;
}

// Number of passages in the bank that contain each question type
const passageCountByType = (() => {
  const counts: Partial<Record<QuestionType, number>> = {};
  DEFAULT_READING_PASSAGES.forEach((p) => {
    const types = new Set(p.questionGroups.flatMap((g) => g.questions.map((q) => q.type || g.type)));
    types.forEach((t) => (counts[t] = (counts[t] || 0) + 1));
  });
  return counts;
})();

export const GuidesView: React.FC<GuidesViewProps> = ({ onPractiseType, onGoWriting, initialType }) => {
  const [section, setSection] = useState<'reading' | 'writing' | 'exam'>('reading');
  const [activeType, setActiveType] = useState<QuestionType>(initialType ?? 'true_false_not_given');
  const strategy = READING_STRATEGIES.find((s) => s.type === activeType) || READING_STRATEGIES[0];
  const available = passageCountByType[strategy.type] || 0;
  const example = READING_GUIDE_EXAMPLES[strategy.type];
  const [suggested, setSuggested] = useState<QuestionType>();

  useEffect(() => {
    const reviewed = getReviewed();
    const counts = new Map<QuestionType, number>();
    for (const mistake of getMistakes()) {
      if (mistake.type && !reviewed.has(mistake.key)) {
        counts.set(mistake.type, (counts.get(mistake.type) ?? 0) + 1);
      }
    }
    const next = Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0];
    if (next) {
      setSuggested(next);
      if (!initialType) setActiveType(next);
    }
  }, [initialType]);

  return (
    <div className="study-tool-page study-guide-page">
      <header className="study-tool-intro">
        <h1>Study guides</h1>
        <p>Work through one example, then practise the same question type.</p>
      </header>
      <nav className="study-tool-actions" aria-label="Guide topics">
        {[
          ['reading', 'Reading'],
          ['writing', 'Writing'],
          ['exam', 'Exam day'],
        ].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={section === id}
            className="study-button study-button--quiet" onClick={() => setSection(id as typeof section)}>
            {label}
          </button>
        ))}
      </nav>

      {section === 'reading' && (
        <div className="study-guide-layout">
          <div className="study-guide-picker">
            <label htmlFor="reading-guide-type">Question type</label>
            <select id="reading-guide-type" value={activeType} onChange={(event) => setActiveType(event.target.value as QuestionType)}>
              {READING_STRATEGIES.map(({ type, name }) => <option key={type} value={type}>{name}</option>)}
            </select>
            {suggested === activeType && !initialType && <p>Suggested from your open Reading mistakes.</p>}
          </div>
          <article className="study-guide-example" key={strategy.type}>
            <header>
              <h2>{strategy.name}</h2>
              <p>{strategy.summary}</p>
            </header>
            <section className="study-guide-sample" aria-label="Worked example">
              <blockquote>{example.passage}</blockquote>
              <p>{example.question}</p>
              <details>
                <summary>Check your reasoning</summary>
                <p><strong>{example.answer}</strong></p>
                <p>{example.explanation}</p>
              </details>
            </section>
            {available > 0 ? (
              <button type="button" className="study-button study-button--primary" onClick={() => onPractiseType(strategy.type)}>
                Practise this type <ArrowRight size={16} aria-hidden="true" />
              </button>
            ) : <p>No practice passages for this type yet.</p>}
            <details className="study-guide-reference">
              <summary>Method and common traps</summary>
              <ol>{strategy.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              <ul>{strategy.traps.map((trap) => <li key={trap}>{trap}</li>)}</ul>
              <p>{strategy.timeTip}</p>
            </details>
          </article>
        </div>
      )}

      {section === 'writing' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {WRITING_GUIDES.map((g) => (
              <article key={g.title} className="bg-[#ffffff] rounded-2xl border border-[#e5e7eb] p-6 flex flex-col">
                <h2 className="text-lg font-bold text-[#3c3c3c]">{g.title}</h2>
                <p className="mt-1 text-xs text-[#8a8a8a]">{g.subtitle}</p>
                <ol className="mt-5 space-y-0 border-l-2 border-[#bfdbfe] ml-1.5">
                  {g.structure.map((s) => (
                    <li key={s.label} className="relative pl-5 pb-4 last:pb-0">
                      <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-[#2563eb] ring-4 ring-white" />
                      <span className="block text-sm font-bold text-[#3c3c3c]">{s.label}</span>
                      <span className="block text-xs text-[#6b6b6b] leading-relaxed">{s.detail}</span>
                    </li>
                  ))}
                </ol>
                <ul className="mt-5 pt-4 border-t border-[#f1f4f8] space-y-2 flex-1">
                  {g.tips.map((tip, i) => (
                    <li key={i} className="flex gap-2 text-xs text-[#4b4b4b] leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1d4ed8] flex-shrink-0 mt-0.5" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <section className="bg-[#ffffff] rounded-2xl border border-[#e5e7eb] p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#3c3c3c]">The four marking criteria</h2>
              <button
                type="button"
                onClick={onGoWriting}
                className="flex items-center gap-1.5 text-sm font-bold text-[#1d4ed8] hover:underline cursor-pointer"
              >
                Practise Writing
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {WRITING_CRITERIA.map((c, i) => (
                <div key={c.name} className="rounded-xl bg-[#f7f9fc] p-4">
                  <span className="text-[11px] font-bold text-[#1d4ed8]">25% · Criterion {i + 1}</span>
                  <h3 className="mt-1 text-sm font-bold text-[#3c3c3c]">{c.name}</h3>
                  <p className="mt-1 text-xs text-[#6b6b6b] leading-relaxed">{c.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {section === 'exam' && (
        <section className="bg-[#ffffff] rounded-2xl border border-[#e5e7eb] p-6 sm:p-8 max-w-3xl">
          <h2 className="text-lg font-bold text-[#3c3c3c]">Exam day checklist</h2>
          <ul className="mt-4 space-y-3">
            {EXAM_DAY_TIPS.map((tip, i) => (
              <li key={i} className="flex gap-3 text-[15px] text-[#4b4b4b] leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-[#1d4ed8] flex-shrink-0 mt-0.5" />
                {tip}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
