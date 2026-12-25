'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type PracticeLocale = 'vi' | 'en';

interface PracticeLocaleContextValue {
  locale: PracticeLocale;
  setLocale: (locale: PracticeLocale) => void;
}

const STORAGE_KEY = 'ielts-tutor:practice-locale:v1';

const PracticeLocaleContext =
  createContext<PracticeLocaleContextValue | null>(null);

export function PracticeLocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocale] = useState<PracticeLocale>('vi');
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedLocale = window.localStorage.getItem(STORAGE_KEY);
      if (storedLocale === 'vi' || storedLocale === 'en') {
        setLocale(storedLocale);
      }
    } catch (error) {
      console.error('Failed to read practice language preference:', error);
    }
    setPreferencesLoaded(true);
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch (error) {
      console.error('Failed to save practice language preference:', error);
    }
    document.documentElement.lang = locale;
  }, [locale, preferencesLoaded]);

  return (
    <PracticeLocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </PracticeLocaleContext.Provider>
  );
}

export function usePracticeLocale() {
  const context = useContext(PracticeLocaleContext);
  if (!context) {
    throw new Error('usePracticeLocale must be used within PracticeLocaleProvider');
  }
  return context;
}
