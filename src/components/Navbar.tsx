'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  GraduationCap,
  History,
  Home,
  Layers,
  LogOut,
  MoreHorizontal,
  PenTool,
  Settings2,
  StickyNote,
  Trophy,
  User,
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

const MAIN_LINKS = [
  { id: 'home' as const, label: 'Overview', Icon: Home },
  { id: 'reading' as const, label: 'Reading', Icon: BookOpen },
  { id: 'writing' as const, label: 'Writing', Icon: PenTool },
  { id: 'vocab' as const, label: 'Vocabulary', Icon: Layers },
  { id: 'guides' as const, label: 'Study guides', Icon: GraduationCap },
];

const LEARNING_LINKS = [
  { id: 'history' as const, label: 'Practice history', Icon: History },
  { id: 'mistakes' as const, label: 'Mistake notebook', Icon: StickyNote },
  { id: 'achievements' as const, label: 'Achievements', Icon: Trophy },
];

export function Navbar({
  activeTab,
  setActiveTab,
  onOpenSettings,
  onOpenAuth,
  hasApiKey,
}: NavbarProps) {
  const user = useCurrentUser();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const modulesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    modulesRef.current
      ?.querySelector<HTMLButtonElement>('[aria-current="page"]')
      ?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'instant',
      });
  }, [activeTab]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOutside = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuRef.current
          ?.querySelector<HTMLButtonElement>(
            '[aria-controls="workspace-account-menu"]'
          )
          ?.focus();
      }
    };
    document.addEventListener('mousedown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  const navigate = (tab: AppTab) => {
    setActiveTab(tab);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const initials = user?.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

  return (
    <header className="workspace-topbar">
      <div className="workspace-header-inner">
        <button
          type="button"
          className="workspace-brand"
          onClick={() => navigate('home')}
          aria-label="IELTS Tutor"
        >
          <span className="workspace-brand-mark">
            <BookOpen size={21} aria-hidden="true" />
          </span>
          <span>
            IELTS Tutor
            <span className="workspace-brand-subtitle">
              A little better, every day.
            </span>
          </span>
        </button>
        <nav className="workspace-links" aria-label="Modules" ref={modulesRef}>
          {MAIN_LINKS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className="workspace-nav-link"
              aria-current={activeTab === id ? 'page' : undefined}
              onClick={() => navigate(id)}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="workspace-topbar-actions">
          {!user && (
            <>
              <button
                type="button"
                className="workspace-signin"
                onClick={() => onOpenAuth('signin')}
              >
                Sign in
              </button>
              <button
                type="button"
                className="workspace-signup"
                onClick={() => onOpenAuth('signup')}
              >
                Get started <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </>
          )}
          <div className="workspace-account" ref={menuRef}>
            <button
              type="button"
              className={
                user ? 'workspace-account-trigger' : 'workspace-more-trigger'
              }
              aria-label={user ? 'Account menu' : 'More options'}
              aria-expanded={menuOpen}
              aria-controls="workspace-account-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {user ? (
                <>
                  {user.picture ? (
                    <img
                      src={user.picture}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="workspace-avatar"
                    />
                  ) : (
                    <span
                      className="workspace-avatar"
                      style={{ backgroundColor: user.avatarColor }}
                    >
                      {initials}
                    </span>
                  )}
                  <span className="workspace-account-name">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown size={14} aria-hidden="true" />
                </>
              ) : (
                <MoreHorizontal size={20} />
              )}
            </button>
            {menuOpen && (
              <div
                id="workspace-account-menu"
                className="workspace-account-menu"
              >
                {user && (
                  <div className="workspace-account-details">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                )}
                <button type="button" onClick={() => navigate('profile')}>
                  <User size={16} aria-hidden="true" />
                  Your profile
                </button>
                {LEARNING_LINKS.map(({ id, label, Icon }) => (
                  <button key={id} type="button" onClick={() => navigate(id)}>
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenSettings();
                  }}
                >
                  <Settings2 size={16} aria-hidden="true" />
                  Settings
                  <span
                    className={
                      hasApiKey
                        ? 'workspace-connection is-connected'
                        : 'workspace-connection'
                    }
                    aria-hidden="true"
                    title={hasApiKey ? 'AI connected' : 'AI not connected'}
                  />
                </button>
                {user && (
                  <button
                    type="button"
                    onClick={() => {
                      signOut();
                      setMenuOpen(false);
                    }}
                  >
                    <LogOut size={16} aria-hidden="true" />
                    Sign out
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
