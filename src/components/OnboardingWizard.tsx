'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { PublicUser, updateProfile } from '@/lib/auth';

interface OnboardingWizardProps {
  open: boolean;
  user: PublicUser;
  onDone: () => void;
}

const BANDS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5];

const LEVELS: { id: 'beginner' | 'intermediate' | 'advanced'; title: string; desc: string }[] = [
  { id: 'beginner', title: 'Beginner', desc: 'Around band 4–5' },
  { id: 'intermediate', title: 'Intermediate', desc: 'Around band 5.5–6.5' },
  { id: 'advanced', title: 'Advanced', desc: 'Band 7 and above' },
];

const FOCUSES: { id: 'reading' | 'writing' | 'both'; title: string; desc: string }[] = [
  { id: 'reading', title: 'Reading', desc: 'Speed and question strategies' },
  { id: 'writing', title: 'Writing', desc: 'Task 1 and Task 2 feedback' },
  { id: 'both', title: 'Both', desc: 'A balanced study plan' },
];

const todayInput = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
};

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ open, user, onDone }) => {
  const [step, setStep] = useState(1);
  const [targetBand, setTargetBand] = useState<number | null>(null);
  const [examDate, setExamDate] = useState('');
  const [noExam, setNoExam] = useState(false);
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced' | null>(null);
  const [focus, setFocus] = useState<'reading' | 'writing' | 'both' | null>(null);
  const [dailyGoal, setDailyGoal] = useState(2);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setStep(1);
    setTargetBand(user.profile.targetBand);
    setExamDate(user.profile.examDate);
    setNoExam(!user.profile.examDate);
    setLevel(user.profile.level);
    setFocus(user.profile.focus);
    setDailyGoal(user.profile.dailyGoal || 2);
    setError(null);
    // Re-seed only when the wizard opens; edits inside the wizard must not reset it.
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const canContinue =
    step === 1 ? targetBand !== null : step === 2 ? level !== null : focus !== null;

  const finish = () => {
    setError(null);
    try {
      updateProfile({
        profile: {
          targetBand,
          examDate: noExam ? '' : examDate,
          level,
          focus,
          dailyGoal,
          onboarded: true,
        },
      });
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save your plan. Please try again.');
    }
  };

  const handleSkip = () => {
    try {
      updateProfile({ profile: { onboarded: true } });
    } catch {
      // Storage may be unavailable; still let the user into the app.
    }
    onDone();
  };

  const next = () => {
    if (!canContinue) return;
    if (step < 3) setStep(step + 1);
    else finish();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2a27]/40 backdrop-blur-sm p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        className="w-full max-w-xl rounded-3xl bg-[#fffdf9] shadow-2xl border border-[#ebe4da] p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b0643f]">
            Step {step} of 3
          </p>
          <button
            type="button"
            onClick={handleSkip}
            className="text-xs font-semibold text-[#8e857d] hover:text-[#2e2a27] transition-colors cursor-pointer"
          >
            Skip for now
          </button>
        </div>

        <div className="mt-3 flex gap-1.5">
          {[1, 2, 3].map((segment) => (
            <span
              key={segment}
              className={`h-1.5 flex-1 rounded-full ${
                segment <= step ? 'bg-[#b0643f]' : 'bg-[#ebe4da]'
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="mt-7">
            <h2 id="onboarding-title" className="font-display text-2xl font-semibold text-[#2e2a27]">
              What band are you aiming for?
            </h2>
            <p className="mt-1 text-sm text-[#8e857d]">Pick the score you are working towards.</p>

            <div className="mt-5 grid grid-cols-4 gap-2">
              {BANDS.map((band) => {
                const isSelected = targetBand === band;
                return (
                  <button
                    key={band}
                    type="button"
                    onClick={() => setTargetBand(band)}
                    className={`h-11 rounded-xl text-sm font-bold tabular-nums border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#b0643f] text-white border-[#b0643f]'
                        : 'bg-[#fffdf9] text-[#2e2a27] border-[#ebe4da] hover:border-[#e8c9b4] hover:bg-[#f6ece3]'
                    }`}
                  >
                    {band.toFixed(1)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-7">
            <h2 id="onboarding-title" className="font-display text-2xl font-semibold text-[#2e2a27]">
              When is your exam?
            </h2>
            <p className="mt-1 text-sm text-[#8e857d]">We will shape your weekly plan around the date.</p>

            <div className="mt-4">
              <label
                htmlFor="onboarding-exam-date"
                className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#6a625b] mb-1.5"
              >
                Exam date
              </label>
              <div className="relative">
                <CalendarDays className="w-4 h-4 text-[#8e857d] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="onboarding-exam-date"
                  type="date"
                  value={examDate}
                  min={todayInput()}
                  disabled={noExam}
                  onChange={(event) => setExamDate(event.target.value)}
                  className="h-11 w-full rounded-xl border border-[#ebe4da] bg-[#fffdf9] pl-9 pr-3 text-sm text-[#2e2a27] focus:outline-none focus:ring-2 focus:ring-[#b0643f]/20 focus:border-[#c47f5c] disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
              <label className="mt-2.5 inline-flex items-center gap-2 text-xs font-medium text-[#6a625b] cursor-pointer">
                <input
                  type="checkbox"
                  checked={noExam}
                  onChange={(event) => {
                    setNoExam(event.target.checked);
                    if (event.target.checked) setExamDate('');
                  }}
                  className="accent-[#b0643f]"
                />
                Not booked yet
              </label>
            </div>

            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.08em] text-[#6a625b]">
              Your current level
            </p>
            <div className="mt-2 space-y-2">
              {LEVELS.map((item) => {
                const isSelected = level === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLevel(item.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#b0643f] bg-[#f6ece3]'
                        : 'border-[#ebe4da] bg-[#fffdf9] hover:border-[#e8c9b4]'
                    }`}
                  >
                    <span>
                      <span
                        className={`block text-sm font-bold ${
                          isSelected ? 'text-[#8f4f31]' : 'text-[#2e2a27]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="block text-xs text-[#8e857d]">{item.desc}</span>
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full border flex-shrink-0 ${
                        isSelected
                          ? 'bg-[#b0643f] border-[#b0643f]'
                          : 'border-[#d3c9bc] bg-[#fffdf9]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="mt-7">
            <h2 id="onboarding-title" className="font-display text-2xl font-semibold text-[#2e2a27]">
              What should we focus on?
            </h2>
            <p className="mt-1 text-sm text-[#8e857d]">We will put the extra practice where it counts.</p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {FOCUSES.map((item) => {
                const isSelected = focus === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFocus(item.id)}
                    className={`rounded-xl border px-3 py-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#b0643f] bg-[#f6ece3]'
                        : 'border-[#ebe4da] bg-[#fffdf9] hover:border-[#e8c9b4]'
                    }`}
                  >
                    <span
                      className={`block text-sm font-bold ${
                        isSelected ? 'text-[#8f4f31]' : 'text-[#2e2a27]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[11px] leading-snug text-[#8e857d]">
                      {item.desc}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.08em] text-[#6a625b]">
              Daily goal
            </p>
            <div className="mt-2 inline-flex rounded-xl border border-[#ebe4da] bg-[#f6f2eb] p-1">
              {[1, 2, 3].map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => setDailyGoal(goal)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    dailyGoal === goal
                      ? 'bg-[#b0643f] text-white'
                      : 'text-[#6a625b] hover:text-[#2e2a27]'
                  }`}
                >
                  {goal}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-[#8e857d]">
              {dailyGoal} test{dailyGoal === 1 ? '' : 's'} per day
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
          >
            {error}
          </div>
        )}

        <div className="mt-7 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((current) => Math.max(1, current - 1))}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-[#6a625b] hover:text-[#2e2a27] hover:bg-[#f6f2eb] transition-colors cursor-pointer ${
              step === 1 ? 'invisible' : ''
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            type="button"
            onClick={next}
            disabled={!canContinue}
            className="px-5 py-2.5 rounded-xl bg-[#b0643f] hover:bg-[#8f4f31] text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {step === 3 ? 'Start practising' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};
