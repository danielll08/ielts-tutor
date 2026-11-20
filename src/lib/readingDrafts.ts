import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import type { ReadingPassage } from '@/types/reading';

const DRAFTS_KEY = 'ielts_reading_drafts';

export interface ReadingDraft {
  answers: Record<string, string>;
  flagged: Record<string, boolean>;
  timerSeconds: number;
  isTimed: boolean;
  savedAt: string;
  boldRanges?: Record<string, [number, number][]>;
}

export function loadReadingDrafts(): Record<string, ReadingDraft> {
  try {
    const value = JSON.parse(localStorage.getItem(DRAFTS_KEY) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

const draftKey = (passageId: string, timed: boolean) =>
  `${passageId}:${timed ? 'timed' : 'practice'}`;

export function writeReadingDraft(passageId: string, timed: boolean, draft: ReadingDraft | null) {
  try {
    const drafts = loadReadingDrafts();
    const key = draftKey(passageId, timed);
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
  if (!draft?.answers || (timed && draft.timerSeconds <= 0)) return null;

  const questions = passage.questionGroups.flatMap((group) => group.questions);
  const answered = questions.filter(({ id }) => typeof draft.answers[id] === 'string' && draft.answers[id].trim()).length;
  return answered ? { passage, draft, answered, total: questions.length } : null;
}

export function getLatestReadingDraft(): ReturnType<typeof getReadingDraft> {
  const drafts = loadReadingDrafts();
  return DEFAULT_READING_PASSAGES.flatMap((passage) =>
    [getReadingDraft(drafts, passage, false), getReadingDraft(drafts, passage, true)]
      .filter((attempt): attempt is NonNullable<typeof attempt> => attempt !== null)
  ).sort((a, b) => b.draft.savedAt.localeCompare(a.draft.savedAt))[0] ?? null;
}
