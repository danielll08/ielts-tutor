'use client';

import '@/app/vocab-figma.css';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Headphones,
  Layers,
  ListChecks,
  PenLine,
  Plus,
  Puzzle,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { VOCAB_ENRICHMENT, VocabEnrichment } from '@/data/vocabEnrichment';
import { SavedVocabWord } from '@/types/reading';
import { playPronunciation } from '@/lib/speech';
import { AddWordPanel } from './vocab/AddWordPanel';
import { MatchGame } from './vocab/MatchGame';
import type { MatchCard } from './vocab/MatchGame';

const PROGRESS_KEY = 'ielts_vocab_progress';
const NOTEBOOK_KEY = 'ielts_saved_vocabulary';
const LOG_KEY = 'ielts_vocab_log';
const REVIEW_MAX_CARDS = 5;
const INTERVAL_LABELS = ['10 phút', '1 ngày', '3 ngày', '7 ngày', '2 tuần', '30 ngày'];
const DAY_INITIALS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

// Spaced repetition (Leitner boxes): each correct answer moves a word up a box and pushes its next review further out
const BOX_INTERVALS_MS = [10 * 60 * 1000, 86400000, 3 * 86400000, 7 * 86400000, 14 * 86400000, 30 * 86400000];

interface WordProgress {
  box: number; // 0 = still learning … 5 = mastered
  due: number; // timestamp of next review
  seen: number;
  correct: number;
}

type Mode = 'cards' | 'quiz' | 'gap' | 'spell' | 'match';
type Rating = 'again' | 'hard' | 'good' | 'easy';
type VocabLog = Record<string, { reviewed: number; correct: number }>;

interface ReviewSession {
  reviewed: number;
  queue: Card[];
  pos: number;
  done: boolean;
}

interface Card {
  term: string;
  partOfSpeech?: string;
  phonetic?: string;
  definition?: string;
  contextSentence?: string;
  source: string;
  deck: string;
}

const PASSAGE_CARDS: Card[] = DEFAULT_READING_PASSAGES.flatMap((p) =>
  (p.vocabularyList || []).map((v) => ({ ...v, source: p.title, deck: p.id }))
);

const savedToCard = (word: SavedVocabWord): Card => ({
  term: word.term,
  partOfSpeech: word.partOfSpeech,
  phonetic: word.phonetic,
  definition: word.definition,
  contextSentence: word.contextSentence,
  source: word.passageTitle || 'Sổ từ của tôi',
  deck: 'notebook',
});

const dayKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const relativeTime = (timestamp: number): string => {
  const diff = Math.max(0, timestamp - Date.now());
  const minutes = Math.ceil(diff / 60000);
  if (minutes <= 1) return 'sau 1 phút';
  if (minutes < 60) return `sau ${minutes} phút`;

  const hours = Math.ceil(diff / 3600000);
  if (hours < 24) return `sau ${hours} giờ`;

  const days = Math.ceil(diff / 86400000);
  if (days < 14) return `sau ${days} ngày`;

  const weeks = Math.ceil(days / 7);
  if (days < 60) return `sau ${weeks} tuần`;

  const months = Math.ceil(days / 30);
  return `sau ${months} tháng`;
};

const keyOf = (term: string) => term.trim().toLowerCase();
const enrichmentOf = (term: string): VocabEnrichment | undefined => VOCAB_ENRICHMENT[keyOf(term)];

// Older versions stored 'known' | 'learning' strings
const migrateProgress = (raw: Record<string, unknown>): Record<string, WordProgress> => {
  const out: Record<string, WordProgress> = {};
  Object.entries(raw).forEach(([k, v]) => {
    if (v === 'known') out[k] = { box: 3, due: Date.now() + BOX_INTERVALS_MS[3], seen: 1, correct: 1 };
    else if (v === 'learning') out[k] = { box: 0, due: Date.now(), seen: 1, correct: 0 };
    else if (v && typeof v === 'object') out[k] = v as WordProgress;
  });
  return out;
};

const shuffled = <T,>(xs: T[]) => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Blank out the word (and simple inflections) inside its context sentence
const makeGap = (sentence: string | undefined, term: string) => {
  if (!sentence) return null;
  const stem = term.replace(/(e|y|s)$/i, '');
  const m = sentence.match(new RegExp(`\\b(${escapeRe(term)}|${escapeRe(stem)}\\w*)\\b`, 'i'));
  if (!m) return null;
  return { before: sentence.slice(0, m.index), answer: m[0], after: sentence.slice((m.index || 0) + m[0].length) };
};

const REGISTER_STYLE: Record<string, string> = {
  formal: 'text-violet-700 bg-violet-50 border-violet-100',
  neutral: 'text-stone-600 bg-stone-100 border-stone-200',
  informal: 'text-amber-700 bg-amber-50 border-amber-100',
};

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#8a8a8a]">{children}</h4>
);

type DetailTab = 'meaning' | 'real' | 'notes';

