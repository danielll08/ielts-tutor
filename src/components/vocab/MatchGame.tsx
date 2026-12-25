'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Clock, Puzzle, RotateCcw, X } from 'lucide-react';

export interface MatchCard {
  term: string;
  definition: string;
}

export interface MatchResult {
  term: string;
  correct: boolean;
}

interface MatchGameProps {
  cards: MatchCard[];
  onRoundComplete: (results: MatchResult[]) => void;
}

interface RoundCard extends MatchCard {
  shortDefinition: string;
}

const ROUND_SIZE = 6;
const MIN_CARDS = 4;
const WRONG_FLASH_MS = 600;
const DEFINITION_LIMIT = 80;

const shuffle = <T,>(items: T[]): T[] => {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
};

const shortDefinition = (definition: string): string => {
  const clean = definition.replace(/\s+/g, ' ').trim();
  if (!clean) return 'Chưa có định nghĩa';
  return clean.length > DEFINITION_LIMIT
    ? `${clean.slice(0, DEFINITION_LIMIT - 1).trimEnd()}…`
    : clean;
};

const formatTime = (milliseconds: number): string => {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  return `${String(Math.floor(totalSeconds / 60)).padStart(2, '0')}:${String(
    totalSeconds % 60
  ).padStart(2, '0')}`;
};

const buildRound = (cards: MatchCard[]): RoundCard[] =>
  shuffle(cards)
    .slice(0, ROUND_SIZE)
    .map((card) => ({
      ...card,
      shortDefinition: shortDefinition(card.definition),
    }));

