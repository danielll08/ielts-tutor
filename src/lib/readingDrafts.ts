import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import type { ReadingPassage } from '@/types/reading';

const DRAFTS_KEY = 'ielts_reading_drafts';
export const READING_HISTORY_KEY = 'ielts_reading_history';

export interface ReadingHighlightRange {
  start: number;
  end: number;
  color: 'yellow' | 'green' | 'pink' | 'blue';
}

export interface ReadingDraft {
  answers: Record<string, string>;
  flagged: Record<string, boolean>;
  timerSeconds: number;
  isTimed: boolean;
  savedAt: string;
  boldRanges?: Record<string, [number, number][]>;
  highlights?: Record<string, ReadingHighlightRange[]>;
  notes?: Record<string, string>;
  scratchpad?: string;
  checked?: Record<string, boolean>;
  deadlineAt?: number;
  attemptId?: string;
}

export function loadReadingDrafts(): Record<string, ReadingDraft> {
  try {
    const value = JSON.parse(localStorage.getItem(DRAFTS_KEY) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

export function secondsUntilDeadline(deadlineAt: number, now = Date.now()) {
  return Math.max(0, Math.ceil((deadlineAt - now) / 1000));
}

export function isReadingDraftExpired(draft: ReadingDraft, now = Date.now()) {
  return draft.isTimed && (draft.deadlineAt === undefined
    ? draft.timerSeconds <= 0
    : secondsUntilDeadline(draft.deadlineAt, now) === 0);
}

const draftKey = (passageId: string, timed: boolean) =>
  `${passageId}:${timed ? 'timed' : 'practice'}`;

export function writeReadingDraft(
  passageId: string,
  timed: boolean,
  draft: ReadingDraft | null,
  attemptId: string,
  replace = false
) {
  try {
    const drafts = loadReadingDrafts();
    const key = draftKey(passageId, timed);
    const current = drafts[key];
    if (!replace && current?.attemptId && current.attemptId !== attemptId) return false;
    if (!replace && draft && !current?.attemptId) {
      const history: unknown = JSON.parse(localStorage.getItem(READING_HISTORY_KEY) || '[]');
      if (Array.isArray(history) && history.some((entry) => entry?.id === attemptId)) return false;
    }
    if (draft) drafts[key] = draft;
    else delete drafts[key];
    if (drafts[passageId]?.isTimed === timed) delete drafts[passageId];
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
    return true;
  } catch {
    return false;
  }
}

export function getReadingDraft(
  drafts: ReturnType<typeof loadReadingDrafts>,
  passage: ReadingPassage,
  timed: boolean
) {
  const legacy = drafts[passage.id];
  const draft = drafts[draftKey(passage.id, timed)] ?? (legacy?.isTimed === timed ? legacy : undefined);
  if (!draft?.answers) return null;

  const questions = passage.questionGroups.flatMap((group) => group.questions);
  const answered = questions.filter(({ id }) => typeof draft.answers[id] === 'string' && draft.answers[id].trim()).length;
  const hasWork = answered > 0
    || questions.some(({ id }) => draft.flagged?.[id])
    || Object.values(draft.boldRanges ?? {}).some((ranges) => ranges.length)
    || Object.values(draft.highlights ?? {}).some((ranges) => ranges.length)
    || Object.values(draft.notes ?? {}).some((note) => note.trim())
    || Boolean(draft.scratchpad?.trim());
  return hasWork || (timed && Number.isFinite(draft.deadlineAt))
    ? { passage, draft, answered, total: questions.length }
    : null;
}

export function getLatestReadingDraft(): ReturnType<typeof getReadingDraft> {
  const drafts = loadReadingDrafts();
  return DEFAULT_READING_PASSAGES.flatMap((passage) =>
    [getReadingDraft(drafts, passage, false), getReadingDraft(drafts, passage, true)]
      .filter((attempt): attempt is NonNullable<typeof attempt> => attempt !== null)
  ).sort((a, b) => b.draft.savedAt.localeCompare(a.draft.savedAt))[0] ?? null;
}
