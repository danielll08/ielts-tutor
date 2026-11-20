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
import { LessonCover } from './LessonCover';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { DEFAULT_TOPICS } from '@/data/defaultTopics';
import {
  Achievement,
  computeAchievements,
  getSeenAchievements,
  loadAchievementData,
  saveSeenAchievements,
} from '@/lib/achievements';
import { getLatestReadingDraft, isReadingDraftExpired } from '@/lib/readingDrafts';
import { getMistakes, getReviewed } from '@/lib/mistakes';
import { ACHIEVEMENT_TONES, AchievementIcon } from './AchievementsView';

const TARGET_BAND_KEY = 'ielts_target_band';
const EXAM_DATE_KEY = 'ielts_exam_date';

// Weekly targets by time left before the exam
const planFor = (daysLeft: number | null) => {
  if (daysLeft !== null && daysLeft <= 7)
    return {
      phase: 'Final week',
      reading: 5,
      writing: 2,
      tip: 'One timed passage a day, two full Task 2 essays, and rest the day before.',
    };
  if (daysLeft !== null && daysLeft <= 30)
    return {
      phase: 'Exam month',
      reading: 4,
      writing: 3,
      tip: 'Mostly timed practice now. Review every wrong answer and keep flashcards daily.',
    };
  return {
    phase: 'Foundation',
    reading: 3,
    writing: 2,
    tip: 'Learn each question type untimed first, then build speed.',
  };
};
const BAND_OPTIONS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];

// Raw score (out of 40) -> band conversion tables, lowest raw score for each band
const RAW_SCORE_TABLES: Record<
  'listening' | 'reading_ac' | 'reading_gt',
  [number, number][]
