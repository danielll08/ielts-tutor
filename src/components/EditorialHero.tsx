import React from 'react';

interface EditorialHeroProps {
  kicker: string;
  /** Wrap the emphasised phrase in <em> — it renders in accent italic */
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  stats?: { value: React.ReactNode; label: string }[];
}

/** Magazine-style page header: kicker, large serif headline, a strong rule and a row of figures */
export const EditorialHero: React.FC<EditorialHeroProps> = ({ kicker, title, subtitle, actions, aside, stats }) => (
  <section className="pt-2">
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
      <div className="max-w-3xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b0643f]">{kicker}</p>
        <h1 className="mt-3 font-display text-[40px] sm:text-[54px] leading-[1.02] font-semibold text-[#2e2a27] tracking-[-0.02em] [&_em]:italic [&_em]:font-medium [&_em]:text-[#b0643f]">
          {title}
        </h1>
        {subtitle && <p className="mt-4 text-base text-[#6a625b] leading-relaxed max-w-2xl">{subtitle}</p>}
        {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
      </div>
      {aside}
    </div>
    <div className="rule-strong mt-8 border-t border-[#ddd5cb]" />
    {stats && stats.length > 0 && (
      <dl className="grid grid-cols-2 sm:flex sm:divide-x divide-[#ebe4da]">
        {stats.map((s) => (
          <div key={s.label} className="py-4 sm:px-8 first:sm:pl-0">
            <dd className="font-display text-3xl font-semibold text-[#2e2a27] tabular-nums leading-none">{s.value}</dd>
            <dt className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8e857d]">{s.label}</dt>
          </div>
        ))}
      </dl>
    )}
  </section>
);
