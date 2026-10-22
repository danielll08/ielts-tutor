'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Search,
  Volume2,
  ExternalLink,
  X,
  Copy,
  Check,
  History,
  GraduationCap,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { DictionaryLookupResult } from '@/types/dictionary';

interface DictionaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialWord?: string;
  customApiKey?: string;
}

const QUICK_ACADEMIC_WORDS = [
  'mitigate',
  'ubiquitous',
  'deteriorate',
  'counterpart',
  'phenomenon',
  'unprecedented',
  'disseminate',
  'plausible'
];

export const DictionaryModal: React.FC<DictionaryModalProps> = ({
  isOpen,
  onClose,
  initialWord = '',
  customApiKey = '',
}) => {
  const [searchTerm, setSearchTerm] = useState(initialWord);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DictionaryLookupResult | null>(null);
  // Default to Oxford tab so the layout is spacious, full-width, and easy to read
  const [activeTab, setActiveTab] = useState<'oxford' | 'cambridge' | 'stacked'>('oxford');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ielts_dict_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Update searchTerm when initialWord changes and auto-lookup
  useEffect(() => {
    if (isOpen) {
      if (initialWord && initialWord.trim()) {
        const clean = initialWord.trim().replace(/[^a-zA-Z\s-]/g, '');
        setSearchTerm(clean);
        handleLookup(clean);
      } else {
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    }
  }, [isOpen, initialWord]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const saveToHistory = (word: string) => {
    const clean = word.toLowerCase().trim();
    setHistory((prev) => {
      const next = [clean, ...prev.filter((w) => w !== clean)].slice(0, 10);
      try {
        localStorage.setItem('ielts_dict_history', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleLookup = async (wordToSearch?: string) => {
    const query = (wordToSearch || searchTerm || '').trim();
    if (!query) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/dictionary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          word: query,
          customApiKey: customApiKey || undefined,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Failed to fetch definition (HTTP ${res.status})`);
      }

      const data: DictionaryLookupResult = await res.json();
      setResult(data);
      saveToHistory(query);
    } catch (err: any) {
      setError(err?.message || 'Unable to retrieve definitions at this time.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const playPronunciation = (accent: 'uk' | 'us') => {
    if (!result?.word) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(result.word);
    utterance.rate = 0.9;
    utterance.lang = accent === 'uk' ? 'en-GB' : 'en-US';

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find((v) =>
      accent === 'uk' ? v.lang.includes('GB') || v.name.includes('UK') : v.lang.includes('US') || v.name.includes('US')
    );
    if (preferredVoice) utterance.voice = preferredVoice;

    window.speechSynthesis.speak(utterance);
  };

  const copyDefinition = () => {
    if (!result) return;
    const oxfordDefs = result.oxford.definitions.map((d, i) => `${i + 1}. ${d.definition}`).join('\n');
    const cambridgeDefs = result.cambridge.definitions.map((d, i) => `${i + 1}. ${d.definition}`).join('\n');
    const text = `Word: ${result.word} (${result.part_of_speech})
UK: ${result.phonetic_uk || ''} | US: ${result.phonetic_us || ''}

[Oxford Advanced Learner's Dictionary]:
${oxfordDefs}

[Cambridge Advanced Learner's Dictionary]:
${cambridgeDefs}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-4xl bg-white border border-slate-200/90 rounded-2xl shadow-[0_25px_50px_-12px_rgba(15,23,42,0.25)] flex flex-col max-h-[92vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header - Institutional British Navy */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0c2340] text-white border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-sky-300 ring-1 ring-white/10">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight">Academic Lexicon</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/15 text-sky-200 border border-white/20">
                  Oxford & Cambridge Only
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium">
                Full-width definitions, CEFR proficiency levels & authentic usage examples
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {result && (
              <button
                onClick={copyDefinition}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
                title="Copy definitions"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar & Academic Quick Chips */}
        <div className="p-5 border-b border-slate-200 bg-slate-50 space-y-3.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLookup();
            }}
            className="relative flex items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search any word or phrase (e.g. mitigate, ubiquitous, deteriorate)..."
                className="w-full pl-10 pr-10 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600 text-sm sm:text-base transition-all shadow-sm"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={loading || !searchTerm.trim()}
              className="px-6 py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-colors flex items-center gap-2 shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </>
              )}
            </button>
          </form>

          {/* Academic Word List Quick Chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 font-semibold mr-1">
              Academic Vocabulary:
            </span>
            {QUICK_ACADEMIC_WORDS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => {
                  setSearchTerm(w);
                  handleLookup(w);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  searchTerm.toLowerCase() === w
                    ? 'bg-sky-100 text-sky-800 border border-sky-300 shadow-sm'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {w}
              </button>
            ))}
          </div>

          {/* Recent History */}
          {history.length > 0 && !result && (
            <div className="flex items-center gap-2 pt-1 text-xs text-slate-500">
              <History className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-medium">Recent:</span>
              <div className="flex flex-wrap gap-2">
                {history.slice(0, 6).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setSearchTerm(item);
                      handleLookup(item);
                    }}
                    className="text-slate-600 hover:text-slate-900 underline underline-offset-2"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Body / Results */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {loading && (
            <div className="flex flex-col items-center justify-center py-16 space-y-3 text-center">
              <Loader2 className="w-9 h-9 animate-spin text-sky-700" />
              <div>
                <p className="text-base font-bold text-slate-800">
                  Retrieving authoritative definitions...
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Consulting Oxford Advanced Learner's and Cambridge Dictionaries
                </p>
              </div>
            </div>
          )}

          {error && !loading && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-rose-800 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
              <div>
                <p className="font-bold">Lookup Error</p>
                <p className="mt-0.5 text-rose-700">{error}</p>
              </div>
            </div>
          )}

          {!result && !loading && !error && (
            <div className="text-center py-14 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto text-slate-600">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Look Up Official Academic Definitions</h3>
              <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                Type any English word above or select high-yield academic vocabulary. Full definitions, CEFR indicators, and authentic examples are presented in a roomy full-width layout with zero translation.
              </p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Word Header Card - Spacious & Clear */}
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                      {result.word}
                    </h1>
                    <span className="px-3 py-1 rounded-md text-xs sm:text-sm font-bold bg-white text-slate-800 border border-slate-200 font-serif italic">
                      {result.part_of_speech}
                    </span>
                    {result.academic_word_list && (
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300">
                        <GraduationCap className="w-4 h-4 text-amber-700" />
                        AWL (Academic Word List)
                      </span>
                    )}
                  </div>

                  {/* Phonetics & Audio Pronunciation */}
                  <div className="flex flex-wrap items-center gap-6 pt-1 text-sm sm:text-base">
                    {result.phonetic_uk && (
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">UK:</span>
                        <span className="font-mono text-slate-900 font-semibold bg-white px-2.5 py-0.5 rounded border border-slate-200">
                          {result.phonetic_uk}
                        </span>
                        <button
                          type="button"
                          onClick={() => playPronunciation('uk')}
                          className="p-1.5 rounded-lg text-sky-800 hover:bg-slate-200 transition-colors"
                          title="Listen to British UK pronunciation"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>
                    )}

                    {result.phonetic_us && (
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-500 text-xs uppercase tracking-wide">US:</span>
                        <span className="font-mono text-slate-900 font-semibold bg-white px-2.5 py-0.5 rounded border border-slate-200">
                          {result.phonetic_us}
                        </span>
                        <button
                          type="button"
                          onClick={() => playPronunciation('us')}
                          className="p-1.5 rounded-lg text-sky-800 hover:bg-slate-200 transition-colors"
                          title="Listen to American US pronunciation"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Full-Width Source Tabs Switcher */}
                <div className="flex items-center bg-white rounded-xl p-1.5 border border-slate-200 text-xs sm:text-sm font-bold shadow-sm self-start md:self-auto">
                  <button
                    onClick={() => setActiveTab('oxford')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      activeTab === 'oxford'
                        ? 'bg-blue-800 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>Oxford (OALD)</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('cambridge')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      activeTab === 'cambridge'
                        ? 'bg-rose-800 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>Cambridge (CALD)</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('stacked')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      activeTab === 'stacked'
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>View Both</span>
                  </button>
                </div>
              </div>

              {/* Full-Width Dictionary Entry Display */}
              <div className="space-y-6">
                {/* 1. Oxford Section (Full Width) */}
                {(activeTab === 'oxford' || activeTab === 'stacked') && (
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    {/* Source Header */}
                    <div className="px-6 py-4 bg-blue-50/70 border-b border-blue-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-800 text-white font-black text-xs flex items-center justify-center">
                          OX
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-slate-900">Oxford Advanced Learner's Dictionary</h3>
                          <span className="text-xs text-blue-800 font-mono font-semibold">OALD • Standard British & Global Reference</span>
                        </div>
                      </div>
                      {result.oxford.official_url && (
                        <a
                          href={result.oxford.official_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-bold text-blue-800 hover:text-blue-950 underline underline-offset-2"
                        >
                          <span>Open on Oxford ↗</span>
                        </a>
                      )}
                    </div>

                    {/* Full-Width Senses */}
                    <div className="p-6 sm:p-7 space-y-6">
                      {result.oxford.definitions.length === 0 ? (
                        <p className="text-sm text-slate-500 italic">No definitions listed for this term.</p>
                      ) : (
                        result.oxford.definitions.map((item, idx) => (
                          <div key={idx} className="space-y-3 border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                            {/* Badges */}
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <span className="text-xs font-extrabold text-blue-900 bg-blue-100/80 px-2.5 py-1 rounded-md border border-blue-200">
                                Sense #{item.sense_number || idx + 1}
                              </span>
                              {item.cefr && (
                                <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-300">
                                  CEFR {item.cefr}
                                </span>
                              )}
                              {item.grammar_code && (
                                <span className="text-xs font-mono font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                                  {item.grammar_code}
                                </span>
                              )}
                            </div>

                            {/* Prominent Large Definition Text */}
                            <p className="text-base sm:text-lg text-slate-900 font-serif leading-relaxed font-normal">
                              {item.definition}
                            </p>

                            {/* Prominent Example Sentences */}
                            {item.examples && item.examples.length > 0 && (
                              <div className="pl-4 border-l-4 border-blue-300 space-y-2 py-1">
                                {item.examples.map((ex, exIdx) => (
                                  <p key={exIdx} className="text-sm sm:text-base text-slate-700 italic font-serif leading-relaxed">
                                    “{ex}”
                                  </p>
                                ))}
                              </div>
                            )}

                            {/* Collocations */}
                            {item.collocations && item.collocations.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1.5 pt-2 text-xs sm:text-sm">
                                <span className="text-slate-500 font-bold">Collocations:</span>
                                {item.collocations.map((col, cIdx) => (
                                  <span
                                    key={cIdx}
                                    className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200 font-semibold"
                                  >
                                    {col}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* 2. Cambridge Section (Full Width) */}
                {(activeTab === 'cambridge' || activeTab === 'stacked') && (
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    {/* Source Header */}
                    <div className="px-6 py-4 bg-rose-50/70 border-b border-rose-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-rose-800 text-white font-black text-xs flex items-center justify-center">
                          CA
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-slate-900">Cambridge Advanced Learner's Dictionary</h3>
                          <span className="text-xs text-rose-800 font-mono font-semibold">CALD • Cambridge University Press</span>
                        </div>
                      </div>
                      {result.cambridge.official_url && (
                        <a
                          href={result.cambridge.official_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-bold text-rose-800 hover:text-rose-950 underline underline-offset-2"
                        >
                          <span>Open on Cambridge ↗</span>
                        </a>
                      )}
                    </div>

                    {/* Full-Width Senses */}
                    <div className="p-6 sm:p-7 space-y-6">
                      {result.cambridge.definitions.length === 0 ? (
                        <p className="text-sm text-slate-500 italic">No definitions listed for this term.</p>
                      ) : (
                        result.cambridge.definitions.map((item, idx) => (
                          <div key={idx} className="space-y-3 border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                            {/* Badges */}
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <span className="text-xs font-extrabold text-rose-900 bg-rose-100/80 px-2.5 py-1 rounded-md border border-rose-200">
                                Sense #{item.sense_number || idx + 1}
                              </span>
                              {item.cefr && (
                                <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-300">
                                  CEFR {item.cefr}
                                </span>
                              )}
                              {item.grammar_code && (
                                <span className="text-xs font-mono font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                                  {item.grammar_code}
                                </span>
                              )}
                            </div>

                            {/* Prominent Large Definition Text */}
                            <p className="text-base sm:text-lg text-slate-900 font-serif leading-relaxed font-normal">
                              {item.definition}
                            </p>

                            {/* Prominent Example Sentences */}
                            {item.examples && item.examples.length > 0 && (
                              <div className="pl-4 border-l-4 border-rose-300 space-y-2 py-1">
                                {item.examples.map((ex, exIdx) => (
                                  <p key={exIdx} className="text-sm sm:text-base text-slate-700 italic font-serif leading-relaxed">
                                    “{ex}”
                                  </p>
                                ))}
                              </div>
                            )}

                            {/* Collocations */}
                            {item.collocations && item.collocations.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1.5 pt-2 text-xs sm:text-sm">
                                <span className="text-slate-500 font-bold">Collocations:</span>
                                {item.collocations.map((col, cIdx) => (
                                  <span
                                    key={cIdx}
                                    className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200 font-semibold"
                                  >
                                    {col}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Synonyms if available */}
              {result.synonyms && result.synonyms.length > 0 && (
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-3 flex-wrap">
                  <span className="text-sm font-bold text-slate-700">Academic Synonyms:</span>
                  <div className="flex flex-wrap gap-2">
                    {result.synonyms.map((syn, sIdx) => (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => {
                          setSearchTerm(syn);
                          handleLookup(syn);
                        }}
                        className="px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-sm transition-colors"
                      >
                        {syn}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span>Primary Lexicons:</span>
            <span className="text-slate-900 font-bold">Oxford Advanced Learner's (OALD)</span>
            <span>•</span>
            <span className="text-slate-900 font-bold">Cambridge Advanced Learner's (CALD)</span>
          </div>
          <p className="text-slate-400">Press Esc to close • English definitions only</p>
        </div>
      </div>
    </div>
  );
};
