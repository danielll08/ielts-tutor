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
  Trophy,
  Zap,
  CalendarDays,
  GraduationCap,
  Layers,
  AlertTriangle,
  X,
} from 'lucide-react';
import { SubmissionHistoryItem } from '@/types/ielts';
import { ReadingSubmissionHistoryItem } from '@/types/reading';
import { useCurrentUser } from '@/lib/useCurrentUser';
import {
  Achievement,
  computeAchievements,
  getSeenAchievements,
  loadAchievementData,
  saveSeenAchievements,
} from '@/lib/achievements';
import { getMistakes, getReviewed } from '@/lib/mistakes';
import { ACHIEVEMENT_TONES, AchievementIcon } from './AchievementsView';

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
  onGoAchievements: () => void;
  onGoMistakes: () => void;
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
  onGoAchievements,
  onGoMistakes,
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

  const [badges, setBadges] = useState<Achievement[]>([]);
  const [openMistakes, setOpenMistakes] = useState(0);
  const [newBadges, setNewBadges] = useState<Achievement[]>([]);

  useEffect(() => {
    setBadges(computeAchievements(loadAchievementData()));
    const reviewed = getReviewed();
    setOpenMistakes(getMistakes().filter((m) => !reviewed.has(m.key)).length);
  }, [readingHistory, writingHistory]);

  // New-badge toast: announce badges unlocked since the last visit to Home, then remember them
  useEffect(() => {
    const unlocked = computeAchievements(loadAchievementData()).filter((b) => b.unlocked);
    const seen = getSeenAchievements();
    const fresh = unlocked.filter((b) => !seen.has(b.id));
    if (fresh.length === 0) return;
    setNewBadges(fresh);
    saveSeenAchievements([...Array.from(seen), ...fresh.map((b) => b.id)]);
  }, []);

  useEffect(() => {
    if (newBadges.length === 0) return;
    const timer = window.setTimeout(() => setNewBadges([]), 5000);
    return () => window.clearTimeout(timer);
  }, [newBadges]);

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
  const firstName = user?.name.trim().split(' ')[0] || '';
  const todayKey = dayKey(new Date());
  const testsToday = stats.activity.filter((item) => dayKey(item.time) === todayKey).length;
  const dailyGoal = user?.profile.dailyGoal || 2;
  const goalReached = testsToday >= dailyGoal;
  const xp = stats.readingCount * 10 + stats.writingCount * 20;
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
      {/* Stat bar */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex h-10 items-center gap-2 rounded-full border-2 border-[#e5e7eb] bg-white px-3.5 text-sm font-extrabold text-[#3c3c3c]">
          <Flame className="w-4 h-4 text-[#ff9600]" />
          {stats.streak} day{stats.streak === 1 ? '' : 's'} streak
        </span>
        <span className="flex h-10 items-center gap-2 rounded-full border-2 border-[#e5e7eb] bg-white px-3.5 text-sm font-extrabold text-[#3c3c3c]">
          <Zap className="w-4 h-4 text-[#ffc800]" />
          {xp} XP
        </span>
        <span className="flex h-10 items-center gap-2 rounded-full border-2 border-[#e5e7eb] bg-white px-3.5 text-sm font-extrabold text-[#3c3c3c]">
          <Target className="w-4 h-4 text-[#2563eb]" />
          Band {targetBand.toFixed(1)}
        </span>
        {examDate && daysLeft !== null && (
          <span className="flex h-10 items-center gap-2 rounded-full border-2 border-[#e5e7eb] bg-white px-3.5 text-sm font-extrabold text-[#3c3c3c]">
            <CalendarDays className="w-4 h-4 text-[#14b8a6]" />
            {Math.max(0, daysLeft)} days to exam
          </span>
        )}
      </div>

      {/* Hero */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] p-7 text-white animate-pop-in sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-24 top-24 h-32 w-32 rounded-full bg-white/10"
          />
          <div className="relative">
            <p className="text-sm font-extrabold text-white/90">
              {user ? `Hi ${firstName}!` : 'Welcome!'}
            </p>
            <h1 className="mt-2 font-black text-3xl leading-tight sm:text-4xl">
              Ready for today’s practice?
            </h1>

            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-extrabold">
                  {testsToday}/{dailyGoal} tests today
                </span>
                {goalReached && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide">
                    <Trophy className="w-3.5 h-3.5 text-[#ffc800]" />
                    Goal reached!
                  </span>
                )}
              </div>
              <div className="mt-2 h-4 overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-[#ffc800] transition-all"
                  style={{ width: `${Math.min(100, (testsToday / dailyGoal) * 100)}%` }}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onGoReading}
                className="btn-3d flex h-12 items-center gap-2 rounded-2xl border-[#dbeafe] bg-white px-6 font-extrabold uppercase tracking-wide text-[#1d4ed8] cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Start practice
              </button>
              <button
                type="button"
                onClick={onGoWriting}
                className="flex h-12 items-center gap-2 rounded-2xl border-2 border-white/40 px-5 font-extrabold uppercase tracking-wide text-white hover:bg-white/10 cursor-pointer"
              >
                <PenTool className="w-4 h-4" />
                Write an essay
              </button>
              {!user && (
                <button
                  type="button"
                  onClick={() => onOpenAuth?.('signup')}
                  className="px-1 text-xs font-extrabold text-white/90 underline-offset-4 hover:underline cursor-pointer"
                >
                  Create a free account
                </button>
              )}
            </div>
          </div>
        </section>

        <aside className="flex flex-col rounded-3xl border-2 border-[#e5e7eb] bg-white p-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#f7f9fc] p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#8a8a8a]">
                <Target className="w-3.5 h-3.5 text-[#2563eb]" />
                Target
              </div>
              <select
                value={targetBand}
                onChange={(e) => handleTargetChange(Number(e.target.value))}
                className="mt-1 w-full bg-transparent font-black text-4xl text-[#3c3c3c] tabular-nums focus:outline-none cursor-pointer"
                aria-label="Target band"
              >
                {BAND_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b.toFixed(1)}
                  </option>
                ))}
              </select>
            </div>
            <div className="rounded-2xl bg-[#f7f9fc] p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#8a8a8a]">
                <TrendingUp className="w-3.5 h-3.5 text-[#1d4ed8]" />
                Estimated
              </div>
              <div className="mt-1 font-black text-4xl text-[#1d4ed8] tabular-nums">
                {fmt(stats.estimated)}
              </div>
            </div>
          </div>

          <p className="mt-3 rounded-2xl bg-[#eff6ff] px-3 py-2.5 text-xs leading-relaxed text-[#6b6b6b]">
            {gap === null
              ? 'Complete a Reading or Writing test to get your first estimate.'
              : gap <= 0
              ? 'You are at or above your target. Keep practising under timed conditions.'
              : `About ${gap.toFixed(1)} band${gap === 1 ? '' : 's'} to go. Focus on your weaker skill below.`}
          </p>

          {examDate && daysLeft !== null && (
            <div className="mt-auto pt-3">
              <div className="flex items-center gap-2 rounded-2xl border-2 border-[#bfdbfe] bg-[#eff6ff] px-3 py-2.5 text-xs font-extrabold text-[#1d4ed8]">
                <CalendarDays className="w-4 h-4 flex-shrink-0" />
                {daysLeft >= 0 ? (
                  <span>
                    {daysLeft} day{daysLeft === 1 ? '' : 's'} to your exam · {examDateLabel}
                  </span>
                ) : (
                  <span>Exam date passed — update it in your profile</span>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Skill tiles */}
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            name: 'Reading',
            Icon: BookOpen,
            stat: `${stats.readingCount} tests · best ${fmt(stats.readingBest)}`,
            onClick: onGoReading,
            color: 'bg-[#14b8a6]',
          },
          {
            name: 'Writing',
            Icon: PenTool,
            stat: `${stats.writingCount} essays · best ${fmt(stats.writingBest)}`,
            onClick: onGoWriting,
            color: 'bg-[#ce82ff]',
          },
          {
            name: 'Vocab',
            Icon: Layers,
            stat: 'Flashcards & quizzes',
            onClick: onGoVocab,
            color: 'bg-[#ff9600]',
          },
          {
            name: 'Guides',
            Icon: GraduationCap,
            stat: 'Methods & traps',
            onClick: onGoGuides,
            color: 'bg-[#ffc800]',
          },
        ].map((tile) => {
          const Icon = tile.Icon;
          return (
            <button
              key={tile.name}
              type="button"
              onClick={tile.onClick}
              className="card-pop rounded-3xl border-2 border-b-4 border-[#e5e7eb] bg-white p-5 text-left cursor-pointer"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white ${tile.color}`}
              >
                <Icon className="w-6 h-6" />
              </span>
              <span className="mt-3 block font-black text-lg text-[#3c3c3c]">{tile.name}</span>
              <span className="mt-0.5 block text-sm text-[#6b6b6b]">{tile.stat}</span>
            </button>
          );
        })}
      </div>

      {/* Achievements & mistake notebook */}
      <section className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-3xl border-2 border-[#e5e7eb] bg-white px-5 py-4">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-[#ffc800] text-white">
          <Trophy className="w-5 h-5" />
        </span>
        <div className="min-w-0">
          <h3 className="font-black text-[#3c3c3c]">
            Achievements{' '}
            <span className="tabular-nums text-[#b38600]">
              {badges.filter((b) => b.unlocked).length}/{badges.length || 12}
            </span>
          </h3>
          <p className="text-xs text-[#8a8a8a]">Badges for steady practice</p>
        </div>
        <div className="flex items-center gap-1.5">
          {badges
            .filter((b) => b.unlocked)
            .slice(-3)
            .map((b) => (
              <span
                key={b.id}
                title={b.title}
                className={`flex h-8 w-8 items-center justify-center rounded-xl text-white ${ACHIEVEMENT_TONES[b.tone].bg}`}
              >
                <AchievementIcon badge={b} className="w-4 h-4" />
              </span>
            ))}
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onGoMistakes}
            className="flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-[#6b6b6b] hover:bg-[#f7f9fc] cursor-pointer whitespace-nowrap"
          >
            <AlertTriangle className="w-4 h-4 text-[#ff4b4b]" />
            Mistake notebook ({openMistakes})
          </button>
          <button
            type="button"
            onClick={onGoAchievements}
            className="flex h-9 items-center gap-1 rounded-full px-3 text-sm font-extrabold text-[#1d4ed8] hover:bg-[#eff6ff] cursor-pointer whitespace-nowrap"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {newBadges.length > 0 && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-2xl border-2 border-[#e5e7eb] bg-white py-3 pl-3 pr-2 shadow-lg animate-pop-in"
        >
          <span
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-white ${ACHIEVEMENT_TONES[newBadges[0].tone].bg}`}
          >
            <AchievementIcon badge={newBadges[0]} className="w-5 h-5" />
          </span>
          <button type="button" onClick={onGoAchievements} className="min-w-0 text-left cursor-pointer">
            <span className="block text-sm font-black text-[#3c3c3c] truncate">New badge: {newBadges[0].title}</span>
            {newBadges.length > 1 && (
              <span className="block text-xs text-[#8a8a8a]">+{newBadges.length - 1} more unlocked</span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setNewBadges([])}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[#a6a6a6] hover:bg-[#f7f9fc] hover:text-[#3c3c3c] cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Streak & weekly activity */}
      <section className="bg-[#ffffff] rounded-3xl border-2 border-[#e5e7eb] p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#ff9600] text-white flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-[#3c3c3c]">
                {stats.streak} day{stats.streak === 1 ? '' : 's'} streak
              </h3>
              <p className="text-xs text-[#8a8a8a]">Practise daily to keep it alive</p>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-end justify-between gap-2 h-24">
          {stats.week.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
              <div className="w-full flex-1 flex items-end">
                <div
                  className={`w-full rounded-md transition-all ${
                    d.count
                      ? d.isToday
                        ? 'bg-[#ff9600]'
                        : 'bg-[#ff9600]/55'
                      : 'bg-[#f1f4f8]'
                  }`}
                  style={{ height: `${d.count ? Math.max(18, (d.count / weekMax) * 100) : 10}%` }}
                  title={`${d.count} test${d.count === 1 ? '' : 's'}`}
                />
              </div>
              <span className={`text-[10px] font-bold ${d.isToday ? 'text-[#e08600]' : 'text-[#8a8a8a]'}`}>{d.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-[#8a8a8a]">
          {stats.week.reduce((s, d) => s + d.count, 0)} tests in the last 7 days
        </p>
      </section>

      {/* Exam countdown & weekly plan */}
      <section className="bg-[#ffffff] rounded-3xl border-2 border-[#e5e7eb] p-5 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_auto] gap-6 items-center">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#1e40af] text-white flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-2xl font-black tabular-nums leading-none">
                {daysLeft === null ? '–' : Math.max(0, daysLeft)}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/50 mt-1">days</span>
            </div>
            <div className="min-w-0">
              <label htmlFor="exam-date" className="flex items-center gap-1.5 text-xs font-bold text-[#6b6b6b]">
                <CalendarDays className="w-3.5 h-3.5" />
                Exam date
              </label>
              <input
                id="exam-date"
                type="date"
                value={examDate}
                onChange={(e) => handleExamDateChange(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-[#e5e7eb] bg-[#ffffff] px-2.5 py-1.5 text-sm font-semibold text-[#3c3c3c] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-[#eff6ff] text-[#1d4ed8] text-[11px] font-bold">{plan.phase} plan</span>
              <span className="text-xs text-[#8a8a8a]">This week&apos;s targets</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                { label: 'Reading passages', done: readingThisWeek, goal: plan.reading },
                { label: 'Writing tasks', done: writingThisWeek, goal: plan.writing },
              ].map((g) => (
                <div key={g.label}>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#6b6b6b]">{g.label}</span>
                    <span className="text-[#3c3c3c] tabular-nums">
                      {Math.min(g.done, g.goal)}/{g.goal}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-[#f1f4f8] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${g.done >= g.goal ? 'bg-emerald-500' : 'bg-[#2563eb]'}`}
                      style={{ width: `${Math.min(100, (g.done / g.goal) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#6b6b6b]">{plan.tip}</p>
          </div>

          <div className="flex lg:flex-col gap-2">
            <button
              type="button"
              onClick={onGoVocab}
              className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-sm font-bold text-[#4b4b4b] hover:border-[#2563eb]/40 hover:text-[#1d4ed8] cursor-pointer transition-colors"
            >
              <Layers className="w-4 h-4" />
              Flashcards
            </button>
            <button
              type="button"
              onClick={onGoGuides}
              className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-sm font-bold text-[#4b4b4b] hover:border-[#2563eb]/40 hover:text-[#1d4ed8] cursor-pointer transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              Strategy guides
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-4 items-start">
        {/* Study journey */}
        <section className="rule-strong border-t-2 border-[#cfd4da] pt-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-[#3c3c3c]">Your study path</h2>
              <p className="text-xs text-[#8a8a8a] mt-0.5">Five steps from first practice to exam-ready</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#eff6ff] text-[#1d4ed8] text-xs font-bold tabular-nums">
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
                        step.done ? 'bg-emerald-300' : 'bg-[#e5e7eb]'
                      }`}
                    />
                  )}
                  <button
                    type="button"
                    onClick={step.action}
                    className={`group relative w-full flex items-start gap-3 pl-14 pr-3 py-3 text-left cursor-pointer transition-colors ${
                      isNext
                        ? 'bg-[#ffffff] border border-[#bfdbfe] rounded-xl shadow-xs'
                        : 'rounded-xl hover:bg-[#f7f9fc]'
                    }`}
                  >
                    <span
                      className={`absolute left-3 top-3 z-20 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        step.done
                          ? 'bg-emerald-500 text-white'
                          : isNext
                          ? 'bg-[#2563eb] text-white ring-4 ring-[#eff6ff]'
                          : 'bg-[#f1f4f8] text-[#6b6b6b]'
                      }`}
                    >
                      {step.done ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="flex items-center gap-2 flex-wrap">
                        <span className={`text-sm font-bold ${step.done ? 'text-[#6b6b6b]' : 'text-[#3c3c3c]'}`}>
                          {step.title}
                        </span>
                        {step.done && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                            Done
                          </span>
                        )}
                        {isNext && (
                          <span className="px-2 py-0.5 rounded-full bg-[#eff6ff] text-[#1d4ed8] text-[10px] font-bold">
                            Up next
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs text-[#8a8a8a]">{step.desc}</span>
                    </span>
                    {isNext ? (
                      <span className="btn-3d self-center flex-shrink-0 rounded-lg border-[#1d4ed8] bg-[#2563eb] px-3 py-1.5 text-xs font-extrabold uppercase text-white">
                        Start
                      </span>
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#dcdfe4] group-hover:text-[#1d4ed8] transition-colors self-center flex-shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Band calculator */}
        <section className="bg-[#ffffff] rounded-3xl border-2 border-[#e5e7eb] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#1d4ed8]" />
            <h2 className="text-xl font-black text-[#3c3c3c]">Band score calculator</h2>
          </div>

          <div className="mt-4 flex rounded-xl bg-[#f1f4f8] p-1 text-xs font-bold">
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
                  calcTable === t.id ? 'bg-[#ffffff] text-[#3c3c3c] shadow-2xs' : 'text-[#8a8a8a] hover:text-[#3c3c3c]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex-1">
              <label htmlFor="raw-score" className="text-xs font-semibold text-[#6b6b6b]">
                Correct answers: <span className="text-[#3c3c3c] font-bold tabular-nums">{rawScore}</span> / 40
              </label>
              <input
                id="raw-score"
                type="range"
                min={0}
                max={40}
                value={rawScore}
                onChange={(e) => setRawScore(Number(e.target.value))}
                className="mt-2 w-full accent-[#2563eb] cursor-pointer"
              />
            </div>
            <div className="w-20 h-20 rounded-2xl bg-[#1e40af] text-white flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/50">Band</span>
              <span className="text-2xl font-bold tabular-nums text-[#ffd84d]">{rawToBand(calcTable, rawScore).toFixed(1)}</span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#f1f4f8]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8a8a8a]">Overall band</h3>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {(Object.keys(skillBands) as (keyof typeof skillBands)[]).map((skill) => (
                <label key={skill} className="text-center">
                  <span className="block text-[10px] font-semibold text-[#8a8a8a] capitalize">{skill}</span>
                  <select
                    value={skillBands[skill]}
                    onChange={(e) => setSkillBands((prev) => ({ ...prev, [skill]: Number(e.target.value) }))}
                    className="mt-1 w-full rounded-lg border border-[#e5e7eb] bg-[#ffffff] py-1.5 text-sm font-bold text-[#3c3c3c] text-center focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 cursor-pointer"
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
            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#eff6ff] px-4 py-3">
              <span className="text-xs font-semibold text-[#6b6b6b]">Overall (rounded to nearest 0.5)</span>
              <span className="text-xl font-bold text-[#1d4ed8] tabular-nums">{overallBand.toFixed(1)}</span>
            </div>
          </div>
        </section>
      </div>

      {/* Recent activity */}
      <section className="rule-strong border-t-2 border-[#cfd4da] pt-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-black text-[#3c3c3c]">Recent activity</h2>
          {stats.activity.length > 0 && (
            <button
              type="button"
              onClick={onGoHistory}
              className="flex items-center gap-1 text-xs font-bold text-[#1d4ed8] hover:underline cursor-pointer"
            >
              View all records
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        {stats.activity.length === 0 ? (
          <div className="mt-4 rounded-3xl border-2 border-dashed border-[#dcdfe4] py-10 text-center">
            <History className="w-7 h-7 text-[#dcdfe4] mx-auto" />
            <p className="mt-2 text-sm font-semibold text-[#6b6b6b]">No tests yet</p>
            <p className="text-xs text-[#8a8a8a]">Your Reading and Writing attempts will appear here.</p>
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-[#f1f4f8]">
            {stats.activity.slice(0, 5).map((a) => (
              <li key={a.id} className="flex items-center gap-4 py-3">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    a.kind === 'Reading' ? 'bg-[#eff6ff] text-[#1d4ed8]' : 'bg-violet-50 text-violet-600'
                  }`}
                >
                  {a.kind === 'Reading' ? <BookOpen className="w-4 h-4" /> : <PenTool className="w-4 h-4" />}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#3c3c3c] truncate">{a.title}</p>
                  <p className="text-xs text-[#8a8a8a] flex items-center gap-1.5">
                    <span>{a.kind}</span>
                    <span>·</span>
                    <span>{a.detail}</span>
                    <span>·</span>
                    <Clock className="w-3 h-3" />
                    <span>{a.time.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#1e40af] text-white text-sm font-bold tabular-nums">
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
