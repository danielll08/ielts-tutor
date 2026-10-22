'use client';

import React from 'react';
import { BookOpen, Sparkles, Settings, History, PenTool, CheckCircle2 } from 'lucide-react';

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
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-700 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  IELTS Official Simulator
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase bg-gradient-to-r from-purple-100 to-indigo-100 text-indigo-900 border border-indigo-200 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-purple-600" />
                  Sonnet 5.5 xhigh
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Computer-Delivered IELTS Simulation & Rubric Assessment
              </p>
            </div>
          </div>

          {/* Navigation & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              onClick={() => setActiveTab('writing')}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'writing'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <PenTool className="w-4 h-4" />
              <span>Writing Test</span>
            </button>

            <button
              onClick={() => setActiveTab('reading')}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'reading'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Reading Test</span>
            </button>

            {activeTab === 'writing' && (
              <button
                onClick={onOpenTopicModal}
                className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors border border-slate-200"
              >
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <span>Task Library</span>
              </button>
            )}

            <button
              onClick={onOpenDictionary}
              className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl text-sky-700 bg-sky-50 hover:bg-sky-100 transition-colors border border-sky-200"
              title="Look up words in Oxford & Cambridge Dictionaries"
            >
              <BookOpen className="w-4 h-4 text-sky-600" />
              <span className="font-bold">Dictionary</span>
              <span className="hidden lg:inline text-[10px] font-medium bg-sky-200/70 text-sky-800 px-1.5 py-0.2 rounded">
                OALD & CALD
              </span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'history'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">Records</span>
            </button>

            <div className="h-6 w-px bg-slate-200 mx-1" />

            <button
              onClick={onOpenSettings}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-all ${
                hasApiKey
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 animate-pulse'
              }`}
              title={hasApiKey ? 'Claude API is active' : 'API Key Required'}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden md:inline">
                {hasApiKey ? 'API Ready' : 'API Settings'}
              </span>
              {hasApiKey && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
