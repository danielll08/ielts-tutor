import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, AudioLines, BookOpen, Clock3, Headphones, ListChecks, Mic } from 'lucide-react';
import { LISTENING_TESTS } from '@/data/listening';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function ListeningLibrary() {
  return (
    <>
      <header className="listen-library-header">
        <div className="listen-wrap">
          <Link href="/" className="listen-brand">
            <span><BookOpen size={20} aria-hidden="true" /></span>
            IELTS Tutor
          </Link>
          <nav aria-label="Study modules">
            <Link href="/listening" aria-current="page"><Headphones size={16} aria-hidden="true" /> Listening</Link>
            <Link href="/speaking"><Mic size={16} aria-hidden="true" /> Speaking</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="listen-wrap listen-library">
        <Link href="/" className="listen-back"><ArrowLeft size={17} aria-hidden="true" /> Overview</Link>
        <section className="listen-hero" aria-labelledby="listening-title">
          <div className="listen-hero-copy">
            <h1 id="listening-title">IELTS Listening</h1>
            <p>Practise with four recordings per test. Review the transcript and see why each answer is correct once you submit.</p>
            <ul aria-label="Test format" className="listen-format">
              <li><AudioLines size={17} aria-hidden="true" /> 4 parts</li>
              <li><ListChecks size={17} aria-hidden="true" /> 40 questions</li>
              <li><Clock3 size={17} aria-hidden="true" /> 40 min practice</li>
            </ul>
          </div>
          <Image
            className="listen-hero-image"
            src="/images/library/international-students.webp"
            alt=""
            width={558}
            height={252}
            sizes="(max-width: 740px) calc(100vw - 68px), 480px"
            priority
          />
        </section>
        <section className="listen-library-section" aria-labelledby="listening-library-title">
          <div className="listen-library-heading">
            <h2 id="listening-library-title">Practice tests</h2>
            <span>{LISTENING_TESTS.length} {LISTENING_TESTS.length === 1 ? 'test' : 'tests'} available</span>
          </div>
          {LISTENING_TESTS.length === 0 ? (
            <p className="listen-empty">No Listening tests are available yet. <Link href="/">Return to the study workspace</Link>.</p>
          ) : (
            <ul className="listen-library-grid">
              {LISTENING_TESTS.map((test) => (
                <li key={test.id}>
                  <Link className="listen-test-card" href={`/listening/${encodeURIComponent(test.id)}`}>
                    <span className="listen-card-icon"><Headphones size={20} aria-hidden="true" /></span>
                    <h3>{test.title}</h3>
                    <p>{test.sections.length} recordings · {test.sections.reduce((count, section) => (
                      count + section.groups.reduce((sum, group) => sum + group.questions.length, 0)
                    ), 0)} questions</p>
                    <span className="listen-card-action">Start practice <ArrowRight size={17} aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
