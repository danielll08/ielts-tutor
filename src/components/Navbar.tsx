'use client';

import React from 'react';
import { BookOpen, Sliders, History, PenTool, GraduationCap, User } from 'lucide-react';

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
    <header className="sticky top-0 z-40 bg-white border-b border-[#ebe6df] shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Institutional Brand Title (Figma Style) */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb] flex items-center justify-center text-white shadow-xs flex-shrink-0">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-extrabold text-base sm:text-lg tracking-tight text-[#181c22]">
                IELTS™ Portal
              </div>
              <div className="text-[9px] font-bold tracking-wider uppercase text-[#8c94a4]">
                Computer-Delivered IELTS
              </div>
            </div>
          </div>

          {/* Primary Navigation Segmented Pills (Figma Style) */}
          <nav className="flex items-center bg-slate-100/90 rounded-xl p-1 border border-slate-200/80">
            <button
              onClick={() => setActiveTab('reading')}
              className={`flex items-center gap-2 px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                activeTab === 'reading'
                  ? 'bg-[#e8effe] text-[#2563eb] border border-[#dbe4fc] font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <BookOpen className={`w-4 h-4 ${activeTab === 'reading' ? 'text-[#2563eb]' : 'text-slate-500'}`} />
              <span>Reading</span>
            </button>

            <button
              onClick={() => setActiveTab('writing')}
              className={`flex items-center gap-2 px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                activeTab === 'writing'
                  ? 'bg-[#e8effe] text-[#2563eb] border border-[#dbe4fc] font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <PenTool className={`w-4 h-4 ${activeTab === 'writing' ? 'text-[#2563eb]' : 'text-slate-500'}`} />
              <span>Writing</span>
            </button>
          </nav>

          {/* Right Controls - Records, Setup & User Avatar */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-[#181c22] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
              title="View past test records and evaluations"
            >
              <History className="w-4 h-4 text-slate-600" />
              <span>Records</span>
            </button>

            <button
              onClick={onOpenSettings}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-all duration-150 ease-out active:scale-[0.98] cursor-pointer"
              title={hasApiKey ? 'System Ready' : 'API Setup'}
            >
              <Sliders className="w-4 h-4 text-slate-600" />
              <span>Setup</span>
            </button>

            <div className="w-8 h-8 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-600 shadow-2xs">
              <User className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
