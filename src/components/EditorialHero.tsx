import React from 'react';

type HeroTone = 'green' | 'blue' | 'purple' | 'orange' | 'yellow';

interface EditorialHeroProps {
  kicker: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  stats?: { value: React.ReactNode; label: string }[];
  tone?: HeroTone;
  icon?: React.ReactNode;
}

const TONES: Record<HeroTone, string> = {
  green: '#4e8062',
  blue: '#4d8281',
  purple: '#8b77a4',
  orange: '#b58b65',
  yellow: '#a38f53',
};

export const EditorialHero: React.FC<EditorialHeroProps> = ({
  kicker,
  title,
  subtitle,
  actions,
  aside,
  stats,
  tone = 'green',
  icon,
}) => (
  <section
    className="editorial-hero"
    style={{ '--hero-accent': TONES[tone] } as React.CSSProperties}
  >
    <div
      className={
        aside
          ? 'relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start'
          : 'relative'
      }
    >
      <div
        className={
          icon ? 'editorial-hero-copy sm:pr-20' : 'editorial-hero-copy'
        }
      >
        <span className="editorial-hero-kicker">
          {icon && <span aria-hidden="true">{icon}</span>}
          {kicker}
        </span>
        <h1>{title}</h1>
        {subtitle && <p className="editorial-hero-subtitle">{subtitle}</p>}
        {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
        {stats && stats.length > 0 && (
          <dl className="editorial-hero-stats">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {aside}
    </div>
  </section>
);
