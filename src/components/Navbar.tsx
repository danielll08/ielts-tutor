'use client';

import React from 'react';
import { BookOpen, Settings, History, PenTool, CheckCircle2, GraduationCap } from 'lucide-react';

interface NavbarProps {
  activeTab: 'writing' | 'reading' | 'history';
  setActiveTab: (tab: 'writing' | 'reading' | 'history') => void;
  onOpenSettings: () => void;
  hasApiKey: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSettings,
  hasApiKey,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Institutional Brand Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white shadow-sm ring-1 ring-slate-900/10">
              <GraduationCap className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  IELTS<span className="text-sky-700 font-serif">™</span> Portal
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-slate-100 text-slate-700 border border-slate-250 rounded-md">
                  Official Standard
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block font-medium">
                Computer-Delivered IELTS Simulation & Assessment
              </p>
            </div>
          </div>

          {/* Primary Navigation Pill - Only Two Core Modules: Writing & Reading */}
          <nav className="flex items-center bg-slate-100/90 rounded-xl p-1 border border-slate-200/90 shadow-inner">
            <button
              onClick={() => setActiveTab('writing')}
              className={`flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                activeTab === 'writing'
                  ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-900/5'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <PenTool className="w-4 h-4 text-sky-700" />
              <span>Writing</span>
            </button>

            <button
              onClick={() => setActiveTab('reading')}
              className={`flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                activeTab === 'reading'
                  ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-900/5'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <BookOpen className="w-4 h-4 text-emerald-700" />
              <span>Reading</span>
            </button>
          </nav>

          {/* Right Controls - Subtle Records & API Setup */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              title="View past test records and evaluations"
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">Records</span>
            </button>

            <div className="h-5 w-px bg-slate-200 mx-1" />

            <button
              onClick={onOpenSettings}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                hasApiKey
                  ? 'border-emerald-250 bg-emerald-50/80 text-emerald-800 hover:bg-emerald-100 shadow-sm'
                  : 'border-amber-250 bg-amber-50 text-amber-800 hover:bg-amber-100 shadow-sm'
              }`}
              title={hasApiKey ? 'System Ready' : 'API Setup'}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden md:inline">
                {hasApiKey ? 'Ready' : 'Setup'}
              </span>
              {hasApiKey && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
