import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEFAULT_READING_PASSAGES } from '@/data/defaultReading';
import { SlideLessonRoute } from './SlideLessonRoute';

interface SlideLessonPageProps {
  params: { passageId: string };
}

export function generateStaticParams() {
  return DEFAULT_READING_PASSAGES.map((passage) => ({ passageId: passage.id }));
}

export function generateMetadata({ params }: SlideLessonPageProps): Metadata {
  const passage = DEFAULT_READING_PASSAGES.find(({ id }) => id === params.passageId);
  if (!passage) return { title: 'Bài giảng Reading · IELTS Tutor' };
  return {
    title: `${passage.title} · Bài giảng Reading`,
    description: `Bài giảng dạng slide cho bài IELTS Reading ${passage.title}.`,
  };
}

export default function SlideLessonPage({ params }: SlideLessonPageProps) {
  const passage = DEFAULT_READING_PASSAGES.find(({ id }) => id === params.passageId);
  if (!passage) notFound();
  return <SlideLessonRoute passage={passage} />;
}
