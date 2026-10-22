'use client';

import React from 'react';
import { BookOpen, Settings, History, PenTool, CheckCircle2, ShieldCheck, GraduationCap } from 'lucide-react';

interface NavbarProps {
  activeTab: 'writing' | 'reading' | 'history';
  setActiveTab: (tab: 'writing' | 'reading' | 'history') => void;
  onOpenSettings: () => void;
  onOpenTopicModal: () => void;
  onOpenDictionary: () => void;
  hasApiKey: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSettings,
  onOpenTopicModal,
  onOpenDictionary,
  hasApiKey,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand - Official Institutional Style */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white shadow-sm">
              <GraduationCap className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  IELTS<span className="text-sky-700">™</span> Portal
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase bg-slate-100 text-slate-700 border border-slate-250 rounded-md">
                  Official Standard
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Computer-Delivered IELTS Simulation & Rubric Assessment
              </p>
            </div>
          </div>

          {/* Navigation & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setActiveTab('writing')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                activeTab === 'writing'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <PenTool className="w-4 h-4" />
              <span>Writing</span>
            </button>

            <button
              onClick={() => setActiveTab('reading')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                activeTab === 'reading'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Reading</span>
            </button>

            {activeTab === 'writing' && (
              <button
                onClick={onOpenTopicModal}
                className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200"
              >
                <span>Task Library</span>
              </button>
            )}

            <button
              onClick={onOpenDictionary}
              className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200"
              title="Look up words in Oxford & Cambridge Dictionaries"
            >
              <BookOpen className="w-4 h-4 text-sky-700" />
              <span className="font-semibold">Lexicon</span>
              <span className="hidden lg:inline text-[10px] font-bold bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded">
                OALD / CALD
              </span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                activeTab === 'history'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">Records</span>
            </button>

            <div className="h-5 w-px bg-slate-200 mx-1" />

            <button
              onClick={onOpenSettings}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-all ${
                hasApiKey
                  ? 'border-emerald-250 bg-emerald-50/80 text-emerald-800 hover:bg-emerald-100'
                  : 'border-amber-250 bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
              title={hasApiKey ? 'Examiner API Connected' : 'API Key Setup'}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden md:inline">
                {hasApiKey ? 'System Ready' : 'API Setup'}
              </span>
              {hasApiKey && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
