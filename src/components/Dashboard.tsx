"use client";

import React, { useEffect, useMemo, useState } from "react";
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
  Headphones,
  Layers,
  AlertTriangle,
  Mic,
  Lock,
  X,
} from "lucide-react";
import { SubmissionHistoryItem } from "@/types/ielts";
import { ReadingSubmissionHistoryItem } from "@/types/reading";
import { useCurrentUser } from "@/lib/useCurrentUser";
import { LessonCover } from "./LessonCover";
import { DEFAULT_READING_PASSAGES } from "@/data/defaultReading";
import { DEFAULT_TOPICS } from "@/data/defaultTopics";
import { LISTENING_TESTS } from "@/data/listening";
import { SPEAKING_TOPICS } from "@/data/speaking";
import {
  Achievement,
  computeAchievements,
  getSeenAchievements,
  loadAchievementData,
  saveSeenAchievements,
} from "@/lib/achievements";
import {
  getLatestReadingDraft,
  isReadingDraftExpired,
} from "@/lib/readingDrafts";
import { getMistakes, getReviewed } from "@/lib/mistakes";
import { ACHIEVEMENT_TONES, AchievementIcon } from "./AchievementsView";

const TARGET_BAND_KEY = "ielts_target_band";
const EXAM_DATE_KEY = "ielts_exam_date";

// Weekly targets by time left before the exam
const planFor = (daysLeft: number | null) => {
  if (daysLeft !== null && daysLeft <= 7)
    return {
      phase: "Tuần cuối",
      reading: 5,
      writing: 2,
      tip: "Mỗi ngày làm một bài Đọc có tính giờ, viết hai bài Task 2 và nghỉ ngơi vào ngày trước kỳ thi.",
    };
  if (daysLeft !== null && daysLeft <= 30)
    return {
      phase: "Tháng trước kỳ thi",
      reading: 4,
      writing: 3,
      tip: "Ưu tiên luyện có tính giờ, xem lại từng câu sai và ôn thẻ từ vựng mỗi ngày.",
    };
  return {
    phase: "Củng cố nền tảng",
    reading: 3,
    writing: 2,
    tip: "Làm quen từng dạng câu hỏi không giới hạn thời gian trước, sau đó tăng dần tốc độ.",
  };
};
const BAND_OPTIONS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
const VIETNAMESE_WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

