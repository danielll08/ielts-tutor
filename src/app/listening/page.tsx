'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, AudioLines, BookOpen, Clock3, Headphones, ListChecks, Mic } from 'lucide-react';
import { LISTENING_TESTS } from '@/data/listening';
import { ThemeToggle } from '@/components/ThemeToggle';
import { usePracticeLocale } from '@/components/PracticeLocaleProvider';
import PracticeLanguageToggle from '@/components/PracticeLanguageToggle';

const copy = {
  vi: {
    title: 'Luyện nghe IELTS',
    description: 'Luyện tập với bốn phần ghi âm trong mỗi đề. Sau khi nộp bài, bạn có thể xem bản chép lời và lời giải cho từng câu.',
    skills: 'Các kỹ năng',
    listening: 'Nghe',
    speaking: 'Nói',
    overview: 'Tổng quan',
    structure: 'Cấu trúc bài thi',
    sections: '4 phần',
    questions: '40 câu hỏi',
    time: '40 phút luyện tập',
    library: 'Đề luyện tập',
    tests: (count: number) => `Có ${count} đề`,
    empty: 'Hiện chưa có đề luyện nghe.',
    return: 'Quay lại không gian học tập',
    recordings: 'phần ghi âm',
    questionCount: 'câu hỏi',
    start: 'Bắt đầu luyện tập',
  },
  en: {
    title: 'IELTS Listening practice',
    description: 'Practise with four audio sections in each test. After submitting, review the transcript and explanations for every question.',
    skills: 'Skills',
    listening: 'Listening',
    speaking: 'Speaking',
    overview: 'Overview',
    structure: 'Test format',
    sections: '4 sections',
    questions: '40 questions',
    time: '40 minutes',
    library: 'Practice tests',
    tests: (count: number) => `${count} ${count === 1 ? 'test' : 'tests'}`,
    empty: 'There are no listening tests yet.',
    return: 'Return to your study space',
    recordings: 'audio sections',
    questionCount: 'questions',
    start: 'Start practice',
  },
} as const;

export default function ListeningLibrary() {
  const { locale } = usePracticeLocale();
  const text = copy[locale];

  useEffect(() => {
    document.title = `${text.title} · IELTS Tutor`;
  }, [text.title]);

  return (
    <>
      <header className="listen-library-header">
        <div className="listen-wrap">
          <Link href="/" className="listen-brand">
            <span><BookOpen size={20} aria-hidden="true" /></span>
            IELTS Tutor
          </Link>
          <nav aria-label={text.skills}>
            <Link href="/listening" aria-current="page"><Headphones size={16} aria-hidden="true" /> {text.listening}</Link>
            <Link href="/speaking"><Mic size={16} aria-hidden="true" /> {text.speaking}</Link>
            <PracticeLanguageToggle />
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="listen-wrap listen-library">
        <Link href="/" className="listen-back"><ArrowLeft size={17} aria-hidden="true" /> {text.overview}</Link>
        <section className="listen-hero" aria-labelledby="listening-title">
          <div className="listen-hero-copy">
            <h1 id="listening-title">{text.title}</h1>
            <p>{text.description}</p>
            <ul aria-label={text.structure} className="listen-format">
              <li><AudioLines size={17} aria-hidden="true" /> {text.sections}</li>
              <li><ListChecks size={17} aria-hidden="true" /> {text.questions}</li>
              <li><Clock3 size={17} aria-hidden="true" /> {text.time}</li>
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
            <h2 id="listening-library-title">{text.library}</h2>
            <span>{text.tests(LISTENING_TESTS.length)}</span>
          </div>
          {LISTENING_TESTS.length === 0 ? (
            <p className="listen-empty">{text.empty} <Link href="/">{text.return}</Link>.</p>
          ) : (
            <ul className="listen-library-grid">
              {LISTENING_TESTS.map((test) => (
                <li key={test.id}>
                  <Link className="listen-test-card" href={`/listening/${encodeURIComponent(test.id)}`}>
                    <span className="listen-card-icon"><Headphones size={20} aria-hidden="true" /></span>
                    <h3 lang="en">{test.title}</h3>
                    <p>{test.sections.length} {text.recordings} · {test.sections.reduce((count, section) => (
                      count + section.groups.reduce((sum, group) => sum + group.questions.length, 0)
                    ), 0)} {text.questionCount}</p>
                    <span className="listen-card-action">{text.start} <ArrowRight size={17} aria-hidden="true" /></span>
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
