'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, CheckCircle2, Clock, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { IELTSTopic } from '@/types/ielts';
import type { EssayFeedback } from '@/types/ielts';
import { HighlightedEssayView } from './HighlightedEssayView';

interface EssayEditorProps {
  topic: IELTSTopic;
  essay: string;
  onChangeEssay: (text: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  isTimed?: boolean;
  onCheckGrammar?: () => void;
  grammarLoading?: boolean;
  grammarFeedback?: EssayFeedback | null;
  onDismissGrammar?: () => void;
  onAcceptGrammarError?: (error: EssayFeedback['errors'][number]) => void;
  onDiscardGrammarError?: (error: EssayFeedback['errors'][number]) => void;
  onAcceptAllGrammarErrors?: () => void;
  onDiscardAllGrammarErrors?: () => void;
}

export const EssayEditor: React.FC<EssayEditorProps> = ({
  topic,
  essay,
  onChangeEssay,
  onSubmit,
  isLoading,
  isTimed = true,
  onCheckGrammar,
  grammarLoading = false,
  grammarFeedback = null,
  onDismissGrammar,
  onAcceptGrammarError,
  onDiscardGrammarError,
  onAcceptAllGrammarErrors,
  onDiscardAllGrammarErrors,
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
              {isTimed ? 'Còn lại:' : 'Đã trôi qua:'}
            </span>
            <span>{formatTime(timerSeconds)}</span>
            {!isTimed && (
              <span className="text-[10px] font-sans font-bold uppercase bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded border border-stone-200">
                Không giới hạn giờ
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
            title={isTimerRunning ? 'Tạm dừng đồng hồ' : 'Bắt đầu đồng hồ'}
            aria-label={isTimerRunning ? 'Tạm dừng đồng hồ' : 'Bắt đầu đồng hồ'}
          >
            {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={resetTimer}
            className="p-1.5 rounded-lg border border-stone-200/90 bg-[#ffffff] text-stone-500 hover:bg-stone-100 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer shadow-sm"
            title="Đặt lại đồng hồ"
            aria-label="Đặt lại đồng hồ"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Word count meter */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs font-semibold text-stone-700 flex items-center gap-1.5">
              <span className="font-mono tabular-nums">{wordCount} / {targetWords} từ</span>
              {isUnderlength ? (
                <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 font-mono tabular-nums">
                  Còn thiếu {targetWords - wordCount}
                </span>
              ) : (
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Đã đạt yêu cầu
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
            <span>{paragraphCount} đoạn</span>
          </div>
          {essay.trim() && (
            <span className="hidden md:flex items-center gap-1 text-[11px] font-semibold text-emerald-600" title="Bản nháp được lưu trong trình duyệt này">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Đã lưu bản nháp
            </span>
          )}
        </div>
      </div>

      {/* Writing Area */}
      <div className="flex-1 min-h-0 relative overflow-y-auto">
        {isTimed && timerSeconds === 0 && hasStartedTimer && (
          <div className="absolute top-0 inset-x-0 z-10 bg-rose-600 text-white text-xs font-bold px-6 sm:px-8 py-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Đã hết giờ. Hãy hoàn tất câu đang viết rồi nộp bài.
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
          lang="en"
          aria-label="Bài viết IELTS của bạn"
          placeholder="Viết câu trả lời IELTS của bạn tại đây...

Gợi ý:
- Chia bài thành các đoạn rõ ràng: mở bài, 2–3 đoạn thân bài và kết luận.
- Dùng từ nối tự nhiên, đa dạng; tránh lặp lại máy móc.
- Kiểm tra sự hòa hợp chủ-vị và mạo từ (a/an/the) trước khi nộp."
          className="block w-full h-full min-h-[360px] px-6 sm:px-8 py-6 bg-[#ffffff] border-0 outline-none focus:outline-none focus-visible:outline-none text-stone-900 text-[17px] leading-8 placeholder:text-stone-400 font-normal resize-none disabled:opacity-60"
        />

        {grammarFeedback && (
          <section
            id="grammar-feedback-preview"
            aria-labelledby="grammar-feedback-preview-title"
            className="mx-4 sm:mx-6 mb-5 rounded-xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-4 sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--ui-accent)]" aria-hidden="true" />
                <h2 id="grammar-feedback-preview-title" className="text-sm font-bold text-[var(--ui-heading)]">
                  Bản xem trước góp ý ngữ pháp
                </h2>
                <span className="rounded-md border border-[var(--ui-line)] bg-[var(--ui-subtle)] px-2 py-0.5 text-xs font-semibold tabular-nums text-[var(--ui-heading)]">
                  {grammarFeedback.score.toFixed(1)} / 9
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                {grammarFeedback.errors.length > 0 && (
                  <>
                    {onAcceptAllGrammarErrors && (
                      <button
                        type="button"
                        onClick={onAcceptAllGrammarErrors}
                        className="rounded-lg bg-[var(--ui-success)] px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-success)]"
                      >
                        Chấp nhận tất cả
                      </button>
                    )}
                    {onDiscardAllGrammarErrors && (
                      <button
                        type="button"
                        onClick={onDiscardAllGrammarErrors}
                        className="rounded-lg border border-[var(--ui-line)] bg-[var(--ui-surface)] px-3 py-2 text-xs font-bold text-[var(--ui-heading)] transition-colors hover:bg-[var(--ui-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent)]"
                      >
                        Bỏ qua tất cả
                      </button>
                    )}
                  </>
                )}
                {onDismissGrammar && (
                  <button
                    type="button"
                    onClick={onDismissGrammar}
                    aria-label="Đóng phần góp ý ngữ pháp"
                    className="rounded-lg px-3 py-2 text-xs font-semibold text-[var(--ui-muted)] hover:bg-[var(--ui-subtle)] hover:text-[var(--ui-heading)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent)]"
                  >
                    Đóng
                  </button>
                )}
              </div>
            </div>
            <p className="mb-3 text-xs leading-relaxed text-[var(--ui-muted)]">
              Nhấn vào phần gạch chân để xem cách sửa và lý do. Bản nháp vẫn có thể chỉnh sửa ở phía trên.
            </p>
            <HighlightedEssayView
              essay={essay}
              highlights={[]}
              errors={grammarFeedback.errors}
              compact
              onAcceptError={onAcceptGrammarError}
              onDiscardError={onDiscardGrammarError}
            />
          </section>
        )}

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-20">
            <div className="w-14 h-14 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-800 mb-4 shadow-sm">
              <Loader2 className="w-7 h-7 animate-spin text-stone-800" />
            </div>
            <h3 className="text-lg font-bold text-stone-900 mb-1">
              Đang đánh giá bài viết
            </h3>
            <p className="text-sm text-stone-700 font-semibold mb-2">
              Vui lòng đợi trong khi hệ thống phân tích bài làm của bạn.
            </p>
            <p className="text-xs text-stone-500 max-w-sm">
              Bài viết được xem xét theo các tiêu chí IELTS: hoàn thành yêu cầu, mạch lạc, vốn từ và ngữ pháp.
            </p>
          </div>
        )}
      </div>

      {/* Footer bar with Submit button & Warnings */}
      <div className="px-6 sm:px-8 py-3.5 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 flex-shrink-0">
        <div>
          {isUnderlength && wordCount > 0 && (
            <p className="text-xs text-stone-500">
              * Lưu ý: Bài viết ngắn hơn số từ tối thiểu có thể bị trừ điểm ở tiêu chí đáp ứng yêu cầu.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onCheckGrammar && (
            <button
              type="button"
              onClick={onCheckGrammar}
              disabled={isLoading || grammarLoading || wordCount === 0}
              aria-expanded={Boolean(grammarFeedback)}
              aria-controls="grammar-feedback-preview"
              aria-busy={grammarLoading}
              className="flex items-center gap-2 rounded-xl border border-[var(--ui-line)] bg-[var(--ui-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ui-heading)] shadow-sm transition-colors hover:bg-[var(--ui-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {grammarLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Đang kiểm tra ngữ pháp...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{grammarFeedback ? 'Kiểm tra lại ngữ pháp' : 'Kiểm tra ngữ pháp'}</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onSubmit}
            disabled={isLoading || grammarLoading || wordCount === 0}
            className="flex items-center gap-2 rounded-xl bg-[var(--ui-accent)] px-6 py-2.5 text-sm font-bold text-[var(--ui-on-accent)] shadow-sm transition-all duration-150 ease-out hover:bg-[var(--ui-accent-hover)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Đang đánh giá bài...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Nộp bài viết</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
