'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Sliders,
  History,
  PenTool,
  GraduationCap,
  User,
  Layers,
  ChevronDown,
  LogOut,
  AlertTriangle,
  Trophy,
} from 'lucide-react';
import { signOut } from '@/lib/auth';
import { useCurrentUser } from '@/lib/useCurrentUser';

export type AppTab =
  | 'home'
  | 'writing'
  | 'reading'
  | 'history'
  | 'vocab'
  | 'guides'
  | 'profile'
  | 'mistakes'
  | 'achievements';

interface NavbarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onOpenSettings: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  hasApiKey: boolean;
}

const NAV_ITEMS: {
  id: AppTab;
  label: string;
  Icon: typeof BookOpen;
  activeClass: string;
  iconClass: string;
}[] = [
  {
    id: 'reading',
    label: 'Reading',
    Icon: BookOpen,
    activeClass: 'bg-[#ccfbf1] text-[#0d9488] border-[#5eead4]',
    iconClass: 'text-[#0d9488]',
  },
  {
    id: 'writing',
    label: 'Writing',
    Icon: PenTool,
    activeClass: 'bg-[#f8eeff] text-[#a560e8] border-[#e4c4ff]',
    iconClass: 'text-[#a560e8]',
  },
  {
    id: 'vocab',
    label: 'Vocab',
    Icon: Layers,
    activeClass: 'bg-[#fff3e0] text-[#e08600] border-[#ffd59e]',
    iconClass: 'text-[#e08600]',
  },
  {
    id: 'guides',
    label: 'Guides',
    Icon: GraduationCap,
    activeClass: 'bg-[#fff9db] text-[#b38600] border-[#ffe680]',
    iconClass: 'text-[#b38600]',
  },
];

const ACCOUNT_LINKS: { id: AppTab; label: string; Icon: typeof BookOpen }[] = [
  { id: 'mistakes', label: 'Mistake notebook', Icon: AlertTriangle },
  { id: 'achievements', label: 'Achievements', Icon: Trophy },
];

const initialsFor = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSettings,
  onOpenAuth,
  hasApiKey,
}) => {
  const user = useCurrentUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!user) setIsDropdownOpen(false);
  }, [user]);

  return (
    <header className="sticky top-0 z-40 bg-white border-b-2 border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 gap-1 sm:gap-2">
          {/* Logo / Home */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 cursor-pointer text-left flex-shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[#2563eb] border-b-4 border-[#1d4ed8] text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="hidden sm:inline font-black text-lg text-[#2563eb]">
              IELTS Tutor
            </span>
          </button>

          {/* Module navigation */}
          <nav className="flex min-w-0 items-center gap-0.5 sm:gap-1" aria-label="Modules">
            {NAV_ITEMS.map(({ id, label, Icon, activeClass, iconClass }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-1.5 h-10 rounded-xl border-2 px-1.5 sm:px-3 text-[13px] font-extrabold uppercase tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? activeClass
                      : 'border-transparent text-[#8a8a8a] hover:bg-[#f1f4f8]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${iconClass}`} />
                  <span className="hidden md:inline">{label}</span>
                  <span className="sr-only md:hidden">{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Account */}
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  aria-expanded={isDropdownOpen}
                  className="flex items-center gap-1.5 p-1 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
                  title="Account menu"
                >
                  {user.picture ? (
                    <img
                      src={user.picture}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />
                  ) : (
                    <span
                      className="w-8 h-8 rounded-full text-white flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ backgroundColor: user.avatarColor }}
                    >
                      {initialsFor(user.name)}
                    </span>
                  )}
                  <span className="hidden sm:inline max-w-[96px] truncate text-sm font-medium text-stone-700">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-60 bg-white border border-stone-200 rounded-xl shadow-lg py-1.5 z-50 text-sm">
                    <div className="px-3.5 py-2.5 border-b border-stone-100">
                      <p className="font-semibold text-stone-900 truncate">{user.name}</p>
                      <p className="text-xs text-stone-500 mt-0.5 truncate">{user.email}</p>
                    </div>

                    <div className="py-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('profile');
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-left transition-colors cursor-pointer ${
                          activeTab === 'profile'
                            ? 'bg-stone-100 text-stone-900 font-medium'
                            : 'text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        <User className="w-4 h-4 text-stone-400" />
                        <span>Profile</span>
                      </button>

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
                        <span>Records</span>
                      </button>

                      {ACCOUNT_LINKS.map(({ id, label, Icon }) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setActiveTab(id);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-left transition-colors cursor-pointer ${
                            activeTab === id
                              ? 'bg-stone-100 text-stone-900 font-medium'
                              : 'text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          <Icon className="w-4 h-4 text-stone-400" />
                          <span>{label}</span>
                        </button>
                      ))}

                      <button
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          onOpenSettings();
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2 text-stone-700 hover:bg-stone-50 text-left transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <Sliders className="w-4 h-4 text-stone-400" />
                          <span>Settings</span>
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full ${
                            hasApiKey ? 'bg-emerald-500' : 'bg-amber-400'
                          }`}
                          title={hasApiKey ? 'AI connected' : 'No API key yet'}
                        />
                      </button>
                    </div>

                    <div className="border-t border-stone-100 my-1" />

                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setIsDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-stone-700 hover:bg-stone-50 text-left transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 text-stone-400" />
                      <span>Sign out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* No account menu when signed out: icon links where there is room */}
                {ACCOUNT_LINKS.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    title={label}
                    aria-label={label}
                    className={`hidden lg:flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-colors cursor-pointer ${
                      activeTab === id
                        ? 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]'
                        : 'border-transparent text-[#8a8a8a] hover:bg-[#f1f4f8]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onOpenAuth('signin')}
                  className="btn-3d hidden sm:inline-flex items-center h-10 rounded-2xl border-2 border-[#e5e7eb] border-b-[#dcdfe4] bg-white px-3 sm:px-4 text-sm font-extrabold uppercase tracking-wide text-[#4b4b4b] hover:bg-[#f7f9fc] cursor-pointer whitespace-nowrap"
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="btn-3d h-10 rounded-2xl border-[#1d4ed8] bg-[#2563eb] px-3 sm:px-4 text-xs sm:text-sm font-extrabold uppercase tracking-normal sm:tracking-wide text-white cursor-pointer whitespace-nowrap"
                >
                  Get started
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