export const MatchGame: React.FC<MatchGameProps> = ({ cards, onRoundComplete }) => {
  const [round, setRound] = useState<RoundCard[]>(() => buildRound(cards));
  const [matched, setMatched] = useState<string[]>([]);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedDefinition, setSelectedDefinition] = useState<string | null>(null);
  const [wrong, setWrong] = useState<{ word: string; def: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);

  const mistakesByWord = useRef<Record<string, number>>({});
  const reported = useRef(false);
  const wrongTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const playable = round.length >= MIN_CARDS;

  const wordColumn = useMemo(() => shuffle(round), [round]);
  const definitionColumn = useMemo(() => shuffle(round), [round]);

  useEffect(() => {
    if (!playable || finished) return;

    const tick = () => setElapsed(Date.now() - startedAt);
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [playable, finished, startedAt]);

  useEffect(
    () => () => {
      if (wrongTimer.current) clearTimeout(wrongTimer.current);
    },
    []
  );

  const finishRound = () => {
    if (reported.current) return;
    reported.current = true;
    setElapsed(Date.now() - startedAt);
    setFinished(true);
    onRoundComplete(
      round.map((card) => ({
        term: card.term,
        correct: (mistakesByWord.current[card.term] || 0) === 0,
      }))
    );
  };

  const evaluatePair = (wordTerm: string, definitionTerm: string) => {
    if (wordTerm === definitionTerm) {
      const nextMatched = [...matched, wordTerm];
      setMatched(nextMatched);
      setSelectedWord(null);
      setSelectedDefinition(null);
      if (nextMatched.length === round.length) finishRound();
      return;
    }

    mistakesByWord.current[wordTerm] = (mistakesByWord.current[wordTerm] || 0) + 1;
    setMistakes((count) => count + 1);
    setWrong({ word: wordTerm, def: definitionTerm });
    setSelectedWord(null);
    setSelectedDefinition(null);

    if (wrongTimer.current) clearTimeout(wrongTimer.current);
    wrongTimer.current = setTimeout(() => {
      setWrong(null);
      wrongTimer.current = null;
    }, WRONG_FLASH_MS);
  };

  const chooseWord = (term: string) => {
    if (finished || wrong || matched.includes(term)) return;
    if (selectedDefinition) {
      evaluatePair(term, selectedDefinition);
      return;
    }
    setSelectedWord((current) => (current === term ? null : term));
  };

  const chooseDefinition = (term: string) => {
    if (finished || wrong || matched.includes(term)) return;
    if (selectedWord) {
      evaluatePair(selectedWord, term);
      return;
    }
    setSelectedDefinition((current) => (current === term ? null : term));
  };

  const playAgain = () => {
    if (wrongTimer.current) {
      clearTimeout(wrongTimer.current);
      wrongTimer.current = null;
    }
    setRound(buildRound(cards));
    setMatched([]);
    setSelectedWord(null);
    setSelectedDefinition(null);
    setWrong(null);
    setMistakes(0);
    mistakesByWord.current = {};
    reported.current = false;
    setFinished(false);
    setStartedAt(Date.now());
    setElapsed(0);
  };

  const itemClass = (term: string, variant: 'word' | 'definition') => {
    if (matched.includes(term)) {
      return 'border-[var(--ui-success)] bg-[var(--ui-success-tint)] text-[var(--ui-success)]';
    }
    const isWrong = wrong?.word === term || wrong?.def === term;
    if (isWrong) {
      return 'border-[var(--ui-danger)] bg-[var(--ui-danger-tint)] text-[var(--ui-danger)] animate-shake';
    }
    const selected =
      variant === 'word' ? selectedWord === term : selectedDefinition === term;
    if (selected) {
      return 'border-[var(--ui-accent)] bg-[var(--ui-tint)] text-[var(--ui-accent)]';
    }
    return 'border-[var(--ui-line)] bg-[var(--ui-surface)] text-[var(--ui-heading)] hover:border-[var(--ui-accent)] hover:bg-[var(--ui-subtle)]';
  };

  return (
    <div className="rounded-2xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-black text-[var(--ui-heading)]">Ghép từ</h3>
          <p className="mt-1 text-sm text-[var(--ui-muted)]">
            Chọn một từ, sau đó chọn nghĩa tương ứng.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold sm:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ui-subtle)] px-3 py-1.5 tabular-nums text-[var(--ui-heading)]">
            <Clock className="h-4 w-4 text-[var(--ui-muted)]" />
            {formatTime(elapsed)}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ui-caution-tint)] px-3 py-1.5 tabular-nums text-[var(--ui-caution)]">
            <X className="h-4 w-4" />
            {mistakes} lỗi sai
          </span>
        </div>
      </div>

      {!playable ? (
        <div className="mt-7 rounded-2xl border border-dashed border-[var(--ui-line)] bg-[var(--ui-subtle)] px-5 py-12 text-center">
          <Puzzle className="mx-auto h-9 w-9 text-[var(--ui-muted)]" />
          <h4 className="mt-3 font-display text-xl font-black text-[var(--ui-heading)]">
            Hãy thêm từ để chơi ghép từ
          </h4>
          <p className="mt-1 text-sm text-[var(--ui-muted)]">
            Trò chơi cần ít nhất {MIN_CARDS} từ trong bộ này.
          </p>
        </div>
      ) : finished ? (
        <div className="mt-7 animate-pop-in rounded-2xl border border-[var(--ui-caution)] bg-[var(--ui-caution-tint)] px-5 py-9 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--ui-surface)] text-[var(--ui-success)] shadow-sm">
            <Check className="h-7 w-7" />
          </div>
          <p className="mt-4 font-display text-2xl font-black text-[var(--ui-heading)]">
            Hoàn thành trong {formatTime(elapsed)} · {mistakes} lỗi sai
          </p>
          <button
            type="button"
            onClick={playAgain}
            className="btn-3d mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-[var(--ui-caution)] border-b-[var(--ui-caution)] bg-[var(--ui-caution)] px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Chơi lại
          </button>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ui-muted)]">
              Từ
            </p>
            <div className="mt-2 space-y-2">
              {wordColumn.map((card) => {
                const isMatched = matched.includes(card.term);
                return (
                  <button
                    key={`word-${card.term}`}
                    type="button"
                    disabled={isMatched}
                    onClick={() => chooseWord(card.term)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-[15px] font-bold transition-colors cursor-pointer disabled:cursor-default ${itemClass(
                      card.term,
                      'word'
                    )}`}
                  >
                    <span>{card.term}</span>
                    {isMatched && <Check className="h-4 w-4 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ui-muted)]">
              Nghĩa
            </p>
            <div className="mt-2 space-y-2">
              {definitionColumn.map((card) => {
                const isMatched = matched.includes(card.term);
                return (
                  <button
                    key={`definition-${card.term}`}
                    type="button"
                    disabled={isMatched}
                    onClick={() => chooseDefinition(card.term)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium leading-snug transition-colors cursor-pointer disabled:cursor-default ${itemClass(
                      card.term,
                      'definition'
                    )}`}
                  >
                    <span>{card.shortDefinition}</span>
                    {isMatched && <Check className="h-4 w-4 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
