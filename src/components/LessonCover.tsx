'use client';

import Image from 'next/image';
import { useState } from 'react';

interface LessonCoverProps {
  src?: string;
  alt?: string;
  subject?: 'reading' | 'writing';
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** A responsive, locally hosted cover with a photographic fallback for new topics. */
export function LessonCover({
  src,
  alt = '',
  subject = 'reading',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px',
  priority = false,
  className = '',
}: LessonCoverProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const fallback = `/images/library/${subject === 'reading' ? 'flower-power' : 'remote-working'}.webp`;
  const imageSrc = src && src !== failedSrc ? src : fallback;

  return (
    <span className={`lesson-cover ${className}`}>
      <Image
        src={imageSrc}
        alt={imageSrc === src ? alt : ''}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        onError={() => {
          if (imageSrc !== fallback) setFailedSrc(imageSrc);
        }}
      />
    </span>
  );
}
