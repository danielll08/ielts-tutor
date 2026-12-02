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

export const EditorialHero: React.FC<EditorialHeroProps> = ({
  kicker,
  title,
  subtitle,
  actions,
  aside,
  stats,
  icon,
}) => (
  <section className="editorial-hero">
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
