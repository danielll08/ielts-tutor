import React from 'react';

type HeroTone = 'green' | 'blue' | 'purple' | 'orange' | 'yellow';

interface EditorialHeroProps {
  kicker: string;
  /** Wrap the emphasised phrase in <em> — it renders in the tone colour, not italic */
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  stats?: { value: React.ReactNode; label: string }[];
  tone?: HeroTone;
  icon?: React.ReactNode;
}

const TONES: Record<HeroTone, { solid: string; text: string; em: string }> = {
  green: { solid: '#58cc02', text: 'text-[#46a302]', em: '[&_em]:text-[#46a302]' },
  blue: { solid: '#1cb0f6', text: 'text-[#1899d6]', em: '[&_em]:text-[#1899d6]' },
  purple: { solid: '#ce82ff', text: 'text-[#a560e8]', em: '[&_em]:text-[#a560e8]' },
  orange: { solid: '#ff9600', text: 'text-[#e08600]', em: '[&_em]:text-[#e08600]' },
  yellow: { solid: '#ffc800', text: 'text-[#b38600]', em: '[&_em]:text-[#b38600]' },
};

/** Playful page header: a white card with soft tone blobs, a headline and pill-shaped figures */
export const EditorialHero: React.FC<EditorialHeroProps> = ({
  kicker,
  title,
  subtitle,
  actions,
  aside,
  stats,
  tone = 'green',
  icon,
}) => {
  const toneStyle = TONES[tone];

  return (
    <section className="relative overflow-hidden rounded-3xl border-2 border-[#e5e7eb] bg-white p-6 shadow-sm animate-pop-in sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full"
        style={{ backgroundColor: toneStyle.solid, opacity: 0.12 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-24 top-20 h-24 w-24 rounded-full"
        style={{ backgroundColor: toneStyle.solid, opacity: 0.1 }}
      />

      {icon && (
        <div
          className="absolute right-6 top-6 z-10 hidden h-16 w-16 items-center justify-center rounded-2xl text-white shadow-sm sm:flex"
          style={{ backgroundColor: toneStyle.solid }}
        >
          {icon}
        </div>
      )}

      <div
        className={
          aside
            ? 'relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start'
            : 'relative'
        }
      >
        <div className={`max-w-3xl ${icon ? 'sm:pr-20' : ''}`}>
          <p className={`text-xs font-extrabold uppercase tracking-widest ${toneStyle.text}`}>
            {kicker}
          </p>
          <h1
            className={`mt-2 font-black text-[34px] leading-[1.05] text-[#3c3c3c] sm:text-[46px] ${toneStyle.em} [&_em]:not-italic`}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#6b6b6b] sm:text-lg">
              {subtitle}
            </p>
          )}
          {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}

          {stats && stats.length > 0 && (
            <dl className="mt-6 flex flex-wrap gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border-2 border-[#e5e7eb] px-4 py-3"
                >
                  <dd className="text-2xl font-black leading-none text-[#3c3c3c] tabular-nums">
                    {s.value}
                  </dd>
                  <dt className="mt-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#8a8a8a]">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          )}
        </div>
        {aside}
      </div>
    </section>
  );
};
