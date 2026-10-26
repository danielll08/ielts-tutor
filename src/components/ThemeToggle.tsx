'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { THEME_STORAGE_KEY } from '@/lib/theme';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const [isDark, setIsDark] = useState(false);

  // Mounted only in a test room: restore the saved exam theme, and go back to light when the room closes
  useEffect(() => {
    let saved = false;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch (e) {}
    setIsDark(saved);
    document.documentElement.classList.toggle('dark', saved);
    return () => document.documentElement.classList.remove('dark');
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
    } catch (e) {
      console.error('Failed to save theme preference:', e);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`w-9 h-9 flex items-center justify-center rounded-xl border border-stone-200 bg-[#ffffff] text-stone-600 hover:text-stone-900 hover:bg-stone-50 transition-colors cursor-pointer ${className}`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};