> = {
  listening: [
    [39, 9],
    [37, 8.5],
    [35, 8],
    [32, 7.5],
    [30, 7],
    [26, 6.5],
    [23, 6],
    [18, 5.5],
    [16, 5],
    [13, 4.5],
    [10, 4],
    [8, 3.5],
    [6, 3],
    [4, 2.5],
  ],
  reading_ac: [
    [39, 9],
    [37, 8.5],
    [35, 8],
    [33, 7.5],
    [30, 7],
    [27, 6.5],
    [23, 6],
    [19, 5.5],
    [15, 5],
    [13, 4.5],
    [10, 4],
    [8, 3.5],
    [6, 3],
    [4, 2.5],
  ],
  reading_gt: [
    [40, 9],
    [39, 8.5],
    [37, 8],
    [36, 7.5],
    [34, 7],
    [32, 6.5],
    [30, 6],
    [27, 5.5],
    [23, 5],
    [19, 4.5],
    [15, 4],
    [12, 3.5],
    [9, 3],
    [6, 2.5],
  ],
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
  onStartReading: (passageId: string, timed: boolean) => void;
  onGoWriting: () => void;
  onGoHistory: () => void;
  onGoVocab: () => void;
  onGoGuides: () => void;
  onGoAchievements: () => void;
  onGoMistakes: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  readingHistory,
  writingHistory,
  onGoReading,
  onStartReading,
  onGoWriting,
  onGoHistory,
  onGoVocab,
  onGoGuides,
  onGoAchievements,
  onGoMistakes,
}) => {
  const user = useCurrentUser();
  const [readingDraft, setReadingDraft] = useState<ReturnType<typeof getLatestReadingDraft>>(null);
  useEffect(() => {
    setReadingDraft(getLatestReadingDraft());
  }, []);
  const [readingNow, setReadingNow] = useState<number | undefined>();
  const draftDeadline = readingDraft?.draft.deadlineAt;
  useEffect(() => {
    if (draftDeadline === undefined) return;
    const timer = window.setTimeout(() => setReadingNow(Date.now()), Math.max(0, draftDeadline - Date.now()));
    return () => window.clearTimeout(timer);
  }, [draftDeadline]);
  const expiredDraft = readingDraft && isReadingDraftExpired(readingDraft.draft, readingNow);
  const starterPassage = DEFAULT_READING_PASSAGES.find(({ difficulty }) => difficulty === 'Passage 1 (Easy)') ?? DEFAULT_READING_PASSAGES[0];

  const [targetBand, setTargetBand] = useState(7);
  const [calcTable, setCalcTable] =
    useState<keyof typeof RAW_SCORE_TABLES>('reading_ac');
  const [rawScore, setRawScore] = useState(30);
  const [examDate, setExamDate] = useState('');
  const [skillBands, setSkillBands] = useState({
    listening: 6.5,
    reading: 7,
    writing: 6,
    speaking: 6.5,
  });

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
    if (user?.profile.targetBand != null)
      setTargetBand(user.profile.targetBand);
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
    const unlocked = computeAchievements(loadAchievementData()).filter(
      (b) => b.unlocked
    );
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
    const activity = [
      ...readingHistory.map((h) => ({
        id: h.id,
        kind: 'Reading' as const,
        title: h.passageTitle,
        score: `${h.correctAnswers}/${h.totalQuestions}`,
        detail: `${h.correctAnswers}/${h.totalQuestions} correct`,
        time: new Date(h.timestamp),
      })),
      ...writingHistory.map((h) => ({
        id: h.id,
        kind: 'Writing' as const,
        title: h.topicTitle,
        score: h.result.overall_band.toFixed(1),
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
    ? Math.ceil(
        (new Date(examDate + 'T00:00:00').getTime() -
          new Date(new Date().toDateString()).getTime()) /
          86400000
      )
    : null;
  const plan = planFor(daysLeft);
  const firstName = user?.name.trim().split(' ')[0] || '';
  const todayKey = dayKey(new Date());
  const testsToday = stats.activity.filter(
    (item) => dayKey(item.time) === todayKey
  ).length;
  const dailyGoal = user?.profile.dailyGoal || 2;
  const goalReached = testsToday >= dailyGoal;
  const xp = stats.readingCount * 10 + stats.writingCount * 20;
  const weekAgo = Date.now() - 7 * 86400000;
  const readingThisWeek = stats.activity.filter(
    (a) => a.kind === 'Reading' && a.time.getTime() >= weekAgo
  ).length;
  const writingThisWeek = stats.activity.filter(
    (a) => a.kind === 'Writing' && a.time.getTime() >= weekAgo
  ).length;

  const weekMax = Math.max(1, ...stats.week.map((d) => d.count));
  const overallBand = roundOverall(
    (skillBands.listening +
      skillBands.reading +
      skillBands.writing +
      skillBands.speaking) /
      4
  );

  const journey = [
    {
      title: 'Learn the question types',
      desc: 'Untimed Reading with feedback after submission',
      done: stats.hasUntimedReading,
      action: onGoReading,
    },
    {
      title: 'Beat the clock',
      desc: 'A timed Reading passage in 20 minutes',
      done: stats.hasTimedReading,
      action: onGoReading,
    },
    {
      title: 'Describe a visual',
      desc: 'Writing Task 1 report',
      done: stats.hasTask1,
      action: onGoWriting,
    },
    {
      title: 'Argue a position',
      desc: 'Writing Task 2 essay',
      done: stats.hasTask2,
      action: onGoWriting,
    },
    {
      title: 'Review your mistakes',
      desc: 'Revisit missed Reading questions',
      done: stats.readingCount > 0 && openMistakes === 0,
      action: onGoMistakes,
    },
  ];
  const journeyDone = journey.filter((j) => j.done).length;
  const nextIdx = journey.findIndex((s) => !s.done);

  return (
    <div className="study-dashboard max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      <header className="dashboard-welcome">
        <div>
          {user && <p className="dashboard-greeting">{`Welcome back, ${firstName}`}</p>}
          <h1>Your IELTS practice</h1>
        </div>
        <button
          type="button"
          className="dashboard-history-link"
          onClick={onGoHistory}
        >
          <History size={15} aria-hidden="true" />
          View practice history
        </button>
      </header>

      <div className="dashboard-main-row">
        <section className="dashboard-banner">
          <div className="dashboard-banner-copy">
            <span className="dashboard-banner-label">
              <span aria-hidden="true" />
              Your daily practice
            </span>
            <h2>
              {expiredDraft ? 'Your timed practice ended' : readingDraft ? 'Pick up where you left off' : 'Start with a Reading passage'}
            </h2>
            <p>
              {readingDraft
                ? `${readingDraft.passage.title} · ${readingDraft.answered}/${readingDraft.total} answered`
                : `${starterPassage.title} · about ${starterPassage.recommendedTimeMinutes} minutes`}
            </p>
            <div className="dashboard-banner-actions">
              <button
                type="button"
                onClick={() => onStartReading(readingDraft?.passage.id ?? starterPassage.id, readingDraft?.draft.isTimed ?? false)}
                className="study-button study-button--primary"
              >
                {expiredDraft ? 'View Reading result' : readingDraft ? 'Continue Reading' : 'Try this passage'}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button type="button" onClick={onGoReading} className="study-button study-button--quiet">
                Browse passages
              </button>
            </div>
            <div className="dashboard-daily-progress">
              <div>
                <span>
                  {goalReached ? 'Daily goal reached' : 'Today’s goal'}
                </span>
                <strong>
                  {testsToday}
                  <span> / {dailyGoal} practices</span>
                </strong>
              </div>
              <div
                role="progressbar"
                aria-label="Daily practice goal"
                aria-valuemin={0}
                aria-valuemax={dailyGoal}
                aria-valuenow={Math.min(testsToday, dailyGoal)}
                className="dashboard-daily-track"
              >
                <span
                  style={{
                    width: `${Math.min(100, (testsToday / dailyGoal) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>
          <div className="dashboard-banner-photo" aria-hidden="true">
            <LessonCover
              src="/images/library/international-students.webp"
              sizes="(max-width: 639px) 100vw, 320px"
              priority
            />
          </div>
        </section>

        <aside className="dashboard-goal">
          <div className="dashboard-goal-heading">
            <Target size={17} aria-hidden="true" />
            <span>Aim a little higher</span>
          </div>
          <div className="dashboard-goal-ring">
            <svg viewBox="0 0 140 140" aria-hidden="true">
              <circle
                cx="70"
                cy="70"
                r="60"
                fill="none"
                stroke="#edf1ee"
                strokeWidth="6"
              />
            </svg>
            <div>
              <select
                value={targetBand}
                onChange={(e) => handleTargetChange(Number(e.target.value))}
                aria-label="Target band"
              >
                {BAND_OPTIONS.map((band) => (
                  <option key={band} value={band}>
                    {band.toFixed(1)}
                  </option>
                ))}
              </select>
              <span>Your target band</span>
            </div>
          </div>
          <p className="dashboard-goal-note">
            Set a target to plan your practice.
          </p>
          <button
            type="button"
            onClick={onGoHistory}
            className="dashboard-goal-link"
          >
            See your progress
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </aside>
        <nav className="dashboard-practice-links" aria-label="Practice shortcuts">
          <button type="button" onClick={onGoMistakes}>
            <BookOpen size={17} aria-hidden="true" />
            <span>Mistake notebook</span>
            {openMistakes > 0 && <small>{openMistakes} to review</small>}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button type="button" onClick={onGoWriting}>
            <PenTool size={17} aria-hidden="true" />
            <span>Write an essay</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button type="button" onClick={onGoVocab}>
            <Layers size={17} aria-hidden="true" />
            <span>Review vocabulary</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </nav>
      </div>

      <section
        className="dashboard-metrics"
        aria-label="Your practice at a glance"
      >
        {[
          {
            label: 'Practice streak',
            value: stats.streak,
            unit: stats.streak === 1 ? 'day' : 'days',
            Icon: Flame,
            tone: 'peach',
          },
          {
            label: 'Reading completed',
            value: stats.readingCount,
            unit: 'passages',
            Icon: BookOpen,
            tone: 'mint',
          },
          {
            label: 'Writing completed',
            value: stats.writingCount,
            unit: 'essays',
            Icon: PenTool,
            tone: 'lavender',
          },
          {
            label: 'Learning points',
            value: xp,
            unit: 'XP earned',
            Icon: Zap,
            tone: 'sand',
          },
        ].map(({ label, value, unit, Icon, tone }) => (
          <div key={label} className="dashboard-metric">
            <span
              className={`dashboard-metric-icon dashboard-metric-icon--${tone}`}
            >
              <Icon size={19} aria-hidden="true" />
            </span>
            <div>
              <span className="dashboard-metric-label">{label}</span>
              <span className="dashboard-metric-value">
                {value}
                <small>{unit}</small>
              </span>
            </div>
          </div>
        ))}
      </section>

      <section className="dashboard-focus-section" aria-label="Practice areas">
        <div className="dashboard-section-heading">
          <div>
            <h2>What will you explore today?</h2>
            <p>Follow your curiosity. Find your focus.</p>
          </div>
          <span>At your own pace</span>
        </div>
        <div className="dashboard-focus-grid">
          {[
            {
              name: 'Reading',
              description:
                'New ideas. Different perspectives. Sharper reading.',
              stat: `${stats.readingCount} passages completed`,
              count: `${DEFAULT_READING_PASSAGES.length} passages`,
              Icon: BookOpen,
              onClick: onGoReading,
              image: '/images/library/flower-power.webp',
              tone: 'mint',
            },
            {
              name: 'Writing',
              description: 'Find your voice, then make every word count.',
              stat: `${stats.writingCount} essays completed`,
              count: `${DEFAULT_TOPICS.length} prompts`,
              Icon: PenTool,
              onClick: onGoWriting,
              image: '/images/library/remote-working.webp',
              tone: 'lavender',
            },
            {
              name: 'Vocabulary',
              description: 'Discover the words you’ll want to use again.',
              stat: 'Flashcards & matching practice',
              count: 'Your word bank',
              Icon: Layers,
              onClick: onGoVocab,
              image: '/images/library/language-extinction.webp',
              tone: 'peach',
            },
            {
              name: 'Study guides',
              description: 'Understand the method behind a good answer.',
              stat: 'Strategies, examples & common traps',
              count: 'A clearer method',
              Icon: GraduationCap,
              onClick: onGoGuides,
              image: '/images/library/university-education.webp',
              tone: 'sand',
            },
          ].map(
            ({
              name,
              description,
              stat,
              count,
              Icon,
              onClick,
              image,
              tone,
            }) => (
              <button
                type="button"
                key={name}
                onClick={onClick}
                className="dashboard-focus-card group"
                aria-label={`Explore ${name}`}
              >
                <span className="dashboard-focus-image">
                  <LessonCover
                    src={image}
                    sizes="(max-width: 639px) 50vw, (max-width:1279px) 40vw, 300px"
                  />
                  <span className="dashboard-focus-count">{count}</span>
                </span>
                <span className="dashboard-focus-body">
                  <span className="dashboard-focus-title">
                    <span
                      className={`dashboard-focus-icon dashboard-metric-icon--${tone}`}
                    >
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <strong>{name}</strong>
                  </span>
                  <span className="dashboard-focus-description">
                    {description}
                  </span>
                  <span className="dashboard-focus-footer">
                    <span>{stat}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </button>
            )
          )}
        </div>
      </section>

      {/* Achievements & mistake notebook */}
      <section className="dashboard-achievements flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-[#ffc800] text-white">
          <Trophy className="w-5 h-5" />
        </span>
        <div className="min-w-0">
          <h3 className="font-black text-[#3c3c3c]">
            Achievements{' '}
            <span className="tabular-nums text-[#956800]">
              {badges.filter((b) => b.unlocked).length}/{badges.length || 12}
            </span>
          </h3>
          <p className="text-xs text-[#686868]">Badges for steady practice</p>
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
            className="flex h-9 items-center gap-1 rounded-full px-3 text-sm font-extrabold text-[#1e695b] hover:bg-[#edf5f1] cursor-pointer whitespace-nowrap"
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
          <button
            type="button"
            onClick={onGoAchievements}
            className="min-w-0 text-left cursor-pointer"
          >
            <span className="block text-sm font-black text-[#3c3c3c] truncate">
              New badge: {newBadges[0].title}
            </span>
            {newBadges.length > 1 && (
              <span className="block text-xs text-[#686868]">
                +{newBadges.length - 1} more unlocked
              </span>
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
      <section className="dashboard-panel dashboard-weekly p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#ff9600] text-white flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-[#3c3c3c]">
                {stats.streak} day{stats.streak === 1 ? '' : 's'} streak
              </h3>
              <p className="text-xs text-[#686868]">
                Practise daily to keep it alive
              </p>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-end justify-between gap-2 h-24">
          {stats.week.map((d, i) => (
            <div
              key={i}
              className="flex-1 h-full flex flex-col items-center gap-1.5"
            >
              <div className="w-full flex-1 flex items-end">
                <div
                  className={`w-full rounded-md transition-all ${
                    d.count
                      ? d.isToday
                        ? 'bg-[#ff9600]'
                        : 'bg-[#ff9600]/55'
                      : 'bg-[#f1f4f8]'
                  }`}
                  style={{
                    height: `${d.count ? Math.max(18, (d.count / weekMax) * 100) : 10}%`,
                  }}
                  title={`${d.count} test${d.count === 1 ? '' : 's'}`}
                />
              </div>
              <span
                className={`text-[10px] font-bold ${d.isToday ? 'text-[#e08600]' : 'text-[#686868]'}`}
              >
                {d.label}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-[#686868]">
          {stats.week.reduce((s, d) => s + d.count, 0)} tests in the last 7 days
        </p>
      </section>

      {/* Exam countdown & weekly plan */}
      <section className="dashboard-panel p-5 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_auto] gap-6 items-center">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#1b5049] text-white flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-2xl font-black tabular-nums leading-none">
                {daysLeft === null ? '–' : Math.max(0, daysLeft)}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/80 mt-1">
                days
              </span>
            </div>
            <div className="min-w-0">
              <label
                htmlFor="exam-date"
                className="flex items-center gap-1.5 text-xs font-bold text-[#6b6b6b]"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                Exam date
              </label>
              <input
                id="exam-date"
                type="date"
                value={examDate}
                onChange={(e) => handleExamDateChange(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-[#e5e7eb] bg-[#ffffff] px-2.5 py-1.5 text-sm font-semibold text-[#3c3c3c] focus:outline-none focus:ring-2 focus:ring-[#247a68]/20 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-[#edf5f1] text-[#1e695b] text-[11px] font-bold">
                {plan.phase} plan
              </span>
              <span className="text-xs text-[#686868]">
                This week&apos;s targets
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                {
                  label: 'Reading passages',
                  done: readingThisWeek,
                  goal: plan.reading,
                },
                {
                  label: 'Writing tasks',
                  done: writingThisWeek,
                  goal: plan.writing,
                },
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
                      className={`h-full rounded-full ${g.done >= g.goal ? 'bg-emerald-500' : 'bg-[#247a68]'}`}
                      style={{
                        width: `${Math.min(100, (g.done / g.goal) * 100)}%`,
                      }}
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
              className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-sm font-bold text-[#4b4b4b] hover:border-[#247a68]/40 hover:text-[#1e695b] cursor-pointer transition-colors"
            >
              <Layers className="w-4 h-4" />
              Flashcards
            </button>
            <button
              type="button"
              onClick={onGoGuides}
              className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-sm font-bold text-[#4b4b4b] hover:border-[#247a68]/40 hover:text-[#1e695b] cursor-pointer transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              Strategy guides
            </button>
          </div>
        </div>
      </section>

      <div className="dashboard-tools grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_340px] gap-4 items-start">
        {/* Study journey */}
        <section className="rule-strong border-t-2 border-[#cfd4da] pt-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-[#3c3c3c]">
                Your study path
              </h2>
              <p className="text-xs text-[#686868] mt-0.5">
                Five steps from first practice to exam-ready
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#edf5f1] text-[#1e695b] text-xs font-bold tabular-nums">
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
                        ? 'bg-[#ffffff] border border-[#cce4d9] rounded-xl shadow-xs'
                        : 'rounded-xl hover:bg-[#f7f9fc]'
                    }`}
                  >
                    <span
                      className={`absolute left-3 top-3 z-20 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        step.done
                          ? 'bg-emerald-500 text-white'
                          : isNext
                            ? 'bg-[#247a68] text-white ring-4 ring-[#edf5f1]'
                            : 'bg-[#f1f4f8] text-[#6b6b6b]'
                      }`}
                    >
                      {step.done ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-sm font-bold ${step.done ? 'text-[#6b6b6b]' : 'text-[#3c3c3c]'}`}
                        >
                          {step.title}
                        </span>
                        {step.done && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                            Done
                          </span>
                        )}
                        {isNext && (
                          <span className="px-2 py-0.5 rounded-full bg-[#edf5f1] text-[#1e695b] text-[10px] font-bold">
                            Up next
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs text-[#686868]">
                        {step.desc}
                      </span>
                    </span>
                    {isNext ? (
                      <span className="btn-3d self-center flex-shrink-0 rounded-lg border-[#1e695b] bg-[#247a68] px-3 py-1.5 text-xs font-extrabold uppercase text-white">
                        Start
                      </span>
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#dcdfe4] group-hover:text-[#1e695b] transition-colors self-center flex-shrink-0" />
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
            <Calculator className="w-4 h-4 text-[#1e695b]" />
            <h2 className="text-xl font-black text-[#3c3c3c]">
              Band score calculator
            </h2>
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
                onClick={() =>
                  setCalcTable(t.id as keyof typeof RAW_SCORE_TABLES)
                }
                className={`flex-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  calcTable === t.id
                    ? 'bg-[#ffffff] text-[#3c3c3c] shadow-2xs'
                    : 'text-[#686868] hover:text-[#3c3c3c]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex-1">
              <label
                htmlFor="raw-score"
                className="text-xs font-semibold text-[#6b6b6b]"
              >
                Correct answers:{' '}
                <span className="text-[#3c3c3c] font-bold tabular-nums">
                  {rawScore}
                </span>{' '}
                / 40
              </label>
              <input
                id="raw-score"
                type="range"
                min={0}
                max={40}
                value={rawScore}
                onChange={(e) => setRawScore(Number(e.target.value))}
                className="mt-2 w-full accent-[#247a68] cursor-pointer"
              />
            </div>
            <div className="w-20 h-20 rounded-2xl bg-[#1b5049] text-white flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/80">
                Band
              </span>
              <span className="text-2xl font-bold tabular-nums text-[#ffd84d]">
                {rawToBand(calcTable, rawScore).toFixed(1)}
              </span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#f1f4f8]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#686868]">
              Overall band
            </h3>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {(Object.keys(skillBands) as (keyof typeof skillBands)[]).map(
                (skill) => (
                  <label key={skill} className="text-center">
                    <span className="block text-[10px] font-semibold text-[#686868] capitalize">
                      {skill}
                    </span>
                    <select
                      value={skillBands[skill]}
                      onChange={(e) =>
                        setSkillBands((prev) => ({
                          ...prev,
                          [skill]: Number(e.target.value),
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-[#e5e7eb] bg-[#ffffff] py-1.5 text-sm font-bold text-[#3c3c3c] text-center focus:outline-none focus:ring-2 focus:ring-[#247a68]/20 cursor-pointer"
                    >
                      {Array.from({ length: 19 }, (_, i) => i * 0.5).map(
                        (b) => (
                          <option key={b} value={b}>
                            {b.toFixed(1)}
                          </option>
                        )
                      )}
                    </select>
                  </label>
                )
              )}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#edf5f1] px-4 py-3">
              <span className="text-xs font-semibold text-[#6b6b6b]">
                Overall (rounded to nearest 0.5)
              </span>
              <span className="text-xl font-bold text-[#1e695b] tabular-nums">
                {overallBand.toFixed(1)}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Recent activity */}
      <section className="rule-strong border-t-2 border-[#cfd4da] pt-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-black text-[#3c3c3c]">
            Recent activity
          </h2>
          {stats.activity.length > 0 && (
            <button
              type="button"
              onClick={onGoHistory}
              className="flex items-center gap-1 text-xs font-bold text-[#1e695b] hover:underline cursor-pointer"
            >
              View all records
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        {stats.activity.length === 0 ? (
          <div className="mt-4 rounded-3xl border-2 border-dashed border-[#dcdfe4] py-10 text-center">
            <History className="w-7 h-7 text-[#dcdfe4] mx-auto" />
            <p className="mt-2 text-sm font-semibold text-[#6b6b6b]">
              No tests yet
            </p>
            <p className="text-xs text-[#686868]">
              Your Reading and Writing attempts will appear here.
            </p>
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-[#f1f4f8]">
            {stats.activity.slice(0, 5).map((a) => (
              <li key={a.id} className="flex items-center gap-4 py-3">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    a.kind === 'Reading'
                      ? 'bg-[#edf5f1] text-[#1e695b]'
                      : 'bg-violet-50 text-violet-600'
                  }`}
                >
                  {a.kind === 'Reading' ? (
                    <BookOpen className="w-4 h-4" />
                  ) : (
                    <PenTool className="w-4 h-4" />
                  )}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#3c3c3c] truncate">
                    {a.title}
                  </p>
                  <p className="text-xs text-[#686868] flex items-center gap-1.5">
                    <span>{a.kind}</span>
                    <span>·</span>
                    <span>{a.detail}</span>
                    <span>·</span>
                    <Clock className="w-3 h-3" />
                    <span>
                      {a.time.toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </span>
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#1b5049] text-white text-sm font-bold tabular-nums">
                  {a.score}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
