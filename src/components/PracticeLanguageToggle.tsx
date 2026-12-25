'use client';

import { usePracticeLocale } from '@/components/PracticeLocaleProvider';

export default function PracticeLanguageToggle() {
  const { locale, setLocale } = usePracticeLocale();
  const label = locale === 'vi' ? 'Ngôn ngữ giao diện' : 'Interface language';

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex shrink-0 rounded-lg border border-[var(--ui-line)] bg-[var(--ui-surface)] p-1"
    >
      {(['vi', 'en'] as const).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={locale === option}
          onClick={() => setLocale(option)}
          className={`min-h-9 min-w-9 rounded-md px-1.5 text-[11px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-accent)] ${
            locale === option
              ? 'bg-[var(--ui-accent)] text-[var(--ui-on-accent)]'
              : 'text-[var(--ui-muted)] hover:bg-[var(--ui-tint)] hover:text-[var(--ui-heading)]'
          }`}
        >
          {option === 'vi' ? 'VIE' : 'ENG'}
        </button>
      ))}
    </div>
  );
}
