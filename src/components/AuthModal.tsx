'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, GraduationCap, X } from 'lucide-react';
import { PublicUser, signIn, signUp } from '@/lib/auth';
import { GoogleSignInButton } from './GoogleSignInButton';

interface AuthModalProps {
  open: boolean;
  initialMode: 'signin' | 'signup';
  onClose: () => void;
  onSignedUp: (user: PublicUser) => void;
  onSignedIn: (user: PublicUser) => void;
}

const BENEFITS = [
  'Theo dõi tiến độ Đọc và Viết',
  'Lập kế hoạch học và mục tiêu mỗi ngày',
  'Lưu từ vựng và ghi chú khi luyện tập',
];

const inputClass =
  'h-11 w-full rounded-xl border border-[var(--ui-line)] bg-[var(--ui-surface)] px-3.5 text-sm text-[var(--ui-heading)] placeholder:text-[var(--ui-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ui-tint)] focus:border-[var(--ui-accent)] transition-colors';

const labelClass = 'block text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ui-muted)] mb-1.5';

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  initialMode,
  onClose,
  onSignedUp,
  onSignedIn,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setName('');
    setEmail('');
    setPassword('');
    setShowPassword(false);
    setError(null);
    setLoading(false);
  }, [open, initialMode]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      (mode === 'signup' ? nameRef.current : emailRef.current)?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [open, mode]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  const strength = useMemo(() => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Za-z]/.test(password) && /\d/.test(password)) score += 1;
    if (password.length >= 12 || /[^A-Za-z0-9]/.test(password)) score += 1;
    return Math.max(1, score);
  }, [password]);

  const strengthLabel = strength === 3 ? 'Mạnh' : strength === 2 ? 'Trung bình' : strength === 1 ? 'Yếu' : '';
  const strengthColor = strength === 3 ? 'bg-[var(--ui-success-tint)]' : strength === 2 ? 'bg-[var(--ui-caution)]' : 'bg-[var(--ui-danger)]';

  const switchMode = (next: 'signin' | 'signup') => {
    setMode(next);
    setError(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (loading) return;

    setError(null);
    setLoading(true);

    try {
      if (mode === 'signup') {
        const user = await signUp({ name, email, password });
        onSignedUp(user);
      } else {
        const user = await signIn(email, password);
        onSignedIn(user);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đã xảy ra lỗi. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="ui-dialog-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="ui-dialog harmonize max-w-3xl w-full grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      >
        {/* Brand panel */}
        <div className="hidden md:flex flex-col justify-between gap-8 p-7 lg:p-9 ui-dialog-brand">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-10 place-items-center rounded-[14px] bg-[var(--ui-surface)]/15">
                <GraduationCap className="w-5 h-5" />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">IELTS Tutor</span>
            </div>

            <h2 className="mt-10 max-w-[15ch] font-[family-name:var(--ui-display)] text-[2rem] leading-[1.12] tracking-[-0.02em]">
              Từng bài luyện, tiến gần band mục tiêu.
            </h2>

            <ul className="mt-8 space-y-4 text-[13px] leading-relaxed text-white/90">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/80" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-[11px] text-white/70">Tài khoản được lưu trên thiết bị này.</p>
        </div>

        {/* Form panel */}
        <div className="p-5 sm:p-8 md:p-9">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-xl bg-[var(--ui-subtle)] border border-[var(--ui-line)]">
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className={`min-h-10 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'signin'
                    ? 'bg-[var(--ui-surface)] text-[var(--ui-heading)] shadow-sm'
                    : 'text-[var(--ui-muted)] hover:text-[var(--ui-heading)]'
                }`}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`min-h-10 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-[var(--ui-surface)] text-[var(--ui-heading)] shadow-sm'
                    : 'text-[var(--ui-muted)] hover:text-[var(--ui-heading)]'
                }`}
              >
                Tạo tài khoản
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="ui-dialog-close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h2 id="auth-title" className="ui-dialog-title mt-5">
            {mode === 'signup' ? 'Tạo tài khoản' : 'Đăng nhập'}
          </h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ui-muted)]">
            {mode === 'signup'
              ? 'Tài khoản lưu tiến độ học trên thiết bị này.'
              : 'Đăng nhập để tiếp tục từ nơi bạn đã dừng lại.'}
          </p>

          <div className="mt-5">
            <GoogleSignInButton
              text={mode === 'signup' ? 'signup_with' : 'signin_with'}
              onSuccess={({ user, isNew }) => {
                if (isNew) onSignedUp(user);
                else onSignedIn(user);
              }}
              onError={(message) => setError(message)}
            />
            <div className="mt-4 flex items-center gap-3">
              <span className="h-px flex-1 bg-[var(--ui-line)]" />
              <span className="text-[11px] font-semibold text-[var(--ui-muted)]">
                hoặc tiếp tục bằng email
              </span>
              <span className="h-px flex-1 bg-[var(--ui-line)]" />
            </div>
          </div>

          <form className="mt-4 space-y-3.5" onSubmit={handleSubmit} noValidate>
            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className={labelClass}>
                  Họ và tên
                </label>
                <input
                  id="auth-name"
                  ref={nameRef}
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  placeholder="Nguyễn Minh Anh"
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className={labelClass}>
                Email
              </label>
              <input
                id="auth-email"
                ref={emailRef}
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="auth-password" className={labelClass}>
                Mật khẩu
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  placeholder={mode === 'signup' ? 'Ít nhất 8 ký tự' : 'Nhập mật khẩu'}
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 text-[var(--ui-muted)] hover:text-[var(--ui-heading)] grid size-10 place-items-center rounded cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {mode === 'signup' && password.length > 0 && (
                <div className="mt-2">
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((index) => (
                      <span
                        key={index}
                        className={`h-1 flex-1 rounded-full ${
                          index < strength ? strengthColor : 'bg-[var(--ui-line)]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-[var(--ui-muted)]">{strengthLabel}</p>
                </div>
              )}
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[var(--ui-danger)] bg-[var(--ui-danger-tint)] px-3.5 py-2.5 text-xs font-medium text-[var(--ui-danger)]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="study-button study-button--primary w-full cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? mode === 'signup'
                  ? 'Đang tạo tài khoản…'
                  : 'Đang đăng nhập…'
                : mode === 'signup'
                ? 'Tạo tài khoản'
                : 'Đăng nhập'}
            </button>
          </form>

          <button
            type="button"
            onClick={onClose}
            className="mt-3 w-full text-center text-xs font-semibold text-[var(--ui-muted)] hover:text-[var(--ui-heading)] transition-colors cursor-pointer"
          >
            Tiếp tục với tư cách khách
          </button>

          <p className="mt-4 text-center text-xs text-[var(--ui-muted)]">
            {mode === 'signin' ? 'Bạn mới ở đây?' : 'Đã có tài khoản?'}{' '}
            <button
              type="button"
              onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
              className="font-bold text-[var(--ui-accent)] hover:underline cursor-pointer"
            >
              {mode === 'signin' ? 'Tạo tài khoản' : 'Đăng nhập'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
