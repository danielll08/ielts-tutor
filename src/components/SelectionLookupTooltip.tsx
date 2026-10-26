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

        // Never trigger inside reading passage or reading exam - ReadingModule has its own dedicated rich toolbar
        const anchorNode = selection.anchorNode;
        const targetEl = anchorNode?.nodeType === Node.ELEMENT_NODE
          ? (anchorNode as HTMLElement)
          : anchorNode?.parentElement;

        if (
          targetEl?.closest('#reading-passage-text') ||
          targetEl?.closest('#passage-selection-toolbar') ||
          targetEl?.closest('.reading-module-container') ||
          (anchorNode && document.getElementById('reading-passage-text')?.contains(anchorNode))
        ) {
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
                // Fixed viewport coordinates
                const top = rect.top - 40;
                const left = rect.left + rect.width / 2;
                setCoords({ top: top > 10 ? top : rect.bottom + 8, left });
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
        position: 'fixed',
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
        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#7a4a33] border border-stone-700 shadow-xl text-xs font-semibold text-white hover:bg-[#8f4f31] transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer whitespace-nowrap ring-1 ring-white/10"
      >
        <BookOpen className="w-3.5 h-3.5 text-brand-400" />
        <span>Define: <strong className="text-white font-medium">"{selectedWord}"</strong></span>
        <span className="text-[10px] text-stone-400 ml-0.5">OALD / CALD</span>
      </button>
    </div>
  );
};
