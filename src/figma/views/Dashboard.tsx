import { useMemo } from "react";
import { allWords, badges } from "../data";
import { today, useApp } from "../store";
import {
  Btn,
  Card,
  Count,
  Icon,
  Reveal,
  Ring,
  Tilt,
  type IconName,
} from "../ui";
import { Magnetic, ParticleField, Typewriter, XpBar, quotes } from "../fx";

export default function Dashboard({ go }: { go: (v: string) => void }) {
  const { s, set, stats, unlocked } = useApp();
  const todayN = s.history.filter((h) => h.date === today()).length;
  const week = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        const k = today(d);
        return {
          l: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][d.getDay()],
          n: s.history.filter((h) => h.date === k).length,
        };
      }),
    [s.history],
  );
  const max = Math.max(3, ...week.map((w) => w.n));
  const daysLeft = s.exam
    ? Math.ceil((+new Date(s.exam) - Date.now()) / 864e5)
    : null;
  const level = Math.floor(stats.xp / 100) + 1;
  const hr = new Date().getHours();
  const greet =
    hr < 11 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
  const quote = quotes[new Date().getDate() % quotes.length][0];

  const skills: {
    n: IconName;
    t: string;
    d: string;
    v: string;
    g: string;
    c: string;
  }[] = [
    {
      n: "book",
      t: "Reading",
      d: "True/False/Not Given, gap-fill, multiple choice",
      v: "reading",
      g: "from-sky-500 to-indigo-600",
      c: `${stats.reading} completed`,
    },
    {
      n: "pen",
      t: "Writing",
      d: "Task 1 & 2 with instant structure feedback",
      v: "writing",
      g: "from-rose-500 to-orange-500",
      c: `${stats.writing} submitted`,
    },
    {
      n: "headset",
      t: "Listening",
      d: "AI voice with adjustable speed",
      v: "listening",
      g: "from-emerald-500 to-teal-600",
      c: `${stats.listening} completed`,
    },
    {
      n: "mic",
      t: "Speaking",
      d: "Cue cards, timer and voice recording",
      v: "speaking",
      g: "from-amber-500 to-pink-600",
      c: `${stats.speaking} recorded`,
    },
  ];
  const roadmap = [
    [
      "Learn the question types",
      "Untimed Reading practice",
      stats.reading >= 1,
      "reading",
    ],
    [
      "Practise under time pressure",
      "Complete 2 Reading tests",
      stats.reading >= 2,
      "reading",
    ],
    [
      "Describe a chart",
      "Write a Task 1 report",
      stats.writing >= 1,
      "writing",
    ],
    [
      "Listen and speak",
      "One Listening and one Speaking task",
      stats.listening >= 1 && stats.speaking >= 1,
      "listening",
    ],
    [
      "Review your mistakes",
      "Clear your Mistake Book",
      stats.total > 0 && s.mistakes.length === 0,
      "mistakes",
    ],
  ] as const;
  const doneCount = roadmap.filter((r) => r[2]).length;
  const nextIdx = roadmap.findIndex((r) => !r[2]);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section
        onMouseMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", `${e.clientX - b.left}px`);
          e.currentTarget.style.setProperty("--my", `${e.clientY - b.top}px`);
        }}
        className="fade-up relative overflow-hidden rounded-[1.75rem] border-[3px] border-[#14121f] bg-[#120a2e] p-8 text-white shadow-[10px_10px_0_#14121f] md:p-14 dark:border-violet-300 dark:shadow-[10px_10px_0_#c6ff3d]"
      >
        <div className="aurora absolute left-1/2 top-1/2 size-[44rem] -translate-x-1/2 -translate-y-1/2 opacity-60" />
        <div className="absolute inset-0 bg-[#120a2e]/55" />
        <ParticleField />
        <div className="spot pointer-events-none absolute inset-0" />
        <span className="stroke-text pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[9rem] leading-none opacity-25 md:text-[16rem]">
          IELTS
        </span>
        <span className="floaty absolute right-[8%] top-8 hidden rotate-6 rounded-xl border-2 border-[#14121f] bg-[#c6ff3d] px-4 py-2 font-display text-lg uppercase text-[#14121f] shadow-[4px_4px_0_#14121f] md:block">
          Band {s.target}+
        </span>
        <span
          className="floaty absolute right-[26%] top-32 hidden -rotate-6 rounded-xl border-2 border-[#14121f] bg-pink-400 px-4 py-2 font-display text-lg uppercase text-[#14121f] shadow-[4px_4px_0_#14121f] md:block"
          style={{ animationDelay: "-2s" }}
        >
          Level {level}
        </span>
        <span
          className="floaty absolute bottom-8 right-[4%] hidden rotate-12 rounded-xl border-2 border-[#14121f] bg-sky-300 px-4 py-2 font-display text-lg uppercase text-[#14121f] shadow-[4px_4px_0_#14121f] md:block"
          style={{ animationDelay: "-4s" }}
        >
          {stats.streak}-day streak
        </span>
        <div className="relative grid items-end gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-[#14121f] !bg-white px-4 py-1 text-xs font-bold uppercase !text-[#14121f]">
              <Icon n="flame" className="flame size-4 text-orange-500" />
              {greet}
              {s.name ? `, ${s.name}` : ""} · {stats.streak}-day streak
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-6xl uppercase leading-[.92] md:text-8xl">
              <span className="shine-text">Conquer</span>
              <br />
              <span className="inline-block -rotate-2 bg-[#c6ff3d] px-3 text-[#14121f]">
                IELTS
              </span>{" "}
              <span className="text-amber-300">band {s.target}</span>
            </h1>
            <p className="mt-6 flex min-h-8 flex-wrap items-center gap-x-1.5 gap-y-1 text-xl font-semibold text-white/90">
              <span>Today, practise</span>
              <span className="inline-flex min-h-7 min-w-[6.5rem] items-center rounded-md bg-white/15 px-2 text-[#c6ff3d]">
                <Typewriter
                  words={[
                    "Reading",
                    "Essay writing",
                    "Listening",
                    "Fluent speaking",
                    "Vocabulary",
                  ]}
                />
              </span>
            </p>
            <div className="mt-8">
              <XpBar xp={stats.xp} />
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Magnetic>
                <Btn
                  onClick={() => go("reading")}
                  className="pulse-ring shimmer !px-8 !py-4 !text-base"
                >
                  Start Reading <Icon n="arrow" />
                </Btn>
              </Magnetic>
              <Magnetic>
                <Btn
                  variant="ghost"
                  onClick={() => go("vocab")}
                  className="!px-8 !py-4 !text-base"
                >
                  Learn vocabulary
                </Btn>
              </Magnetic>
            </div>
          </div>
          <div className="space-y-4 xl:absolute xl:right-0 xl:top-[calc(50%+1.875rem)] xl:z-10 xl:-translate-y-1/2">
            <div className="rounded-2xl border-[3px] border-[#14121f] !bg-white p-5 text-center !text-[#14121f] shadow-[6px_6px_0_#14121f]">
              <Ring value={todayN / s.goal} size={130}>
                <p className="font-display text-4xl">
                  {todayN}/{s.goal}
                </p>
              </Ring>
              <p className="mt-2 text-xs font-extrabold uppercase">
                {todayN >= s.goal ? "Goal complete!" : "Today's goal"}
              </p>
            </div>
          </div>
        </div>
        <p className="relative mt-10 max-w-xl border-l-4 border-[#c6ff3d] pl-4 text-sm italic text-white/80">
          "{quote}"
        </p>
      </section>

      {/* Stats */}
      <Reveal>
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {(
            [
              [
                "flame",
                "Day streak",
                stats.streak,
                "days",
                "from-orange-500 to-red-500",
              ],
              [
                "book",
                "Reading tests",
                stats.reading,
                "tests",
                "from-sky-500 to-indigo-500",
              ],
              [
                "pen",
                "Writing tasks",
                stats.writing,
                "tests",
                "from-rose-500 to-pink-500",
              ],
              [
                "bolt",
                "XP points",
                stats.xp,
                "XP",
                "from-amber-400 to-orange-500",
              ],
            ] as const
          ).map(([i, l, v, u, g], k) => (
            <Card key={l} hover className="fade-up flex items-center gap-4 p-5">
              <span
                style={{ animationDelay: `${k * 70}ms` }}
                className={`grid size-12 place-items-center rounded-2xl bg-gradient-to-br ${g} text-white shadow-lg`}
              >
                <Icon
                  n={i}
                  className={`size-6 ${i === "flame" && v > 0 ? "flame" : ""}`}
                />
              </span>
              <div>
                <p className="text-xs opacity-60">{l}</p>
                <p className="font-display text-3xl">
                  <Count to={v} />{" "}
                  <span className="font-sans text-xs opacity-60">{u}</span>
                </p>
              </div>
            </Card>
          ))}
        </section>
      </Reveal>

      {/* Skills */}
      <Reveal>
        <section>
          <h2 className="mb-5 font-display text-4xl uppercase md:text-5xl">
            Choose your{" "}
            <span className="bg-[#c6ff3d] px-2 text-[#14121f]">skill</span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((k, i) => (
              <button
                key={k.v}
                onClick={() => go(k.v)}
                className="fade-up group text-left"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <Tilt className="h-full">
                  <Card hover className="relative h-full overflow-hidden p-6">
                    <div
                      className={`absolute -right-8 -top-8 size-28 rounded-full bg-gradient-to-br ${k.g} opacity-20 blur-xl transition group-hover:scale-150`}
                    />
                    <span
                      className={`relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${k.g} text-white shadow-lg transition group-hover:rotate-6`}
                    >
                      <Icon n={k.n} className="size-7" />
                    </span>
                    <h3 className="relative mt-5 font-display text-2xl">
                      {k.t}
                    </h3>
                    <p className="relative mt-1 text-sm opacity-60">{k.d}</p>
                    <p className="relative mt-4 flex items-center justify-between text-xs font-semibold text-violet-600 dark:text-violet-300">
                      {k.c}
                      <Icon
                        n="arrow"
                        className="transition group-hover:translate-x-1"
                      />
                    </p>
                  </Card>
                </Tilt>
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Reveal>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <p className="font-display text-2xl uppercase">Last 7 days</p>
                {daysLeft !== null && daysLeft >= 0 && (
                  <span className="rounded-full border-2 border-[#14121f] bg-[#c6ff3d] px-3 py-1 text-xs font-bold text-[#14121f]">
                    {daysLeft} days to your exam
                  </span>
                )}
              </div>
              <div
                role="img"
                aria-labelledby="dashboard-week-chart-title"
                aria-describedby="dashboard-week-chart-description"
                className="relative mt-6 h-36"
              >
                <span id="dashboard-week-chart-title" className="sr-only">
                  Study activity during the last 7 days
                </span>
                <span
                  id="dashboard-week-chart-description"
                  className="sr-only"
                >
                  {week.map((d) => `${d.l}: ${d.n} sessions`).join(". ")}.
                  Days without recorded practice are shown at zero on the
                  baseline.
                </span>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-6 border-b border-dashed border-black/25 dark:border-white/25"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[3.75rem] border-b border-dashed border-black/10 dark:border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[6.5rem] border-b border-dashed border-black/10 dark:border-white/10"
                />
                <div className="relative flex h-full items-stretch gap-3">
                  {week.map((d, i) => (
                    <div
                      key={i}
                      className="flex min-w-0 flex-1 flex-col items-center text-[11px] font-bold"
                    >
                      <span className="mb-1 h-4 text-xs tabular-nums">
                        {d.n}
                      </span>
                      <div className="flex min-h-0 flex-1 items-end justify-center">
                        {d.n > 0 ? (
                          <div
                            aria-hidden="true"
                            className="w-full rounded-t-lg border-2 border-[#14121f] bg-violet-500 transition-all duration-700 dark:border-violet-200"
                            style={{
                              height: `${Math.max(8, (d.n / max) * 78)}px`,
                            }}
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="mb-[-3px] size-2.5 rounded-full border-2 border-violet-600 bg-white dark:border-violet-200 dark:bg-[#15112a]"
                          />
                        )}
                      </div>
                      <span className="mt-2">{d.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>

          {/* Roadmap */}
          <Reveal>
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-display text-2xl">Your learning path</h2>
                  <p className="text-sm opacity-60">
                    Complete each milestone to level up
                  </p>
                </div>
                <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                  {doneCount}/5
                </span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-black/10 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 transition-all duration-700"
                  style={{ width: `${(doneCount / 5) * 100}%` }}
                />
              </div>
              <ol className="mt-5 space-y-2">
                {roadmap.map(([t, d, ok, v], i) => (
                  <li key={t}>
                    <button
                      onClick={() => go(v)}
                      className={`flex w-full items-center gap-4 rounded-2xl p-3 text-left transition hover:bg-violet-500/10 ${i === nextIdx ? "bg-violet-500/10 ring-1 ring-violet-500/40" : ""}`}
                    >
                      <span
                        className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${ok ? "bg-emerald-500 text-white" : i === nextIdx ? "bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white" : "bg-black/10 dark:bg-white/10"}`}
                      >
                        {ok ? <Icon n="check" /> : i + 1}
                      </span>
                      <span className="flex-1">
                        <b className="text-sm">{t}</b>
                        {i === nextIdx && (
                          <span className="ml-2 rounded-full bg-violet-500 px-2 py-0.5 text-[10px] text-white">
                            Up next
                          </span>
                        )}
                        <br />
                        <span className="text-xs opacity-60">{d}</span>
                      </span>
                      <Icon n="arrow" className="opacity-40" />
                    </button>
                  </li>
                ))}
              </ol>
            </Card>
          </Reveal>
          {/* Achievements */}
          <Reveal>
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-2xl">Achievements</h2>
                <span className="text-sm font-semibold text-violet-600 dark:text-violet-300">
                  {unlocked.length}/{badges.length}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {badges.map((b) => {
                  const on = unlocked.includes(b.id);
                  return (
                    <div
                      key={b.id}
                      className={`rounded-2xl border p-3 text-center transition ${on ? "pop shimmer border-amber-400/60 bg-gradient-to-b from-amber-400/30 to-transparent" : "border-black/5 opacity-50 dark:border-white/10"}`}
                    >
                      <span
                        className={`mx-auto grid size-10 place-items-center rounded-full ${on ? "bg-gradient-to-br from-amber-400 to-orange-500 text-white" : "bg-black/10 dark:bg-white/10"}`}
                      >
                        <Icon n={on ? "trophy" : "lock"} />
                      </span>
                      <p className="mt-2 text-xs font-semibold">{b.t}</p>
                      <p className="text-[10px] opacity-60">{b.d}</p>
                    </div>
                  );
                })}
              </div>
            </Card>
          </Reveal>
        </div>

        <aside className="space-y-6">
          <Reveal>
            <Card className="dashboard-vocab-card p-6">
              <p className="text-xs font-bold uppercase opacity-80">
                Vocabulary
              </p>
              <p className="mt-1 font-display text-5xl">
                {stats.words}
                <span className="text-2xl opacity-70">/{allWords.length}</span>
              </p>
              <p className="text-sm opacity-90">words mastered</p>
              <Btn
                variant="ghost"
                className="mt-4 w-full"
                onClick={() => go("vocab")}
              >
                Learn vocabulary
              </Btn>
            </Card>
          </Reveal>
          <Card className="p-6">
            <h2 className="font-display text-2xl">Recent activity</h2>
            {s.history.length === 0 ? (
              <p className="mt-3 text-sm opacity-60">
                Nothing yet. Take your first practice!
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {[...s.history]
                  .reverse()
                  .slice(0, 6)
                  .map((h, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <span className="grid size-8 place-items-center rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-300">
                        <Icon
                          n={
                            h.type === "reading"
                              ? "book"
                              : h.type === "writing"
                                ? "pen"
                                : h.type === "listening"
                                  ? "headset"
                                  : h.type === "speaking"
                                    ? "mic"
                                    : "layers"
                          }
                          className="size-4"
                        />
                      </span>
                      <span className="flex-1 truncate">{h.title}</span>
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        +{h.xp}
                      </span>
                    </li>
                  ))}
              </ul>
            )}
            {s.history.length > 0 && (
              <Btn
                variant="ghost"
                className="mt-4 w-full !py-1.5 text-xs"
                onClick={() =>
                  confirm("Delete all progress?") &&
                  set({ history: [], mistakes: [], srs: {} })
                }
              >
                Reset progress
              </Btn>
            )}
          </Card>
        </aside>
      </div>
    </div>
  );
}
