'use client';

import React from 'react';
import { Clock, BookOpen, X, CheckCircle2, ShieldAlert } from 'lucide-react';
import { IELTSTopic } from '@/types/ielts';
import { useDialogA11y } from '@/hooks/useDialogA11y';

interface ExamModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  topic: IELTSTopic | null;
  onSelectMode: (isTimed: boolean) => void;
}

export const ExamModeModal: React.FC<ExamModeModalProps> = ({
  isOpen,
  onClose,
  topic,
  onSelectMode,
}) => {
  const { dialogRef, onOverlayMouseDown } = useDialogA11y(isOpen, onClose);

  if (!isOpen || !topic) return null;

  return (
    <div className="ui-dialog-overlay fixed inset-0 z-50 flex items-center justify-center p-4" onMouseDown={onOverlayMouseDown}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exam-mode-title"
        className="ui-dialog harmonize w-full max-w-lg p-5 sm:p-7 space-y-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-100">
          <div>
            <h2 id="exam-mode-title" className="ui-dialog-title">Choose a practice mode</h2>
            <p className="text-xs text-stone-600 mt-1 line-clamp-1 font-medium">
              Task: {topic.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="ui-dialog-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2 Big Clear Options */}
        <div className="space-y-4">
          {/* Option 1: Timed Exam */}
          <button
            type="button"
            data-dialog-autofocus
            onClick={() => {
              onSelectMode(true);
              onClose();
            }}
            className="w-full text-left p-3 sm:p-5 rounded-[var(--ui-radius-media)] border border-[var(--ui-line)] hover:border-[var(--ui-field-line)] hover:bg-[var(--ui-subtle)] transition-colors flex items-start gap-3 sm:gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[var(--ui-tint)] text-[var(--ui-accent)] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-bold text-stone-900 text-base">
                  Timed Examination
                </h4>
                <span className="text-xs font-mono font-bold bg-stone-100 text-stone-800 px-2.5 py-0.5 rounded border border-stone-200">
                  {topic.time_limit_minutes} Minutes
                </span>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Simulates real computer-delivered IELTS exam conditions. Features an active countdown clock with time-warning alerts.
              </p>
            </div>
          </button>

          {/* Option 2: Untimed Practice */}
          <button
            type="button"
            onClick={() => {
              onSelectMode(false);
              onClose();
            }}
            className="w-full text-left p-3 sm:p-5 rounded-[var(--ui-radius-media)] border border-[var(--ui-line)] hover:border-[var(--ui-field-line)] hover:bg-[var(--ui-subtle)] transition-colors flex items-start gap-3 sm:gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[var(--ui-tint)] text-[var(--ui-accent)] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-bold text-stone-900 text-base">
                  Untimed Practice
                </h4>
                <span className="text-xs font-bold bg-[var(--ui-tint)] text-[var(--ui-accent)] px-2.5 py-0.5 rounded-full">
                  Self-Paced
                </span>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                No countdown timer or time pressure. Ideal for drafting ideas, looking up collocations in Oxford & Cambridge, and honing writing skills.
              </p>
            </div>
          </button>
        </div>

        <p className="text-center text-xs text-[var(--ui-muted)]">
          Both modes evaluate against the official Cambridge IELTS Band Descriptors upon submission.
        </p>
      </div>
    </div>
  );
};
