"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  GraduationCap,
  Headphones,
  History,
  Home,
  Layers,
  LogOut,
  Mic,
  MoreHorizontal,
  PenTool,
  Settings2,
  StickyNote,
  Trophy,
  User,
} from "lucide-react";
import { signOut } from "@/lib/auth";
import { ThemeToggle } from "./ThemeToggle";
import { useCurrentUser } from "@/lib/useCurrentUser";
import { usePracticeLocale } from "./PracticeLocaleProvider";

export type AppTab =
  | "home"
  | "writing"
  | "reading"
  | "history"
  | "vocab"
  | "guides"
  | "profile"
  | "mistakes"
  | "achievements";

interface NavbarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onOpenSettings: () => void;
  onOpenAuth: (mode: "signin" | "signup") => void;
}

const PRACTICE_LINKS = [
  { id: "reading" as const, label: "Reading", Icon: BookOpen },
  { href: "/listening", label: "Listening", Icon: Headphones },
  { href: "/speaking", label: "Speaking", Icon: Mic },
  { id: "writing" as const, label: "Writing", Icon: PenTool },
];

const MAIN_LINKS = [
  { id: "home" as const, label: "Overview", Icon: Home },
  { id: "vocab" as const, label: "Vocabulary", Icon: Layers },
  { id: "guides" as const, label: "Strategy", Icon: GraduationCap },
];

const LEARNING_LINKS = [
  { id: "history" as const, label: "Lịch sử luyện tập", Icon: History },
  { id: "mistakes" as const, label: "Sổ lỗi sai", Icon: StickyNote },
  { id: "achievements" as const, label: "Thành tựu", Icon: Trophy },
];

