'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';

interface SelectionLookupTooltipProps {
  onLookup: (word: string) => void;
}

export const SelectionLookupTooltip: React.FC<SelectionLookupTooltipProps> = ({ onLookup }) => {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);

  useEffect(() => {
    const handleMouseUp = () => {
      // Small timeout to allow selection to finalize
      setTimeout(() => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed) {
          setSelectedWord(null);
          setCoords(null);
          return;
        }

        const text = selection.toString().trim();
        // Check if it's a reasonable word or short compound (2 to 35 chars, no excessive spaces)
        if (text.length >= 2 && text.length <= 35 && !text.includes('\n')) {
          const cleanText = text.replace(/^[.,/#!$%^&*;:{}=\-_`~()'"“”‘’]+|[.,/#!$%^&*;:{}=\-_`~()'"“”‘’]+$/g, '');
          if (cleanText.length >= 2) {
            try {
              const range = selection.getRangeAt(0);
              const rect = range.getBoundingClientRect();
              if (rect.width > 0 && rect.height > 0) {
                // Calculate position above selection or below if too close to top
                const top = rect.top + window.scrollY - 36;
                const left = rect.left + window.scrollX + rect.width / 2;
                setCoords({ top: top > 10 ? top : rect.bottom + window.scrollY + 8, left });
                setSelectedWord(cleanText);
                return;
              }
            } catch {
              // ignore range errors
            }
          }
        }

        setSelectedWord(null);
        setCoords(null);
      }, 50);
    };

    const handleMouseDown = (e: MouseEvent) => {
      // If clicking inside the tooltip button, do not dismiss immediately
      const target = e.target as HTMLElement;
      if (target.closest('#selection-lookup-pill')) return;
      setSelectedWord(null);
      setCoords(null);
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  if (!selectedWord || !coords) return null;

  return (
    <div
      id="selection-lookup-pill"
      style={{
        position: 'absolute',
        top: `${coords.top}px`,
        left: `${coords.left}px`,
        transform: 'translateX(-50%)',
        zIndex: 9999,
      }}
      className="animate-in fade-in zoom-in-95 duration-150"
    >
      <button
        type="button"
        onMouseDown={(e) => {
          e.preventDefault(); // Prevent losing selection before click
          e.stopPropagation();
          onLookup(selectedWord);
          setSelectedWord(null);
          setCoords(null);
        }}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 border border-sky-500/50 shadow-xl shadow-sky-950/50 text-xs font-semibold text-white hover:bg-sky-600 hover:border-sky-400 transition-all cursor-pointer whitespace-nowrap"
      >
        <BookOpen className="w-3.5 h-3.5 text-sky-400" />
        <span>Define: <strong className="text-sky-300 font-medium">"{selectedWord}"</strong></span>
        <span className="text-[10px] text-slate-400 ml-0.5">Oxford/Cambridge</span>
      </button>
    </div>
  );
};
