'use client';

import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  LogOut,
  Trash2,
  UserCircle,
} from 'lucide-react';
import { ReadingSubmissionHistoryItem } from '@/types/reading';
import { SubmissionHistoryItem } from '@/types/ielts';
import { useCurrentUser } from '@/lib/useCurrentUser';
import { changePassword, deleteAccount, signOut, updateProfile } from '@/lib/auth';

interface ProfileViewProps {
  readingHistory: ReadingSubmissionHistoryItem[];
  writingHistory: SubmissionHistoryItem[];
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onGoHistory: () => void;
  onRestartOnboarding: () => void;
}

const BAND_OPTIONS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];

const inputClass =
  'h-11 w-full rounded-xl border border-[#e5e7eb] bg-[#ffffff] px-3.5 text-sm text-[#3c3c3c] placeholder:text-[#8a8a8a] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#60a5fa] transition-colors';

const labelClass = 'block text-[11px] font-bold uppercase tracking-[0.08em] text-[#6b6b6b] mb-1.5';

const initialsFor = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

const GoogleGIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 18 18"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="#4285F4"
      d="M17.64 9.205c0-.638-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.258h2.909c1.702-1.567 2.683-3.874 2.683-6.614z"
    />
    <path
      fill="#34A853"
      d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.909-2.259c-.806.54-1.837.86-3.047.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A9 9 0 0 0 9 18z"
    />
    <path
      fill="#FBBC05"
      d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A9 9 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
    />
    <path
      fill="#EA4335"
      d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A9 9 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
    />
  </svg>
);

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const focusLabel = (focus: 'reading' | 'writing' | 'both') =>
  focus === 'both' ? 'Reading & Writing' : capitalize(focus);

