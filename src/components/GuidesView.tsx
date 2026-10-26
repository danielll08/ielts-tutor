'use client';

import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, BookOpen, CheckCircle2, Clock, GraduationCap, Lightbulb, PenTool } from 'lucide-react';
import { QuestionType } from '@/types/reading';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { EXAM_DAY_TIPS, READING_CORE_METHOD, READING_GENERAL_TIPS, READING_STRATEGIES, WRITING_CRITERIA, WRITING_GUIDES } from '@/data/strategyGuides';
import { EditorialHero } from './EditorialHero';

interface GuidesViewProps {
  onPractiseType: (type: QuestionType) => void;
  onGoWriting: () => void;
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

export const GuidesView: React.FC<GuidesViewProps> = ({ onPractiseType, onGoWriting }) => {
  const [section, setSection] = useState<'reading' | 'writing' | 'exam'>('reading');
  const [activeType, setActiveType] = useState<QuestionType>(READING_STRATEGIES[0].type);
  const strategy = READING_STRATEGIES.find((s) => s.type === activeType) || READING_STRATEGIES[0];
  const available = passageCountByType[strategy.type] || 0;

  return (
    <div className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <EditorialHero
        kicker="Strategy guides"
        title={
          <>
            Know the method <em>before you practise.</em>
          </>
        }
        subtitle="Step-by-step methods, common traps and timing advice for every question type, plus Writing structures and the four marking criteria."
        tone="yellow"
        icon={<GraduationCap className="w-7 h-7" />}
      />

      <div className="flex rounded-xl bg-[#f1f4f8] p-1 text-sm font-bold w-full sm:w-fit">
        {[
          { id: 'reading', label: 'Reading question types', icon: BookOpen },
          { id: 'writing', label: 'Writing tasks', icon: PenTool },
          { id: 'exam', label: 'Exam day', icon: Clock },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id as typeof section)}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition-colors cursor-pointer ${
                section === t.id ? 'bg-[#ffffff] text-[#3c3c3c] shadow-2xs' : 'text-[#8a8a8a] hover:text-[#3c3c3c]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          );
        })}
      </div>

      {section === 'reading' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-4 items-start">
            <section className="bg-[#ffffff] rounded-2xl border border-[#e5e7eb] p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#eff6ff] text-[#1d4ed8] flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#3c3c3c] tracking-tight">{READING_CORE_METHOD.name}</h2>
                  <p className="mt-1 text-sm text-[#6b6b6b] leading-relaxed">{READING_CORE_METHOD.summary}</p>
                </div>
              </div>
              <ol className="mt-5 space-y-3">
                {READING_CORE_METHOD.steps.map((step, i) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#1e40af] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#3c3c3c]">{step.title}</h3>
                      <p className="mt-0.5 text-sm text-[#6b6b6b] leading-relaxed">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-5 pt-5 border-t border-[#f1f4f8]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#8a8a8a]">The two question families</h3>
                <ul className="mt-2.5 space-y-2">
                  {READING_CORE_METHOD.questionFamilies.map((family) => (
                    <li key={family} className="flex gap-2 text-sm text-[#4b4b4b] leading-relaxed">
                      <ArrowRight className="w-4 h-4 text-[#1d4ed8] flex-shrink-0 mt-0.5" />
                      {family}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="bg-[#ffffff] rounded-2xl border border-[#e5e7eb] p-6">
              <h2 className="text-lg font-bold text-[#3c3c3c]">General reading tips</h2>
              <ul className="mt-3 space-y-2">
                {READING_GENERAL_TIPS.map((tip, i) => (
                  <li key={i} className="flex gap-2 text-xs text-[#4b4b4b] leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1d4ed8] flex-shrink-0 mt-0.5" />
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-6 items-start">
            <nav className="bg-[#ffffff] rounded-2xl border border-[#e5e7eb] p-2 lg:sticky lg:top-20" aria-label="Question types">
            {READING_STRATEGIES.map((s) => (
              <button
                key={s.type}
                type="button"
                onClick={() => setActiveType(s.type)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm text-left transition-colors cursor-pointer ${
                  activeType === s.type ? 'bg-[#eff6ff] text-[#1d4ed8] font-bold' : 'text-[#4b4b4b] hover:bg-[#f7f9fc]'
                }`}
              >
                <span>{s.name}</span>
                <span className="text-[11px] font-semibold text-[#8a8a8a] tabular-nums">{passageCountByType[s.type] || 0}</span>
              </button>
            ))}
          </nav>

          <article className="bg-[#ffffff] rounded-2xl border border-[#e5e7eb] p-6 sm:p-8 space-y-6">
            <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#3c3c3c] tracking-tight">{strategy.name}</h2>
                <p className="mt-1 text-sm text-[#6b6b6b]">{strategy.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => onPractiseType(strategy.type)}
                disabled={!available}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1e40af] hover:bg-[#2563eb] text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none flex-shrink-0"
              >
                Practise this type ({available})
                <ArrowRight className="w-4 h-4" />
              </button>
            </header>

            <section>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8a8a8a]">Method</h3>
              <ol className="mt-3 space-y-3">
                {strategy.steps.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#1e40af] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-[15px] text-[#4b4b4b] leading-relaxed pt-0.5">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            {strategy.checklist && strategy.checklist.length > 0 && (
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#8a8a8a]">Compare these</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {strategy.checklist.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full bg-[#eff6ff] border border-[#bfdbfe] text-xs font-semibold text-[#1d4ed8]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-2xl bg-[#fbf3ee] border border-[#dbeafe] p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#1d4ed8]">
                <AlertTriangle className="w-4 h-4" />
                Common traps
              </h3>
              <ul className="mt-3 space-y-2">
                {strategy.traps.map((trap, i) => (
                  <li key={i} className="flex gap-2 text-sm text-[#4b4b4b] leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#60a5fa] flex-shrink-0" />
                    {trap}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-[#fff7e6] border border-[#ffe9a8] p-5 flex gap-3">
              <Lightbulb className="w-5 h-5 text-[#e6a800] flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-[#5c4a2a]">Timing tip</h3>
                <p className="mt-1 text-sm text-[#7a5c00]">{strategy.timeTip}</p>
              </div>
            </section>
          </article>
          </div>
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
