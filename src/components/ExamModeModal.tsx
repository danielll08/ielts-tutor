'use client';

import React from 'react';
import { Clock, BookOpen, X, CheckCircle2, ShieldAlert } from 'lucide-react';
import { IELTSTopic } from '@/types/ielts';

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
  if (!isOpen || !topic) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 sm:p-7 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Exam Configuration
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              Select Examination Mode
            </h3>
            <p className="text-xs text-slate-600 mt-1 line-clamp-1 font-medium">
              Task: {topic.title}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2 Big Clear Options */}
        <div className="space-y-4">
          {/* Option 1: Timed Exam */}
          <button
            type="button"
            onClick={() => {
              onSelectMode(true);
              onClose();
            }}
            className="w-full text-left p-5 rounded-xl border-2 border-slate-200 hover:border-slate-900 hover:bg-slate-50/70 transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <Clock className="w-6 h-6 text-sky-400" />
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-base">
                  Timed Examination
                </h4>
                <span className="text-xs font-mono font-bold bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded border border-slate-200">
                  {topic.time_limit_minutes} Minutes
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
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
            className="w-full text-left p-5 rounded-xl border-2 border-slate-200 hover:border-slate-900 hover:bg-slate-50/70 transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 text-sky-800 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6 text-sky-700" />
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-base">
                  Untimed Practice
                </h4>
                <span className="text-xs font-bold bg-sky-50 text-sky-800 px-2.5 py-0.5 rounded border border-sky-200">
                  Self-Paced
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                No countdown timer or time pressure. Ideal for drafting ideas, looking up collocations in Oxford & Cambridge, and honing writing skills.
              </p>
            </div>
          </button>
        </div>

        <p className="text-center text-[11px] text-slate-400">
          Both modes evaluate against the official Cambridge IELTS Band Descriptors upon submission.
        </p>
      </div>
    </div>
  );
};