/** Learner entry split into three short tabs so only one idea is on screen at a time */
const WordDetails: React.FC<{ card: Card; onDeepLookup?: (term: string) => void }> = ({ card, onDeepLookup }) => {
  const e = enrichmentOf(card.term);
  const [tab, setTab] = useState<DetailTab>('meaning');
  useEffect(() => setTab('meaning'), [card.term]);

  const tabs: { id: DetailTab; label: string; show: boolean }[] = [
    { id: 'meaning', label: 'Nghĩa', show: true },
    { id: 'real', label: 'Trong thực tế', show: Boolean(e?.usage?.length) },
    { id: 'notes', label: 'Lưu ý & lỗi sai', show: Boolean(e) },
  ];

  const iconBtn =
    'w-10 h-10 flex items-center justify-center rounded-full bg-[#f7f9fc] text-[#6b6b6b] hover:text-[#1d4ed8] hover:bg-[#eff6ff] transition-colors cursor-pointer';

  return (
    <div className="text-left" onClick={(ev) => ev.stopPropagation()}>
      {/* Headword */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-4xl sm:text-[44px] font-semibold text-[#3c3c3c] tracking-[-0.02em] leading-none">{card.term}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[#6b6b6b]">
            {card.partOfSpeech && <span className="italic">{card.partOfSpeech}</span>}
            {card.phonetic && <span className="text-[#8a8a8a]">{card.phonetic}</span>}
            {e?.cefr && <span className="px-2 py-0.5 rounded-full bg-[#eff6ff] text-[#1d4ed8] text-[11px] font-bold">{e.cefr}</span>}
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button type="button" onClick={() => playPronunciation(card.term)} className={iconBtn} title="Nghe phát âm" aria-label="Nghe phát âm">
            <Volume2 className="w-4 h-4" />
          </button>
          {onDeepLookup && (
            <button type="button" onClick={() => onDeepLookup(card.term)} className={iconBtn} title="Tra từ điển" aria-label="Tra từ điển">
              <Search className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-1 border-b border-[#e5e7eb]" role="tablist" aria-label="Chi tiết từ vựng">
        {tabs
          .filter((t) => t.show)
          .map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`-mb-px px-3.5 py-2.5 text-sm border-b-2 transition-colors cursor-pointer ${
                tab === t.id ? 'border-[#2563eb] text-[#3c3c3c] font-semibold' : 'border-transparent text-[#8a8a8a] font-medium hover:text-[#4b4b4b]'
              }`}
            >
              {t.label}
            </button>
          ))}
      </div>

      <div className="pt-6 min-h-[220px]">
        {tab === 'meaning' && (
          <div className="space-y-6">
            <p className="text-[22px] leading-snug font-medium text-[#3c3c3c]">{e?.definition_simple || card.definition}</p>
            {card.contextSentence && (
              <blockquote className="border-l-2 border-[#bfdbfe] pl-4">
                <SectionLabel>Trong bài Đọc</SectionLabel>
                <p className="mt-1.5 font-display italic text-[17px] text-[#4b4b4b] leading-relaxed">“{card.contextSentence}”</p>
              </blockquote>
            )}
            {e && e.collocations.length > 0 && (
              <div>
                <SectionLabel>Thường đi cùng</SectionLabel>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {e.collocations.map((c) => (
                    <span key={c} className="px-3 py-1.5 rounded-full bg-[#f7f9fc] text-sm text-[#4b4b4b]">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {e && e.word_family.length > 0 && (
              <div>
                <SectionLabel>Họ từ</SectionLabel>
                <p className="mt-2 text-[15px] text-[#4b4b4b]">{e.word_family.join('  ·  ')}</p>
              </div>
            )}
          </div>
        )}

        {tab === 'real' && e?.usage && (
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {e.usage.map((u, i) => (
              <li key={i} className="rounded-xl bg-[#f7f9fc] p-4 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[15px] font-semibold text-[#3c3c3c] leading-snug">{u.situation}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wide flex-shrink-0 ${
                      REGISTER_STYLE[u.register] || REGISTER_STYLE.neutral
                    }`}
                  >
                    {u.register}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#6b6b6b] leading-relaxed">{u.why}</p>
                <p className="mt-3 pt-3 border-t border-[#e5e7eb] font-display italic text-[16px] text-[#3c3c3c] leading-relaxed">
                  “{u.example}”
                </p>
              </li>
            ))}
          </ul>
        )}

        {tab === 'notes' && e && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {e.common_mistake && (
              <div className="rounded-xl border border-[#e5e7eb] p-4">
                <SectionLabel>Lỗi thường gặp</SectionLabel>
                <p className="mt-2 text-[15px] text-rose-600 line-through decoration-rose-300">{e.common_mistake.wrong}</p>
                <p className="mt-1 text-[15px] font-semibold text-emerald-700">{e.common_mistake.right}</p>
                <p className="mt-2 text-sm text-[#6b6b6b] leading-relaxed">{e.common_mistake.why}</p>
              </div>
            )}
            <div className="rounded-xl border border-[#e5e7eb] p-4">
              <SectionLabel>Tránh dùng khi</SectionLabel>
              <p className="mt-2 text-sm text-[#4b4b4b] leading-relaxed">{e.avoid_when}</p>
            </div>
            {e.ielts_tip && (
              <div className="md:col-span-2 rounded-xl bg-[#eff6ff] p-4">
                <SectionLabel>Mẹo IELTS</SectionLabel>
                <p className="mt-2 text-[15px] text-[#4b4b4b] leading-relaxed">{e.ielts_tip}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

interface VocabTrainerProps {
  onOpenDictionary?: (word: string) => void;
  passageId?: string;
}

export const VocabTrainer: React.FC<VocabTrainerProps> = ({ onOpenDictionary, passageId }) => {
  const [notebook, setNotebook] = useState<Card[]>([]);
  const [progress, setProgress] = useState<Record<string, WordProgress>>({});
  const [log, setLog] = useState<VocabLog>({});
  const [deck, setDeck] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'due' | 'new' | 'mastered'>('all');
  const [mode, setMode] = useState<Mode>('cards');
  const [order, setOrder] = useState<string[] | null>(null); // shuffled terms
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  // practice modes
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<null | { correct: boolean; picked?: string }>(null);
  const [session, setSession] = useState({ done: 0, correct: 0 });
  const [now, setNow] = useState(() => Date.now());
  // daily review + custom words
  const [review, setReview] = useState<ReviewSession | null>(null);
  const [addWordOpen, setAddWordOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const reviewExitRef = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(NOTEBOOK_KEY) || '[]');
      if (Array.isArray(saved)) setNotebook(saved.filter((word) => typeof word?.term === 'string').map(savedToCard));
      setProgress(migrateProgress(JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}')));

      const rawLog = JSON.parse(localStorage.getItem(LOG_KEY) || '{}') as VocabLog;
      const safeLog: VocabLog = {};
      Object.entries(rawLog).forEach(([key, value]) => {
        if (value && typeof value === 'object') {
          const reviewed = Number((value as { reviewed?: unknown }).reviewed);
          const correct = Number((value as { correct?: unknown }).correct);
          if (Number.isFinite(reviewed) && Number.isFinite(correct)) {
            safeLog[key] = { reviewed, correct };
          }
        }
      });
      setLog(safeLog);
    } catch (e) {
      console.error('Failed to load vocabulary data:', e);
    } finally {
      setLoaded(true);
    }
  }, []);

  // Keep "due" and relative review times fresh while the trainer stays open
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60000);
    return () => window.clearInterval(id);
  }, []);

  const allCards = useMemo(() => {
    const seen = new Set<string>();
    return [...notebook, ...PASSAGE_CARDS].filter((c) => {
      const key = keyOf(c.term);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [notebook]);

  const isDue = useCallback(
    (c: Card) => {
      const p = progress[keyOf(c.term)];
      return p ? p.due <= now : c.deck === 'notebook';
    },
    [progress, now]
  );

  const deckCards = useMemo(() => {
    const inDeck = deck === 'all' ? allCards : allCards.filter((c) => c.deck === deck);
    const filtered = inDeck.filter((c) => {
      const p = progress[keyOf(c.term)];
      if (statusFilter === 'due') return isDue(c);
      if (statusFilter === 'new') return !p;
      if (statusFilter === 'mastered') return Boolean(p && p.box >= 4);
      return true;
    });
    // Gap-fill needs a sentence that contains the word
    return mode === 'gap' ? filtered.filter((c) => makeGap(c.contextSentence, c.term)) : filtered;
  }, [allCards, deck, statusFilter, progress, isDue, mode]);

  // Reset position whenever the deck, filter or mode changes
  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setOrder(null);
    setAnswer('');
    setResult(null);
    setSession({ done: 0, correct: 0 });
  }, [deck, statusFilter, mode]);

  const ordered = order
    ? order.map((term) => deckCards.find((c) => c.term === term)).filter((c): c is Card => Boolean(c))
    : deckCards;
  const reviewCard = review && !review.done ? review.queue[review.pos] : undefined;
  const card = review ? reviewCard : ordered[Math.min(index, Math.max(0, ordered.length - 1))];

  const dueCards = allCards.filter(isDue);
  const dueCount = dueCards.length;
  const sourcePassage = DEFAULT_READING_PASSAGES.find((entry) => entry.id === passageId);
  const passageWords = PASSAGE_CARDS.filter(({ deck }) => deck === sourcePassage?.id);
  const starterWords = PASSAGE_CARDS.filter(({ deck }) => deck === PASSAGE_CARDS[0]?.deck);
  const nextReviewAt = useMemo(() => {
    const times = allCards
      .map((entry) => progress[keyOf(entry.term)]?.due)
      .filter((due): due is number => typeof due === 'number' && due > now);
    return times.length ? Math.min(...times) : null;
  }, [allCards, progress, now]);

  const go = useCallback(
    (delta: number) => {
      if (!ordered.length) return;
      setFlipped(false);
      setAnswer('');
      setResult(null);
      setIndex((i) => (i + delta + ordered.length) % ordered.length);
    },
    [ordered.length]
  );

  const logAnswer = (correct: boolean) => {
    const key = dayKey(new Date());
    setLog((prev) => {
      const day = prev[key] || { reviewed: 0, correct: 0 };
      const next: VocabLog = {
        ...prev,
        [key]: {
          reviewed: day.reviewed + 1,
          correct: day.correct + (correct ? 1 : 0),
        },
      };
      try {
        localStorage.setItem(LOG_KEY, JSON.stringify(next));
      } catch (e) {
        console.error('Failed to save vocabulary log:', e);
      }
      return next;
    });
  };

  const record = (term: string, correct: boolean) => {
    const k = keyOf(term);
    setProgress((prev) => {
      const p = prev[k] || { box: 0, due: 0, seen: 0, correct: 0 };
      const box = correct ? Math.min(5, p.box + 1) : 0;
      const next = {
        ...prev,
        [k]: { box, due: Date.now() + BOX_INTERVALS_MS[box], seen: p.seen + 1, correct: p.correct + (correct ? 1 : 0) },
      };
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
      } catch (e) {
        console.error('Failed to save vocabulary progress:', e);
      }
      return next;
    });
    logAnswer(correct);
  };

  // Four-level flashcard rating: Again resets, Hard holds, Good/Easy move up one/two boxes
  const rateCard = (rating: Rating) => {
    if (!card) return;
    const k = keyOf(card.term);
    const current = progress[k] || { box: 0, due: 0, seen: 0, correct: 0 };
    const box =
      rating === 'again'
        ? 0
        : rating === 'hard'
        ? current.box
        : rating === 'easy'
        ? Math.min(5, current.box + 2)
        : Math.min(5, current.box + 1);
    const correct = rating !== 'again';
    const ratedAt = Date.now();

    setProgress((prev) => {
      const base = prev[k] || current;
      const next = {
        ...prev,
        [k]: {
          box,
          due: ratedAt + BOX_INTERVALS_MS[box],
          seen: base.seen + 1,
          correct: base.correct + (correct ? 1 : 0),
        },
      };
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
      } catch (e) {
        console.error('Failed to save vocabulary progress:', e);
      }
      return next;
    });
    logAnswer(correct);
    setNow(ratedAt);

    if (review && !review.done) {
      setReview((active) => {
        if (!active || active.done) return active;
        const reviewed = active.reviewed + 1;
        const pos = active.pos + 1;
        return {
          ...active,
          reviewed,
          pos,
          done: pos >= active.queue.length || reviewed >= REVIEW_MAX_CARDS,
        };
      });
      setFlipped(false);
      return;
    }

    // Due/New/Mastered cards leave their filter once rated, so the next one slides in
    const leavesFilter =
      statusFilter === 'new' ||
      statusFilter === 'due' ||
      (statusFilter === 'mastered' && box < 4);
    if (leavesFilter) setFlipped(false);
    else go(1);
  };

  const submitAnswer = (value: string) => {
    if (!card || result) return;
    const target = mode === 'gap' ? makeGap(card.contextSentence, card.term)?.answer || card.term : card.term;
    const correct = mode === 'quiz' ? value === card.term : value.trim().toLowerCase() === target.toLowerCase();
    setResult({ correct, picked: value });
    setSession((s) => ({ done: s.done + 1, correct: s.correct + (correct ? 1 : 0) }));
    record(card.term, correct);
  };

  // After answering: in Due/New/Mastered filters the card leaves the list by itself
  const nextQuestion = () => {
    const leavesFilter = statusFilter === 'new' || statusFilter === 'due' || statusFilter === 'mastered';
    setAnswer('');
    setResult(null);
    setNow(Date.now());
    if (!leavesFilter) go(1);
  };

  const shuffle = () => {
    if (review && !review.done) {
      setReview((active) =>
        active
          ? {
              ...active,
              queue: [
                ...active.queue.slice(0, active.pos),
                ...shuffled(active.queue.slice(active.pos)),
              ],
            }
          : active
      );
      setFlipped(false);
      return;
    }

    setOrder(shuffled(deckCards.map((c) => c.term)));
    setIndex(0);
    setFlipped(false);
    setAnswer('');
    setResult(null);
  };

  const resetProgress = () => {
    setProgress({});
    try {
      localStorage.removeItem(PROGRESS_KEY);
    } catch (e) {
      console.error('Failed to reset vocabulary progress:', e);
    }
  };

  const startReview = (cards: Card[]) => {
    const seen = new Set<string>();
    const queue = cards.filter(({ term }) => {
      const key = keyOf(term);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, REVIEW_MAX_CARDS);
    if (!queue.length) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    setReview({ reviewed: 0, queue, pos: 0, done: false });
    setDeck('all');
    setStatusFilter('all');
    setMode('cards');
    setIndex(0);
    setFlipped(false);
    setAnswer('');
    setResult(null);
    setSession({ done: 0, correct: 0 });
    setOrder(null);
    setNow(Date.now());
  };

  const nextDueCards = [...dueCards]
    .sort((a, b) => (progress[keyOf(a.term)]?.due ?? 0) - (progress[keyOf(b.term)]?.due ?? 0));

  useEffect(() => {
    if (review) reviewExitRef.current?.focus({ preventScroll: true });
  }, [Boolean(review)]);

  const doneReview = () => {
    setReview(null);
    setDeck('all');
    setStatusFilter('all');
    setMode('cards');
    setIndex(0);
    setFlipped(false);
    setAnswer('');
    setResult(null);
    setSession({ done: 0, correct: 0 });
    setOrder(null);
    setNow(Date.now());
  };

  const handleAddWord = (word: SavedVocabWord) => {
    try {
      const stored: SavedVocabWord[] = JSON.parse(
        localStorage.getItem(NOTEBOOK_KEY) || '[]'
      );
      localStorage.setItem(NOTEBOOK_KEY, JSON.stringify([...stored, word]));
    } catch (e) {
      console.error('Failed to save word:', e);
    }

    setNotebook((prev) => [...prev, savedToCard(word)]);
    setDeck('notebook');
    setStatusFilter('all');
    setMode('cards');
    setReview(null);
    setIndex(0);
    setFlipped(false);
    setOrder(null);
  };

  const handleMatchComplete = (results: { term: string; correct: boolean }[]) => {
    results.forEach((entry) => record(entry.term, entry.correct));
  };

  // Quiz options: the right word plus three others, fixed per card
  const quizOptions = useMemo(() => {
    if (!card || mode !== 'quiz') return [];
    const others = shuffled(allCards.filter((c) => c.term !== card.term)).slice(0, 3);
    return shuffled([card, ...others]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card?.term, mode, allCards.length]);

  // Keyboard: Space flips, 1–4 rate a flipped flashcard, arrows move, Enter continues practice
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (addWordOpen || (!review && !loaded) || review?.done) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, select, summary, [contenteditable="true"]')) return;
      const tag = target?.tagName;
      if (e.key === 'Enter' && result) {
        e.preventDefault();
        nextQuestion();
        return;
      }
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (mode === 'cards') {
        if (e.key === ' ') {
          e.preventDefault();
          setFlipped((f) => !f);
        } else if (flipped && /^[1-4]$/.test(e.key)) {
          e.preventDefault();
          const ratings: Rating[] = ['again', 'hard', 'good', 'easy'];
          rateCard(ratings[Number(e.key) - 1]);
        } else if (!review && e.key === 'ArrowRight') go(1);
        else if (!review && e.key === 'ArrowLeft') go(-1);
      } else if (mode === 'quiz' && /^[1-4]$/.test(e.key) && !result) {
        const opt = quizOptions[Number(e.key) - 1];
        if (opt) submitAnswer(opt.term);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const decks = [
    { id: 'all', label: 'Tất cả từ', count: allCards.length },
    ...(notebook.length ? [{ id: 'notebook', label: 'Sổ từ của tôi', count: notebook.length }] : []),
    ...DEFAULT_READING_PASSAGES.filter((p) => p.vocabularyList?.length).map((p) => ({
      id: p.id,
      label: p.title,
      count: allCards.filter((c) => c.deck === p.id).length,
    })),
  ];

  const masteredCount = allCards.filter(({ term }) => (progress[keyOf(term)]?.box ?? 0) >= 4).length;
  const pct = allCards.length ? Math.round((masteredCount / allCards.length) * 100) : 0;
  const deckTiles = [
    {
      id: 'all',
      label: 'Tất cả từ',
      cards: allCards,
      tone: 'ink',
    },
    ...DEFAULT_READING_PASSAGES.filter((passage) => passage.vocabularyList?.length).map((passage, i) => ({
      id: passage.id,
      label: passage.title,
      cards: allCards.filter((entry) => entry.deck === passage.id),
      tone: i % 2 === 0 ? 'violet' : 'lime',
    })),
    ...(notebook.length
      ? [{ id: 'notebook', label: 'Sổ từ của tôi', cards: allCards.filter((entry) => entry.deck === 'notebook'), tone: 'violet' }]
      : []),
  ].filter((entry) => entry.cards.length > 0);
  const selectedDueTile = deck === 'all' && statusFilter === 'due';
  const gap = card && mode === 'gap' ? makeGap(card.contextSentence, card.term) : null;
  const e = card ? enrichmentOf(card.term) : undefined;

  const cardBox = card
    ? Math.min(5, Math.max(0, progress[keyOf(card.term)]?.box ?? 0))
    : 0;
  const ratingOptions: {
    rating: Rating;
    label: string;
    interval: string;
    className: string;
    intervalClassName: string;
  }[] = [
    {
      rating: 'again',
      label: 'Ôn lại',
      interval: INTERVAL_LABELS[0],
      className: 'border-rose-200 border-b-rose-300 bg-[#fff1f2] text-rose-700',
      intervalClassName: 'text-rose-500',
    },
    {
      rating: 'hard',
      label: 'Khó',
      interval: INTERVAL_LABELS[cardBox],
      className: 'border-amber-200 border-b-amber-300 bg-[#fffbeb] text-amber-700',
      intervalClassName: 'text-amber-600',
    },
    {
      rating: 'good',
      label: 'Tốt',
      interval: INTERVAL_LABELS[Math.min(5, cardBox + 1)],
      className: 'border-[#1d4ed8] border-b-[#1e40af] bg-[#2563eb] text-white',
      intervalClassName: 'text-white/75',
    },
    {
      rating: 'easy',
      label: 'Dễ',
      interval: INTERVAL_LABELS[Math.min(5, cardBox + 2)],
      className: 'border-emerald-200 border-b-emerald-300 bg-[#ecfdf5] text-emerald-700',
      intervalClassName: 'text-emerald-600',
    },
  ];

  const matchCards = useMemo<MatchCard[]>(
    () =>
      deckCards.map((entry) => ({
        term: entry.term,
        definition: enrichmentOf(entry.term)?.definition_simple || entry.definition || 'Chưa có định nghĩa',
      })),
    [deckCards]
  );

  const statsDays = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const offset = 6 - i;
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
      const key = dayKey(date);
      return {
        key,
        label: DAY_INITIALS[date.getDay()],
        count: log[key]?.reviewed ?? 0,
        isToday: offset === 0,
      };
    });
  }, [log]);
  const statsMax = Math.max(1, ...statsDays.map((day) => day.count));
  const weekReviews = statsDays.reduce((sum, day) => sum + day.count, 0);

  const deckMastery = decks
    .filter((entry) => entry.id !== 'all')
    .map((entry) => {
      const cards = allCards.filter((c) => c.deck === entry.id);
      return {
        ...entry,
        total: cards.length,
        mastered: cards.filter((c) => (progress[keyOf(c.term)]?.box ?? -1) >= 4).length,
      };
    })
    .filter((entry) => entry.total > 0)
    .sort((a, b) => b.total - a.total)
    .slice(0, 3);

  const MODES: { id: Mode; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'cards', label: 'Thẻ từ', icon: Layers },
    { id: 'quiz', label: 'Trắc nghiệm', icon: ListChecks },
    { id: 'gap', label: 'Điền từ', icon: PenLine },
    { id: 'spell', label: 'Nghe và viết', icon: Headphones },
    { id: 'match', label: 'Ghép từ', icon: Puzzle },
  ];

  const reviewSummary = review?.done ? (
    <section className="study-tool-feature study-tool-summary">
      <div>
        <h2>Đã hoàn thành lượt ôn</h2>
        <p>Đã đánh giá {review.reviewed} từ. Lịch ôn tiếp theo được sắp xếp dựa trên mức độ ghi nhớ của bạn.</p>
      </div>
      {dueCount > 0 && (
        <button type="button" onClick={() => startReview(nextDueCards)} className="study-button study-button--primary">
          Ôn tiếp {Math.min(REVIEW_MAX_CARDS, dueCount)} từ
        </button>
      )}
      <button type="button" onClick={doneReview} className={`study-button ${dueCount ? 'study-button--quiet' : 'study-button--primary'}`}>
        Quay lại từ vựng
      </button>
    </section>
  ) : null;

  const feedback = result && card && (
    <div className="mt-6 pt-6 border-t border-[#f1f4f8]">
      <div
        className={`flex flex-wrap items-center gap-2 rounded-xl px-4 py-3 font-bold ${
          result.correct ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
        }`}
      >
        {result.correct ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
        {result.correct ? 'Chính xác!' : `Đáp án: ${mode === 'gap' && gap ? gap.answer : card.term}`}
        <span className="ml-auto text-xs font-semibold opacity-70">
          {result.correct ? 'Lần ôn tiếp theo sẽ xa hơn' : 'Từ này sẽ sớm xuất hiện lại'}
        </span>
      </div>
      <div className="mt-6">
        <WordDetails card={card} onDeepLookup={onOpenDictionary} />
      </div>
      <button
        type="button"
        onClick={nextQuestion}
        className="mt-6 flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1e40af] text-white text-sm font-bold hover:bg-[#2563eb] cursor-pointer"
      >
        Từ tiếp theo <ChevronRight className="w-4 h-4" />
        <span className="text-white/50 text-xs font-medium ml-1">Enter</span>
      </button>
    </div>
  );

  return (
    <div className="vf-vocab reveal w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <header className="study-tool-intro vf-header">
        <div>
          <h1>Từ vựng</h1>
          <p>{masteredCount}/{allCards.length} từ đã thuộc · Lặp lại ngắt quãng</p>
        </div>
        <div className="vf-header-actions">
          <button type="button" className="study-button study-button--quiet" aria-expanded={libraryOpen}
            onClick={() => setLibraryOpen(!libraryOpen)}>
            {libraryOpen ? 'Ẩn thư viện từ' : 'Mở thư viện từ'}
          </button>
          <button type="button" className="study-button study-button--primary" onClick={() => setAddWordOpen(true)}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Thêm từ
          </button>
        </div>
      </header>

      {!review && (
        <section className="vf-decks" aria-label="Bộ từ vựng">
          {deckTiles.map((tile) => {
            const mastered = tile.cards.filter((entry) => (progress[keyOf(entry.term)]?.box ?? 0) >= 4).length;
            const tileDue = tile.cards.filter(isDue).length;
            const active = deck === tile.id && !(tile.id === 'all' && statusFilter === 'due');
            return (
              <button
                key={tile.id}
                type="button"
                aria-pressed={active}
                data-tone={tile.tone}
                className="vf-deck-tile"
                onClick={() => {
                  setDeck(tile.id);
                  setReview(null);
                }}
              >
                <span className="vf-deck-title">{tile.label}</span>
                <span className="vf-deck-meta">
                  {tile.cards.length} từ <span aria-hidden="true">·</span> {mastered} đã thuộc
                </span>
                <span className="vf-deck-progress" aria-hidden="true">
                  <span style={{ width: `${tile.cards.length ? (mastered / tile.cards.length) * 100 : 0}%` }} />
                </span>
                <span className="vf-deck-due">{tileDue} đến hạn</span>
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={selectedDueTile}
            className="vf-deck-tile vf-deck-today"
            onClick={() => {
              setDeck('all');
              setStatusFilter('due');
              setMode('cards');
              setReview(null);
            }}
          >
            <span className="vf-deck-title">Ôn hôm nay</span>
            <span className="vf-deck-meta">{dueCount} từ đến hạn</span>
            <span className="vf-deck-due">{dueCount ? 'Bắt đầu ôn tập' : 'Đã ôn hết hôm nay'}</span>
          </button>
        </section>
      )}

      {!review && loaded && sourcePassage && (
        <section className="study-tool-feature" aria-labelledby="vocab-session-title">
          <div>
            <h2 id="vocab-session-title">
              {sourcePassage && passageWords.length ? 'Từ vựng trong bài Đọc'
                : dueCount ? 'Đến lúc ôn tập'
                : nextReviewAt ? 'Bạn đã ôn hết từ đến hạn' : 'Bắt đầu với 5 từ'}
            </h2>
            <p>
              {sourcePassage && passageWords.length ? sourcePassage.title
                : dueCount ? `${dueCount} từ đã lưu hoặc từng học đang cần ôn.`
                : nextReviewAt ? `Lần ôn tiếp theo ${relativeTime(nextReviewAt)}.`
                : PASSAGE_CARDS[0]?.source}
            </p>
          </div>
          {(passageWords.length > 0 || dueCount > 0 || (!nextReviewAt && starterWords.length > 0)) && (
            <button type="button" className="study-button study-button--primary"
              onClick={() => startReview(passageWords.length ? passageWords : dueCount ? nextDueCards : starterWords)}>
              Bắt đầu ôn · {Math.min(REVIEW_MAX_CARDS, passageWords.length || dueCount || starterWords.length)} từ
            </button>
          )}
          {passageWords.length > 0 && dueCount > 0 && (
            <button type="button" className="study-button study-button--quiet" onClick={() => startReview(nextDueCards)}>
              Ôn từ đến hạn
            </button>
          )}
        </section>
      )}

      {!review && libraryOpen && (
        <>
      {/* Seven-day rhythm and deck mastery */}
      <section className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-4 sm:p-5">
        <div className="grid gap-5 md:grid-cols-[1.1fr_1fr] md:gap-8">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-base font-black text-[#3c3c3c]">7 ngày gần đây</h3>
              <span className="text-xs font-semibold text-[#8a8a8a]">
                {weekReviews} lượt ôn
              </span>
            </div>
            <div
              className="mt-3 flex h-24 items-end gap-1.5"
              role="img"
              aria-label={`${weekReviews} lượt ôn trong 7 ngày gần đây`}
            >
              {statsDays.map((day) => (
                <div
                  key={day.key}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                  title={`${day.key}: ${day.count} lượt ôn`}
                >
                  <span className="h-3 text-[10px] font-semibold tabular-nums text-[#8a8a8a]">
                    {day.count > 0 ? day.count : '\u00A0'}
                  </span>
                  <div
                    className={`w-full rounded-t-md ${day.isToday ? 'bg-[#ff9600]' : 'bg-[#ffd7a3]'}`}
                    style={{
                      height: `${Math.max(
                        day.count > 0 ? 8 : 3,
                        Math.round((day.count / statsMax) * 56)
                      )}px`,
                    }}
                  />
                  <span
                    className={`text-[10px] font-bold ${
                      day.isToday ? 'text-[#e08600]' : 'text-[#8a8a8a]'
                    }`}
                  >
                    {day.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-black text-[#3c3c3c]">Mức độ ghi nhớ</h3>
            <div className="mt-3 space-y-2.5">
              {deckMastery.map((entry) => (
                <div key={entry.id}>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="truncate font-semibold text-[#4b4b4b]">{entry.label}</span>
                    <span className="flex-shrink-0 font-bold tabular-nums text-[#8a8a8a]">
                      {entry.mastered}/{entry.total}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#f1f4f8]" aria-hidden>
                    <div
                      className="h-full rounded-full bg-[#ff9600]"
                      style={{
                        width: `${entry.total ? Math.round((entry.mastered / entry.total) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
        </>
      )}


      {/* Study area */}
      <section className="vf-study space-y-4 min-w-0">
        {/* Toolbar: deck, status filter and progress; wraps instead of squeezing the tabs */}
        {!review && libraryOpen && (
        <>
      <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-2.5 flex flex-wrap items-center gap-2">
          <label className="relative block w-full sm:w-64 flex-shrink-0">
            <span className="sr-only">Bộ từ vựng</span>
            <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1d4ed8] pointer-events-none" />
            <select
              value={deck}
              onChange={(ev) => {
                setDeck(ev.target.value);
                setReview(null);
              }}
              className="w-full appearance-none rounded-xl bg-[#f7f9fc] hover:bg-[#f1f4f8] pl-9 pr-9 h-10 text-sm font-semibold text-[#3c3c3c] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20"
            >
              {decks.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label} ({d.count})
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8a8a8a] pointer-events-none" />
          </label>

          <button
            type="button"
            onClick={() => setAddWordOpen(true)}
            className="btn-3d flex h-10 flex-shrink-0 items-center justify-center gap-1.5 rounded-xl border-2 border-[#e5e7eb] border-b-[#dcdfe4] bg-white px-3.5 text-xs font-extrabold uppercase tracking-wide text-[#4b4b4b] hover:bg-[#f7f9fc] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Thêm từ
          </button>

          <div className="flex flex-wrap flex-shrink-0 gap-1" role="group" aria-label="Lọc từ">
            {[
              { id: 'all', label: 'Tất cả', count: allCards.length },
              { id: 'due', label: 'Đến hạn', count: dueCount },
              { id: 'new', label: 'Mới', count: allCards.filter((c) => !progress[keyOf(c.term)]).length },
              { id: 'mastered', label: 'Đã thuộc', count: masteredCount },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setStatusFilter(f.id as typeof statusFilter);
                  setReview(null);
                }}
                aria-pressed={statusFilter === f.id}
                className={`flex flex-shrink-0 items-center gap-1.5 h-9 px-3.5 rounded-full text-sm whitespace-nowrap transition-colors cursor-pointer ${
                  statusFilter === f.id ? 'bg-[#eff6ff] text-[#1d4ed8] font-semibold' : 'text-[#6b6b6b] font-medium hover:bg-[#f7f9fc]'
                }`}
              >
                {f.label}
                <span className={`text-xs tabular-nums ${statusFilter === f.id ? 'text-[#1d4ed8]' : 'text-[#a6a6a6]'}`}>{f.count}</span>
              </button>
            ))}
          </div>

          <div className="flex min-w-[160px] flex-1 items-center gap-3 px-1.5">
            <div className="flex-1 min-w-[48px] h-1.5 rounded-full bg-[#e5e7eb] overflow-hidden" aria-hidden>
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-xs font-semibold text-[#6b6b6b] tabular-nums whitespace-nowrap">Đã thuộc {pct}%</span>
            <button
              type="button"
              onClick={resetProgress}
              className="w-8 h-8 flex flex-shrink-0 items-center justify-center rounded-full text-[#a6a6a6] hover:text-[#1d4ed8] hover:bg-[#f7f9fc] cursor-pointer"
              title="Đặt lại tiến độ"
              aria-label="Đặt lại tiến độ"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        </>
      )}
      {(review || libraryOpen || loaded) && (
        <>
          {review && (
            <div className="study-tool-review-bar" aria-label="Lượt ôn tập">
              <button type="button" ref={reviewExitRef} className="study-button study-button--quiet" onClick={doneReview}>Kết thúc lượt ôn</button>
              <span>{review.done ? 'Đã hoàn thành lượt ôn' : `Từ ${review.pos + 1}/${review.queue.length}`}</span>
            </div>
          )}
          {!review && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="vf-mode-tabs inline-flex rounded-xl bg-[#f1f4f8] p-1" role="tablist" aria-label="Chế độ học">
              {MODES.map((m) => {
                const Icon = m.icon;
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={m.label}
                    onClick={() => {
                      setMode(m.id);
                      setReview(null);
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                      active ? 'bg-[#ffffff] text-[#3c3c3c] shadow-2xs' : 'text-[#8a8a8a] hover:text-[#3c3c3c]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                );
              })}
            </div>
            {card && mode !== 'match' && (
              <div className="flex items-center gap-4 text-xs text-[#8a8a8a]">
                <span className="font-semibold tabular-nums">
                  {`${Math.min(index, ordered.length - 1) + 1} / ${ordered.length}`}
                  {mode !== 'cards' && session.done > 0 && ` · ${session.correct}/${session.done} đúng`}
                </span>
                <button type="button" onClick={shuffle} className="flex items-center gap-1 font-semibold hover:text-[#3c3c3c] cursor-pointer">
                  <Shuffle className="w-3.5 h-3.5" />
                  Trộn thứ tự
                </button>
              </div>
            )}
            {dueCount > 0 && (
              <button
                type="button"
                className="vf-due-action"
                onClick={() => startReview(nextDueCards)}
              >
                Ôn {Math.min(REVIEW_MAX_CARDS, dueCount)} từ đến hạn
              </button>
            )}
          </div>

          )}

          {reviewSummary ? (
            reviewSummary
          ) : mode === 'match' ? (
            <MatchGame
              key={`${deck}:${statusFilter}`}
              cards={matchCards}
              onRoundComplete={handleMatchComplete}
            />
          ) : !card ? (
            <div className="vf-empty bg-[#ffffff] rounded-2xl border border-dashed border-[#dcdfe4] py-20 px-6 text-center">
              <Sparkles className="w-8 h-8 text-[#dcdfe4] mx-auto" />
              <h3 className="mt-3 font-bold text-[#3c3c3c]">
                {statusFilter === 'due' ? 'Không có từ nào đến hạn — bạn làm tốt lắm!' : 'Không có từ nào trong mục này'}
              </h3>
              <p className="text-sm text-[#8a8a8a] mt-1">Hãy chọn bộ từ khác hoặc chọn “Tất cả từ”.</p>
            </div>
          ) : (
            <>
              {/* ---------- Flashcards ---------- */}
              {mode === 'cards' && (
                review ? (
                  <section className="study-tool-card vf-flashcard" aria-label="Thẻ ôn tập">
                    <h2>{card.term}</h2>
                    {card.contextSentence && <blockquote>{card.contextSentence}</blockquote>}
                    <p className="study-tool-source">{card.source}</p>
                    {flipped ? (
                      <>
                        <p className="study-tool-definition">{card.definition || 'Chưa lưu định nghĩa.'}</p>
                        <div className="study-tool-ratings" aria-label="Đánh giá mức độ ghi nhớ">
                          {ratingOptions.map(({ rating, label, interval }) => (
                            <button type="button" key={rating} onClick={() => rateCard(rating)}>
                              <span>{rating === 'again' ? 'Quên' : label}</span><small>Ôn lại sau {interval}</small>
                            </button>
                          ))}
                        </div>
                      </>
                    ) : (
                      <button type="button" className="study-button study-button--primary" onClick={() => setFlipped(true)}>Xem nghĩa</button>
                    )}
                  </section>
                ) : <>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setFlipped((f) => !f)}
                    className="vf-flashcard w-full rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-6 sm:p-10 hover:border-[#2563eb]/30 transition-colors cursor-pointer"
                    aria-label={flipped ? 'Hiện từ vựng' : 'Hiện nghĩa'}
                  >
                    {!flipped ? (
                      <div className="min-h-[300px] flex flex-col items-center justify-center text-center">
                        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a8a8a]">
                          <span>{card.source}</span>
                          {e?.cefr && <span className="px-2 py-0.5 rounded-full bg-[#eff6ff] text-[#1d4ed8] tracking-normal">{e.cefr}</span>}
                          {(() => {
                            const p = progress[keyOf(card.term)];
                            const label = !p ? 'Mới' : p.box >= 4 ? 'Đã thuộc' : 'Đang học';
                            const tone = !p ? 'bg-[#f1f4f8] text-[#6b6b6b]' : p.box >= 4 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700';
                            return <span className={`px-1.5 py-0.5 rounded tracking-normal ${tone}`}>{label}</span>;
                          })()}
                        </div>
                        <span className="mt-6 font-display text-5xl sm:text-6xl font-semibold text-[#3c3c3c] tracking-[-0.02em]">{card.term}</span>
                        <span className="mt-3 text-sm text-[#6b6b6b]">
                          {[card.partOfSpeech, card.phonetic].filter(Boolean).join('  ·  ')}
                        </span>
                        <span className="mt-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#eff6ff] text-xs font-bold text-[#1d4ed8]">
                          Nhấp hoặc nhấn phím cách để xem nghĩa và cách dùng thực tế
                        </span>
                      </div>
                    ) : (
                      <WordDetails card={card} onDeepLookup={onOpenDictionary} />
                    )}
                  </div>
                  <div className="vf-rating-controls rounded-2xl border border-[#e5e7eb] bg-[#ffffff] px-3 py-2.5">
                    {!flipped ? (
                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={() => setFlipped(true)}
                          className="btn-3d inline-flex h-11 items-center justify-center rounded-xl border-2 border-[#1d4ed8] border-b-[#1e40af] bg-[#2563eb] px-8 text-xs font-extrabold uppercase tracking-wide text-white cursor-pointer"
                        >
                          Xem đáp án
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {ratingOptions.map((option) => (
                            <button
                              key={option.rating}
                              type="button"
                              onClick={() => rateCard(option.rating)}
                              className={`btn-3d flex flex-col items-center justify-center gap-0.5 rounded-xl border-2 px-2 py-2 text-xs font-extrabold uppercase tracking-wide cursor-pointer ${option.className}`}
                            >
                              <span>{option.label}</span>
                              <span
                                className={`text-[10px] font-bold normal-case tracking-normal ${option.intervalClassName}`}
                              >
                                {option.interval}
                              </span>
                            </button>
                          ))}
                        </div>
                        <p className="mt-2 text-center text-[10px] font-semibold text-[#a6a6a6]">
                          Nhấn 1–4 để đánh giá · Phím cách để lật thẻ
                        </p>
                      </>
                    )}
                  </div>
                </>
              )}

              {/* ---------- Quiz: pick the word for the meaning ---------- */}
              {mode === 'quiz' && (
                <div className="vf-practice-card rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-6 sm:p-10">
                  <SectionLabel>Từ nào khớp với nghĩa này?</SectionLabel>
                  <p className="mt-3 text-xl sm:text-[22px] font-semibold text-[#3c3c3c] leading-snug">{e?.definition_simple || card.definition}</p>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {quizOptions.map((o, i) => {
                      const isAnswer = o.term === card.term;
                      const picked = result?.picked === o.term;
                      return (
                        <button
                          key={o.term}
                          type="button"
                          disabled={Boolean(result)}
                          onClick={() => submitAnswer(o.term)}
                          className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left text-base font-semibold transition-colors cursor-pointer disabled:cursor-default ${
                            result && isAnswer
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                              : result && picked
                              ? 'bg-rose-50 border-rose-400 text-rose-800'
                              : 'bg-[#ffffff] border-[#e5e7eb] text-[#3c3c3c] hover:border-[#cfd4da]'
                          }`}
                        >
                          <span className="w-6 h-6 rounded-md border border-current/20 text-xs flex items-center justify-center opacity-60">{i + 1}</span>
                          {o.term}
                        </button>
                      );
                    })}
                  </div>
                  {!result && <p className="mt-4 text-xs text-[#8a8a8a]">Nhấn 1–4 để trả lời</p>}
                  {feedback}
                </div>
              )}

              {/* ---------- Fill the gap / Spelling ---------- */}
              {(mode === 'gap' || mode === 'spell') && (
                <div className="vf-practice-card rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-6 sm:p-10">
                  {mode === 'gap' && gap ? (
                    <>
                      <SectionLabel>Hoàn thành câu · {card.source}</SectionLabel>
                      <p className="mt-4 text-xl font-serif text-[#3c3c3c] leading-relaxed">
                        {gap.before}
                        <span className="inline-block min-w-[110px] mx-1 border-b-2 border-[#2563eb] text-center font-sans font-bold text-[#1d4ed8]">
                          {result ? gap.answer : ' '}
                        </span>
                        {gap.after}
                      </p>
                      <p className="mt-3 text-sm text-[#8a8a8a]">
                        Gợi ý: bắt đầu bằng “{gap.answer[0]}”, gồm {gap.answer.length} chữ cái
                        {e?.definition_simple ? ` — ${e.definition_simple}` : ''}
                      </p>
                    </>
                  ) : (
                    <>
                      <SectionLabel>Nghe và nhập từ</SectionLabel>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => playPronunciation(card.term)}
                          className="flex items-center gap-2 h-11 px-5 rounded-xl bg-[#1e40af] text-white text-sm font-bold hover:bg-[#2563eb] cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                          Phát âm
                        </button>
                        <span className="text-[15px] text-[#6b6b6b]">{e?.definition_simple || card.definition}</span>
                      </div>
                    </>
                  )}
                  <form
                    className="mt-6 flex gap-2"
                    onSubmit={(ev) => {
                      ev.preventDefault();
                      if (result) nextQuestion();
                      else if (answer.trim()) submitAnswer(answer);
                    }}
                  >
                    <input
                      value={answer}
                      onChange={(ev) => setAnswer(ev.target.value)}
                      disabled={Boolean(result)}
                      autoFocus
                      placeholder="Nhập từ..."
                      className="flex-1 rounded-xl border border-[#e5e7eb] bg-[#ffffff] px-4 py-3 text-base font-semibold text-[#3c3c3c] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb]"
                      aria-label="Câu trả lời của bạn"
                    />
                    {!result && (
                      <button type="submit" className="px-6 rounded-xl bg-[#1e40af] text-white text-sm font-bold hover:bg-[#2563eb] cursor-pointer">
                        Kiểm tra
                      </button>
                    )}
                  </form>
                  {feedback}
                </div>
              )}
            </>
          )}

            {!review && libraryOpen && (
            <>
          {/* Word list for the current deck */}
          <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] overflow-hidden">
            <div className="px-5 py-3 border-b border-[#f1f4f8] flex items-center justify-between">
              <SectionLabel>Từ trong bộ này</SectionLabel>
              <span className="flex items-center gap-3 text-xs text-[#8a8a8a]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> mastered</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" /> learning</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#dcdfe4]" /> new</span>
              </span>
            </div>
            <ul className="divide-y divide-[#f1f4f8] max-h-[360px] overflow-y-auto">
              {ordered.map((c, i) => {
                const p = progress[keyOf(c.term)];
                const ce = enrichmentOf(c.term);
                return (
                  <li key={c.term}>
                    <button
                      type="button"
                      onClick={() => {
                        setIndex(i);
                        setFlipped(mode === 'cards');
                        setAnswer('');
                        setResult(null);
                      }}
                      className={`w-full grid grid-cols-[12px_160px_minmax(0,1fr)] items-center gap-3 px-5 py-3 text-left hover:bg-[#f7f9fc] cursor-pointer ${
                        card && c.term === card.term ? 'bg-[#eff6ff]' : ''
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${p && p.box >= 4 ? 'bg-emerald-500' : p ? 'bg-amber-400' : 'bg-[#dcdfe4]'}`} />
                      <span className="text-[15px] font-bold text-[#3c3c3c] truncate">{c.term}</span>
                      <span className="text-sm text-[#6b6b6b] truncate">{ce?.definition_simple || c.definition}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="flex items-center gap-1.5 text-xs text-[#8a8a8a]">
            <BookOpen className="w-3.5 h-3.5" />
            Save words while reading: select text → TRA NGHĨA → Save, or use + Add word.
          </p>
            </>
          )}
        </>
      )}
      </section>
      <AddWordPanel
        open={addWordOpen}
        onClose={() => setAddWordOpen(false)}
        existingTerms={allCards.map((entry) => entry.term)}
        onSave={handleAddWord}
      />
    </div>
  );
};
