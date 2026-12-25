'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Plus, Search, X } from 'lucide-react';
import { DictionaryLookupResult } from '@/types/dictionary';
import { SavedVocabWord } from '@/types/reading';

interface AddWordPanelProps {
  open: boolean;
  onClose: () => void;
  existingTerms: string[];
  onSave: (word: SavedVocabWord) => void;
}

const LOOKUP_FAILURE =
  'Không thể tra từ này — bạn vẫn có thể tự nhập nghĩa.';
const PARTS_OF_SPEECH = [
  'noun',
  'verb',
  'adjective',
  'adverb',
  'phrase',
  'phrasal verb',
  'preposition',
  'other',
];
const PART_OF_SPEECH_LABELS: Record<string, string> = {
  noun: 'Danh từ',
  verb: 'Động từ',
  adjective: 'Tính từ',
  adverb: 'Trạng từ',
  phrase: 'Cụm từ',
  'phrasal verb': 'Cụm động từ',
  preposition: 'Giới từ',
  other: 'Khác',
};

const inputClass =
  'w-full rounded-xl border border-[var(--ui-line)] bg-[var(--ui-surface)] px-3.5 py-2.5 text-sm text-[var(--ui-heading)] placeholder:text-[var(--ui-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]/20 focus:border-[var(--ui-accent)] transition-colors';
const labelClass =
  'block text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ui-muted)] mb-1.5';

