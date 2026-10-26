'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Headphones,
  Layers,
  ListChecks,
  PenLine,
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
import { EditorialHero } from './EditorialHero';

const PROGRESS_KEY = 'ielts_vocab_progress';
const NOTEBOOK_KEY = 'ielts_saved_vocabulary';

// Spaced repetition (Leitner boxes): each correct answer moves a word up a box and pushes its next review further out
const BOX_INTERVALS_MS = [10 * 60 * 1000, 86400000, 3 * 86400000, 7 * 86400000, 14 * 86400000, 30 * 86400000];

interface WordProgress {
  box: number; // 0 = still learning … 5 = mastered
  due: number; // timestamp of next review
  seen: number;
  correct: number;
}

type Mode = 'cards' | 'quiz' | 'gap' | 'spell';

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
    { id: 'meaning', label: 'Meaning', show: true },
    { id: 'real', label: 'In real life', show: Boolean(e?.usage?.length) },
    { id: 'notes', label: 'Tips & mistakes', show: Boolean(e) },
  ];

  const iconBtn =
    'w-10 h-10 flex items-center justify-center rounded-full bg-[#f7f9fc] text-[#6b6b6b] hover:text-[#46a302] hover:bg-[#eafbdc] transition-colors cursor-pointer';

  return (
    <div className="text-left" onClick={(ev) => ev.stopPropagation()}>
      {/* Headword */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-4xl sm:text-[44px] font-semibold text-[#3c3c3c] tracking-[-0.02em] leading-none">{card.term}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[#6b6b6b]">
            {card.partOfSpeech && <span className="italic">{card.partOfSpeech}</span>}
            {card.phonetic && <span className="text-[#8a8a8a]">{card.phonetic}</span>}
            {e?.cefr && <span className="px-2 py-0.5 rounded-full bg-[#eafbdc] text-[#46a302] text-[11px] font-bold">{e.cefr}</span>}
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button type="button" onClick={() => playPronunciation(card.term)} className={iconBtn} title="Listen" aria-label="Listen">
            <Volume2 className="w-4 h-4" />
          </button>
          {onDeepLookup && (
            <button type="button" onClick={() => onDeepLookup(card.term)} className={iconBtn} title="Open in dictionary" aria-label="Open in dictionary">
              <Search className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-1 border-b border-[#e5e7eb]" role="tablist" aria-label="Word details">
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
                tab === t.id ? 'border-[#58cc02] text-[#3c3c3c] font-semibold' : 'border-transparent text-[#8a8a8a] font-medium hover:text-[#4b4b4b]'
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
              <blockquote className="border-l-2 border-[#c6eea0] pl-4">
                <SectionLabel>From the passage</SectionLabel>
                <p className="mt-1.5 font-display italic text-[17px] text-[#4b4b4b] leading-relaxed">“{card.contextSentence}”</p>
              </blockquote>
            )}
            {e && e.collocations.length > 0 && (
              <div>
                <SectionLabel>Often used with</SectionLabel>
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
                <SectionLabel>Word family</SectionLabel>
                <p className="mt-2 text-[15px] text-[#4b4b4b]">{e.word_family.join('  ·  ')}</p>
              </div>
            )}
          </div>
        )}

        {tab === 'real' && e?.usage && (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {e.common_mistake && (
              <div className="rounded-xl border border-[#e5e7eb] p-4">
                <SectionLabel>Common mistake</SectionLabel>
                <p className="mt-2 text-[15px] text-rose-600 line-through decoration-rose-300">{e.common_mistake.wrong}</p>
                <p className="mt-1 text-[15px] font-semibold text-emerald-700">{e.common_mistake.right}</p>
                <p className="mt-2 text-sm text-[#6b6b6b] leading-relaxed">{e.common_mistake.why}</p>
              </div>
            )}
            <div className="rounded-xl border border-[#e5e7eb] p-4">
              <SectionLabel>Avoid when</SectionLabel>
              <p className="mt-2 text-sm text-[#4b4b4b] leading-relaxed">{e.avoid_when}</p>
            </div>
            {e.ielts_tip && (
              <div className="md:col-span-2 rounded-xl bg-[#eafbdc] p-4">
                <SectionLabel>IELTS tip</SectionLabel>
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
}

export const VocabTrainer: React.FC<VocabTrainerProps> = ({ onOpenDictionary }) => {
  const [notebook, setNotebook] = useState<Card[]>([]);
  const [progress, setProgress] = useState<Record<string, WordProgress>>({});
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

  useEffect(() => {
    try {
      const saved: SavedVocabWord[] = JSON.parse(localStorage.getItem(NOTEBOOK_KEY) || '[]');
      setNotebook(
        saved.map((w) => ({
          term: w.term,
          partOfSpeech: w.partOfSpeech,
          phonetic: w.phonetic,
          definition: w.definition,
          contextSentence: w.contextSentence,
          source: w.passageTitle || 'My notebook',
          deck: 'notebook',
        }))
      );
      setProgress(migrateProgress(JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}')));
    } catch (e) {
      console.error('Failed to load vocabulary data:', e);
    }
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
      return !p || p.due <= now;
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
  const card = ordered[Math.min(index, Math.max(0, ordered.length - 1))];

  const dueCount = allCards.filter(isDue).length;
  const masteredCount = allCards.filter((c) => (progress[keyOf(c.term)]?.box ?? -1) >= 4).length;
  const learningCount = allCards.filter((c) => {
    const p = progress[keyOf(c.term)];
    return p && p.box < 4;
  }).length;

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
  };

  // Flashcard self-rating: a card that leaves the current filter drops out, so the next one slides in
  const rateCard = (known: boolean) => {
    if (!card) return;
    record(card.term, known);
    const leavesFilter = statusFilter === 'new' || statusFilter === 'due' || (statusFilter === 'mastered' && !known);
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

  // Quiz options: the right word plus three others, fixed per card
  const quizOptions = useMemo(() => {
    if (!card || mode !== 'quiz') return [];
    const others = shuffled(allCards.filter((c) => c.term !== card.term)).slice(0, 3);
    return shuffled([card, ...others]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card?.term, mode, allCards.length]);

  // Keyboard: space flips, arrows move (flashcards); 1–4 picks a quiz option; Enter continues
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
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
        } else if (e.key === 'ArrowRight') go(1);
        else if (e.key === 'ArrowLeft') go(-1);
      } else if (mode === 'quiz' && /^[1-4]$/.test(e.key) && !result) {
        const opt = quizOptions[Number(e.key) - 1];
        if (opt) submitAnswer(opt.term);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const decks = [
    { id: 'all', label: 'All words', count: allCards.length },
    ...(notebook.length ? [{ id: 'notebook', label: 'My notebook', count: notebook.length }] : []),
    ...DEFAULT_READING_PASSAGES.filter((p) => p.vocabularyList?.length).map((p) => ({
      id: p.id,
      label: p.title,
      count: allCards.filter((c) => c.deck === p.id).length,
    })),
  ];

  const pct = allCards.length ? Math.round((masteredCount / allCards.length) * 100) : 0;
  const gap = card && mode === 'gap' ? makeGap(card.contextSentence, card.term) : null;
  const e = card ? enrichmentOf(card.term) : undefined;

  const MODES: { id: Mode; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'cards', label: 'Flashcards', icon: Layers },
    { id: 'quiz', label: 'Quiz', icon: ListChecks },
    { id: 'gap', label: 'Fill the gap', icon: PenLine },
    { id: 'spell', label: 'Spelling', icon: Headphones },
  ];

  const feedback = result && card && (
    <div className="mt-6 pt-6 border-t border-[#f1f4f8]">
      <div
        className={`flex flex-wrap items-center gap-2 rounded-xl px-4 py-3 font-bold ${
          result.correct ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
        }`}
      >
        {result.correct ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
        {result.correct ? 'Correct!' : `Answer: ${mode === 'gap' && gap ? gap.answer : card.term}`}
        <span className="ml-auto text-xs font-semibold opacity-70">
          {result.correct ? 'Next review pushed back' : 'This word will come back soon'}
        </span>
      </div>
      <div className="mt-6">
        <WordDetails card={card} onDeepLookup={onOpenDictionary} />
      </div>
      <button
        type="button"
        onClick={nextQuestion}
        className="mt-6 flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#3e9102] text-white text-sm font-bold hover:bg-[#58cc02] cursor-pointer"
      >
        Next word <ChevronRight className="w-4 h-4" />
        <span className="text-white/50 text-xs font-medium ml-1">Enter</span>
      </button>
    </div>
  );

  return (
    <div className="reveal max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <EditorialHero
        kicker="Vocabulary trainer"
        title={
          <>
            Words, <em>in context.</em>
          </>
        }
        subtitle="Learn what each word means, the situations it is best used in, and how to use it naturally."
        stats={[
          { value: allCards.length, label: 'Words' },
          { value: dueCount, label: 'Due now' },
          { value: learningCount, label: 'Learning' },
          { value: masteredCount, label: 'Mastered' },
        ]}
        tone="orange"
        icon={<Layers className="w-7 h-7" />}
      />

      {/* Study area */}
      <section className="space-y-4 min-w-0">
        {/* Toolbar: deck, status filter and progress in one row */}
        <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-2.5 flex flex-col lg:flex-row lg:items-center gap-2.5">
          <label className="relative block lg:w-72 flex-shrink-0">
            <span className="sr-only">Deck</span>
            <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#46a302] pointer-events-none" />
            <select
              value={deck}
              onChange={(ev) => setDeck(ev.target.value)}
              className="w-full appearance-none rounded-xl bg-[#f7f9fc] hover:bg-[#f1f4f8] pl-9 pr-9 h-10 text-sm font-semibold text-[#3c3c3c] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#58cc02]/20"
            >
              {decks.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label} ({d.count})
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8a8a8a] pointer-events-none" />
          </label>

          <div className="flex gap-1 overflow-x-auto" role="group" aria-label="Show">
            {[
              { id: 'all', label: 'All', count: allCards.length },
              { id: 'due', label: 'Due', count: dueCount },
              { id: 'new', label: 'New', count: allCards.filter((c) => !progress[keyOf(c.term)]).length },
              { id: 'mastered', label: 'Mastered', count: masteredCount },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id as typeof statusFilter)}
                aria-pressed={statusFilter === f.id}
                className={`flex items-center gap-1.5 h-9 px-3.5 rounded-full text-sm whitespace-nowrap transition-colors cursor-pointer ${
                  statusFilter === f.id ? 'bg-[#eafbdc] text-[#46a302] font-semibold' : 'text-[#6b6b6b] font-medium hover:bg-[#f7f9fc]'
                }`}
              >
                {f.label}
                <span className={`text-xs tabular-nums ${statusFilter === f.id ? 'text-[#46a302]' : 'text-[#a6a6a6]'}`}>{f.count}</span>
              </button>
            ))}
          </div>

          <div className="lg:ml-auto flex items-center gap-3 px-1.5">
            <div className="w-24 h-1.5 rounded-full bg-[#e5e7eb] overflow-hidden" aria-hidden>
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-xs font-semibold text-[#6b6b6b] tabular-nums whitespace-nowrap">{pct}% mastered</span>
            <button
              type="button"
              onClick={resetProgress}
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#a6a6a6] hover:text-[#46a302] hover:bg-[#f7f9fc] cursor-pointer"
              title="Reset progress"
              aria-label="Reset progress"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl bg-[#f1f4f8] p-1" role="tablist" aria-label="Study mode">
              {MODES.map((m) => {
                const Icon = m.icon;
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(m.id)}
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
            {card && (
              <div className="flex items-center gap-4 text-xs text-[#8a8a8a]">
                <span className="font-semibold tabular-nums">
                  {Math.min(index, ordered.length - 1) + 1} / {ordered.length}
                  {mode !== 'cards' && session.done > 0 && ` · ${session.correct}/${session.done} correct`}
                </span>
                <button type="button" onClick={shuffle} className="flex items-center gap-1 font-semibold hover:text-[#3c3c3c] cursor-pointer">
                  <Shuffle className="w-3.5 h-3.5" />
                  Shuffle
                </button>
              </div>
            )}
          </div>

          {!card ? (
            <div className="bg-[#ffffff] rounded-2xl border border-dashed border-[#dcdfe4] py-20 px-6 text-center">
              <Sparkles className="w-8 h-8 text-[#dcdfe4] mx-auto" />
              <h3 className="mt-3 font-bold text-[#3c3c3c]">
                {statusFilter === 'due' ? 'Nothing due — great work!' : 'No words here'}
              </h3>
              <p className="text-sm text-[#8a8a8a] mt-1">Pick another deck or choose “All words”.</p>
            </div>
          ) : (
            <>
              {/* ---------- Flashcards ---------- */}
              {mode === 'cards' && (
                <>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setFlipped((f) => !f)}
                    className="w-full rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-6 sm:p-10 hover:border-[#58cc02]/30 transition-colors cursor-pointer"
                    aria-label={flipped ? 'Show word' : 'Show meaning'}
                  >
                    {!flipped ? (
                      <div className="min-h-[300px] flex flex-col items-center justify-center text-center">
                        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a8a8a]">
                          <span>{card.source}</span>
                          {e?.cefr && <span className="px-2 py-0.5 rounded-full bg-[#eafbdc] text-[#46a302] tracking-normal">{e.cefr}</span>}
                          {(() => {
                            const p = progress[keyOf(card.term)];
                            const label = !p ? 'New' : p.box >= 4 ? 'Mastered' : 'Learning';
                            const tone = !p ? 'bg-[#f1f4f8] text-[#6b6b6b]' : p.box >= 4 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700';
                            return <span className={`px-1.5 py-0.5 rounded tracking-normal ${tone}`}>{label}</span>;
                          })()}
                        </div>
                        <span className="mt-6 font-display text-5xl sm:text-6xl font-semibold text-[#3c3c3c] tracking-[-0.02em]">{card.term}</span>
                        <span className="mt-3 text-sm text-[#6b6b6b]">
                          {[card.partOfSpeech, card.phonetic].filter(Boolean).join('  ·  ')}
                        </span>
                        <span className="mt-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#eafbdc] text-xs font-bold text-[#46a302]">
                          Click or press Space to see meaning and real-life use
                        </span>
                      </div>
                    ) : (
                      <WordDetails card={card} onDeepLookup={onOpenDictionary} />
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5e7eb] bg-[#ffffff] px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => go(-1)} className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-[#6b6b6b] hover:text-[#3c3c3c] cursor-pointer" aria-label="Previous word">
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={() => go(1)} className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-[#6b6b6b] hover:text-[#3c3c3c] cursor-pointer" aria-label="Next word">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <span className="hidden sm:inline text-xs text-[#8a8a8a] ml-1">← → to move</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => rateCard(false)} className="flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#e5e7eb] bg-[#ffffff] text-sm font-bold text-[#6b6b6b] hover:text-[#3c3c3c] cursor-pointer">
                        <X className="w-4 h-4" />
                        Still learning
                      </button>
                      <button type="button" onClick={() => rateCard(true)} className="flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#3e9102] text-sm font-bold text-white hover:bg-[#58cc02] cursor-pointer">
                        <Check className="w-4 h-4" />
                        I know this
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* ---------- Quiz: pick the word for the meaning ---------- */}
              {mode === 'quiz' && (
                <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-6 sm:p-10">
                  <SectionLabel>Which word matches this meaning?</SectionLabel>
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
                  {!result && <p className="mt-4 text-xs text-[#8a8a8a]">Press 1–4 to answer</p>}
                  {feedback}
                </div>
              )}

              {/* ---------- Fill the gap / Spelling ---------- */}
              {(mode === 'gap' || mode === 'spell') && (
                <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-6 sm:p-10">
                  {mode === 'gap' && gap ? (
                    <>
                      <SectionLabel>Complete the sentence · {card.source}</SectionLabel>
                      <p className="mt-4 text-xl font-serif text-[#3c3c3c] leading-relaxed">
                        {gap.before}
                        <span className="inline-block min-w-[110px] mx-1 border-b-2 border-[#58cc02] text-center font-sans font-bold text-[#46a302]">
                          {result ? gap.answer : ' '}
                        </span>
                        {gap.after}
                      </p>
                      <p className="mt-3 text-sm text-[#8a8a8a]">
                        Hint: starts with “{gap.answer[0]}”, {gap.answer.length} letters
                        {e?.definition_simple ? ` — ${e.definition_simple}` : ''}
                      </p>
                    </>
                  ) : (
                    <>
                      <SectionLabel>Listen and type the word</SectionLabel>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => playPronunciation(card.term)}
                          className="flex items-center gap-2 h-11 px-5 rounded-xl bg-[#3e9102] text-white text-sm font-bold hover:bg-[#58cc02] cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                          Play word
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
                      placeholder="Type the word…"
                      className="flex-1 rounded-xl border border-[#e5e7eb] bg-[#ffffff] px-4 py-3 text-base font-semibold text-[#3c3c3c] focus:outline-none focus:ring-2 focus:ring-[#58cc02]/20 focus:border-[#58cc02]"
                      aria-label="Your answer"
                    />
                    {!result && (
                      <button type="submit" className="px-6 rounded-xl bg-[#3e9102] text-white text-sm font-bold hover:bg-[#58cc02] cursor-pointer">
                        Check
                      </button>
                    )}
                  </form>
                  {feedback}
                </div>
              )}
            </>
          )}

          {/* Word list for the current deck */}
          <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] overflow-hidden">
            <div className="px-5 py-3 border-b border-[#f1f4f8] flex items-center justify-between">
              <SectionLabel>Words in this deck</SectionLabel>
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
                        card && c.term === card.term ? 'bg-[#eafbdc]' : ''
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
            Save more words while reading (Practice mode → select text → Save Word) to study them in “My notebook”.
          </p>
        </section>
    </div>
  );
};
