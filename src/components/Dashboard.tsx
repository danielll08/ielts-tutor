'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Flame,
  History,
  PenTool,
  Target,
  TrendingUp,
  CalendarDays,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { SubmissionHistoryItem } from '@/types/ielts';
import { DEFAULT_TOPICS } from '@/data/defaultTopics';
import { ReadingSubmissionHistoryItem } from '@/types/reading';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { useCurrentUser } from '@/lib/useCurrentUser';
import { EditorialHero } from './EditorialHero';

const TARGET_BAND_KEY = 'ielts_target_band';
const EXAM_DATE_KEY = 'ielts_exam_date';

// Weekly targets by time left before the exam
const planFor = (daysLeft: number | null) => {
  if (daysLeft !== null && daysLeft <= 7)
    return { phase: 'Final week', reading: 5, writing: 2, tip: 'One timed passage a day, two full Task 2 essays, and rest the day before.' };
  if (daysLeft !== null && daysLeft <= 30)
    return { phase: 'Exam month', reading: 4, writing: 3, tip: 'Mostly timed practice now. Review every wrong answer and keep flashcards daily.' };
  return { phase: 'Foundation', reading: 3, writing: 2, tip: 'Learn each question type untimed first, then build speed.' };
};
const BAND_OPTIONS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];

// Raw score (out of 40) -> band conversion tables, lowest raw score for each band
const RAW_SCORE_TABLES: Record<'listening' | 'reading_ac' | 'reading_gt', [number, number][]> = {
  listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]],
  reading_ac: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]],
  reading_gt: [[40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5]],
};

const rawToBand = (table: keyof typeof RAW_SCORE_TABLES, raw: number) =>
  RAW_SCORE_TABLES[table].find(([min]) => raw >= min)?.[1] ?? (raw > 0 ? 2 : 0);

// IELTS overall: mean of four skills, .25 rounds up to .5 and .75 rounds up to the next band
const roundOverall = (mean: number) => Math.round(mean * 2) / 2;

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

