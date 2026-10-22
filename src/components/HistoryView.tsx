'use client';

import React from 'react';
import { SubmissionHistoryItem } from '@/types/ielts';
import { History, Calendar, Trash2, ArrowRight } from 'lucide-react';

interface HistoryViewProps {
  history: SubmissionHistoryItem[];
  onSelectHistoryItem: (item: SubmissionHistoryItem) => void;
  onClearHistory: () => void;
  onGoToPractice: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onSelectHistoryItem,
  onClearHistory,
  onGoToPractice,
}) => {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center max-w-xl mx-auto my-8">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mx-auto mb-4">
          <History className="w-8 h-8 text-indigo-500" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-2">No Past Submissions Found</h3>
        <p className="text-sm text-slate-500 mb-6">
          Your completed IELTS examinations and detailed band descriptor evaluations will be preserved here.
        </p>
        <button
          onClick={onGoToPractice}
          className="px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm"
        >
          Launch Writing Test
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-600" />
            Candidate Submission Archive ({history.length})
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Click on any test attempt to inspect the full score report, color-coded annotations, and model rewrite.
          </p>
        </div>

        <button
          onClick={onClearHistory}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-rose-200"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear All Records
        </button>
      </div>

      <div className="space-y-4">
        {history.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectHistoryItem(item)}
            className="p-5 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/20 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500">
                <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700">
                  {item.taskType === 'task2'
                    ? 'Writing Task 2'
                    : item.taskType === 'task1_academic'
                    ? 'Task 1 Academic'
                    : 'Task 1 General'}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {new Date(item.timestamp).toLocaleDateString('en-GB', {
                    hour: '2-digit',
                    minute: '2-digit',
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
                <span>•</span>
                <span className="font-mono">{item.result.word_count} words</span>
              </div>

              <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {item.topicTitle}
              </h4>
              <p className="text-xs text-slate-500 line-clamp-1 italic font-serif">
                "{item.essay.substring(0, 130)}..."
              </p>
            </div>

            <div className="flex items-center gap-4 self-end sm:self-center">
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase font-bold text-slate-400">Band Score</span>
                <div className="px-3 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 font-black text-lg font-mono">
                  {item.result.overall_band.toFixed(1)}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
