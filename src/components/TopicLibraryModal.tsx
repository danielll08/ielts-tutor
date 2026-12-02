'use client';

import React, { useState } from 'react';
import { IELTSTopic } from '@/types/ielts';
import { DEFAULT_TOPICS } from '@/data/defaultTopics';
import { LessonCover } from './LessonCover';
import { BookOpen, Search, X, Check, Clock, FileText, BarChart2 } from 'lucide-react';
import { useDialogA11y } from '@/hooks/useDialogA11y';

interface TopicLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic: (topic: IELTSTopic) => void;
  currentTopicId: string;
}

export const TopicLibraryModal: React.FC<TopicLibraryModalProps> = ({
  isOpen,
  onClose,
  onSelectTopic,
  currentTopicId,
}) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const { dialogRef, onOverlayMouseDown } = useDialogA11y(isOpen, onClose);

  if (!isOpen) return null;

  const filteredTopics = DEFAULT_TOPICS.filter((t) => {
    const matchesType = filterType === 'all' || t.type === filterType;
    const matchesSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="ui-dialog-overlay fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200" onMouseDown={onOverlayMouseDown}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="prompt-bank-title" className="ui-dialog harmonize max-w-3xl w-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-stone-50">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[var(--ui-accent)]" />
            <h2 id="prompt-bank-title" className="ui-dialog-title">Official IELTS Writing Prompt Bank</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close writing prompt library"
            className="ui-dialog-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters & Search */}
        <div className="p-4 bg-[#ffffff] border-b border-stone-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              data-dialog-autofocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by keyword, topic or theme..."
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-stone-200 focus:border-[var(--ui-accent)] focus:ring-2 focus:ring-[var(--ui-tint)]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'All Tasks' },
              { id: 'task2', label: 'Task 2 Essay' },
              { id: 'task1_academic', label: 'Task 1 Academic' },
              { id: 'task1_general', label: 'Task 1 General' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterType(f.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-colors ${
                  filterType === f.id
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Topic List */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start auto-rows-max">
          {filteredTopics.length === 0 ? (
            <div className="text-center py-12 text-stone-400">
              <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p>No matching IELTS examination prompts found.</p>
            </div>
          ) : (
            filteredTopics.map((item) => {
              const isSelected = item.id === currentTopicId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTopic(item);
                    onClose();
                  }}
                  aria-pressed={isSelected}
                  className={`w-full overflow-hidden text-left rounded-xl border cursor-pointer transition-colors ${
                    isSelected
                      ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-200'
                      : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  <span className="relative block h-32">
                    <LessonCover src={item.imageUrl} alt={item.imageAlt} subject="writing" sizes="(max-width: 640px) 100vw, 340px" />
                  </span>
                  <div className="p-4">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 text-xs font-bold rounded bg-stone-100 text-stone-700">
                        {item.type === 'task2'
                          ? 'Task 2 Essay'
                          : item.type === 'task1_academic'
                          ? 'Task 1 Academic'
                          : 'Task 1 General'}
                      </span>
                      <span className="text-xs font-medium text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                        {item.category}
                      </span>
                      {item.chart_type && (
                        <span className="flex items-center gap-1 text-xs text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                          <BarChart2 className="w-3 h-3" />
                          {item.chart_type}
                        </span>
                      )}
                    </div>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-xs font-bold text-[var(--ui-accent)] bg-brand-100 px-2 py-0.5 rounded-full">
                        <Check className="w-3.5 h-3.5" /> Selected
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-stone-900 mb-1.5">{item.title}</h3>
                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {item.prompt}
                  </p>

                  <div className="mt-3 flex items-center gap-4 text-[11px] text-stone-500 font-medium font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-stone-400" />
                      {item.time_limit_minutes} mins
                    </span>
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3 text-stone-400" />
                      Min. {item.min_words} words
                    </span>
                  </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