interface DashboardProps {
  readingHistory: ReadingSubmissionHistoryItem[];
  writingHistory: SubmissionHistoryItem[];
  onGoReading: () => void;
  onGoWriting: () => void;
  onGoHistory: () => void;
  onGoVocab: () => void;
  onGoGuides: () => void;
  onOpenAuth?: (mode: 'signin' | 'signup') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  readingHistory,
  writingHistory,
  onGoReading,
  onGoWriting,
  onGoHistory,
  onGoVocab,
  onGoGuides,
  onOpenAuth,
}) => {
  const user = useCurrentUser();
  const [targetBand, setTargetBand] = useState(7);
  const [calcTable, setCalcTable] = useState<keyof typeof RAW_SCORE_TABLES>('reading_ac');
  const [rawScore, setRawScore] = useState(30);
  const [examDate, setExamDate] = useState('');
  const [skillBands, setSkillBands] = useState({ listening: 6.5, reading: 7, writing: 6, speaking: 6.5 });

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(TARGET_BAND_KEY));
      if (BAND_OPTIONS.includes(saved)) setTargetBand(saved);
      setExamDate(localStorage.getItem(EXAM_DATE_KEY) || '');
    } catch (e) {
      console.error('Failed to load target band:', e);
    }
  }, []);

  useEffect(() => {
    if (user?.profile.targetBand != null) setTargetBand(user.profile.targetBand);
  }, [user?.profile.targetBand]);

  const handleTargetChange = (band: number) => {
    setTargetBand(band);
    try {
      localStorage.setItem(TARGET_BAND_KEY, String(band));
    } catch (e) {
      console.error('Failed to save target band:', e);
    }
  };

  const handleExamDateChange = (value: string) => {
    setExamDate(value);
    try {
      if (value) localStorage.setItem(EXAM_DATE_KEY, value);
      else localStorage.removeItem(EXAM_DATE_KEY);
    } catch (e) {
      console.error('Failed to save exam date:', e);
    }
  };

  const stats = useMemo(() => {
    const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
    const readingBands = readingHistory.map((h) => h.bandScore);
    const writingBands = writingHistory.map((h) => h.result.overall_band);
    // Recent form: average of the latest five attempts per skill
    const readingRecent = avg(readingBands.slice(0, 5));
    const writingRecent = avg(writingBands.slice(0, 5));
    const known = [readingRecent, writingRecent].filter((x): x is number => x !== null);
    const estimated = known.length ? roundOverall(avg(known)!) : null;

    const activity = [
      ...readingHistory.map((h) => ({
        id: h.id,
        kind: 'Reading' as const,
        title: h.passageTitle,
        band: h.bandScore,
        detail: `${h.correctAnswers}/${h.totalQuestions} correct`,
        time: new Date(h.timestamp),
      })),
      ...writingHistory.map((h) => ({
        id: h.id,
        kind: 'Writing' as const,
        title: h.topicTitle,
        band: h.result.overall_band,
        detail: h.taskType === 'task2' ? 'Task 2' : 'Task 1',
        time: new Date(h.timestamp),
      })),
    ].sort((a, b) => b.time.getTime() - a.time.getTime());

    const activeDays = new Set(activity.map((a) => dayKey(a.time)));
    let streak = 0;
    const cursor = new Date();
    if (!activeDays.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1); // today not done yet keeps streak
    while (activeDays.has(dayKey(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    const week = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const key = dayKey(d);
      return {
        label: d.toLocaleDateString('en-GB', { weekday: 'narrow' }),
        count: activity.filter((a) => dayKey(a.time) === key).length,
        isToday: i === 6,
      };
    });

    return {
      readingCount: readingHistory.length,
      writingCount: writingHistory.length,
      readingBest: readingBands.length ? Math.max(...readingBands) : null,
      writingBest: writingBands.length ? Math.max(...writingBands) : null,
      readingRecent,
      writingRecent,
      estimated,
      activity,
      streak,
      week,
      hasTimedReading: readingHistory.some((h) => h.isTimed),
      hasUntimedReading: readingHistory.some((h) => !h.isTimed),
      hasTask1: writingHistory.some((h) => h.taskType !== 'task2'),
      hasTask2: writingHistory.some((h) => h.taskType === 'task2'),
    };
  }, [readingHistory, writingHistory]);

  const daysLeft = examDate
    ? Math.ceil((new Date(examDate + 'T00:00:00').getTime() - new Date(new Date().toDateString()).getTime()) / 86400000)
    : null;
  const plan = planFor(daysLeft);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const firstName = user?.name.trim().split(' ')[0] || '';
  const todayKey = dayKey(new Date());
  const testsToday = stats.activity.filter((item) => dayKey(item.time) === todayKey).length;
  const dailyGoal = user?.profile.dailyGoal || 2;
  const goalReached = testsToday >= dailyGoal;
  const ringRadius = 28;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - Math.min(1, testsToday / dailyGoal));
  const examDateLabel = examDate
    ? new Date(examDate + 'T00:00:00').toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';
  const weekAgo = Date.now() - 7 * 86400000;
  const readingThisWeek = stats.activity.filter((a) => a.kind === 'Reading' && a.time.getTime() >= weekAgo).length;
  const writingThisWeek = stats.activity.filter((a) => a.kind === 'Writing' && a.time.getTime() >= weekAgo).length;

  const gap = stats.estimated !== null ? targetBand - stats.estimated : null;
  const weekMax = Math.max(1, ...stats.week.map((d) => d.count));
  const overallBand = roundOverall(
    (skillBands.listening + skillBands.reading + skillBands.writing + skillBands.speaking) / 4
  );

  const journey = [
    { title: 'Learn the question types', desc: 'Untimed Reading with instant check', done: stats.hasUntimedReading, action: onGoReading },
    { title: 'Beat the clock', desc: 'A timed Reading passage in 20 minutes', done: stats.hasTimedReading, action: onGoReading },
    { title: 'Describe a visual', desc: 'Writing Task 1 report', done: stats.hasTask1, action: onGoWriting },
    { title: 'Argue a position', desc: 'Writing Task 2 essay', done: stats.hasTask2, action: onGoWriting },
    { title: 'Review your mistakes', desc: 'Revisit feedback in Records', done: stats.activity.length >= 5, action: onGoHistory },
  ];
  const journeyDone = journey.filter((j) => j.done).length;
  const nextIdx = journey.findIndex((s) => !s.done);

  const fmt = (b: number | null) => (b === null ? '–' : b.toFixed(1));

  return (
    <div className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <EditorialHero
        kicker={user ? `${greeting}, ${firstName}` : 'Your IELTS journey'}
        title={
          <>
            Keep going — every test <em>moves your band.</em>
          </>
        }
        subtitle="Track your progress across skills, follow a simple study path, and convert practice scores into bands."
        actions={
          <>
            <button
              type="button"
              onClick={onGoReading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#b0643f] hover:bg-[#8f4f31] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Practise Reading
            </button>
            <button
              type="button"
              onClick={onGoWriting}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#d3c9bc] text-[#2e2a27] hover:bg-[#2e2a27] hover:text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <PenTool className="w-4 h-4" />
              Practise Writing
            </button>
          </>
        }
        aside={
          <div className="w-full lg:w-[320px] space-y-3">
            <div className="bg-[#fffdf9] border border-[#ebe4da] rounded-xl p-4 flex items-center gap-4">
              <div className="relative w-20 h-20 flex-shrink-0">
                <svg viewBox="0 0 72 72" className="w-20 h-20 -rotate-90" aria-hidden="true">
                  <circle cx="36" cy="36" r="28" fill="none" stroke="#f3eee6" strokeWidth="7" />
                  <circle
                    cx="36"
                    cy="36"
                    r="28"
                    fill="none"
                    stroke="#b0643f"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-[#2e2a27] tabular-nums">
                  {testsToday}/{dailyGoal}
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8e857d]">
                  <Flame className="w-3.5 h-3.5" />
                  Today
                </div>
                <p className="mt-1 text-sm font-bold text-[#2e2a27]">
                  {testsToday}/{dailyGoal} tests today
                </p>
                <p className="mt-0.5 text-xs text-[#8e857d]">
                  {goalReached ? 'Goal reached — nice work!' : `${dailyGoal - testsToday} to go`}
                </p>
                {!user && (
                  <button
                    type="button"
                    onClick={() => onOpenAuth?.('signin')}
                    className="mt-1.5 text-[11px] font-bold text-[#b0643f] hover:underline cursor-pointer"
                  >
                    Sign in to set your own goal
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px bg-[#ebe4da] border border-[#ebe4da] rounded-xl overflow-hidden">
              <div className="bg-[#fffdf9] p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8e857d]">
                  <Target className="w-3.5 h-3.5" />
                  Target
                </div>
                <select
                  value={targetBand}
                  onChange={(e) => handleTargetChange(Number(e.target.value))}
                  className="mt-1 w-full bg-transparent font-display text-4xl font-semibold text-[#2e2a27] tabular-nums focus:outline-none cursor-pointer"
                  aria-label="Target band"
                >
                  {BAND_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b.toFixed(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="bg-[#fffdf9] p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8e857d]">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Estimated
                </div>
                <div className="mt-1 font-display text-4xl font-semibold text-[#b0643f] tabular-nums">{fmt(stats.estimated)}</div>
              </div>
              <div className="col-span-2 bg-[#f6ece3] px-4 py-3 text-xs text-[#6a625b] leading-relaxed">
                {gap === null
                  ? 'Complete a Reading or Writing test to get your first estimate.'
                  : gap <= 0
                  ? 'You are at or above your target. Keep practising under timed conditions.'
                  : `About ${gap.toFixed(1)} band${gap === 1 ? '' : 's'} to go. Focus on your weaker skill below.`}
              </div>
            </div>
          </div>
        }
      />

      {examDate && daysLeft !== null && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-[#e8c9b4] bg-[#f6ece3] px-4 py-2.5 text-xs font-semibold text-[#8f4f31]">
          <CalendarDays className="w-3.5 h-3.5 flex-shrink-0" />
          {daysLeft >= 0 ? (
            <span>
              {daysLeft} day{daysLeft === 1 ? '' : 's'} to your exam · {examDateLabel}
            </span>
          ) : (
            <span>Exam date passed — update it in your profile</span>
          )}
        </div>
      )}

      {/* Skill cards + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[#ebe4da] border border-[#ebe4da] rounded-2xl overflow-hidden">
        {[
          {
            name: 'Reading',
            icon: BookOpen,
            count: stats.readingCount,
            recent: stats.readingRecent,
            best: stats.readingBest,
            desc: `${DEFAULT_READING_PASSAGES.length} academic passages, 8 question types`,
            onClick: onGoReading,
          },
          {
            name: 'Writing',
            icon: PenTool,
            count: stats.writingCount,
            recent: stats.writingRecent,
            best: stats.writingBest,
            desc: `${DEFAULT_TOPICS.length} prompts · Task 1 & Task 2 with feedback`,
            onClick: onGoWriting,
          },
        ].map((skill) => {
          const Icon = skill.icon;
          const pct = skill.recent === null ? 0 : Math.min(100, (skill.recent / 9) * 100);
          const targetPct = (targetBand / 9) * 100;
          return (
            <button
              key={skill.name}
              type="button"
              onClick={skill.onClick}
              className="group text-left bg-[#fffdf9] p-6 hover:bg-[#fbf5ef] transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f6ece3] text-[#b0643f] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#2e2a27]">{skill.name}</h3>
                    <p className="text-xs text-[#8e857d]">{skill.desc}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8e857d] group-hover:text-[#b0643f] group-hover:translate-x-0.5 transition-all" />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                {[
                  { label: 'Tests done', value: String(skill.count) },
                  { label: 'Recent avg', value: fmt(skill.recent) },
                  { label: 'Best', value: fmt(skill.best) },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl bg-[#f6f2eb] py-2.5">
                    <div className="text-lg font-bold text-[#2e2a27] tabular-nums">{s.value}</div>
                    <div className="text-[10px] font-semibold text-[#8e857d]">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <div className="relative h-2 rounded-full bg-[#f3eee6] overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#b0643f] to-[#c47f5c]" style={{ width: `${pct}%` }} />
                </div>
                <div className="relative h-0">
                  <span
                    className="absolute -top-3 w-0.5 h-4 bg-[#7a4a33] rounded-full"
                    style={{ left: `calc(${targetPct}% - 1px)` }}
                    title={`Target ${targetBand.toFixed(1)}`}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[10px] font-semibold text-[#8e857d]">
                  <span>Band 0</span>
                  <span>Target {targetBand.toFixed(1)}</span>
                  <span>9.0</span>
                </div>
              </div>
            </button>
          );
        })}

        {/* Streak & weekly activity */}
        <div className="bg-[#fffdf9] p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#2e2a27]">
                  {stats.streak} day{stats.streak === 1 ? '' : 's'} streak
                </h3>
                <p className="text-xs text-[#8e857d]">Practise daily to keep it alive</p>
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-end justify-between gap-2 h-24">
            {stats.week.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full flex-1 flex items-end">
                  <div
                    className={`w-full rounded-md transition-all ${
                      d.count ? (d.isToday ? 'bg-[#b0643f]' : 'bg-[#c47f5c]') : 'bg-[#f3eee6]'
                    }`}
                    style={{ height: `${d.count ? Math.max(18, (d.count / weekMax) * 100) : 10}%` }}
                    title={`${d.count} test${d.count === 1 ? '' : 's'}`}
                  />
                </div>
                <span className={`text-[10px] font-bold ${d.isToday ? 'text-[#b0643f]' : 'text-[#8e857d]'}`}>{d.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#8e857d]">
            {stats.week.reduce((s, d) => s + d.count, 0)} tests in the last 7 days
          </p>
        </div>
      </div>

      {/* Exam countdown & weekly plan */}
      <section className="bg-[#fffdf9] rounded-2xl border border-[#ebe4da] p-5 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_auto] gap-6 items-center">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#7a4a33] text-white flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold tabular-nums leading-none">
                {daysLeft === null ? '–' : Math.max(0, daysLeft)}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/50 mt-1">days</span>
            </div>
            <div className="min-w-0">
              <label htmlFor="exam-date" className="flex items-center gap-1.5 text-xs font-bold text-[#6a625b]">
                <CalendarDays className="w-3.5 h-3.5" />
                Exam date
              </label>
              <input
                id="exam-date"
                type="date"
                value={examDate}
                onChange={(e) => handleExamDateChange(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#ebe4da] bg-[#fffdf9] px-2.5 py-1.5 text-sm font-semibold text-[#2e2a27] focus:outline-none focus:ring-2 focus:ring-[#b0643f]/20 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-[#f6ece3] text-[#b0643f] text-[11px] font-bold">{plan.phase} plan</span>
              <span className="text-xs text-[#8e857d]">This week&apos;s targets</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                { label: 'Reading passages', done: readingThisWeek, goal: plan.reading },
                { label: 'Writing tasks', done: writingThisWeek, goal: plan.writing },
              ].map((g) => (
                <div key={g.label}>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#6a625b]">{g.label}</span>
                    <span className="text-[#2e2a27] tabular-nums">
                      {Math.min(g.done, g.goal)}/{g.goal}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-[#f3eee6] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${g.done >= g.goal ? 'bg-emerald-500' : 'bg-[#b0643f]'}`}
                      style={{ width: `${Math.min(100, (g.done / g.goal) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#6a625b]">{plan.tip}</p>
          </div>

          <div className="flex lg:flex-col gap-2">
            <button
              type="button"
              onClick={onGoVocab}
              className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#ebe4da] bg-[#fffdf9] text-sm font-bold text-[#463f3a] hover:border-[#b0643f]/40 hover:text-[#b0643f] cursor-pointer transition-colors"
            >
              <Layers className="w-4 h-4" />
              Flashcards
            </button>
            <button
              type="button"
              onClick={onGoGuides}
              className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#ebe4da] bg-[#fffdf9] text-sm font-bold text-[#463f3a] hover:border-[#b0643f]/40 hover:text-[#b0643f] cursor-pointer transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              Strategy guides
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-4 items-start">
        {/* Study journey */}
        <section className="rule-strong border-t-2 border-[#d3c9bc] pt-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-[#2e2a27]">Your study path</h2>
              <p className="text-xs text-[#8e857d] mt-0.5">Five steps from first practice to exam-ready</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#f6ece3] text-[#b0643f] text-xs font-bold tabular-nums">
              {journeyDone}/{journey.length} done
            </span>
          </div>
          <ol className="mt-5">
            {journey.map((step, i) => {
              const isNext = i === nextIdx;
              const isLast = i === journey.length - 1;

              return (
                <li key={step.title} className="relative">
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[29px] top-12 -bottom-3 z-10 w-0.5 ${
                        step.done ? 'bg-emerald-300' : 'bg-[#e5ddd2]'
                      }`}
                    />
                  )}
                  <button
                    type="button"
                    onClick={step.action}
                    className={`group relative w-full flex items-start gap-3 pl-14 pr-3 py-3 text-left cursor-pointer transition-colors ${
                      isNext
                        ? 'bg-[#fffdf9] border border-[#e8c9b4] rounded-xl shadow-xs'
                        : 'rounded-xl hover:bg-[#f6f2eb]'
                    }`}
                  >
                    <span
                      className={`absolute left-3 top-3 z-20 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        step.done
                          ? 'bg-emerald-500 text-white'
                          : isNext
                          ? 'bg-[#b0643f] text-white ring-4 ring-[#f6ece3]'
                          : 'bg-[#f3eee6] text-[#6a625b]'
                      }`}
                    >
                      {step.done ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="flex items-center gap-2 flex-wrap">
                        <span className={`text-sm font-bold ${step.done ? 'text-[#6a625b]' : 'text-[#2e2a27]'}`}>
                          {step.title}
                        </span>
                        {step.done && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                            Done
                          </span>
                        )}
                        {isNext && (
                          <span className="px-2 py-0.5 rounded-full bg-[#f6ece3] text-[#8f4f31] text-[10px] font-bold">
                            Up next
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs text-[#8e857d]">{step.desc}</span>
                    </span>
                    {isNext ? (
                      <span className="self-center flex-shrink-0 px-3 py-1.5 rounded-lg bg-[#b0643f] hover:bg-[#8f4f31] text-white text-xs font-bold transition-colors">
                        Start
                      </span>
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#ddd5cb] group-hover:text-[#b0643f] transition-colors self-center flex-shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Band calculator */}
        <section className="bg-[#fffdf9] rounded-2xl border border-[#ebe4da] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#b0643f]" />
            <h2 className="text-xl font-semibold text-[#2e2a27]">Band score calculator</h2>
          </div>

          <div className="mt-4 flex rounded-xl bg-[#f3eee6] p-1 text-xs font-bold">
            {[
              { id: 'listening', label: 'Listening' },
              { id: 'reading_ac', label: 'Reading AC' },
              { id: 'reading_gt', label: 'Reading GT' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCalcTable(t.id as keyof typeof RAW_SCORE_TABLES)}
                className={`flex-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  calcTable === t.id ? 'bg-[#fffdf9] text-[#2e2a27] shadow-2xs' : 'text-[#8e857d] hover:text-[#2e2a27]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex-1">
              <label htmlFor="raw-score" className="text-xs font-semibold text-[#6a625b]">
                Correct answers: <span className="text-[#2e2a27] font-bold tabular-nums">{rawScore}</span> / 40
              </label>
              <input
                id="raw-score"
                type="range"
                min={0}
                max={40}
                value={rawScore}
                onChange={(e) => setRawScore(Number(e.target.value))}
                className="mt-2 w-full accent-[#b0643f] cursor-pointer"
              />
            </div>
            <div className="w-20 h-20 rounded-2xl bg-[#7a4a33] text-white flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/50">Band</span>
              <span className="text-2xl font-bold tabular-nums text-[#dfb960]">{rawToBand(calcTable, rawScore).toFixed(1)}</span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#f3eee6]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8e857d]">Overall band</h3>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {(Object.keys(skillBands) as (keyof typeof skillBands)[]).map((skill) => (
                <label key={skill} className="text-center">
                  <span className="block text-[10px] font-semibold text-[#8e857d] capitalize">{skill}</span>
                  <select
                    value={skillBands[skill]}
                    onChange={(e) => setSkillBands((prev) => ({ ...prev, [skill]: Number(e.target.value) }))}
                    className="mt-1 w-full rounded-lg border border-[#ebe4da] bg-[#fffdf9] py-1.5 text-sm font-bold text-[#2e2a27] text-center focus:outline-none focus:ring-2 focus:ring-[#b0643f]/20 cursor-pointer"
                  >
                    {Array.from({ length: 19 }, (_, i) => i * 0.5).map((b) => (
                      <option key={b} value={b}>
                        {b.toFixed(1)}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#f6ece3] px-4 py-3">
              <span className="text-xs font-semibold text-[#6a625b]">Overall (rounded to nearest 0.5)</span>
              <span className="text-xl font-bold text-[#b0643f] tabular-nums">{overallBand.toFixed(1)}</span>
            </div>
          </div>
        </section>
      </div>

      {/* Recent activity */}
      <section className="rule-strong border-t-2 border-[#d3c9bc] pt-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold text-[#2e2a27]">Recent activity</h2>
          {stats.activity.length > 0 && (
            <button
              type="button"
              onClick={onGoHistory}
              className="flex items-center gap-1 text-xs font-bold text-[#b0643f] hover:underline cursor-pointer"
            >
              View all records
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        {stats.activity.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[#ddd5cb] py-10 text-center">
            <History className="w-7 h-7 text-[#ddd5cb] mx-auto" />
            <p className="mt-2 text-sm font-semibold text-[#6a625b]">No tests yet</p>
            <p className="text-xs text-[#8e857d]">Your Reading and Writing attempts will appear here.</p>
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-[#f3eee6]">
            {stats.activity.slice(0, 5).map((a) => (
              <li key={a.id} className="flex items-center gap-4 py-3">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    a.kind === 'Reading' ? 'bg-[#f6ece3] text-[#b0643f]' : 'bg-violet-50 text-violet-600'
                  }`}
                >
                  {a.kind === 'Reading' ? <BookOpen className="w-4 h-4" /> : <PenTool className="w-4 h-4" />}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#2e2a27] truncate">{a.title}</p>
                  <p className="text-xs text-[#8e857d] flex items-center gap-1.5">
                    <span>{a.kind}</span>
                    <span>·</span>
                    <span>{a.detail}</span>
                    <span>·</span>
                    <Clock className="w-3 h-3" />
                    <span>{a.time.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#7a4a33] text-white text-sm font-bold tabular-nums">
                  {a.band.toFixed(1)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