export const AddWordPanel: React.FC<AddWordPanelProps> = ({
  open,
  onClose,
  existingTerms,
  onSave,
}) => {
  const [word, setWord] = useState('');
  const [partOfSpeech, setPartOfSpeech] = useState('');
  const [definition, setDefinition] = useState('');
  const [example, setExample] = useState('');
  const [phonetic, setPhonetic] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [duplicate, setDuplicate] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const wordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    setWord('');
    setPartOfSpeech('');
    setDefinition('');
    setExample('');
    setPhonetic('');
    setLookupLoading(false);
    setLookupError(null);
    setDuplicate(null);
    setFormError(null);

    const id = window.setTimeout(() => wordRef.current?.focus(), 60);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const posOptions =
    partOfSpeech && !PARTS_OF_SPEECH.includes(partOfSpeech)
      ? [partOfSpeech, ...PARTS_OF_SPEECH]
      : PARTS_OF_SPEECH;

  const lookUp = async () => {
    const term = word.trim();
    if (!term || lookupLoading) return;

    setLookupLoading(true);
    setLookupError(null);
    setDuplicate(null);
    setFormError(null);

    try {
      const res = await fetch('/api/dictionary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: term }),
      });

      const data = (await res.json().catch(() => null)) as DictionaryLookupResult | null;
      if (!res.ok || !data || !Array.isArray(data.entries) || data.entries.length === 0) {
        throw new Error('Lookup failed.');
      }

      const entry = data.entries[0];
      const sense = entry?.senses?.[0];
      setWord(data.word || term);
      setPartOfSpeech(entry?.part_of_speech || '');
      setDefinition(sense?.definition || '');
      setExample(sense?.examples?.[0] || '');
      setPhonetic(data.phonetic_uk || data.phonetic_us || '');
    } catch {
      setLookupError(LOOKUP_FAILURE);
    } finally {
      setLookupLoading(false);
    }
  };

  const save = () => {
    const term = word.trim();
    const meaning = definition.trim();
    setFormError(null);
    setDuplicate(null);

    if (!term || !meaning) {
      setFormError('Hãy nhập từ và định nghĩa trước khi lưu.');
      return;
    }

    const key = term.toLowerCase();
    if (existingTerms.some((existing) => existing.trim().toLowerCase() === key)) {
      setDuplicate('Từ này đã có trong sổ từ vựng.');
      return;
    }

    onSave({
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      term,
      ...(partOfSpeech ? { partOfSpeech } : {}),
      ...(phonetic ? { phonetic } : {}),
      definition: meaning,
      ...(example.trim() ? { contextSentence: example.trim() } : {}),
      passageTitle: 'Từ của tôi',
      savedAt: new Date().toISOString(),
    });
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[var(--ui-heading)]/50 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-word-title"
        onClick={(event) => event.stopPropagation()}
        className="animate-pop-in my-auto w-full max-w-lg rounded-3xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="add-word-title"
              className="font-display text-2xl font-black text-[var(--ui-heading)]"
            >
              Thêm từ của bạn
            </h2>
            <p className="mt-1 text-sm text-[var(--ui-muted)]">
              Từ sẽ được lưu vào sổ từ của bạn.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu thêm từ"
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-[var(--ui-muted)] hover:bg-[var(--ui-subtle)] hover:text-[var(--ui-heading)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form
          className="mt-5 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            save();
          }}
        >
          <div>
            <label htmlFor="add-word-term" className={labelClass}>
              Từ vựng <span className="text-[var(--ui-danger)]">*</span>
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="add-word-term"
                ref={wordRef}
                value={word}
                onChange={(event) => {
                  setWord(event.target.value);
                  setDuplicate(null);
                  setLookupError(null);
                  setPhonetic('');
                }}
                placeholder="e.g. mitigate"
                autoComplete="off"
                className={`${inputClass} sm:min-w-0 sm:flex-1`}
              />
              <button
                type="button"
                onClick={lookUp}
                disabled={!word.trim() || lookupLoading}
                className="btn-3d inline-flex h-11 flex-shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-[var(--ui-line)] border-b-[var(--ui-line)] bg-[var(--ui-surface)] px-4 text-xs font-extrabold uppercase tracking-wide text-[var(--ui-muted)] hover:bg-[var(--ui-subtle)] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                {lookupLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" />
                )}
                {lookupLoading ? 'Đang tra…' : 'Tra từ'}
              </button>
            </div>
            {duplicate && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-[var(--ui-danger)]">
                {duplicate}
              </p>
            )}
            {lookupError && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-[var(--ui-danger)]">
                {lookupError}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="add-word-pos" className={labelClass}>
              Từ loại
            </label>
            <select
              id="add-word-pos"
              value={partOfSpeech}
              onChange={(event) => setPartOfSpeech(event.target.value)}
              className={`${inputClass} h-11 cursor-pointer`}
            >
              <option value="">Chọn...</option>
              {posOptions.map((option) => (
                <option key={option} value={option}>
                  {PART_OF_SPEECH_LABELS[option] || option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="add-word-definition" className={labelClass}>
              Định nghĩa <span className="text-[var(--ui-danger)]">*</span>
            </label>
            <textarea
              id="add-word-definition"
              value={definition}
              onChange={(event) => setDefinition(event.target.value)}
              rows={3}
              placeholder="Viết định nghĩa ngắn gọn theo cách hiểu của bạn."
              className={`${inputClass} resize-none`}
            />
          </div>

          <div>
            <label htmlFor="add-word-example" className={labelClass}>
              Câu ví dụ <span className="font-medium normal-case tracking-normal text-[var(--ui-muted)]">(không bắt buộc)</span>
            </label>
            <textarea
              id="add-word-example"
              value={example}
              onChange={(event) => setExample(event.target.value)}
              rows={2}
              placeholder="Viết một câu tiếng Anh có sử dụng từ này."
              className={`${inputClass} resize-none`}
            />
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-xl border border-[var(--ui-danger)] bg-[var(--ui-danger-tint)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ui-danger)]"
            >
              {formError}
            </div>
          )}

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="btn-3d inline-flex h-11 items-center justify-center rounded-xl border-2 border-[var(--ui-line)] border-b-[var(--ui-line)] bg-[var(--ui-surface)] px-4 text-xs font-extrabold uppercase tracking-wide text-[var(--ui-muted)] hover:bg-[var(--ui-subtle)] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="btn-3d inline-flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-[var(--ui-accent)] border-b-[var(--ui-accent)] bg-[var(--ui-accent)] px-5 text-xs font-extrabold uppercase tracking-wide text-white cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Lưu từ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