// Raw score (out of 40) -> band conversion tables, lowest raw score for each band
const RAW_SCORE_TABLES: Record<
  "listening" | "reading_ac" | "reading_gt",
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
  onGoListening: () => void;
  onGoSpeaking: () => void;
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
  onGoListening,
  onGoSpeaking,
  onGoWriting,
  onGoHistory,
  onGoVocab,
  onGoGuides,
  onGoAchievements,
  onGoMistakes,
}) => {
  const user = useCurrentUser();
  const [readingDraft, setReadingDraft] =
    useState<ReturnType<typeof getLatestReadingDraft>>(null);
  useEffect(() => {
    setReadingDraft(getLatestReadingDraft());
  }, []);
  const [readingNow, setReadingNow] = useState<number | undefined>();
  const draftDeadline = readingDraft?.draft.deadlineAt;
  useEffect(() => {
    if (draftDeadline === undefined) return;
    const timer = window.setTimeout(
      () => setReadingNow(Date.now()),
      Math.max(0, draftDeadline - Date.now()),
    );
    return () => window.clearTimeout(timer);
  }, [draftDeadline]);
  const expiredDraft =
    readingDraft && isReadingDraftExpired(readingDraft.draft, readingNow);
  const starterPassage =
    DEFAULT_READING_PASSAGES.find(
      ({ difficulty }) => difficulty === "Passage 1 (Easy)",
    ) ?? DEFAULT_READING_PASSAGES[0];

  const [targetBand, setTargetBand] = useState(7);
  const [calcTable, setCalcTable] =
    useState<keyof typeof RAW_SCORE_TABLES>("reading_ac");
  const [rawScore, setRawScore] = useState(30);
  const [examDate, setExamDate] = useState("");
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
      setExamDate(localStorage.getItem(EXAM_DATE_KEY) || "");
    } catch (e) {
      console.error("Failed to load target band:", e);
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
      (b) => b.unlocked,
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
      console.error("Failed to save target band:", e);
    }
  };

  const handleExamDateChange = (value: string) => {
    setExamDate(value);
    try {
      if (value) localStorage.setItem(EXAM_DATE_KEY, value);
      else localStorage.removeItem(EXAM_DATE_KEY);
    } catch (e) {
      console.error("Failed to save exam date:", e);
    }
  };

  const stats = useMemo(() => {
    const activity = [
      ...readingHistory.map((h) => ({
        id: h.id,
        kind: "Reading" as const,
        title: h.passageTitle,
        score: `${h.correctAnswers}/${h.totalQuestions}`,
        detail: `${h.correctAnswers}/${h.totalQuestions} câu đúng`,
        time: new Date(h.timestamp),
      })),
      ...writingHistory.map((h) => ({
        id: h.id,
        kind: "Writing" as const,
        title: h.topicTitle,
        score: h.result.overall_band.toFixed(1),
        detail: h.taskType === "task2" ? "Task 2" : "Task 1",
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
        label: VIETNAMESE_WEEKDAYS[d.getDay()],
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
      hasTask1: writingHistory.some((h) => h.taskType !== "task2"),
      hasTask2: writingHistory.some((h) => h.taskType === "task2"),
    };
  }, [readingHistory, writingHistory]);

  const daysLeft = examDate
    ? Math.ceil(
        (new Date(examDate + "T00:00:00").getTime() -
          new Date(new Date().toDateString()).getTime()) /
          86400000,
      )
    : null;
  const plan = planFor(daysLeft);
  const firstName = user?.name.trim().split(" ")[0] || "";
  const todayKey = dayKey(new Date());
  const testsToday = stats.activity.filter(
    (item) => dayKey(item.time) === todayKey,
  ).length;
  const dailyGoal = user?.profile.dailyGoal || 2;
  const goalReached = testsToday >= dailyGoal;
  const xp = stats.readingCount * 10 + stats.writingCount * 20;
  const weekAgo = Date.now() - 7 * 86400000;
  const readingThisWeek = stats.activity.filter(
    (a) => a.kind === "Reading" && a.time.getTime() >= weekAgo,
  ).length;
  const writingThisWeek = stats.activity.filter(
    (a) => a.kind === "Writing" && a.time.getTime() >= weekAgo,
  ).length;

  const weekMax = Math.max(1, ...stats.week.map((d) => d.count));
  const overallBand = roundOverall(
    (skillBands.listening +
      skillBands.reading +
      skillBands.writing +
      skillBands.speaking) /
      4,
  );

  const journey = [
    {
      title: "Làm quen với các dạng câu hỏi",
      desc: "Luyện Đọc không giới hạn thời gian, xem phản hồi sau khi nộp",
      done: stats.hasUntimedReading,
      action: onGoReading,
    },
    {
      title: "Luyện tập với thời gian",
      desc: "Hoàn thành một bài Đọc trong 20 phút",
      done: stats.hasTimedReading,
      action: onGoReading,
    },
    {
      title: "Mô tả biểu đồ",
      desc: "Viết bài IELTS Writing Task 1",
      done: stats.hasTask1,
      action: onGoWriting,
    },
    {
      title: "Trình bày quan điểm",
      desc: "Viết bài luận IELTS Writing Task 2",
      done: stats.hasTask2,
      action: onGoWriting,
    },
    {
      title: "Ôn lại câu trả lời sai",
      desc: "Xem lại những câu Đọc bạn đã bỏ lỡ",
      done: stats.readingCount > 0 && openMistakes === 0,
      action: onGoMistakes,
    },
  ];
  const journeyDone = journey.filter((j) => j.done).length;
  const nextIdx = journey.findIndex((s) => !s.done);

  return (
    <div className="study-dashboard harmonize w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
      <header className="dashboard-welcome">
        <div>
          {user && (
            <p className="dashboard-greeting">
              {`${
                Date.now() - new Date(user.createdAt).getTime() <
                24 * 60 * 60 * 1000
                  ? "Chào mừng"
                  : "Mừng bạn quay lại"
              }, ${firstName}`}
            </p>
          )}
          <h1>Luyện thi IELTS</h1>
        </div>
        <div className="dashboard-welcome-actions">
          <label className="dashboard-band-picker">
            <Target size={16} aria-hidden="true" />
            <span>Mục tiêu band</span>
            <select
              value={targetBand}
              onChange={(e) => handleTargetChange(Number(e.target.value))}
              aria-label="Mục tiêu band"
            >
              {BAND_OPTIONS.map((band) => (
                <option key={band} value={band}>
                  {band.toFixed(1)}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="dashboard-history-link"
            onClick={onGoHistory}
          >
            <History size={15} aria-hidden="true" />
            Lịch sử luyện tập
          </button>
        </div>
      </header>

      <section className="dashboard-hero" aria-label="Mục tiêu luyện thi chính">
        <div className="dashboard-hero-particles" aria-hidden="true">
          {[
            [8, 18, 3],
            [16, 71, 2],
            [23, 45, 2],
            [31, 17, 3],
            [38, 63, 2],
            [47, 34, 4],
            [55, 82, 2],
            [61, 21, 3],
            [67, 58, 3],
            [74, 42, 2],
            [82, 74, 3],
            [88, 18, 2],
            [91, 51, 4],
            [70, 88, 2],
            [49, 91, 3],
            [15, 88, 2],
            [27, 84, 3],
            [58, 68, 2],
            [96, 84, 3],
            [35, 54, 2],
          ].map(([left, top, size], index) => (
            <span
              key={index}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
              }}
            />
          ))}
        </div>
        <div className="dashboard-hero-copy">
          <div className="dashboard-hero-tags">
            <div className="dashboard-streak">
              <Flame size={15} aria-hidden="true" />
              <span>
                {stats.streak > 0
                  ? `GOOD AFTERNOON · ${stats.streak}-DAY STREAK`
                  : "GOOD AFTERNOON · 0-DAY STREAK"}
              </span>
            </div>
            <label className="dashboard-band-tag">
              <span>BAND</span>
              <select
                value={targetBand}
                onChange={(e) => handleTargetChange(Number(e.target.value))}
                aria-label="Mục tiêu band"
              >
                {BAND_OPTIONS.map((band) => (
                  <option key={band} value={band}>
                    {band.toFixed(1)}
                  </option>
                ))}
              </select>
              <span>+</span>
            </label>
            <span className="dashboard-level-tag">
              LEVEL {Math.max(1, Math.floor(xp / 100) + 1)}
            </span>
          </div>
          <h1>
            <span>CONQUER</span>
            <strong>
              <span className="dashboard-band-word">IELTS</span> BAND{" "}
              {targetBand.toFixed(1).replace(".0", "")}.0
            </strong>
          </h1>
          <p className="dashboard-practice-line">
            Today, practise <mark>Reading</mark>
          </p>
          <div className="dashboard-xp">
            <div>
              <span>LEVEL {Math.max(1, Math.floor(xp / 100) + 1)}</span>
              <strong>
                {xp}/100 XP · 100 XP TO LEVEL{" "}
                {Math.max(2, Math.floor(xp / 100) + 2)}
              </strong>
            </div>
            <div
              role="progressbar"
              aria-label="Tiến trình điểm học tập"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={xp % 100}
              className="dashboard-xp-track"
            >
              <span style={{ width: `${xp % 100}%` }} />
            </div>
          </div>
          <div className="dashboard-hero-actions">
            <button
              type="button"
              onClick={() =>
                onStartReading(
                  readingDraft?.passage.id ?? starterPassage.id,
                  readingDraft?.draft.isTimed ?? false,
                )
              }
              className="dashboard-primary-action"
            >
              {expiredDraft
                ? "VIEW RESULT"
                : readingDraft
                  ? "CONTINUE PRACTICE"
                  : "START READING"}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onGoVocab}
              className="dashboard-secondary-action"
            >
              LEARN VOCABULARY
            </button>
          </div>
          <blockquote className="dashboard-quote">
            "Wrong today, right on exam day."
          </blockquote>
        </div>

        <aside className="dashboard-daily-card" aria-label="Mục tiêu hôm nay">
          <div
            className="dashboard-daily-ring"
            style={
              {
                "--goal-progress": `${Math.min(100, (testsToday / dailyGoal) * 100)}%`,
              } as React.CSSProperties
            }
          >
            <div>
              <strong>
                {testsToday}/{dailyGoal}
              </strong>
              <span>bài luyện</span>
            </div>
          </div>
          <div>
            <strong>
              {goalReached ? "Đã hoàn thành!" : "Mục tiêu hôm nay"}
            </strong>
            <span>
              {goalReached
                ? "Rất tốt — bạn đã đạt mục tiêu."
                : `${Math.max(0, dailyGoal - testsToday)} bài luyện nữa để hoàn thành.`}
            </span>
          </div>
        </aside>
      </section>

      <section className="dashboard-metrics" aria-label="Tổng quan luyện tập">
        {[
          {
            label: "Day streak",
            value: stats.streak,
            unit: "days",
            Icon: Flame,
            tone: "peach",
          },
          {
            label: "Reading tests",
            value: stats.readingCount,
            unit: "tests",
            Icon: BookOpen,
            tone: "mint",
          },
          {
            label: "Writing tasks",
            value: stats.writingCount,
            unit: "tasks",
            Icon: PenTool,
            tone: "lavender",
          },
          {
            label: "XP points",
            value: xp,
            unit: "XP",
            Icon: Zap,
            tone: "sand",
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

      <section
        className="dashboard-focus-section"
        aria-label="Khu vực luyện tập"
      >
        <div className="dashboard-section-heading">
          <div>
            <h2>
              CHOOSE YOUR <mark>SKILL</mark>
            </h2>
          </div>
        </div>
        <nav
          className="dashboard-skill-list"
          aria-label="Luyện tập theo kỹ năng"
        >
          {[
            {
              name: "Reading",
              description: "True/False/Not Given, gap-fill, multiple choice",
              count: `${stats.readingCount} completed`,
              Icon: BookOpen,
              onClick: onGoReading,
              tone: "mint",
            },
            {
              name: "Writing",
              description: "Task 1 & 2 with instant structure feedback",
              count: `${stats.writingCount} submitted`,
              Icon: PenTool,
              onClick: onGoWriting,
              tone: "lavender",
            },
            {
              name: "Listening",
              description: "AI voice with adjustable speed",
              count: "0 completed",
              Icon: Headphones,
              onClick: onGoListening,
              tone: "mint",
            },
            {
              name: "Speaking",
              description: "Cue cards, timer and voice recording",
              count: "0 recorded",
              Icon: Mic,
              onClick: onGoSpeaking,
              tone: "peach",
            },
          ].map(({ name, description, count, Icon, onClick, tone }) => (
            <button
              type="button"
              key={name}
              onClick={onClick}
              className="dashboard-skill-link"
              aria-label={`Khám phá kỹ năng ${name}`}
            >
              <span className="dashboard-skill-heading">
                <span
                  className={`dashboard-skill-icon dashboard-metric-icon--${tone}`}
                >
                  <Icon size={17} aria-hidden="true" />
                </span>
                <strong>{name}</strong>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
              <span className="dashboard-skill-description">{description}</span>
              <span className="dashboard-skill-count">{count}</span>
            </button>
          ))}
        </nav>
        <nav className="dashboard-practice-links" aria-label="Công cụ học tập">
          <button type="button" onClick={onGoMistakes}>
            <AlertTriangle size={16} aria-hidden="true" />
            <span>Sổ lỗi sai</span>
            {openMistakes > 0 && <small>{openMistakes} câu cần ôn</small>}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
          <button type="button" onClick={onGoVocab}>
            <Layers size={16} aria-hidden="true" />
            <span>Ôn từ vựng</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
          <button type="button" onClick={onGoGuides}>
            <GraduationCap size={16} aria-hidden="true" />
            <span>Hướng dẫn học</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </nav>
      </section>

      <section
        className="dashboard-progress-row"
        aria-label="Hoạt động và công cụ học tập"
      >
        <div className="dashboard-weekly dashboard-weekly--figma">
          <h3>LAST 7 DAYS</h3>
          <div
            className="dashboard-weekly-chart"
            role="img"
            aria-label={`Số bài luyện theo ngày trong 7 ngày qua: ${stats.week
              .map((day) => `${day.label} ${day.count} bài`)
              .join(", ")}`}
          >
            {stats.week.map((day, index) => (
              <div key={index} className="dashboard-weekly-day">
                <div className="dashboard-weekly-bar-track">
                  <div
                    className={`dashboard-weekly-bar ${day.count ? (day.isToday ? "is-today" : "has-practice") : "is-empty"}`}
                    style={{
                      height: day.count
                        ? `${Math.max(18, (day.count / weekMax) * 100)}%`
                        : "3px",
                    }}
                    title={`${day.count} bài luyện`}
                  />
                </div>
                <span className={day.isToday ? "is-today" : ""}>
                  {day.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <aside className="dashboard-side-actions">
          <button type="button" onClick={onGoVocab}>
            LEARN VOCABULARY
          </button>
          <button type="button" onClick={onGoMistakes}>
            <span className="dashboard-mistake-count">{openMistakes}</span>
            <span>
              <strong>Review your mistakes</strong>
              <small>Clear your Mistake Book</small>
            </span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </aside>
      </section>

      <section className="dashboard-achievements-grid" aria-label="Thành tựu">
        <header>
          <h2>Achievements</h2>
          <span>
            {badges.filter((badge) => badge.unlocked).length}/
            {badges.length || 12}
          </span>
        </header>
        <div>
          {badges.map((badge) => (
            <article
              key={badge.id}
              className={badge.unlocked ? "is-unlocked" : "is-locked"}
            >
              <span className="dashboard-achievement-lock">
                {badge.unlocked ? (
                  <AchievementIcon badge={badge} className="w-5 h-5" />
                ) : (
                  <Lock className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
              <strong>{badge.title}</strong>
              <small>
                {badge.unlocked
                  ? badge.description
                  : badge.progress.target === 1
                    ? "Complete 1 practice"
                    : `Complete ${badge.progress.target} practices`}
              </small>
            </article>
          ))}
        </div>
      </section>

      <div className="dashboard-bottom-ticker" aria-label="Câu khẩu hiệu IELTS">
        <span>READING</span>
        <b>✦</b>
        <span>LISTEN CLOSELY</span>
        <b>✦</b>
        <span>SPEAK WITH CONFIDENCE</span>
        <b>✦</b>
        <span>AIM FOR BAND 7.0</span>
        <b>✦</b>
        <span>WRITE WITH CLARITY</span>
      </div>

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
              Huy hiệu mới: {newBadges[0].title}
            </span>
            {newBadges.length > 1 && (
              <span className="block text-xs text-[#686868]">
                Và {newBadges.length - 1} huy hiệu khác đã mở khóa
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setNewBadges([])}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[#a6a6a6] hover:bg-[#f7f9fc] hover:text-[#3c3c3c] cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Đếm ngược đến ngày thi và kế hoạch tuần */}
      <section className="dashboard-panel p-5 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_auto] gap-6 items-center">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#1b5049] text-white flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-2xl font-black tabular-nums leading-none">
                {daysLeft === null ? "–" : Math.max(0, daysLeft)}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/80 mt-1">
                ngày
              </span>
            </div>
            <div className="min-w-0">
              <label
                htmlFor="exam-date"
                className="flex items-center gap-1.5 text-xs font-bold text-[#6b6b6b]"
              >
                <CalendarDays className="w-3.5 h-3.5" />
                Ngày thi
              </label>
              <input
                id="exam-date"
                type="date"
                value={examDate}
                onChange={(e) => handleExamDateChange(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-[#e5e7eb] bg-[#ffffff] px-2.5 py-1.5 text-sm font-semibold text-[#3c3c3c] cursor-pointer"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-[#edf5f1] text-[#1e695b] text-[11px] font-bold">
                Kế hoạch: {plan.phase}
              </span>
              <span className="text-xs text-[#686868]">Mục tiêu tuần này</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                {
                  label: "Bài Đọc",
                  done: readingThisWeek,
                  goal: plan.reading,
                },
                {
                  label: "Bài Viết",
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
                      className={`h-full rounded-full ${g.done >= g.goal ? "bg-emerald-500" : "bg-[#247a68]"}`}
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
              Thẻ từ vựng
            </button>
            <button
              type="button"
              onClick={onGoGuides}
              className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-sm font-bold text-[#4b4b4b] hover:border-[#247a68]/40 hover:text-[#1e695b] cursor-pointer transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              Hướng dẫn chiến lược
            </button>
          </div>
        </div>
      </section>

      <div className="dashboard-tools grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_340px] gap-4 items-start">
        {/* Lộ trình học */}
        <section className="dashboard-journey">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-[#3c3c3c]">
                Lộ trình học của bạn
              </h2>
              <p className="text-xs text-[#686868] mt-0.5">
                Năm mốc luyện Đọc và Viết theo từng bước
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#edf5f1] text-[#1e695b] text-xs font-bold tabular-nums">
              {journeyDone}/{journey.length} hoàn thành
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
                        step.done ? "bg-emerald-300" : "bg-[#e5e7eb]"
                      }`}
                    />
                  )}
                  <button
                    type="button"
                    onClick={step.action}
                    className={`group relative w-full flex items-start gap-3 pl-14 pr-3 py-3 text-left cursor-pointer transition-colors ${
                      isNext
                        ? "bg-[#ffffff] border border-[#cce4d9] rounded-xl shadow-xs"
                        : "rounded-xl hover:bg-[#f7f9fc]"
                    }`}
                  >
                    <span
                      className={`absolute left-3 top-3 z-20 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        step.done
                          ? "bg-emerald-500 text-white"
                          : isNext
                            ? "bg-[#247a68] text-white ring-4 ring-[#edf5f1]"
                            : "bg-[#f1f4f8] text-[#6b6b6b]"
                      }`}
                    >
                      {step.done ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-sm font-bold ${step.done ? "text-[#6b6b6b]" : "text-[#3c3c3c]"}`}
                        >
                          {step.title}
                        </span>
                        {step.done && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                            Đã xong
                          </span>
                        )}
                        {isNext && (
                          <span className="px-2 py-0.5 rounded-full bg-[#edf5f1] text-[#1e695b] text-[10px] font-bold">
                            Tiếp theo
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs text-[#686868]">
                        {step.desc}
                      </span>
                    </span>
                    {isNext ? (
                      <span className="btn-3d self-center flex-shrink-0 rounded-lg border-[#1e695b] bg-[#247a68] px-3 py-1.5 text-xs font-extrabold uppercase text-white">
                        Bắt đầu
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

        {/* Công cụ tính band */}
        <section className="dashboard-calculator p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#1e695b]" />
            <h2 className="text-xl font-black text-[#3c3c3c]">
              Tính điểm band
            </h2>
          </div>

          <div className="mt-4 flex rounded-xl bg-[#f1f4f8] p-1 text-xs font-bold">
            {[
              { id: "listening", label: "Nghe" },
              { id: "reading_ac", label: "Đọc học thuật" },
              { id: "reading_gt", label: "Đọc tổng quát" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  setCalcTable(t.id as keyof typeof RAW_SCORE_TABLES)
                }
                className={`flex-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  calcTable === t.id
                    ? "bg-[#ffffff] text-[#3c3c3c] shadow-2xs"
                    : "text-[#686868] hover:text-[#3c3c3c]"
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
                Số câu đúng:{" "}
                <span className="text-[#3c3c3c] font-bold tabular-nums">
                  {rawScore}
                </span>{" "}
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
                Điểm band
              </span>
              <span className="text-2xl font-bold tabular-nums text-[#ffd84d]">
                {rawToBand(calcTable, rawScore).toFixed(1)}
              </span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#f1f4f8]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#686868]">
              Điểm tổng
            </h3>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {(Object.keys(skillBands) as (keyof typeof skillBands)[]).map(
                (skill) => (
                  <label key={skill} className="text-center">
                    <span className="block text-[10px] font-semibold text-[#686868] capitalize">
                      {
                        {
                          listening: "Nghe",
                          reading: "Đọc",
                          writing: "Viết",
                          speaking: "Nói",
                        }[skill]
                      }
                    </span>
                    <select
                      value={skillBands[skill]}
                      onChange={(e) =>
                        setSkillBands((prev) => ({
                          ...prev,
                          [skill]: Number(e.target.value),
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-[#e5e7eb] bg-[#ffffff] py-1.5 text-sm font-bold text-[#3c3c3c] text-center cursor-pointer"
                    >
                      {Array.from({ length: 19 }, (_, i) => i * 0.5).map(
                        (b) => (
                          <option key={b} value={b}>
                            {b.toFixed(1)}
                          </option>
                        ),
                      )}
                    </select>
                  </label>
                ),
              )}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#edf5f1] px-4 py-3">
              <span className="text-xs font-semibold text-[#6b6b6b]">
                Điểm tổng (làm tròn đến 0,5)
              </span>
              <span className="text-xl font-bold text-[#1e695b] tabular-nums">
                {overallBand.toFixed(1)}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Hoạt động gần đây */}
      <section className="dashboard-activity">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-black text-[#3c3c3c]">
            Hoạt động gần đây
          </h2>
          {stats.activity.length > 0 && (
            <button
              type="button"
              onClick={onGoHistory}
              className="flex items-center gap-1 text-xs font-bold text-[#1e695b] hover:underline cursor-pointer"
            >
              Xem toàn bộ lịch sử
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        {stats.activity.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--ui-muted)]">
            Bạn chưa có hoạt động luyện tập. Kết quả các bài Đọc và Viết sẽ hiển
            thị tại đây.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-[#f1f4f8]">
            {stats.activity.slice(0, 5).map((a) => (
              <li key={a.id} className="flex items-center gap-4 py-3">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    a.kind === "Reading"
                      ? "bg-[#edf5f1] text-[#1e695b]"
                      : "bg-violet-50 text-violet-600"
                  }`}
                >
                  {a.kind === "Reading" ? (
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
                    <span>{a.kind === "Reading" ? "Đọc" : "Viết"}</span>
                    <span>·</span>
                    <span>{a.detail}</span>
                    <span>·</span>
                    <Clock className="w-3 h-3" />
                    <span>
                      {a.time.toLocaleDateString("vi-VN", {
                        day: "numeric",
                        month: "short",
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
