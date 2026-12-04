import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LISTENING_TESTS } from '@/data/listening';
import { ListeningPractice } from '@/components/listening/ListeningPractice';

type PracticeRoute = { params: { testId: string } };

export function generateMetadata({ params }: PracticeRoute): Metadata {
  const test = LISTENING_TESTS.find(({ id }) => id === params.testId);
  return { title: test ? `${test.title} · IELTS Listening` : 'Listening test unavailable · IELTS Tutor' };
}

export default function ListeningTestPage({ params }: PracticeRoute) {
  const test = LISTENING_TESTS.find(({ id }) => id === params.testId);
  if (!test) notFound();

  return <ListeningPractice key={test.id} test={test} />;
}
