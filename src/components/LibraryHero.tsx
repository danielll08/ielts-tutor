import { ArrowUpRight } from 'lucide-react';
import { LessonCover } from './LessonCover';

interface LibraryHeroProps {
  subject: 'reading' | 'writing';
  title: string;
  description: string;
  stats: { value: React.ReactNode; label: string }[];
  featured: {
    title: string;
    imageUrl?: string;
    imageAlt?: string;
    label: string;
    onSelect: () => void;
  };
}

export function LibraryHero({ subject, title, description, stats, featured }: LibraryHeroProps) {
  return (
    <section className={`library-hero library-hero--${subject}`} aria-label={`${subject} practice introduction`}>
      <div className="library-hero-content">
        <h1>{title}</h1>
        <p className="library-hero-description">{description}</p>
        <dl className="library-stats">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <button
        type="button"
        onClick={featured.onSelect}
        className="library-feature group"
        aria-label={subject === 'reading' ? `Practise passage: ${featured.title}` : `Practise ${featured.title}`}
      >
        <LessonCover
          src={featured.imageUrl}
          alt={featured.imageAlt}
          subject={subject}
          sizes="(max-width: 767px) 100vw, 560px"
          priority
        />
        <span className="library-feature-copy">
          <span>
            <span className="library-feature-topic">{featured.label}</span>
            <span className="library-feature-title">{featured.title}</span>
          </span>
          {subject === 'reading' ? (
            <span className="library-feature-cta">Practise passage <ArrowUpRight size={16} aria-hidden="true" /></span>
          ) : (
            <span className="library-feature-arrow"><ArrowUpRight size={23} aria-hidden="true" /></span>
          )}
        </span>
      </button>
    </section>
  );
}
