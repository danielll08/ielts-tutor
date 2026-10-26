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
  'Track progress across Reading & Writing',
  'Personal study plan and daily goal',
  'Save words and notes as you practise',
];

const inputClass =
  'h-11 w-full rounded-xl border border-[#e5e7eb] bg-[#ffffff] px-3.5 text-sm text-[#3c3c3c] placeholder:text-[#8a8a8a] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#60a5fa] transition-colors';

const labelClass = 'block text-[11px] font-bold uppercase tracking-[0.08em] text-[#6b6b6b] mb-1.5';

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

  const strengthLabel = strength === 3 ? 'Strong' : strength === 2 ? 'Okay' : strength === 1 ? 'Weak' : '';
  const strengthColor = strength === 3 ? 'bg-emerald-500' : strength === 2 ? 'bg-amber-400' : 'bg-rose-400';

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
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3c3c3c]/40 backdrop-blur-sm p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'signup' ? 'Create your account' : 'Sign in'}
        className="max-w-3xl w-full rounded-3xl overflow-hidden bg-[#ffffff] shadow-2xl grid md:grid-cols-[1fr_1.1fr] max-h-[92vh] overflow-y-auto"
      >
        {/* Brand panel */}
        <div className="hidden md:flex flex-col justify-between gap-8 p-8 bg-gradient-to-br from-[#1e40af] via-[#9a5a3a] to-[#2563eb] text-white">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">IELTS Tutor</span>
            </div>

            <h2 className="mt-9 font-display text-3xl leading-tight font-semibold">
              Your band, one test at a time.
            </h2>

            <ul className="mt-7 space-y-3.5 text-sm text-white/90">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/80" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-[11px] text-white/70">Accounts are stored on this device.</p>
        </div>

        {/* Form panel */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-xl bg-[#f7f9fc] border border-[#e5e7eb]">
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'signin'
                    ? 'bg-[#ffffff] text-[#3c3c3c] shadow-xs'
                    : 'text-[#6b6b6b] hover:text-[#3c3c3c]'
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-[#ffffff] text-[#3c3c3c] shadow-xs'
                    : 'text-[#6b6b6b] hover:text-[#3c3c3c]'
                }`}
              >
                Create account
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-1.5 rounded-lg text-[#8a8a8a] hover:text-[#3c3c3c] hover:bg-[#f7f9fc] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h3 className="mt-6 font-display text-2xl font-semibold text-[#3c3c3c]">
            {mode === 'signup' ? 'Create your account' : 'Welcome back'}
          </h3>
          <p className="mt-1 text-sm text-[#8a8a8a]">
            {mode === 'signup'
              ? 'A local account keeps your progress on this device.'
              : 'Sign in to pick up where you left off.'}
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
              <span className="h-px flex-1 bg-[#e5e7eb]" />
              <span className="text-[11px] font-semibold text-[#8a8a8a]">
                or continue with email
              </span>
              <span className="h-px flex-1 bg-[#e5e7eb]" />
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="auth-name"
                  ref={nameRef}
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  placeholder="Nguyen Minh Anh"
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
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  placeholder={mode === 'signup' ? 'At least 8 characters' : 'Your password'}
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a8a8a] hover:text-[#3c3c3c] p-1 rounded cursor-pointer"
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
                          index < strength ? strengthColor : 'bg-[#e5e7eb]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-[#8a8a8a]">{strengthLabel}</p>
                </div>
              )}
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-3d w-full h-11 rounded-xl bg-[#2563eb] border-[#1d4ed8] text-white text-sm font-extrabold uppercase tracking-wide transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? mode === 'signup'
                  ? 'Creating account…'
                  : 'Signing in…'
                : mode === 'signup'
                ? 'Create account'
                : 'Sign in'}
            </button>
          </form>

          <button
            type="button"
            onClick={onClose}
            className="mt-3 w-full text-center text-xs font-semibold text-[#6b6b6b] hover:text-[#3c3c3c] transition-colors cursor-pointer"
          >
            Continue as guest
          </button>

          <p className="mt-4 text-center text-xs text-[#8a8a8a]">
            {mode === 'signin' ? 'New here?' : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
              className="font-bold text-[#1d4ed8] hover:underline cursor-pointer"
            >
              {mode === 'signin' ? 'Create an account' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
