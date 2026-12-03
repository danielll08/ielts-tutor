'use client';

import { useRouter } from 'next/navigation';
import { ReadingPassage } from '@/types/reading';
import { SlideLessonDeck } from '@/components/slides/SlideLessonDeck';

export function SlideLessonRoute({ passage }: { passage: ReadingPassage }) {
  const router = useRouter();

  const close = () => {
    if (window.history.length > 1) router.back();
    else router.push('/');
  };

  return <SlideLessonDeck passage={passage} onClose={close} />;
}
