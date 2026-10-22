'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Search,
  Volume2,
  ExternalLink,
  X,
  Sparkles,
  Columns,
  Layers,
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
  const [activeTab, setActiveTab] = useState<'both' | 'oxford' | 'cambridge'>('both');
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500/20 to-indigo-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-100">Academic Lexicon</h2>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  Oxford & Cambridge Only
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Official English definitions, CEFR levels & authentic examples (No translation)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {result && (
              <button
                onClick={copyDefinition}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors"
                title="Copy definitions to clipboard"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar & Academic Quick Chips */}
        <div className="p-6 border-b border-slate-800 bg-slate-900/50 space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLookup();
            }}
            className="relative flex items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search any word or phrase (e.g. mitigate, ubiquitous, deteriorate)..."
                className="w-full pl-11 pr-10 py-3 bg-slate-800/90 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 text-sm transition-all shadow-inner"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={loading || !searchTerm.trim()}
              className="px-5 py-3 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-medium text-sm rounded-xl transition-colors flex items-center gap-2 shadow-lg shadow-sky-600/20"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Looking up...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Look up</span>
                </>
              )}
            </button>
          </form>

          {/* Academic Word List Quick Chips */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-500 flex items-center gap-1 mr-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              IELTS High-Band:
            </span>
            {QUICK_ACADEMIC_WORDS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => {
                  setSearchTerm(w);
                  handleLookup(w);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  searchTerm.toLowerCase() === w
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60'
                }`}
              >
                {w}
              </button>
            ))}
          </div>

          {/* Recent History */}
          {history.length > 0 && !result && (
            <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
              <History className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500">Recent:</span>
              <div className="flex flex-wrap gap-1.5">
                {history.slice(0, 6).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setSearchTerm(item);
                      handleLookup(item);
                    }}
                    className="hover:text-sky-400 underline underline-offset-2"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Body / Results */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading && (
            <div className="flex flex-col items-center justify-center py-16 space-y-4 text-center">
              <div className="relative">
                <div className="w-12 h-12 rounded-full border-2 border-sky-500/20 border-t-sky-500 animate-spin" />
                <BookOpen className="w-5 h-5 text-sky-400 absolute inset-0 m-auto" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-200">
                  Consulting Oxford & Cambridge Dictionaries...
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Extracting verbatim definitions, phonetics, and CEFR indicators strictly in English
                </p>
              </div>
            </div>
          )}

          {error && !loading && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-start gap-3 text-rose-300">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
              <div className="text-sm">
                <p className="font-semibold text-rose-200">Lookup Error</p>
                <p className="mt-0.5 text-rose-300/90">{error}</p>
              </div>
            </div>
          )}

          {!result && !loading && !error && (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center mx-auto text-slate-400">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-base font-semibold text-slate-200">Look Up Official Academic Definitions</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Type any English word above or select high-yield academic vocabulary. Definitions and authentic examples
                are sourced exclusively from Oxford Advanced Learner’s and Cambridge Dictionaries with zero translation.
              </p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Word Header Card */}
              <div className="p-5 bg-slate-800/50 rounded-xl border border-slate-700/80 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-extrabold text-white tracking-tight">{result.word}</h1>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-700 text-sky-300 border border-slate-600 italic">
                      {result.part_of_speech}
                    </span>
                    {result.academic_word_list && (
                      <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                        <GraduationCap className="w-3.5 h-3.5" />
                        AWL (Academic Word List)
                      </span>
                    )}
                  </div>

                  {/* Phonetics & Audio Pronunciation */}
                  <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                    {result.phonetic_uk && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-400">UK:</span>
                        <span className="font-mono text-slate-200 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
                          {result.phonetic_uk}
                        </span>
                        <button
                          type="button"
                          onClick={() => playPronunciation('uk')}
                          className="p-1 rounded-md text-sky-400 hover:text-sky-300 hover:bg-slate-700 transition-colors"
                          title="Listen UK pronunciation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {result.phonetic_us && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-400">US:</span>
                        <span className="font-mono text-slate-200 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
                          {result.phonetic_us}
                        </span>
                        <button
                          type="button"
                          onClick={() => playPronunciation('us')}
                          className="p-1 rounded-md text-sky-400 hover:text-sky-300 hover:bg-slate-700 transition-colors"
                          title="Listen US pronunciation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* View switcher: Both (Side by Side) / Oxford / Cambridge */}
                <div className="flex items-center bg-slate-900/90 rounded-lg p-1 border border-slate-700 text-xs font-medium">
                  <button
                    onClick={() => setActiveTab('both')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                      activeTab === 'both' ? 'bg-sky-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Columns className="w-3.5 h-3.5" />
                    <span>Side-by-Side</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('oxford')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                      activeTab === 'oxford' ? 'bg-sky-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Oxford</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('cambridge')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                      activeTab === 'cambridge' ? 'bg-sky-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Cambridge</span>
                  </button>
                </div>
              </div>

              {/* Dictionary Entries Layout */}
              <div
                className={`grid gap-6 ${
                  activeTab === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {/* Oxford Card */}
                {(activeTab === 'both' || activeTab === 'oxford') && (
                  <div className="bg-slate-850 rounded-xl border border-blue-900/40 bg-slate-900/60 overflow-hidden flex flex-col">
                    {/* Header */}
                    <div className="px-5 py-3.5 bg-gradient-to-r from-blue-950/70 to-slate-900 border-b border-blue-900/40 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold text-xs">
                          OX
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-blue-200">Oxford Advanced Learner's</h3>
                          <span className="text-[10px] text-blue-400/80 font-mono">OALD Official</span>
                        </div>
                      </div>
                      {result.oxford.official_url && (
                        <a
                          href={result.oxford.official_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-medium text-blue-400 hover:text-blue-300 underline underline-offset-2"
                        >
                          <span>Live Oxford</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    {/* Senses Content */}
                    <div className="p-5 space-y-5 flex-1 overflow-y-auto">
                      {result.oxford.definitions.length === 0 ? (
                        <p className="text-xs text-slate-400 italic">No definitions listed for this term.</p>
                      ) : (
                        result.oxford.definitions.map((item, idx) => (
                          <div key={idx} className="space-y-2 border-b border-slate-800/60 pb-4 last:border-0 last:pb-0">
                            <div className="flex items-start gap-2">
                              <span className="text-xs font-bold text-blue-400 bg-blue-950/80 px-2 py-0.5 rounded border border-blue-900/60 shrink-0">
                                #{item.sense_number || idx + 1}
                              </span>
                              {item.cefr && (
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 shrink-0">
                                  {item.cefr}
                                </span>
                              )}
                              {item.grammar_code && (
                                <span className="text-[11px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded shrink-0">
                                  {item.grammar_code}
                                </span>
                              )}
                            </div>

                            <p className="text-sm text-slate-100 font-medium leading-relaxed">
                              {item.definition}
                            </p>

                            {/* Examples */}
                            {item.examples && item.examples.length > 0 && (
                              <div className="pl-3 border-l-2 border-blue-500/40 space-y-1.5 pt-1">
                                {item.examples.map((ex, exIdx) => (
                                  <p key={exIdx} className="text-xs text-slate-300 italic">
                                    • {ex}
                                  </p>
                                ))}
                              </div>
                            )}

                            {/* Collocations */}
                            {item.collocations && item.collocations.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1 pt-1 text-[11px]">
                                <span className="text-slate-400 font-semibold">Collocations:</span>
                                {item.collocations.map((col, cIdx) => (
                                  <span
                                    key={cIdx}
                                    className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 font-medium"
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

                {/* Cambridge Card */}
                {(activeTab === 'both' || activeTab === 'cambridge') && (
                  <div className="bg-slate-850 rounded-xl border border-rose-900/40 bg-slate-900/60 overflow-hidden flex flex-col">
                    {/* Header */}
                    <div className="px-5 py-3.5 bg-gradient-to-r from-rose-950/70 to-slate-900 border-b border-rose-900/40 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-rose-600/20 border border-rose-500/40 flex items-center justify-center text-rose-400 font-bold text-xs">
                          CA
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-rose-200">Cambridge Advanced Learner's</h3>
                          <span className="text-[10px] text-rose-400/80 font-mono">CALD Official</span>
                        </div>
                      </div>
                      {result.cambridge.official_url && (
                        <a
                          href={result.cambridge.official_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-medium text-rose-400 hover:text-rose-300 underline underline-offset-2"
                        >
                          <span>Live Cambridge</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    {/* Senses Content */}
                    <div className="p-5 space-y-5 flex-1 overflow-y-auto">
                      {result.cambridge.definitions.length === 0 ? (
                        <p className="text-xs text-slate-400 italic">No definitions listed for this term.</p>
                      ) : (
                        result.cambridge.definitions.map((item, idx) => (
                          <div key={idx} className="space-y-2 border-b border-slate-800/60 pb-4 last:border-0 last:pb-0">
                            <div className="flex items-start gap-2">
                              <span className="text-xs font-bold text-rose-400 bg-rose-950/80 px-2 py-0.5 rounded border border-rose-900/60 shrink-0">
                                #{item.sense_number || idx + 1}
                              </span>
                              {item.cefr && (
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 shrink-0">
                                  {item.cefr}
                                </span>
                              )}
                              {item.grammar_code && (
                                <span className="text-[11px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded shrink-0">
                                  {item.grammar_code}
                                </span>
                              )}
                            </div>

                            <p className="text-sm text-slate-100 font-medium leading-relaxed">
                              {item.definition}
                            </p>

                            {/* Examples */}
                            {item.examples && item.examples.length > 0 && (
                              <div className="pl-3 border-l-2 border-rose-500/40 space-y-1.5 pt-1">
                                {item.examples.map((ex, exIdx) => (
                                  <p key={exIdx} className="text-xs text-slate-300 italic">
                                    • {ex}
                                  </p>
                                ))}
                              </div>
                            )}

                            {/* Collocations */}
                            {item.collocations && item.collocations.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1 pt-1 text-[11px]">
                                <span className="text-slate-400 font-semibold">Collocations:</span>
                                {item.collocations.map((col, cIdx) => (
                                  <span
                                    key={cIdx}
                                    className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 font-medium"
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
                <div className="p-4 bg-slate-850 rounded-xl border border-slate-700/60 flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-400">Academic Synonyms:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {result.synonyms.map((syn, sIdx) => (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => {
                          setSearchTerm(syn);
                          handleLookup(syn);
                        }}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 hover:text-sky-300 transition-colors"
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
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>Sources:</span>
            <span className="text-slate-300 font-medium">Oxford Advanced Learner's</span>
            <span>•</span>
            <span className="text-slate-300 font-medium">Cambridge Advanced Learner's</span>
          </div>
          <p className="text-slate-500">Press Esc to close • No translation applied</p>
        </div>
      </div>
    </div>
  );
};
