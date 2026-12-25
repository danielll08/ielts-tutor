'use client';

import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  Feather,
  Flame,
  Layers,
  Library,
  Lock,
  PenTool,
  Star,
  TrendingUp,
  Trophy,
  Wrench,
  Zap,
} from 'lucide-react';
import { Achievement, AchievementTone, computeAchievements, loadAchievementData } from '@/lib/achievements';
import { EditorialHero } from './EditorialHero';

export const ACHIEVEMENT_ICONS: Record<string, typeof Trophy> = {
  Award,
  BookOpen,
  Brain,
  Feather,
  Flame,
  Layers,
  Library,
  PenTool,
  Star,
  TrendingUp,
  Wrench,
  Zap,
};

export const ACHIEVEMENT_TONES: Record<AchievementTone, { bg: string; text: string }> = {
  blue: { bg: 'bg-[var(--ui-accent)]', text: 'text-[var(--ui-accent)]' },
  teal: { bg: 'bg-[var(--ui-success)]', text: 'text-[var(--ui-success)]' },
  purple: { bg: 'bg-[var(--ui-accent)]', text: 'text-[var(--ui-accent)]' },
  orange: { bg: 'bg-[var(--ui-caution)]', text: 'text-[var(--ui-caution)]' },
  yellow: { bg: 'bg-[var(--ui-caution)]', text: 'text-[var(--ui-caution)]' },
};

export const AchievementIcon: React.FC<{ badge: Achievement; className?: string }> = ({ badge, className }) => {
  const Icon = ACHIEVEMENT_ICONS[badge.icon] || Trophy;
  return <Icon className={className} />;
};

const fmtProgress = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

export const AchievementsView: React.FC = () => {
  const [badges, setBadges] = useState<Achievement[]>([]);

  useEffect(() => {
    setBadges(computeAchievements(loadAchievementData()));
  }, []);

  const unlocked = badges.filter((b) => b.unlocked).length;

  return (
    <div className="reveal w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <EditorialHero
        title={
          <>
            Thành tựu bạn <em>đạt được.</em>
          </>
        }
        subtitle="Các cột mốc ghi nhận quá trình luyện Đọc, Viết, từ vựng và duy trì thói quen học tập. Huy hiệu đang khóa cho biết bạn còn cách mục tiêu bao xa."
        actions={
          <a href="/?tab=reading" className="study-button study-button--primary">
            Luyện Đọc
          </a>
        }
        tone="yellow"
        icon={<Trophy className="w-7 h-7" />}
        stats={[
          { value: unlocked, label: 'Đã mở khóa' },
          { value: badges.length, label: 'Tổng số' },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((b) => {
          const tone = ACHIEVEMENT_TONES[b.tone];
          const pct = Math.round((b.progress.current / b.progress.target) * 100);
          return (
            <article
              key={b.id}
              className="card-pop flex items-start gap-4 rounded-[var(--ui-radius-card)] bg-[var(--ui-surface)] p-5 shadow-[var(--ui-shadow)]"
            >
              <span
                className={`relative flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl text-white ${
                  b.unlocked ? tone.bg : 'bg-[var(--ui-line)] text-[var(--ui-muted)]'
                }`}
              >
                <AchievementIcon badge={b} className="w-7 h-7" />
                {!b.unlocked && (
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[var(--ui-muted)] text-white">
                    <Lock className="w-2.5 h-2.5" />
                  </span>
                )}
              </span>
              <div className={`min-w-0 flex-1 ${b.unlocked ? '' : 'opacity-70'}`}>
                <h3 className="font-black text-[var(--ui-heading)]">{b.title}</h3>
                <p className="mt-0.5 text-sm leading-snug text-[var(--ui-muted)]">{b.description}</p>
                {b.unlocked ? (
                  <p className={`mt-2 text-xs font-extrabold uppercase tracking-wider ${tone.text}`}>Đã mở khóa</p>
                ) : (
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--ui-subtle)]" aria-hidden>
                      <div className="h-full rounded-full bg-[var(--ui-muted)]" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs font-bold tabular-nums text-[var(--ui-muted)] whitespace-nowrap">
                      {fmtProgress(b.progress.current)}/{fmtProgress(b.progress.target)}
                    </span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
