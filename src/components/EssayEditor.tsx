'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, CheckCircle2, Clock, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { IELTSTopic } from '@/types/ielts';

interface EssayEditorProps {
  topic: IELTSTopic;
  essay: string;
  onChangeEssay: (text: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  hasApiKey: boolean;
  onOpenSettings: () => void;
}

export const EssayEditor: React.FC<EssayEditorProps> = ({
  topic,
  essay,
  onChangeEssay,
  onSubmit,
  isLoading,
  hasApiKey,
  onOpenSettings,
}) => {
  // Timer state
  const initialSeconds = (topic.time_limit_minutes || 40) * 60;
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync timer when topic changes
  useEffect(() => {
    setTimeLeft((topic.time_limit_minutes || 40) * 60);
    setIsTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [topic]);

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimeLeft((topic.time_limit_minutes || 40) * 60);
  };

  // Stats calculation
  const words = essay.trim() ? essay.trim().split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const targetWords = topic.min_words || 250;
  const progressPercent = Math.min(100, Math.round((wordCount / targetWords) * 100));

  const paragraphs = essay.trim() ? essay.trim().split(/\n\s*\n/).filter(Boolean) : [];
  const paragraphCount = paragraphs.length;

  const isUnderlength = wordCount < targetWords;

  // Loading steps simulation
  const [loadingStep, setLoadingStep] = useState(0);
  const loadingSteps = [
    'Transmitting submission to Claude Sonnet 5.5...',
    'Evaluating against official IELTS Band Descriptors...',
    'Performing deep chain-of-thought analysis (effort: xhigh)...',
    'Crafting upgraded Band 8.5+ model essay...'
  ];

  useEffect(() => {
    if (isLoading) {
      setLoadingStep(0);
      const interval = setInterval(() => {
        setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      {/* Editor Controls & Timer Bar */}
      <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        {/* Timer */}
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-sm font-bold border transition-colors ${
              timeLeft < 300
                ? 'bg-rose-50 border-rose-200 text-rose-700 animate-pulse'
                : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            <Clock className={`w-4 h-4 ${timeLeft < 300 ? 'text-rose-600' : 'text-indigo-600'}`} />
            <span>{formatTime(timeLeft)}</span>
          </div>

          <button
            type="button"
            onClick={() => setIsTimerRunning(!isTimerRunning)}
            className={`p-1.5 rounded-lg border text-xs font-semibold flex items-center justify-center transition-colors ${
              isTimerRunning
                ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
            }`}
            title={isTimerRunning ? 'Pause Timer' : 'Start Timer'}
          >
            {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={resetTimer}
            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 transition-colors"
            title="Reset Timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Word count meter */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <span className="font-mono">{wordCount} / {targetWords} words</span>
              {isUnderlength ? (
                <span className="text-[10px] text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 font-mono">
                  Need {targetWords - wordCount} more
                </span>
              ) : (
                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3" /> Requirement Met
                </span>
              )}
            </div>
            <div className="w-32 h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  wordCount >= targetWords ? 'bg-emerald-500' : 'bg-indigo-500'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="text-xs text-slate-500 hidden sm:block border-l border-slate-200 pl-3 font-mono">
            <span>{paragraphCount} paragraphs</span>
          </div>
        </div>
      </div>

      {/* Writing Area */}
      <div className="p-6 relative">
        <textarea
          value={essay}
          onChange={(e) => onChangeEssay(e.target.value)}
          disabled={isLoading}
          rows={16}
          placeholder="Type your IELTS candidate response here...

Exam Writing Tips:
- Organize your response into distinct, well-paragraphed sections (Introduction, 2–3 Body Paragraphs, Conclusion).
- Employ diverse, natural cohesive devices without mechanical repetition.
- Check subject-verb concord and article usage (a/an/the) prior to submission."
          className="w-full p-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 text-slate-800 text-base leading-relaxed placeholder:text-slate-400 font-normal resize-y transition-all disabled:opacity-60 disabled:bg-slate-50"
        />

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-b-2xl flex flex-col items-center justify-center p-6 text-center z-20">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4 animate-bounce">
              <Sparkles className="w-8 h-8 animate-pulse text-indigo-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Senior IELTS Examiner Review in Progress
            </h3>
            <p className="text-sm text-indigo-600 font-semibold mb-3 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              {loadingSteps[loadingStep]}
            </p>
            <p className="text-xs text-slate-500 max-w-sm">
              Claude Sonnet 5.5 is currently conducting deep adaptive reasoning (effort: xhigh) to evaluate rubric boundaries and compose the Band 8.5+ model essay.
            </p>
          </div>
        )}
      </div>

      {/* Footer bar with Submit button & Warnings */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          {!hasApiKey && (
            <p className="text-xs text-amber-700 flex items-center gap-1.5 font-medium">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>Anthropic API key is not configured.</span>
              <button
                type="button"
                onClick={onOpenSettings}
                className="underline hover:text-amber-900 font-bold"
              >
                Configure API Key
              </button>
            </p>
          )}
          {hasApiKey && isUnderlength && wordCount > 0 && (
            <p className="text-xs text-slate-500">
              * Note: In the official IELTS exam, essays under the minimum word limit receive an automatic penalty on Task Response.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading || wordCount === 0}
          className="flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 hover:from-indigo-700 hover:to-purple-700 shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Evaluating Essay...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Submit for AI Assessment (Sonnet 5.5 xhigh)
            </>
          )}
        </button>
      </div>
    </div>
  );
};
