'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, BookOpen, Check, Clock, ExternalLink, Loader2, MessageCircle, Plus, Search, Sparkles, Volume2, X } from 'lucide-react';
import { DictionaryLookupResult, DictionarySense } from '@/types/dictionary';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { VOCAB_ENRICHMENT } from '@/data/vocabEnrichment';
import { SavedVocabWord } from '@/types/reading';

interface DictionaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialWord?: string;
}

const HISTORY_KEY = 'ielts_dict_history';
const CACHE_KEY = 'ielts_dict_cache_v3';
const NOTEBOOK_KEY = 'ielts_saved_vocabulary';
const CACHE_LIMIT = 60;

const PASSAGE_VOCAB = DEFAULT_READING_PASSAGES.flatMap((p) => (p.vocabularyList || []).map((v) => ({ ...v, source: p.title })));
const KNOWN_WORDS = Array.from(new Set([...Object.keys(VOCAB_ENRICHMENT), ...PASSAGE_VOCAB.map((v) => v.term.toLowerCase())])).sort();

const cleanWord = (w: string) => w.trim().toLowerCase().replace(/[^a-z\s-]/g, '').replace(/\s+/g, ' ');

interface ShownEntry {
  data: DictionaryLookupResult;
  isFull: boolean; // false = instant entry from the built-in word bank
  contextSentence?: string;
  source?: string;
}

// Instant entry from the built-in word bank, shaped like a full entry
const localEntry = (word: string): ShownEntry | null => {
  const e = VOCAB_ENRICHMENT[word];
  const v = PASSAGE_VOCAB.find((x) => x.term.toLowerCase() === word);
  if (!e && !v) return null;
  const sense: DictionarySense = {
    guide_word: '',
    cefr: e?.cefr,
    definition: e?.definition_simple || v?.definition || '',
    examples: e ? e.usage.slice(0, 2).map((u) => u.example) : [],
    collocations: e?.collocations || [],
    real_life: {
      situations: (e?.usage || []).map((u) => ({ setting: u.situation, register: u.register, why: u.why, example: u.example })),
    },
  };
  return {
    data: {
      word: v?.term || word,
      phonetic_uk: v?.phonetic,
      entries: [{ part_of_speech: v?.partOfSpeech || '', senses: [sense] }],
      word_family: e?.word_family || [],
      common_mistakes: e?.common_mistake ? [e.common_mistake] : [],
      ielts_tip: e?.ielts_tip,
    },
    isFull: false,
    contextSentence: v?.contextSentence,
    source: v?.source,
  };
};

const readJSON = <T,>(key: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(key) || '') as T;
  } catch {
    return fallback;
  }
};

const speak = (text: string, lang: 'en-GB' | 'en-US') => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.9;
  const voice = window.speechSynthesis.getVoices().find((x) => x.lang === lang);
  if (voice) u.voice = voice;
  window.speechSynthesis.speak(u);
};

const REGISTER_STYLE: Record<string, string> = {
  formal: 'text-violet-700 bg-violet-50',
  neutral: 'text-[var(--ui-muted)] bg-[var(--ui-subtle)]',
  informal: 'text-[var(--ui-caution)] bg-[var(--ui-caution-tint)]',
};

const RailCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="rounded-xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-4">
    <h4 className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ui-muted)]">{title}</h4>
    <div className="mt-2 text-sm text-[var(--ui-heading)] leading-relaxed">{children}</div>
  </section>
);

const WordChips: React.FC<{ words: string[]; onPick: (w: string) => void }> = ({ words, onPick }) => (
  <div className="flex flex-wrap gap-1.5">
    {words.map((w) => (
      <button
        key={w}
        type="button"
        onClick={() => onPick(w)}
        className="px-2.5 py-1 rounded-full border border-[var(--ui-line)] text-sm text-[var(--ui-heading)] hover:border-[var(--ui-accent)] hover:text-[var(--ui-accent)] cursor-pointer"
      >
        {w}
      </button>
    ))}
  </div>
);

