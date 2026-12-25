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
  'h-11 w-full rounded-xl border border-[var(--ui-line)] bg-[var(--ui-surface)] px-3.5 text-sm text-[var(--ui-heading)] placeholder:text-[var(--ui-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]/20 focus:border-[var(--ui-accent)] transition-colors';

const labelClass = 'block text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ui-muted)] mb-1.5';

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

const levelLabel = (level: 'beginner' | 'intermediate' | 'advanced') =>
  ({ beginner: 'Cơ bản', intermediate: 'Trung cấp', advanced: 'Nâng cao' })[level];

const focusLabel = (focus: 'reading' | 'writing' | 'both') =>
  focus === 'both' ? 'Đọc & Viết' : focus === 'reading' ? 'Đọc' : 'Viết';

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
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="workspace-empty-state px-6 py-16">
          <div className="workspace-empty-icon">
            <UserCircle size={24} aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold text-[var(--ui-heading)]">
            Đăng nhập để xem hồ sơ
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--ui-muted)]">
            Lưu band mục tiêu, ngày thi và kế hoạch học trên thiết bị này.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth('signin')}
              className="study-button study-button--primary"
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="study-button study-button--quiet"
            >
              Tạo tài khoản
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
      : date.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });
  })();

  const isGoogleAccount = user.authProvider === 'google';

  const bestReading = readingHistory.length
    ? Math.max(...readingHistory.map((item) => item.percentage))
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
      setSaveError(err instanceof Error ? err.message : 'Không thể lưu hồ sơ.');
    }
  };

  const handleChangePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    setPasswordError(null);
    setPasswordSaved(false);

    if (newPassword !== confirmPassword) {
      setPasswordError('Mật khẩu mới không khớp.');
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
        err instanceof Error ? err.message : 'Không thể cập nhật mật khẩu. Vui lòng thử lại.'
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
        err instanceof Error ? err.message : 'Không thể xóa tài khoản. Vui lòng thử lại.'
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Cover + identity */}
      <section>
        <div className="h-36 rounded-3xl bg-[var(--ui-accent-deep,var(--ui-accent))]" />
        <div className="px-2 sm:px-6">
          <div className="-mt-12 flex items-end gap-4">
            {user.picture ? (
              <img
                src={user.picture}
                alt=""
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-full object-cover ring-4 ring-[var(--ui-subtle)] flex-shrink-0"
              />
            ) : (
              <span
                className="w-24 h-24 rounded-full ring-4 ring-[var(--ui-subtle)] text-white text-2xl font-bold flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: user.avatarColor }}
              >
                {initialsFor(user.name)}
              </span>
            )}
          </div>

          <div className="mt-3">
            <h1 className="font-display text-3xl font-semibold text-[var(--ui-heading)]">{user.name}</h1>
            <p className="text-sm text-[var(--ui-muted)]">{user.email}</p>
            {memberSince && <p className="mt-1 text-xs text-[var(--ui-muted)]">Thành viên từ {memberSince}</p>}

            <div className="mt-3 flex flex-wrap gap-2">
              {user.profile.targetBand !== null && (
                <span className="px-2.5 py-1 rounded-full bg-[var(--ui-tint)] border border-[var(--ui-accent)] text-[11px] font-bold text-[var(--ui-accent)]">
                  Band mục tiêu {user.profile.targetBand.toFixed(1)}
                </span>
              )}
              {user.profile.level && (
                <span className="px-2.5 py-1 rounded-full bg-[var(--ui-tint)] border border-[var(--ui-accent)] text-[11px] font-bold text-[var(--ui-accent)]">
                  Trình độ: {levelLabel(user.profile.level)}
                </span>
              )}
              {user.profile.focus && (
                <span className="px-2.5 py-1 rounded-full bg-[var(--ui-tint)] border border-[var(--ui-accent)] text-[11px] font-bold text-[var(--ui-accent)]">
                  Ưu tiên: {focusLabel(user.profile.focus)}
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
        <div className="rounded-2xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-4">
          <p className="font-display text-3xl font-semibold text-[var(--ui-heading)] tabular-nums">
            {readingHistory.length}
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]">
            Bài Đọc
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-4">
          <p className="font-display text-3xl font-semibold text-[var(--ui-heading)] tabular-nums">
            {writingHistory.length}
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]">
            Bài Viết
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-4">
          <p className="font-display text-3xl font-semibold text-[var(--ui-heading)] tabular-nums">
            {bestReading === null ? '–' : `${bestReading}%`}
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]">
            Độ chính xác Đọc cao nhất
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-4">
          <p className="font-display text-3xl font-semibold text-[var(--ui-heading)] tabular-nums">
            {bestWriting === null ? '–' : bestWriting.toFixed(1)}
          </p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]">
            Band Viết cao nhất
          </p>
        </div>
        {user.profile.examDate && daysToExam !== null && (
          <div className="rounded-2xl border border-[var(--ui-accent)] bg-[var(--ui-tint)] p-4">
            <p className="font-display text-3xl font-semibold text-[var(--ui-accent)] tabular-nums">
              {daysToExam >= 0 ? daysToExam : 'Đã qua'}
            </p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-accent)]/70">
              Ngày đến kỳ thi
            </p>
          </div>
        )}
      </section>

      {/* Study plan */}
      <section className="rounded-3xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--ui-heading)]">Kế hoạch học tập</h2>
            <p className="mt-1 text-sm text-[var(--ui-muted)]">
              Cập nhật mục tiêu và nhịp độ học mỗi ngày.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onGoHistory}
              className="text-xs font-bold text-[var(--ui-muted)] hover:text-[var(--ui-heading)] transition-colors cursor-pointer"
            >
              Xem lịch sử
            </button>
            <button
              type="button"
              onClick={onRestartOnboarding}
              className="text-xs font-bold text-[var(--ui-accent)] hover:underline cursor-pointer whitespace-nowrap"
            >
              Thiết lập lại kế hoạch
            </button>
          </div>
        </div>

        <form className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleSave}>
          <div>
            <label htmlFor="profile-name" className={labelClass}>
              Họ và tên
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
              Band mục tiêu
            </label>
            <select
              id="profile-band"
              value={band}
              onChange={(event) => setBand(event.target.value)}
              className={inputClass}
            >
              <option value="">Chưa đặt</option>
              {BAND_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option.toFixed(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-exam-date" className={labelClass}>
              Ngày thi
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
              Trình độ hiện tại
            </label>
            <select
              id="profile-level"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              className={inputClass}
            >
              <option value="">Chưa đặt</option>
              <option value="beginner">Cơ bản (≈ band 4–5)</option>
              <option value="intermediate">Trung cấp (≈ band 5.5–6.5)</option>
              <option value="advanced">Nâng cao (band 7+)</option>
            </select>
          </div>

          <div>
            <label htmlFor="profile-focus" className={labelClass}>
              Kỹ năng ưu tiên
            </label>
            <select
              id="profile-focus"
              value={focus}
              onChange={(event) => setFocus(event.target.value)}
              className={inputClass}
            >
              <option value="">Chưa đặt</option>
              <option value="reading">Đọc</option>
              <option value="writing">Viết</option>
              <option value="both">Cả hai</option>
            </select>
          </div>

          <div>
            <label htmlFor="profile-goal" className={labelClass}>
              Mục tiêu mỗi ngày
            </label>
            <select
              id="profile-goal"
              value={dailyGoal}
              onChange={(event) => setDailyGoal(event.target.value)}
              className={inputClass}
            >
              <option value="1">1 bài mỗi ngày</option>
              <option value="2">2 bài mỗi ngày</option>
              <option value="3">3 bài mỗi ngày</option>
            </select>
          </div>

          {saveError && (
            <div
              role="alert"
              className="sm:col-span-2 rounded-xl border border-[var(--ui-danger)] bg-[var(--ui-danger-tint)] px-3.5 py-2.5 text-xs font-medium text-[var(--ui-danger)]"
            >
              {saveError}
            </div>
          )}

          <div className="sm:col-span-2 flex items-center gap-3">
            <button
              type="submit"
              className="h-10 px-5 rounded-xl bg-[var(--ui-accent)] hover:bg-[var(--ui-accent)] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Lưu thay đổi
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ui-success)]">
                <CheckCircle2 className="w-4 h-4" />
                Đã lưu
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Security */}
      <section className="rounded-3xl border border-[var(--ui-line)] bg-[var(--ui-surface)] p-6 sm:p-7">
        <h2 className="font-display text-2xl font-semibold text-[var(--ui-heading)]">Bảo mật</h2>
        {isGoogleAccount ? (
          <>
            <p className="mt-1 text-sm text-[var(--ui-muted)]">
              Thông tin đăng nhập của bạn được Google quản lý.
            </p>
            <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-[var(--ui-line)] bg-[var(--ui-subtle)] px-4 py-3 text-sm font-semibold text-[var(--ui-heading)]">
              <GoogleGIcon />
              Bạn đang đăng nhập bằng Google.
            </div>
          </>
        ) : (
          <>
            <p className="mt-1 text-sm text-[var(--ui-muted)]">
              Đổi mật khẩu cho tài khoản trên thiết bị này.
            </p>

            <form className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3" onSubmit={handleChangePassword}>
              <div>
                <label htmlFor="security-current" className={labelClass}>
                  Mật khẩu hiện tại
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
                  Mật khẩu mới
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
                  Xác nhận mật khẩu mới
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
                  className="sm:col-span-3 rounded-xl border border-[var(--ui-danger)] bg-[var(--ui-danger-tint)] px-3.5 py-2.5 text-xs font-medium text-[var(--ui-danger)]"
                >
                  {passwordError}
                </div>
              )}

              <div className="sm:col-span-3 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={passwordSaving}
                  className="h-10 px-5 rounded-xl bg-[var(--ui-accent)] hover:bg-[var(--ui-accent)] text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {passwordSaving ? 'Đang cập nhật…' : 'Cập nhật mật khẩu'}
                </button>
                {passwordSaved && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ui-success)]">
                    <CheckCircle2 className="w-4 h-4" />
                    Đã cập nhật mật khẩu
                  </span>
                )}
              </div>
            </form>
          </>
        )}
      </section>

      {/* Danger zone */}
      <section className="rounded-3xl border border-[var(--ui-danger)] bg-[var(--ui-surface)] p-6 sm:p-7">
        <h2 className="font-display text-2xl font-semibold text-[var(--ui-danger)]">Khu vực nguy hiểm</h2>
        <p className="mt-1 text-sm text-[var(--ui-muted)]">
          Đăng xuất khỏi thiết bị này hoặc xóa tài khoản cục bộ.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => signOut()}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-[var(--ui-field-line)] text-[var(--ui-heading)] hover:bg-[var(--ui-heading)] hover:text-white text-sm font-bold transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Đăng xuất
          </button>
          {!deleteOpen && (
            <button
              type="button"
              onClick={() => {
                setDeleteOpen(true);
                setDeleteError(null);
              }}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-[var(--ui-danger)] text-[var(--ui-danger)] hover:bg-[var(--ui-danger-tint)] text-sm font-bold transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Xóa tài khoản
            </button>
          )}
        </div>

        {deleteOpen && (
          <div className="mt-4 rounded-2xl border border-[var(--ui-danger)] bg-[var(--ui-danger-tint)] p-4">
            <p className="text-xs font-semibold text-[var(--ui-danger)]">
              {isGoogleAccount
                ? 'Nhập email để xác nhận.'
                : 'Nhập mật khẩu để xác nhận xóa tài khoản.'}
            </p>
            <div className="mt-3 flex flex-col sm:flex-row gap-2">
              <input
                type={isGoogleAccount ? 'email' : 'password'}
                value={deleteConfirm}
                onChange={(event) => setDeleteConfirm(event.target.value)}
                placeholder={isGoogleAccount ? user.email : 'Mật khẩu'}
                autoComplete={isGoogleAccount ? 'email' : 'current-password'}
                aria-label={
                  isGoogleAccount
                    ? 'Email xác nhận xóa tài khoản'
                    : 'Mật khẩu xác nhận xóa tài khoản'
                }
                className={`${inputClass} bg-[var(--ui-surface)]`}
              />
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting || !deleteConfirm}
                className="h-11 px-4 rounded-xl bg-[var(--ui-danger)] hover:bg-[var(--ui-danger)] text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {deleting ? 'Đang xóa…' : 'Xóa tài khoản'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleteOpen(false);
                  setDeleteConfirm('');
                  setDeleteError(null);
                }}
                className="h-11 px-4 rounded-xl text-sm font-semibold text-[var(--ui-danger)] hover:bg-[var(--ui-danger-tint)] transition-colors cursor-pointer whitespace-nowrap"
              >
                Hủy
              </button>
            </div>

            {deleteError && (
              <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[var(--ui-danger)]">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                {deleteError}
              </p>
            )}

            <p className="mt-2 text-[11px] text-[var(--ui-danger)]">
              Lịch sử luyện tập vẫn được lưu trên thiết bị này.
            </p>
          </div>
        )}
      </section>

      <p className="text-center text-[11px] text-[var(--ui-muted)]">
        Tài khoản được lưu cục bộ trong trình duyệt này.
      </p>
    </div>
  );
};
