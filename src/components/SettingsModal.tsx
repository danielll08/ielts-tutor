'use client';

import React from 'react';
import { Server, ShieldCheck, X } from 'lucide-react';
import { usePracticeLocale } from './PracticeLocaleProvider';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { locale, setLocale } = usePracticeLocale();

  if (!isOpen) return null;

  return (
    <div className="ui-dialog-overlay fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-settings-title"
        className="ui-dialog harmonize max-w-lg w-full"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--ui-line)] bg-[var(--ui-subtle)]">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-[var(--ui-accent)]" />
            <h2 id="ai-settings-title" className="ui-dialog-title">Cấu hình AI</h2>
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

        <div className="p-6 space-y-4 text-sm text-[var(--ui-muted)]">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--ui-line)] bg-[var(--ui-subtle)] p-4">
            <span className="font-medium text-[var(--ui-heading)]">
              {locale === 'vi' ? 'Ngôn ngữ luyện tập' : 'Practice language'}
            </span>
            <div
              role="group"
              aria-label={locale === 'vi' ? 'Ngôn ngữ luyện tập' : 'Practice language'}
              className="inline-flex shrink-0 rounded-lg border border-[var(--ui-line)] bg-[var(--ui-surface)] p-1"
            >
              {(['vi', 'en'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={locale === option}
                  onClick={() => setLocale(option)}
                  className={`min-h-10 min-w-14 rounded-md px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent)] ${
                    locale === option
                      ? 'bg-[var(--ui-accent)] text-[var(--ui-on-accent)]'
                      : 'text-[var(--ui-muted)] hover:bg-[var(--ui-tint)] hover:text-[var(--ui-heading)]'
                  }`}
                >
                  {option === 'vi' ? 'VIE' : 'ENG'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-[var(--ui-tint)] p-4 text-[var(--ui-heading)]">
            <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--ui-accent)]" />
            <p>
              Khóa AI được lưu và sử dụng hoàn toàn ở máy chủ, không lưu trong trình duyệt
              hoặc gửi từ thiết bị của bạn. Việc này giúp bảo vệ khóa và cho phép đổi nhà
              cung cấp mà không cần cập nhật ứng dụng.
            </p>
          </div>
          <p>
            Quản trị viên có thể cấu hình <code>LLM_API_KEY</code>, <code>LLM_BASE_URL</code>,
            <code> MODEL_FAST</code> và <code>MODEL_SMART</code> trong tệp <code>.env.local</code>,
            sau đó khởi động lại máy chủ.
          </p>
          <p className="text-xs">
            Nếu tính năng kiểm tra hoặc chấm bài chưa khả dụng, hãy liên hệ người quản trị
            ứng dụng để kiểm tra cấu hình máy chủ.
          </p>
        </div>

        <div className="flex justify-end px-6 py-4 bg-[var(--ui-subtle)] border-t border-[var(--ui-line)]">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 px-5 py-2 text-sm font-semibold text-[var(--ui-on-accent)] bg-[var(--ui-accent)] hover:bg-[var(--ui-accent-hover)] rounded-xl transition-colors"
          >
            Đã hiểu
          </button>
        </div>
      </div>
    </div>
  );
};
