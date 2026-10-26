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
  isTimed?: boolean;
}

export const EssayEditor: React.FC<EssayEditorProps> = ({
  topic,
  essay,
  onChangeEssay,
  onSubmit,
  isLoading,
  hasApiKey,
  onOpenSettings,
  isTimed = true,
}) => {
  // Timer state
  const initialSeconds = isTimed ? (topic.time_limit_minutes || 40) * 60 : 0;
  const [timerSeconds, setTimerSeconds] = useState(initialSeconds);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [hasStartedTimer, setHasStartedTimer] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isTimerRunning) setHasStartedTimer(true);
  }, [isTimerRunning]);

  // Sync timer when topic or timing mode changes
  useEffect(() => {
    setTimerSeconds(isTimed ? (topic.time_limit_minutes || 40) * 60 : 0);
    setIsTimerRunning(false);
    setHasStartedTimer(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [topic, isTimed]);

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((prev) => {
          if (isTimed) {
            if (prev <= 1) {
              clearInterval(timerRef.current!);
              setIsTimerRunning(false);
              return 0;
            }
            return prev - 1;
          } else {
            // Untimed: count upwards
            return prev + 1;
          }
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, isTimed]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setHasStartedTimer(false);
    setTimerSeconds(isTimed ? (topic.time_limit_minutes || 40) * 60 : 0);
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
    <div className="flex-1 min-h-0 bg-[#ffffff] flex flex-col">
      {/* Editor Controls & Timer Bar */}
      <div className="px-6 sm:px-8 py-3 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4 flex-shrink-0">
        {/* Timer / Stopwatch */}
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono tabular-nums text-xs sm:text-sm font-bold border transition-colors ${
              isTimed && timerSeconds < 300
                ? 'bg-rose-50 border-rose-300 text-rose-700 animate-pulse'
                : 'bg-[#ffffff] border-stone-200/90 text-stone-800 shadow-sm'
            }`}
          >
            <Clock className={`w-4 h-4 ${isTimed && timerSeconds < 300 ? 'text-rose-600' : 'text-stone-600'}`} />
            <span className="text-[10px] font-sans font-semibold uppercase tracking-wider text-stone-500">
              {isTimed ? 'Remaining:' : 'Elapsed:'}
            </span>
            <span>{formatTime(timerSeconds)}</span>
            {!isTimed && (
              <span className="text-[10px] font-sans font-bold uppercase bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded border border-stone-200">
                Untimed
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsTimerRunning(!isTimerRunning)}
            className={`p-1.5 rounded-lg border text-xs font-semibold flex items-center justify-center transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-sm ${
              isTimerRunning
                ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
                : 'bg-stone-100 border-stone-200 text-stone-700 hover:bg-stone-200'
            }`}
            title={isTimerRunning ? 'Pause Timer' : 'Start Timer'}
          >
            {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={resetTimer}
            className="p-1.5 rounded-lg border border-stone-200/90 bg-[#ffffff] text-stone-500 hover:bg-stone-100 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-sm"
            title="Reset Timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Word count meter */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs font-semibold text-stone-700 flex items-center gap-1.5">
              <span className="font-mono tabular-nums">{wordCount} / {targetWords} words</span>
              {isUnderlength ? (
                <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 font-mono tabular-nums">
                  Need {targetWords - wordCount} more
                </span>
              ) : (
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Requirement Met
                </span>
              )}
            </div>
            <div className="w-32 h-1.5 bg-stone-200 rounded-full mt-1.5 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ease-out ${
                  wordCount >= targetWords ? 'bg-emerald-600' : 'bg-brand-600'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="text-xs text-stone-500 hidden sm:block border-l border-stone-200 pl-3 font-mono tabular-nums">
            <span>{paragraphCount} paragraphs</span>
          </div>
          {essay.trim() && (
            <span className="hidden md:flex items-center gap-1 text-[11px] font-semibold text-emerald-600" title="Your draft is saved in this browser">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Draft saved
            </span>
          )}
        </div>
      </div>

      {/* Writing Area */}
      <div className="flex-1 min-h-0 relative">
        {isTimed && timerSeconds === 0 && hasStartedTimer && (
          <div className="absolute top-0 inset-x-0 z-10 bg-rose-600 text-white text-xs font-bold px-6 sm:px-8 py-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Time&apos;s up — in the real exam writing stops now. Finish your sentence and submit.
          </div>
        )}
        <textarea
          value={essay}
          onChange={(e) => {
            // Start the clock on the first keystroke so candidates don't forget to press play
            if (!isTimerRunning && !hasStartedTimer && e.target.value.trim()) {
              setIsTimerRunning(true);
            }
            onChangeEssay(e.target.value);
          }}
          disabled={isLoading}
          placeholder="Type your IELTS candidate response here...

Exam Writing Tips:
- Organize your response into distinct, well-paragraphed sections (Introduction, 2–3 Body Paragraphs, Conclusion).
- Employ diverse, natural cohesive devices without mechanical repetition.
- Check subject-verb concord and article usage (a/an/the) prior to submission."
          className="block w-full h-full min-h-[360px] px-6 sm:px-8 py-6 bg-[#ffffff] border-0 outline-none focus:outline-none focus-visible:outline-none text-stone-900 text-[17px] leading-8 placeholder:text-stone-400 font-normal resize-none disabled:opacity-60"
        />

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-20">
            <div className="w-14 h-14 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-800 mb-4 shadow-sm">
              <Loader2 className="w-7 h-7 animate-spin text-stone-800" />
            </div>
            <h3 className="text-lg font-bold text-stone-900 mb-1">
              Cambridge Rubric Assessment in Progress
            </h3>
            <p className="text-sm text-stone-700 font-semibold mb-2">
              {loadingSteps[loadingStep]}
            </p>
            <p className="text-xs text-stone-500 max-w-sm">
              Evaluating Task Achievement, Coherence & Cohesion, Lexical Resource, and Grammatical Accuracy against official band descriptors.
            </p>
          </div>
        )}
      </div>

      {/* Footer bar with Submit button & Warnings */}
      <div className="px-6 sm:px-8 py-3.5 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 flex-shrink-0">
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
            <p className="text-xs text-stone-500">
              * Note: In official IELTS scoring, responses under the minimum word limit receive an automatic penalty on Task Response.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading || wordCount === 0}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white bg-[#1e40af] hover:bg-[#1d4ed8] shadow-sm active:scale-[0.98] transition-all duration-150 ease-out disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Evaluating Submission...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Submit Examination Response</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
