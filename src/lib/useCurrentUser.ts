'use client';

import { useEffect, useState } from 'react';
import { getCurrentUser, PublicUser } from '@/lib/auth';

/** Subscribes to local account changes and returns the signed-in user, or null. */
export const useCurrentUser = (): PublicUser | null => {
  const [user, setUser] = useState<PublicUser | null>(null);

  useEffect(() => {
    const sync = () => setUser(getCurrentUser());

    sync();
    window.addEventListener('ielts-auth-change', sync);
    window.addEventListener('storage', sync);

    return () => {
      window.removeEventListener('ielts-auth-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return user;
};