export function Navbar({
  activeTab,
  setActiveTab,
  onOpenSettings,
  onOpenAuth,
}: NavbarProps) {
  const user = useCurrentUser();
  const { locale } = usePracticeLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const modulesRef = useRef<HTMLElement>(null);
  const [navEdges, setNavEdges] = useState({ left: false, right: false });
  const [practiceOpen, setPracticeOpen] = useState(false);
  const practiceRef = useRef<HTMLDivElement>(null);
  const [practiceAnchor, setPracticeAnchor] = useState({ left: 0, top: 0 });

  const practiceActive = activeTab === "reading" || activeTab === "writing";

  const togglePractice = () => {
    if (!practiceOpen) {
      const trigger = practiceRef.current?.querySelector("button");
      if (trigger) {
        const rect = trigger.getBoundingClientRect();
        setPracticeAnchor({ left: rect.left, top: rect.bottom + 8 });
      }
    }
    setPracticeOpen((open) => !open);
  };

  useEffect(() => {
    if (!practiceOpen) return;
    const closeOutside = (event: MouseEvent) => {
      if (!practiceRef.current?.contains(event.target as Node))
        setPracticeOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPracticeOpen(false);
        practiceRef.current
          ?.querySelector<HTMLButtonElement>(
            '[aria-controls="workspace-practice-menu"]',
          )
          ?.focus();
      }
    };
    const closeOnShift = () => setPracticeOpen(false);
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnShift);
    modulesRef.current?.addEventListener("scroll", closeOnShift, {
      passive: true,
    });
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnShift);
      modulesRef.current?.removeEventListener("scroll", closeOnShift);
    };
  }, [practiceOpen]);

  useEffect(() => {
    const nav = modulesRef.current;
    if (!nav) return;

    const updateEdges = () => {
      const left = nav.scrollLeft > 1;
      const right = nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 1;
      setNavEdges((edges) =>
        edges.left === left && edges.right === right ? edges : { left, right },
      );
    };
    const observer = new ResizeObserver(updateEdges);
    observer.observe(nav);
    Array.from(nav.children).forEach((link) => observer.observe(link));
    nav.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();

    return () => {
      observer.disconnect();
      nav.removeEventListener("scroll", updateEdges);
    };
  }, []);

  useEffect(() => {
    const nav = modulesRef.current;
    const current = nav?.querySelector('[aria-current="page"]');
    if (!nav || !current) return;

    const viewport = nav.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    const gutter = 16;
    if (item.left < viewport.left + gutter) {
      nav.scrollLeft += item.left - viewport.left - gutter;
    } else if (item.right > viewport.right - gutter) {
      nav.scrollLeft += item.right - viewport.right + gutter;
    }
  }, [activeTab]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOutside = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuRef.current
          ?.querySelector<HTMLButtonElement>(
            '[aria-controls="workspace-account-menu"]',
          )
          ?.focus();
      }
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const navigate = (tab: AppTab) => {
    setActiveTab(tab);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const initials = user?.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <header className="workspace-topbar">
      <div className="workspace-header-inner">
        <button
          type="button"
          className="workspace-brand"
          onClick={() => navigate("home")}
          aria-label="IELTS Tutor"
        >
          <span className="workspace-brand-mark">
            <BookOpen size={21} aria-hidden="true" />
          </span>
          <span>IELTS Tutor</span>
        </button>
        <div
          className="workspace-links-wrap"
          data-overflow-left={navEdges.left}
          data-overflow-right={navEdges.right}
        >
          <nav
            className="workspace-links min-[1024px]:overflow-x-auto"
            aria-label="Điều hướng"
            ref={modulesRef}
          >
            {MAIN_LINKS.map(({ id, label, Icon }, index) => (
              <Fragment key={id}>
                {index === 1 && (
                  <div className="workspace-practice" ref={practiceRef}>
                    <button
                      type="button"
                      className="workspace-nav-link"
                      data-active={practiceActive || undefined}
                      aria-expanded={practiceOpen}
                      aria-controls="workspace-practice-menu"
                      aria-haspopup="true"
                      onClick={togglePractice}
                    >
                      <PenTool size={17} aria-hidden="true" />
                      <span>Practice</span>
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        data-open={practiceOpen || undefined}
                        className="workspace-practice-caret"
                      />
                    </button>
                    {practiceOpen && (
                      <div
                        id="workspace-practice-menu"
                        className="workspace-practice-menu"
                        style={{
                          left: practiceAnchor.left,
                          top: practiceAnchor.top,
                        }}
                      >
                        {PRACTICE_LINKS.map(({ id, href, label, Icon }) => {
                          const practiceLabel =
                            locale === "vi"
                              ? label === "Reading"
                                ? "Luyện Đọc"
                                : label === "Writing"
                                  ? "Luyện Viết"
                                  : label === "Listening"
                                    ? "Luyện Nghe"
                                    : "Luyện Nói"
                              : label;

                          return id ? (
                            <button
                              key={id}
                              type="button"
                              aria-current={
                                activeTab === id ? "page" : undefined
                              }
                              onClick={() => {
                                setPracticeOpen(false);
                                navigate(id);
                              }}
                            >
                              <Icon size={16} aria-hidden="true" />
                              {practiceLabel}
                            </button>
                          ) : (
                            <Link key={href} href={href}>
                              <Icon size={16} aria-hidden="true" />
                              {practiceLabel}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  className="workspace-nav-link"
                  aria-current={activeTab === id ? "page" : undefined}
                  onClick={() => navigate(id)}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              </Fragment>
            ))}
          </nav>
        </div>
        <div className="workspace-topbar-actions">
          <ThemeToggle />
          {!user && (
            <>
              <button
                type="button"
                className="workspace-signup"
                onClick={() => onOpenAuth("signup")}
              >
                LOG IN <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </>
          )}
          <div className="workspace-account" ref={menuRef}>
            <button
              type="button"
              className={
                user ? "workspace-account-trigger" : "workspace-more-trigger"
              }
              aria-label={user ? "Menu tài khoản" : "Tùy chọn khác"}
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
                    {user.name.split(" ")[0]}
                  </span>
                  <ChevronDown size={14} aria-hidden="true" />
                </>
              ) : (
                <MoreHorizontal size={20} aria-hidden="true" />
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
                <button type="button" onClick={() => navigate("profile")}>
                  <User size={16} aria-hidden="true" />
                  Hồ sơ của bạn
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
                  Cấu hình AI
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
                    Đăng xuất
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="workspace-ticker" aria-label="Băng chủ đề luyện thi">
        <span>READING</span>
        <b>✦</b>
        <span>WRITING</span>
        <b>✦</b>
        <span>LISTENING</span>
        <b>✦</b>
        <span>SPEAKING</span>
        <b>✦</b>
        <span>BAND 7+</span>
        <b>✦</b>
        <span>ONE STEP EVERY DAY</span>
        <b>✦</b>
        <span>VOCABULARY</span>
      </div>
    </header>
  );
}
