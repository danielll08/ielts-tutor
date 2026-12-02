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
  blue: { bg: 'bg-[#2563eb]', text: 'text-[#1d4ed8]' },
  teal: { bg: 'bg-[#14b8a6]', text: 'text-[#0d9488]' },
  purple: { bg: 'bg-[#ce82ff]', text: 'text-[#a560e8]' },
  orange: { bg: 'bg-[#ff9600]', text: 'text-[#e08600]' },
  yellow: { bg: 'bg-[#ffc800]', text: 'text-[#b38600]' },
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
    <div className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <EditorialHero
        title={
          <>
            Badges you <em>earned.</em>
          </>
        }
        subtitle="Milestones for reading, writing, vocabulary and steady practice. Locked badges show how close you are."
        actions={
          <a href="/?tab=reading" className="study-button study-button--primary">
            Practise Reading
          </a>
        }
        tone="yellow"
        icon={<Trophy className="w-7 h-7" />}
        stats={[
          { value: unlocked, label: 'Unlocked' },
          { value: badges.length, label: 'Total' },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((b) => {
          const tone = ACHIEVEMENT_TONES[b.tone];
          const pct = Math.round((b.progress.current / b.progress.target) * 100);
          return (
            <article
              key={b.id}
              className="card-pop flex items-start gap-4 rounded-3xl border-2 border-b-4 border-[#e5e7eb] bg-white p-5"
            >
              <span
                className={`relative flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl text-white ${
                  b.unlocked ? tone.bg : 'bg-[#e5e7eb] text-[#a6a6a6]'
                }`}
              >
                <AchievementIcon badge={b} className="w-7 h-7" />
                {!b.unlocked && (
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#8a8a8a] text-white">
                    <Lock className="w-2.5 h-2.5" />
                  </span>
                )}
              </span>
              <div className={`min-w-0 flex-1 ${b.unlocked ? '' : 'opacity-70'}`}>
                <h3 className="font-black text-[#3c3c3c]">{b.title}</h3>
                <p className="mt-0.5 text-sm leading-snug text-[#6b6b6b]">{b.description}</p>
                {b.unlocked ? (
                  <p className={`mt-2 text-xs font-extrabold uppercase tracking-wider ${tone.text}`}>Unlocked</p>
                ) : (
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f1f4f8]" aria-hidden>
                      <div className="h-full rounded-full bg-[#a6a6a6]" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs font-bold tabular-nums text-[#8a8a8a] whitespace-nowrap">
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
