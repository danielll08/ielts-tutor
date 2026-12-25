import { SubmissionHistoryItem } from '@/types/ielts';
import { ReadingSubmissionHistoryItem } from '@/types/reading';
import { PublicUser, getCurrentUser } from './auth';

const SEEN_KEY = 'ielts_achievements_seen';

export type AchievementTone = 'blue' | 'teal' | 'purple' | 'orange' | 'yellow';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide-react icon name
  tone: AchievementTone;
  unlocked: boolean;
  progress: { current: number; target: number };
}

export interface AchievementData {
  readingHistory: ReadingSubmissionHistoryItem[];
  writingHistory: SubmissionHistoryItem[];
  vocabProgress: Record<string, unknown>;
  vocabLog: Record<string, { reviewed?: number; correct?: number }>;
  reviewedMistakes: string[];
  user: PublicUser | null;
}

const readJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const asArray = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const asRecord = <T,>(v: unknown): Record<string, T> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, T>) : {};

export const loadAchievementData = (): AchievementData => {
  let user: PublicUser | null = null;
  try {
    user = getCurrentUser();
  } catch {
    user = null;
  }
  return {
    readingHistory: asArray(readJson('ielts_reading_history', [])),
    writingHistory: asArray(readJson('ielts_submission_history', [])),
    vocabProgress: asRecord(readJson('ielts_vocab_progress', {})),
    vocabLog: asRecord(readJson('ielts_vocab_log', {})),
    reviewedMistakes: asArray<string>(readJson('ielts_mistakes_reviewed', [])).filter((k) => typeof k === 'string'),
    user,
  };
};

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

// Consecutive active days ending today, or yesterday if nothing has been done yet today
const currentStreak = (timestamps: string[]): number => {
  const days = new Set(
    timestamps
      .map((t) => new Date(t))
      .filter((d) => !Number.isNaN(d.getTime()))
      .map(dayKey)
  );
  const cursor = new Date();
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

export const computeAchievements = (data: AchievementData): Achievement[] => {
  const readingCount = data.readingHistory.length;
  const writingCount = data.writingHistory.length;
  const accurateReading = data.readingHistory.filter((r) => r.percentage >= 80).length;
  const bestWriting = Math.max(0, ...data.writingHistory.map((w) => Number(w.result?.overall_band) || 0));
  const bestPercent = Math.max(0, ...data.readingHistory.map((r) => Number(r.percentage) || 0));
  const streak = currentStreak([
    ...data.readingHistory.map((r) => r.timestamp),
    ...data.writingHistory.map((w) => w.timestamp),
  ]);
  const vocabReviewed = Object.values(data.vocabLog).reduce((sum, d) => sum + (Number(d?.reviewed) || 0), 0);
  const mastered = Object.values(data.vocabProgress).filter(
    (p) => p && typeof p === 'object' && Number((p as { box?: number }).box) >= 4
  ).length;
  const fixed = data.reviewedMistakes.length;

  const badge = (
    id: string,
    title: string,
    description: string,
    icon: string,
    tone: AchievementTone,
    current: number,
    target: number
  ): Achievement => ({
    id,
    title,
    description,
    icon,
    tone,
    unlocked: current >= target,
    progress: { current: Math.min(current, target), target },
  });

  return [
    badge('first-read', 'Bài Đọc đầu tiên', 'Hoàn thành bài Đọc đầu tiên.', 'BookOpen', 'teal', readingCount, 1),
    badge('reader-5', 'Mọt sách', 'Hoàn thành 5 bài Đọc.', 'Library', 'teal', readingCount, 5),
    badge('first-essay', 'Bài Viết đầu tiên', 'Nộp bài Viết đầu tiên.', 'PenTool', 'purple', writingCount, 1),
    badge('essay-5', 'Người viết chăm chỉ', 'Nộp 5 bài Viết.', 'Feather', 'purple', writingCount, 5),
    badge('accurate-reading', 'Đọc chính xác', 'Hoàn thành ba bài Đọc với độ chính xác từ 80% trở lên.', 'TrendingUp', 'teal', accurateReading, 3),
    badge('band-7-writing', 'Người viết band 7', 'Đạt band tổng thể từ 7 trở lên ở kỹ năng Viết.', 'Award', 'purple', bestWriting, 7),
    badge('perfect-passage', 'Bài Đọc hoàn hảo', 'Trả lời đúng mọi câu hỏi trong một bài Đọc.', 'Star', 'yellow', Math.round(bestPercent), 100),
    badge('streak-3', 'Đà luyện tập', 'Luyện Đọc hoặc Viết liên tiếp 3 ngày.', 'Flame', 'orange', streak, 3),
    badge('streak-7', 'Bền bỉ cả tuần', 'Luyện Đọc hoặc Viết liên tiếp 7 ngày.', 'Zap', 'orange', streak, 7),
    badge('vocab-50', 'Chăm ôn từ', 'Ôn tập 50 thẻ từ vựng.', 'Layers', 'orange', vocabReviewed, 50),
    badge('mastered-20', 'Bậc thầy từ vựng', 'Thuộc 20 từ trong phần luyện tập.', 'Brain', 'blue', mastered, 20),
    badge('fixer-10', 'Khắc phục lỗi sai', 'Ôn lại 10 câu sai trong sổ ghi chú.', 'Wrench', 'blue', fixed, 10),
  ];
};

export const getSeenAchievements = (): Set<string> =>
  new Set(asArray<string>(readJson(SEEN_KEY, [])).filter((k) => typeof k === 'string'));

export const saveSeenAchievements = (ids: Iterable<string>) => {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // Ignore storage errors: the toast may simply show again
  }
};
