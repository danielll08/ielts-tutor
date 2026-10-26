'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Sliders,
  History,
  PenTool,
  GraduationCap,
  User,
  LayoutDashboard,
  Layers,
  ChevronDown,
} from 'lucide-react';

export type AppTab = 'home' | 'writing' | 'reading' | 'history' | 'vocab' | 'guides';

interface NavbarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onOpenSettings: () => void;
  hasApiKey: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSettings,
  hasApiKey,
}) => {
  const [targetBand, setTargetBand] = useState<number | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedBand = localStorage.getItem('ielts_target_band');
      if (savedBand) {
        const num = Number(savedBand);
        if (!isNaN(num) && num > 0) setTargetBand(num);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo / Trang chủ */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 cursor-pointer text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-stone-900 text-white flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="font-semibold text-base text-stone-900 tracking-tight">
              IELTS Tutor
            </span>
          </button>

          {/* Cụm chức năng bên phải: Reading, Writing và Account */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Thanh điều hướng Reading & Writing */}
            <nav className="flex items-center gap-1" aria-label="Modules">
              <button
                type="button"
                onClick={() => setActiveTab('reading')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === 'reading'
                    ? 'bg-stone-100 text-stone-900 font-semibold'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                }`}
              >
                <BookOpen className="w-4 h-4 text-stone-500" />
                <span>Reading</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('writing')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === 'writing'
                    ? 'bg-stone-100 text-stone-900 font-semibold'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                }`}
              >
                <PenTool className="w-4 h-4 text-stone-500" />
                <span>Writing</span>
              </button>
            </nav>

            {/* Vạch ngăn cách */}
            <div className="h-4 w-px bg-stone-200 mx-1" />

            {/* Nút Account & Menu xổ xuống */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                aria-expanded={isDropdownOpen}
                className="flex items-center gap-1.5 p-1 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
                title="Tài khoản & Cài đặt"
              >
                <div className="w-8 h-8 rounded-full bg-stone-100 border border-stone-200 text-stone-700 flex items-center justify-center text-xs font-semibold">
                  {targetBand ? targetBand.toFixed(1) : <User className="w-4 h-4 text-stone-500" />}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
              </button>

              {/* Menu dropdown bình thường, tinh gọn */}
              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-56 bg-white border border-stone-200 rounded-xl shadow-lg py-1.5 z-50 text-sm">
                  {/* Header tài khoản */}
                  <div className="px-3.5 py-2 border-b border-stone-100">
                    <p className="font-medium text-stone-900 text-xs">Thí sinh IELTS</p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {targetBand ? `Mục tiêu Band ${targetBand.toFixed(1)}` : 'Chế độ luyện thi'}
                    </p>
                  </div>

                  {/* Danh sách mục */}
                  <div className="py-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('history');
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-left transition-colors cursor-pointer ${
                        activeTab === 'history'
                          ? 'bg-stone-100 text-stone-900 font-medium'
                          : 'text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <History className="w-4 h-4 text-stone-400" />
                      <span>Lịch sử làm bài (Records)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('vocab');
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-left transition-colors cursor-pointer ${
                        activeTab === 'vocab'
                          ? 'bg-stone-100 text-stone-900 font-medium'
                          : 'text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <Layers className="w-4 h-4 text-stone-400" />
                      <span>Học từ vựng (Vocab)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('guides');
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-left transition-colors cursor-pointer ${
                        activeTab === 'guides'
                          ? 'bg-stone-100 text-stone-900 font-medium'
                          : 'text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <GraduationCap className="w-4 h-4 text-stone-400" />
                      <span>Chiến thuật (Guides)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('home');
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-left transition-colors cursor-pointer ${
                        activeTab === 'home'
                          ? 'bg-stone-100 text-stone-900 font-medium'
                          : 'text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <LayoutDashboard className="w-4 h-4 text-stone-400" />
                      <span>Bảng điều khiển (Dashboard)</span>
                    </button>
                  </div>

                  <div className="border-t border-stone-100 my-1" />

                  {/* Cài đặt AI */}
                  <div className="py-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onOpenSettings();
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2 text-stone-700 hover:bg-stone-50 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <Sliders className="w-4 h-4 text-stone-400" />
                        <span>Cài đặt AI (API Key)</span>
                      </div>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          hasApiKey ? 'bg-emerald-500' : 'bg-amber-400'
                        }`}
                        title={hasApiKey ? 'AI đã kết nối' : 'Chưa nhập API Key'}
                      />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