export const ProfileView: React.FC<ProfileViewProps> = ({
  readingHistory,
  writingHistory,
  onOpenAuth,
  onGoHistory,
  onRestartOnboarding,
}) => {
  const user = useCurrentUser();

  const [name, setName] = useState('');
  const [band, setBand] = useState('');
  const [examDate, setExamDate] = useState('');
  const [level, setLevel] = useState('');
  const [focus, setFocus] = useState('');
  const [dailyGoal, setDailyGoal] = useState('2');
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(user.name);
    setBand(user.profile.targetBand !== null ? String(user.profile.targetBand) : '');
    setExamDate(user.profile.examDate);
    setLevel(user.profile.level ?? '');
    setFocus(user.profile.focus ?? '');
    setDailyGoal(String(user.profile.dailyGoal || 2));
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="rounded-3xl border border-dashed border-[#bfdbfe] bg-[#ffffff] px-6 py-16 text-center">
          <UserCircle className="w-12 h-12 mx-auto text-[#1d4ed8]" />
          <h1 className="mt-4 font-display text-3xl font-semibold text-[#3c3c3c]">
            Sign in to see your profile
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6b6b6b]">
            Keep your target band, exam date and study goal together on this device.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth('signin')}
              className="h-10 px-5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="h-10 px-5 rounded-xl border border-[#cfd4da] text-[#3c3c3c] hover:bg-[#3c3c3c] hover:text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Create account
            </button>
          </div>
        </section>
      </div>
    );
  }

  const memberSince = (() => {
    const date = new Date(user.createdAt);
    return Number.isNaN(date.getTime())
      ? ''
      : date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  })();

  const isGoogleAccount = user.authProvider === 'google';

  const bestReading = readingHistory.length
    ? Math.max(...readingHistory.map((item) => item.bandScore))
    : null;
  const bestWriting = writingHistory.length
    ? Math.max(...writingHistory.map((item) => item.result.overall_band))
    : null;

  const daysToExam = user.profile.examDate
    ? Math.ceil(
        (new Date(user.profile.examDate + 'T00:00:00').getTime() -
          new Date(new Date().toDateString()).getTime()) /
          86400000
      )
    : null;

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    setSaveError(null);
    setSaved(false);

    const levelValue =
      level === 'beginner' || level === 'intermediate' || level === 'advanced' ? level : null;
    const focusValue = focus === 'reading' || focus === 'writing' || focus === 'both' ? focus : null;

    try {
      updateProfile({
        name,
        profile: {
          targetBand: band ? Number(band) : null,
          examDate,
          level: levelValue,
          focus: focusValue,
          dailyGoal: Number(dailyGoal) || 2,
        },
      });
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Could not save your profile.');
    }
  };

  const handleChangePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    setPasswordError(null);
    setPasswordSaved(false);

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    setPasswordSaving(true);
    try {
      await changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordSaved(true);
      window.setTimeout(() => setPasswordSaved(false), 2000);
    } catch (err) {
      setPasswordError(
        err instanceof Error ? err.message : 'Could not update your password. Please try again.'
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleteError(null);
    setDeleting(true);
    try {
      await deleteAccount(deleteConfirm);
      setDeleteConfirm('');
      setDeleteOpen(false);
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : 'Could not delete your account. Please try again.'
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Cover + identity */}
      <section>
        <div className="h-36 rounded-3xl bg-gradient-to-br from-[#1e40af] via-[#9a5a3a] to-[#60a5fa]" />
        <div className="px-2 sm:px-6">
          <div className="-mt-12 flex items-end gap-4">
            {user.picture ? (
              <img
                src={user.picture}
                alt=""
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-full object-cover ring-4 ring-[#f7f9fc] flex-shrink-0"
              />
            ) : (
              <span
                className="w-24 h-24 rounded-full ring-4 ring-[#f7f9fc] text-white text-2xl font-bold flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: user.avatarColor }}
              >
                {initialsFor(user.name)}
              </span>
            )}
          </div>

          <div className="mt-3">
            <h1 className="font-display text-3xl font-semibold text-[#3c3c3c]">{user.name}</h1>
            <p className="text-sm text-[#8a8a8a]">{user.email}</p>
            {memberSince && <p className="mt-1 text-xs text-[#8a8a8a]">Member since {memberSince}</p>}

            <div className="mt-3 flex flex-wrap gap-2">
              {user.profile.targetBand !== null && (
                <span className="px-2.5 py-1 rounded-full bg-[#eff6ff] border border-[#bfdbfe] text-[11px] font-bold text-[#1d4ed8]">
                  Target band {user.profile.targetBand.toFixed(1)}
                </span>
              )}
              {user.profile.level && (
                <span className="px-2.5 py-1 rounded-full bg-[#eff6ff] border border-[#bfdbfe] text-[11px] font-bold text-[#1d4ed8]">
                  Level: {capitalize(user.profile.level)}
                </span>
              )}
              {user.profile.focus && (
                <span className="px-2.5 py-1 rounded-full bg-[#eff6ff] border border-[#bfdbfe] text-[11px] font-bold text-[#1d4ed8]">
                  Focus: {focusLabel(user.profile.focus)}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className={`grid grid-cols-2 gap-3 ${
          user.profile.examDate ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
        }`}
      >
        <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-4">
          <p className="font-display text-3xl font-semibold text-[#3c3c3c] tabular-nums">
            {readingHistory.length}
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a8a8a]">
            Reading tests
          </p>
        </div>
        <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-4">
          <p className="font-display text-3xl font-semibold text-[#3c3c3c] tabular-nums">
            {writingHistory.length}
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a8a8a]">
            Writing tasks
          </p>
        </div>
        <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-4">
          <p className="font-display text-3xl font-semibold text-[#3c3c3c] tabular-nums">
            {bestReading === null ? '–' : bestReading.toFixed(1)}
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a8a8a]">
            Best reading band
          </p>
        </div>
        <div className="rounded-2xl border border-[#e5e7eb] bg-[#ffffff] p-4">
          <p className="font-display text-3xl font-semibold text-[#3c3c3c] tabular-nums">
            {bestWriting === null ? '–' : bestWriting.toFixed(1)}
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a8a8a]">
            Best writing band
          </p>
        </div>
        {user.profile.examDate && daysToExam !== null && (
          <div className="rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-4">
            <p className="font-display text-3xl font-semibold text-[#1d4ed8] tabular-nums">
              {daysToExam >= 0 ? daysToExam : 'Passed'}
            </p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1d4ed8]/70">
              Days until exam
            </p>
          </div>
        )}
      </section>

      {/* Study plan */}
      <section className="rounded-3xl border border-[#e5e7eb] bg-[#ffffff] p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3c3c3c]">Study plan</h2>
            <p className="mt-1 text-sm text-[#8a8a8a]">
              Keep your target and daily rhythm up to date.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onGoHistory}
              className="text-xs font-bold text-[#8a8a8a] hover:text-[#3c3c3c] transition-colors cursor-pointer"
            >
              View records
            </button>
            <button
              type="button"
              onClick={onRestartOnboarding}
              className="text-xs font-bold text-[#1d4ed8] hover:underline cursor-pointer whitespace-nowrap"
            >
              Redo onboarding
            </button>
          </div>
        </div>

        <form className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleSave}>
          <div>
            <label htmlFor="profile-name" className={labelClass}>
              Full name
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="profile-band" className={labelClass}>
              Target band
            </label>
            <select
              id="profile-band"
              value={band}
              onChange={(event) => setBand(event.target.value)}
              className={inputClass}
            >
              <option value="">Not set</option>
              {BAND_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option.toFixed(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-exam-date" className={labelClass}>
              Exam date
            </label>
            <input
              id="profile-exam-date"
              type="date"
              value={examDate}
              onChange={(event) => setExamDate(event.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="profile-level" className={labelClass}>
              Current level
            </label>
            <select
              id="profile-level"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              className={inputClass}
            >
              <option value="">Not set</option>
              <option value="beginner">Beginner (≈ band 4–5)</option>
              <option value="intermediate">Intermediate (≈ band 5.5–6.5)</option>
              <option value="advanced">Advanced (band 7+)</option>
            </select>
          </div>

          <div>
            <label htmlFor="profile-focus" className={labelClass}>
              Focus
            </label>
            <select
              id="profile-focus"
              value={focus}
              onChange={(event) => setFocus(event.target.value)}
              className={inputClass}
            >
              <option value="">Not set</option>
              <option value="reading">Reading</option>
              <option value="writing">Writing</option>
              <option value="both">Both</option>
            </select>
          </div>

          <div>
            <label htmlFor="profile-goal" className={labelClass}>
              Daily goal
            </label>
            <select
              id="profile-goal"
              value={dailyGoal}
              onChange={(event) => setDailyGoal(event.target.value)}
              className={inputClass}
            >
              <option value="1">1 test per day</option>
              <option value="2">2 tests per day</option>
              <option value="3">3 tests per day</option>
            </select>
          </div>

          {saveError && (
            <div
              role="alert"
              className="sm:col-span-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              {saveError}
            </div>
          )}

          <div className="sm:col-span-2 flex items-center gap-3">
            <button
              type="submit"
              className="h-10 px-5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Save changes
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                Saved
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Security */}
      <section className="rounded-3xl border border-[#e5e7eb] bg-[#ffffff] p-6 sm:p-7">
        <h2 className="font-display text-2xl font-semibold text-[#3c3c3c]">Security</h2>
        {isGoogleAccount ? (
          <>
            <p className="mt-1 text-sm text-[#8a8a8a]">
              Your sign-in is managed by Google.
            </p>
            <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-[#e5e7eb] bg-[#f7f9fc] px-4 py-3 text-sm font-semibold text-[#3c3c3c]">
              <GoogleGIcon />
              You sign in with Google.
            </div>
          </>
        ) : (
          <>
            <p className="mt-1 text-sm text-[#8a8a8a]">
              Change the password for this local account.
            </p>

            <form className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3" onSubmit={handleChangePassword}>
              <div>
                <label htmlFor="security-current" className={labelClass}>
                  Current password
                </label>
                <input
                  id="security-current"
                  type="password"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  autoComplete="current-password"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="security-new" className={labelClass}>
                  New password
                </label>
                <input
                  id="security-new"
                  type="password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="security-confirm" className={labelClass}>
                  Confirm new password
                </label>
                <input
                  id="security-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  className={inputClass}
                />
              </div>

              {passwordError && (
                <div
                  role="alert"
                  className="sm:col-span-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
                >
                  {passwordError}
                </div>
              )}

              <div className="sm:col-span-3 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={passwordSaving}
                  className="h-10 px-5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {passwordSaving ? 'Updating…' : 'Update password'}
                </button>
                {passwordSaved && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    Password updated
                  </span>
                )}
              </div>
            </form>
          </>
        )}
      </section>

      {/* Danger zone */}
      <section className="rounded-3xl border border-rose-200 bg-[#ffffff] p-6 sm:p-7">
        <h2 className="font-display text-2xl font-semibold text-rose-800">Danger zone</h2>
        <p className="mt-1 text-sm text-[#8a8a8a]">
          Sign out of this device or remove your local account.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => signOut()}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-[#cfd4da] text-[#3c3c3c] hover:bg-[#3c3c3c] hover:text-white text-sm font-bold transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
          {!deleteOpen && (
            <button
              type="button"
              onClick={() => {
                setDeleteOpen(true);
                setDeleteError(null);
              }}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-rose-300 text-rose-700 hover:bg-rose-50 text-sm font-bold transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Delete account
            </button>
          )}
        </div>

        {deleteOpen && (
          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4">
            <p className="text-xs font-semibold text-rose-800">
              {isGoogleAccount
                ? 'Type your email to confirm.'
                : 'Confirm with your password to delete this account.'}
            </p>
            <div className="mt-3 flex flex-col sm:flex-row gap-2">
              <input
                type={isGoogleAccount ? 'email' : 'password'}
                value={deleteConfirm}
                onChange={(event) => setDeleteConfirm(event.target.value)}
                placeholder={isGoogleAccount ? user.email : 'Your password'}
                autoComplete={isGoogleAccount ? 'email' : 'current-password'}
                aria-label={
                  isGoogleAccount
                    ? 'Email to confirm account deletion'
                    : 'Password to confirm account deletion'
                }
                className={`${inputClass} bg-white`}
              />
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting || !deleteConfirm}
                className="h-11 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {deleting ? 'Deleting…' : 'Delete account'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleteOpen(false);
                  setDeleteConfirm('');
                  setDeleteError(null);
                }}
                className="h-11 px-4 rounded-xl text-sm font-semibold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
            </div>

            {deleteError && (
              <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-700">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                {deleteError}
              </p>
            )}

            <p className="mt-2 text-[11px] text-rose-600">
              Your practice history stays on this device.
            </p>
          </div>
        )}
      </section>

      <p className="text-center text-[11px] text-[#8a8a8a]">
        Accounts are stored locally in this browser.
      </p>
    </div>
  );
};
