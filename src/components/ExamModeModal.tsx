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
    <div className="ui-dialog-overlay fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="exam-mode-title"
        className="ui-dialog harmonize w-full max-w-lg p-5 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--ui-line)]">
          <div>
            <h2 id="exam-mode-title" className="ui-dialog-title">Chọn chế độ luyện tập</h2>
            <p className="text-xs text-[var(--ui-muted)] mt-1 line-clamp-1 font-medium">
              Đề: {topic.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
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
                <h4 className="font-bold text-[var(--ui-heading)] text-base">
                  Thi có tính giờ
                </h4>
                <span className="text-xs font-mono font-bold bg-[var(--ui-subtle)] text-[var(--ui-foreground)] px-2.5 py-0.5 rounded border border-[var(--ui-line)]">
                  {topic.time_limit_minutes} phút
                </span>
              </div>
              <p className="text-xs text-[var(--ui-muted)] leading-relaxed">
                Mô phỏng điều kiện thi IELTS trên máy tính với đồng hồ đếm ngược và cảnh báo khi sắp hết giờ.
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
                <h4 className="font-bold text-[var(--ui-heading)] text-base">
                  Luyện tập không giới hạn giờ
                </h4>
                <span className="text-xs font-bold bg-[var(--ui-tint)] text-[var(--ui-accent)] px-2.5 py-0.5 rounded-full">
                  Theo tốc độ của bạn
                </span>
              </div>
              <p className="text-xs text-[var(--ui-muted)] leading-relaxed">
                Không có đồng hồ đếm ngược hay áp lực thời gian. Phù hợp để phác thảo ý tưởng, tra cứu cụm từ tại Oxford và Cambridge, rồi cải thiện kỹ năng Viết.
              </p>
            </div>
          </button>
        </div>

        <p className="text-center text-xs text-[var(--ui-muted)]">
          Cả hai chế độ đều được đánh giá theo thang mô tả band IELTS chính thức của Cambridge sau khi nộp bài.
        </p>
      </div>
    </div>
  );
};
