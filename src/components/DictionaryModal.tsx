'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Search,
  Volume2,
  ExternalLink,
  X,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="w-full max-w-4xl bg-white border border-slate-200 rounded-xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header - Institutional British Navy */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0c2340] text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-sky-300">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white tracking-tight">Academic Lexicon</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/15 text-sky-200 border border-white/20">
                  Oxford & Cambridge Only
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Official English definitions, CEFR proficiency levels & authentic examples
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {result && (
              <button
                onClick={copyDefinition}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors"
                title="Copy definitions"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-md transition-colors"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar & Academic Quick Chips */}
        <div className="p-5 border-b border-slate-200 bg-slate-50 space-y-3">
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
                className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600 text-sm transition-all"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={loading || !searchTerm.trim()}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-semibold text-sm rounded-lg transition-colors flex items-center gap-2 shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Define</span>
                </>
              )}
            </button>
          </form>

          {/* Academic Word List Quick Chips */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-500 font-medium mr-1">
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
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  searchTerm.toLowerCase() === w
                    ? 'bg-sky-100 text-sky-800 border border-sky-300'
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
              <span>Recent:</span>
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
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading && (
            <div className="flex flex-col items-center justify-center py-14 space-y-3 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-sky-700" />
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Consulting Oxford & Cambridge Lexicons...
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Extracting verbatim definitions, phonetics, and CEFR indicators strictly in English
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
            <div className="text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto text-slate-600">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Look Up Official Academic Definitions</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Type any English word above or select high-yield academic vocabulary. Definitions and authentic examples
                are sourced exclusively from Oxford Advanced Learner’s and Cambridge Dictionaries with zero translation.
              </p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Word Header Card */}
              <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">{result.word}</h1>
                    <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-white text-slate-700 border border-slate-200 italic font-serif">
                      {result.part_of_speech}
                    </span>
                    {result.academic_word_list && (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                        <GraduationCap className="w-3.5 h-3.5" />
                        AWL (Academic Word List)
                      </span>
                    )}
                  </div>

                  {/* Phonetics & Audio Pronunciation */}
                  <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                    {result.phonetic_uk && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-500">UK:</span>
                        <span className="font-mono text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200">
                          {result.phonetic_uk}
                        </span>
                        <button
                          type="button"
                          onClick={() => playPronunciation('uk')}
                          className="p-1 rounded text-sky-700 hover:bg-slate-200 transition-colors"
                          title="Listen to UK pronunciation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {result.phonetic_us && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-500">US:</span>
                        <span className="font-mono text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200">
                          {result.phonetic_us}
                        </span>
                        <button
                          type="button"
                          onClick={() => playPronunciation('us')}
                          className="p-1 rounded text-sky-700 hover:bg-slate-200 transition-colors"
                          title="Listen to US pronunciation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* View switcher */}
                <div className="flex items-center bg-white rounded-lg p-1 border border-slate-200 text-xs font-semibold shadow-sm">
                  <button
                    onClick={() => setActiveTab('both')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all ${
                      activeTab === 'both' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Columns className="w-3.5 h-3.5" />
                    <span>Side-by-Side</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('oxford')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all ${
                      activeTab === 'oxford' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Oxford</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('cambridge')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all ${
                      activeTab === 'cambridge' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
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
                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-sm">
                    {/* Header */}
                    <div className="px-5 py-3.5 bg-blue-50/60 border-b border-blue-100 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded bg-blue-700 text-white font-black text-xs flex items-center justify-center">
                          OX
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Oxford Advanced Learner's</h3>
                          <span className="text-[10px] text-blue-700 font-mono font-medium">OALD Official</span>
                        </div>
                      </div>
                      {result.oxford.official_url && (
                        <a
                          href={result.oxford.official_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:text-blue-900 underline underline-offset-2"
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
                          <div key={idx} className="space-y-2 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                            <div className="flex items-start gap-2">
                              <span className="text-xs font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 shrink-0">
                                #{item.sense_number || idx + 1}
                              </span>
                              {item.cefr && (
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                                  {item.cefr}
                                </span>
                              )}
                              {item.grammar_code && (
                                <span className="text-[11px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded shrink-0">
                                  {item.grammar_code}
                                </span>
                              )}
                            </div>

                            <p className="text-sm text-slate-900 font-serif leading-relaxed">
                              {item.definition}
                            </p>

                            {/* Examples */}
                            {item.examples && item.examples.length > 0 && (
                              <div className="pl-3 border-l-2 border-blue-400 space-y-1.5 pt-1">
                                {item.examples.map((ex, exIdx) => (
                                  <p key={exIdx} className="text-xs text-slate-700 italic font-serif">
                                    • {ex}
                                  </p>
                                ))}
                              </div>
                            )}

                            {/* Collocations */}
                            {item.collocations && item.collocations.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1 pt-1 text-[11px]">
                                <span className="text-slate-500 font-semibold">Collocations:</span>
                                {item.collocations.map((col, cIdx) => (
                                  <span
                                    key={cIdx}
                                    className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-medium"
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
                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-sm">
                    {/* Header */}
                    <div className="px-5 py-3.5 bg-rose-50/60 border-b border-rose-100 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded bg-rose-700 text-white font-black text-xs flex items-center justify-center">
                          CA
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Cambridge Advanced Learner's</h3>
                          <span className="text-[10px] text-rose-700 font-mono font-medium">CALD Official</span>
                        </div>
                      </div>
                      {result.cambridge.official_url && (
                        <a
                          href={result.cambridge.official_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-semibold text-rose-700 hover:text-rose-900 underline underline-offset-2"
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
                          <div key={idx} className="space-y-2 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                            <div className="flex items-start gap-2">
                              <span className="text-xs font-bold text-rose-800 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 shrink-0">
                                #{item.sense_number || idx + 1}
                              </span>
                              {item.cefr && (
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                                  {item.cefr}
                                </span>
                              )}
                              {item.grammar_code && (
                                <span className="text-[11px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded shrink-0">
                                  {item.grammar_code}
                                </span>
                              )}
                            </div>

                            <p className="text-sm text-slate-900 font-serif leading-relaxed">
                              {item.definition}
                            </p>

                            {/* Examples */}
                            {item.examples && item.examples.length > 0 && (
                              <div className="pl-3 border-l-2 border-rose-400 space-y-1.5 pt-1">
                                {item.examples.map((ex, exIdx) => (
                                  <p key={exIdx} className="text-xs text-slate-700 italic font-serif">
                                    • {ex}
                                  </p>
                                ))}
                              </div>
                            )}

                            {/* Collocations */}
                            {item.collocations && item.collocations.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1 pt-1 text-[11px]">
                                <span className="text-slate-500 font-semibold">Collocations:</span>
                                {item.collocations.map((col, cIdx) => (
                                  <span
                                    key={cIdx}
                                    className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-medium"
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
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600">Academic Synonyms:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {result.synonyms.map((syn, sIdx) => (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => {
                          setSearchTerm(syn);
                          handleLookup(syn);
                        }}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 transition-colors"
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
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>Primary Sources:</span>
            <span className="text-slate-700 font-semibold">Oxford Advanced Learner's (OALD)</span>
            <span>•</span>
            <span className="text-slate-700 font-semibold">Cambridge Advanced Learner's (CALD)</span>
          </div>
          <p className="text-slate-400">Press Esc to close • English definitions only</p>
        </div>
      </div>
    </div>
  );
};