/** One sense: Cambridge-style guide word + definition + examples, then the real-life context block */
const SenseBlock: React.FC<{ sense: DictionarySense; index: number; showIndex: boolean }> = ({ sense, index, showIndex }) => (
  <li className="py-5 first:pt-2">
    <div className="flex flex-wrap items-center gap-2">
      {showIndex && <span className="text-sm font-bold text-[var(--ui-muted)] tabular-nums">{index + 1}</span>}
      {sense.guide_word && <span className="text-xs font-bold tracking-[0.08em] text-[var(--ui-accent)]">{sense.guide_word.toUpperCase()}</span>}
      {sense.cefr && <span className="px-1.5 py-0.5 rounded bg-[var(--ui-accent)] text-white text-[10px] font-bold">{sense.cefr}</span>}
      {sense.grammar && <span className="text-xs font-semibold text-[var(--ui-muted)]">{sense.grammar}</span>}
      {(sense.labels || []).map((l) => (
        <span key={l} className="text-xs italic text-[var(--ui-muted)]">
          {l}
        </span>
      ))}
    </div>

    <p className="mt-2 text-[17px] font-semibold text-[var(--ui-heading)] leading-snug">{sense.definition}</p>

    {sense.examples.length > 0 && (
      <ul className="mt-2.5 space-y-1.5">
        {sense.examples.map((ex, i) => (
          <li key={i} className="flex gap-2 text-[15px] text-[var(--ui-muted)] leading-relaxed">
            <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--ui-line)] flex-shrink-0" />
            <span className="italic">{ex}</span>
          </li>
        ))}
      </ul>
    )}

    {sense.collocations && sense.collocations.length > 0 && (
      <p className="mt-2.5 text-sm text-[var(--ui-muted)]">
        <span className="font-semibold text-[var(--ui-muted)]">Collocations: </span>
        {sense.collocations.join(' · ')}
      </p>
    )}

    {/* Real-life context: what the big dictionaries leave out */}
    {sense.real_life?.situations?.length || sense.real_life?.dialogue?.length ? (
      <div className="mt-4 rounded-xl bg-[var(--ui-tint)]/70 border border-[var(--ui-line)] p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ui-accent)]">
          <Sparkles className="w-3.5 h-3.5" />
          In real life
        </div>
        {sense.real_life.situations.length > 0 && (
          <ul className="mt-3 space-y-3">
            {sense.real_life.situations.map((s, i) => (
              <li key={i}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[15px] font-bold text-[var(--ui-heading)]">{s.setting}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${REGISTER_STYLE[s.register] || REGISTER_STYLE.neutral}`}>
                    {s.register}
                  </span>
                </div>
                <p className="text-sm text-[var(--ui-muted)] leading-relaxed">{s.why}</p>
                <p className="mt-1 text-[15px] text-[var(--ui-heading)] leading-relaxed">
                  <span className="text-[var(--ui-accent)] font-bold mr-1.5">→</span>
                  <span className="italic">{s.example}</span>
                </p>
              </li>
            ))}
          </ul>
        )}
        {sense.real_life.dialogue && sense.real_life.dialogue.length > 0 && (
          <div className="mt-4 pt-3 border-t border-[var(--ui-line)]">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ui-muted)]">
              <MessageCircle className="w-3.5 h-3.5" />
              Conversation
            </div>
            <div className="mt-2 space-y-1.5">
              {sense.real_life.dialogue.map((d, i) => (
                <div key={i} className={`flex ${i % 2 ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                      i % 2 ? 'bg-[var(--ui-accent)] text-white rounded-br-md' : 'bg-[var(--ui-surface)] border border-[var(--ui-line)] text-[var(--ui-foreground)] rounded-bl-md'
                    }`}
                  >
                    <span className={`block text-[10px] font-bold uppercase tracking-wide ${i % 2 ? 'text-white/50' : 'text-[var(--ui-muted)]'}`}>{d.speaker}</span>
                    {d.line}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    ) : null}
  </li>
);

export const DictionaryModal: React.FC<DictionaryModalProps> = ({ isOpen, onClose, initialWord = '' }) => {
  const [query, setQuery] = useState(initialWord);
  const [shown, setShown] = useState<ShownEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [showSuggest, setShowSuggest] = useState(false);
  const [savedTerms, setSavedTerms] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const requestRef = useRef(0);

  useEffect(() => {
    setHistory(readJSON<string[]>(HISTORY_KEY, []));
    setSavedTerms(readJSON<SavedVocabWord[]>(NOTEBOOK_KEY, []).map((w) => w.term.toLowerCase()));
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const w = cleanWord(initialWord || '');
    if (w) {
      setQuery(w);
      lookup(w);
    } else {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialWord]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const remember = (word: string) => {
    setHistory((prev) => {
      const next = [word, ...prev.filter((w) => w !== word)].slice(0, 8);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Full entry from the AI dictionary, cached in the browser so repeat lookups are instant
  const fetchFull = async (word: string) => {
    const cache = readJSON<Record<string, DictionaryLookupResult>>(CACHE_KEY, {});
    if (cache[word]) {
      setShown((prev) => ({ data: cache[word], isFull: true, contextSentence: prev?.contextSentence, source: prev?.source }));
      return;
    }
    const id = ++requestRef.current;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/dictionary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Lookup failed (HTTP ${res.status})`);
      }
      const data: DictionaryLookupResult = await res.json();
      if (id !== requestRef.current) return; // a newer search replaced this one
      if (!data.entries?.length) throw new Error('Không tìm thấy mục từ cho từ này.');
      const local = localEntry(word);
      setShown({ data, isFull: true, contextSentence: local?.contextSentence, source: local?.source });
      try {
        const keys = Object.keys(cache);
        if (keys.length >= CACHE_LIMIT) delete cache[keys[0]];
        cache[word] = data;
        localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
      } catch {
        // storage full — skip caching
      }
    } catch (err: any) {
      if (id === requestRef.current) setError(err?.message || 'Hiện chưa thể tra cứu từ này.');
    } finally {
      if (id === requestRef.current) setLoading(false);
    }
  };

  const lookup = (raw?: string) => {
    const word = cleanWord(raw ?? query);
    if (!word || word.length < 2) return;
    setQuery(word);
    setShowSuggest(false);
    setError(null);
    remember(word);
    const cached = readJSON<Record<string, DictionaryLookupResult>>(CACHE_KEY, {})[word];
    const local = localEntry(word);
    if (cached) {
      requestRef.current++;
      setLoading(false);
      setShown({ data: cached, isFull: true, contextSentence: local?.contextSentence, source: local?.source });
    } else if (local) {
      requestRef.current++; // cancel any in-flight request
      setLoading(false);
      setShown(local);
    } else {
      setShown(null);
      fetchFull(word);
    }
  };

  const suggestions = useMemo(() => {
    const q = cleanWord(query);
    if (!q) return [];
    return KNOWN_WORDS.filter((w) => w.startsWith(q) && w !== q).slice(0, 6);
  }, [query]);

  const saveToVocab = () => {
    if (!shown) return;
    const d = shown.data;
    const list = readJSON<SavedVocabWord[]>(NOTEBOOK_KEY, []);
    if (list.some((w) => w.term.toLowerCase() === d.word.toLowerCase())) return;
    const first = d.entries[0]?.senses[0];
    const item: SavedVocabWord = {
      id: `dict-${Date.now()}`,
      term: d.word,
      partOfSpeech: d.entries[0]?.part_of_speech,
      phonetic: d.phonetic_uk,
      definition: first?.definition,
      contextSentence: first?.examples[0] || shown.contextSentence,
      passageTitle: 'Từ điển',
      savedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(NOTEBOOK_KEY, JSON.stringify([item, ...list]));
      setSavedTerms((prev) => [...prev, d.word.toLowerCase()]);
    } catch (e) {
      console.error('Failed to save word:', e);
    }
  };

  if (!isOpen) return null;
  const d = shown?.data;
  const isSaved = Boolean(d && savedTerms.includes(d.word.toLowerCase()));
  const links = d
    ? d.links || {
        oxford: `https://www.oxfordlearnersdictionaries.com/definition/english/${encodeURIComponent(d.word)}`,
        cambridge: `https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(d.word)}`,
      }
    : undefined;

  return (
    <div className="ui-dialog-overlay fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6" onClick={onClose}>
      <div
        className="ui-dialog harmonize w-full max-w-5xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Từ điển"
      >
        {/* Search bar */}
        <div className="px-4 sm:px-6 py-4 bg-[var(--ui-surface)] border-b border-[var(--ui-line)]">
          <form
            className="relative flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              lookup();
            }}
          >
            <Search className="w-5 h-5 text-[var(--ui-muted)] absolute left-4 pointer-events-none" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggest(true);
              }}
              onFocus={() => setShowSuggest(true)}
              onBlur={() => setTimeout(() => setShowSuggest(false), 150)}
              placeholder="Tra từ điển tiếng Anh..."
              className="min-w-0 flex-1 h-12 pl-12 pr-4 rounded-xl bg-[var(--ui-subtle)] border border-[var(--ui-line)] text-lg font-semibold text-[var(--ui-heading)] placeholder:text-[var(--ui-muted)] placeholder:font-normal focus:outline-none focus:bg-[var(--ui-surface)] focus:border-[var(--ui-accent)] focus:ring-2 focus:ring-[var(--ui-accent)]/15"
              aria-label="Từ cần tra cứu"
            />
            <button type="submit" className="h-12 px-3 sm:px-5 rounded-xl bg-[var(--ui-accent)] text-[var(--ui-on-accent)] text-sm font-bold hover:bg-[var(--ui-accent-hover)] cursor-pointer">
              Tra từ
            </button>
            <button type="button" onClick={onClose} className="ui-dialog-close" aria-label="Đóng">
              <X className="w-5 h-5" />
            </button>
            {showSuggest && suggestions.length > 0 && (
              <ul className="absolute left-0 right-[120px] top-full mt-1 z-10 bg-[var(--ui-surface)] border border-[var(--ui-line)] rounded-xl shadow-lg overflow-hidden">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        lookup(s);
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-left text-sm text-[var(--ui-foreground)] hover:bg-[var(--ui-subtle)] cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[var(--ui-accent)]" />
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </form>
          {history.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[var(--ui-muted)]" />
              {history.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => lookup(w)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer ${
                    d && d.word.toLowerCase() === w ? 'bg-[var(--ui-accent-hover)] text-white' : 'bg-[var(--ui-subtle)] text-[var(--ui-muted)] hover:bg-[var(--ui-subtle)]'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {loading && (
            <div className="py-20 text-center">
              <Loader2 className="w-7 h-7 text-[var(--ui-accent)] animate-spin mx-auto" />
              <p className="mt-3 text-sm font-semibold text-[var(--ui-heading)]">Đang tra “{query}”…</p>
              <p className="text-xs text-[var(--ui-muted)] mt-1">Lần tra đầu tiên có thể mất tối đa một phút. Các lần sau sẽ mở nhanh hơn.</p>
            </div>
          )}

          {error && !loading && (
            <div className="m-6 rounded-xl bg-[var(--ui-danger-tint)] border border-[var(--ui-danger)] p-4 flex gap-3 text-sm text-[var(--ui-danger)]">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <div>
                <p className="font-bold">Không thể tra từ này</p>
                <p className="mt-0.5">{error}</p>
                <button type="button" onClick={() => fetchFull(cleanWord(query))} className="mt-2 font-bold underline cursor-pointer">
                  Thử lại
                </button>
              </div>
            </div>
          )}

          {!d && !loading && !error && (
            <div className="py-16 px-6 text-center">
              <BookOpen className="w-10 h-10 text-[var(--ui-muted)] mx-auto" />
              <h3 className="mt-3 text-lg font-bold text-[var(--ui-heading)]">Tra từ để hiểu nghĩa và cách dùng thực tế</h3>
              <p className="mt-1 text-sm text-[var(--ui-muted)]">Mỗi nghĩa đi kèm tình huống thực tế và một đoạn hội thoại ngắn.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {['mitigate', 'undermine', 'vulnerable', 'unprecedented', 'complement', 'precarious'].map((w) => (
                  <button key={w} type="button" onClick={() => lookup(w)} className="px-3 py-1.5 rounded-full border border-[var(--ui-line)] bg-[var(--ui-surface)] text-sm text-[var(--ui-heading)] hover:border-[var(--ui-accent)] hover:text-[var(--ui-accent)] cursor-pointer">
                    {w}
                  </button>
                ))}
              </div>
            </div>
          )}

          {d && !loading && (
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-6 p-5 sm:p-7">
              {/* Main column */}
              <article className="min-w-0">
                {/* Headword block */}
                <header className="rounded-2xl bg-[var(--ui-surface)] border border-[var(--ui-line)] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-3xl sm:text-4xl font-bold text-[var(--ui-heading)] tracking-tight">{d.word}</h2>
                    {d.oxford_list && <span className="px-2 py-0.5 rounded-md border border-[var(--ui-field-line)] text-[11px] font-bold text-[var(--ui-heading)]">{d.oxford_list}</span>}
                    {d.academic_word_list && <span className="px-2 py-0.5 rounded-md bg-[var(--ui-caution-tint)] text-[var(--ui-caution)] text-[11px] font-bold">Academic Word List</span>}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                    <button type="button" onClick={() => speak(d.word, 'en-GB')} className="flex items-center gap-1.5 text-[var(--ui-heading)] hover:text-[var(--ui-accent)] cursor-pointer">
                      <span className="text-xs font-bold text-[var(--ui-muted)]">UK</span>
                      <Volume2 className="w-4 h-4" />
                      {d.phonetic_uk && <span className="font-mono">{d.phonetic_uk}</span>}
                    </button>
                    <button type="button" onClick={() => speak(d.word, 'en-US')} className="flex items-center gap-1.5 text-[var(--ui-heading)] hover:text-[var(--ui-accent)] cursor-pointer">
                      <span className="text-xs font-bold text-[var(--ui-muted)]">US</span>
                      <Volume2 className="w-4 h-4" />
                      {d.phonetic_us && <span className="font-mono">{d.phonetic_us}</span>}
                    </button>
                  </div>
                </header>

                {/* Part-of-speech blocks */}
                {d.entries.map((block, bi) => (
                  <section key={bi} className="mt-5 rounded-2xl bg-[var(--ui-surface)] border border-[var(--ui-line)] px-5 sm:px-6 py-4">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pb-3 border-b border-[var(--ui-line)]">
                      <span className="text-lg font-bold italic text-[var(--ui-accent)]">{block.part_of_speech || 'word'}</span>
                      {block.forms && block.forms.length > 0 && <span className="text-sm text-[var(--ui-muted)]">{block.forms.join(' · ')}</span>}
                    </div>
                    <ol className="divide-y divide-stone-100">
                      {block.senses.map((s, si) => (
                        <SenseBlock key={si} sense={s} index={si} showIndex={block.senses.length > 1} />
                      ))}
                    </ol>
                  </section>
                ))}

                {shown?.contextSentence && (
                  <p className="mt-4 text-sm text-[var(--ui-muted)]">
                    <span className="font-semibold">Trong bài đọc{shown.source ? ` “${shown.source}”` : ''}: </span>
                    <span className="italic">“{shown.contextSentence}”</span>
                  </p>
                )}

                {!shown?.isFull && (
                  <button
                    type="button"
                    onClick={() => fetchFull(cleanWord(d.word))}
                    className="mt-5 w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--ui-field-line)] bg-[var(--ui-surface)] py-3 text-sm font-bold text-[var(--ui-accent)] hover:bg-[var(--ui-tint)] cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    Xem đầy đủ mục từ — tất cả nghĩa, từ loại và hội thoại
                  </button>
                )}
              </article>

              {/* Side rail (Oxford-style boxes) */}
              <aside className="space-y-3">
                <button
                  type="button"
                  onClick={saveToVocab}
                  disabled={isSaved}
                  className={`w-full flex items-center justify-center gap-1.5 h-11 rounded-xl text-sm font-bold cursor-pointer disabled:cursor-default ${
                    isSaved ? 'bg-[var(--ui-success-tint)] text-[var(--ui-success)] border border-[var(--ui-success)]' : 'bg-[var(--ui-accent-hover)] text-white hover:bg-[var(--ui-accent)]'
                  }`}
                >
                  {isSaved ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {isSaved ? 'Đã lưu vào sổ từ' : 'Lưu vào sổ từ'}
                </button>

                {d.ielts_tip && (
                  <section className="rounded-xl bg-[var(--ui-tint)] text-[var(--ui-heading)] p-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ui-accent)]">Mẹo IELTS</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ui-muted)]">{d.ielts_tip}</p>
                  </section>
                )}
                {d.common_mistakes && d.common_mistakes.length > 0 && (
                  <RailCard title="Lỗi thường gặp">
                    <ul className="space-y-2.5">
                      {d.common_mistakes.map((m, i) => (
                        <li key={i}>
                          <div className="text-[var(--ui-danger)] line-through decoration-[var(--ui-danger)]">{m.wrong}</div>
                          <div className="text-[var(--ui-success)] font-semibold">{m.right}</div>
                          <div className="text-[var(--ui-muted)] text-[13px]">{m.why}</div>
                        </li>
                      ))}
                    </ul>
                  </RailCard>
                )}
                {d.word_family && d.word_family.length > 0 && (
                  <RailCard title="Họ từ">
                    <ul className="space-y-0.5">
                      {d.word_family.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ul>
                  </RailCard>
                )}
                {d.synonyms && d.synonyms.length > 0 && (
                  <RailCard title="Từ đồng nghĩa">
                    <WordChips words={d.synonyms} onPick={lookup} />
                  </RailCard>
                )}
                {d.opposites && d.opposites.length > 0 && (
                  <RailCard title="Từ trái nghĩa">
                    <WordChips words={d.opposites} onPick={lookup} />
                  </RailCard>
                )}
                {d.word_origin && <RailCard title="Nguồn gốc từ">{d.word_origin}</RailCard>}
                {links && (
                  <RailCard title="Tra cứu tại">
                    <div className="flex flex-col gap-1.5 font-semibold">
                      <a href={links.cambridge} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[var(--ui-heading)] hover:text-[var(--ui-accent)]">
                        Cambridge Dictionary <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a href={links.oxford} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[var(--ui-heading)] hover:text-[var(--ui-accent)]">
                        Oxford Learner’s Dictionaries <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </RailCard>
                )}
              </aside>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
