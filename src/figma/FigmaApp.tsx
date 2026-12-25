"use client";

import { useEffect, useState } from "react";
import { Provider, useApp } from "./store";
import Header from "./Header";
import { GlobalFx, ParticleField } from "./fx";
import Dashboard from "./views/Dashboard";
import Reading from "./views/Reading";
import Writing from "./views/Writing";
import Listening from "./views/Listening";
import Speaking from "./views/Speaking";
import Vocab from "./views/Vocab";
import Guide from "./views/Guide";
import Mistakes from "./views/Mistakes";

function Shell() {
  const { s, toast } = useApp();
  const [view, setView] = useState(() =>
    typeof window !== "undefined"
      ? window.location.hash.slice(1) || "home"
      : "home",
  );

  const go = (nextView: string) => {
    setView(nextView);
    window.location.hash = nextView;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onHashChange = () => {
      setView(window.location.hash.slice(1) || "home");
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", s.dark);
    root.classList.toggle("calm", s.calm);
    root.style.fontSize = { sm: "15px", md: "16px", lg: "18px" }[s.size];
  }, [s.dark, s.calm, s.size]);

  const views: Record<
    string,
    React.ComponentType<{ go: (view: string) => void }>
  > = {
    home: Dashboard,
    reading: Reading,
    writing: Writing,
    listening: Listening,
    speaking: Speaking,
    vocab: Vocab,
    guide: Guide,
    mistakes: Mistakes,
  };
  const View = views[view] ?? Dashboard;

  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#14121f] transition-colors dark:text-slate-100">
      <GlobalFx />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <ParticleField
          className="opacity-50"
          dot={s.dark ? "rgba(255,255,255,.6)" : "rgba(124,58,237,.55)"}
          line={s.dark ? "198,255,61" : "124,58,237"}
        />
        <div className="drift absolute -left-24 top-1/4 size-72 rounded-full bg-[#c6ff3d]/20 blur-3xl" />
        <div
          className="drift absolute -right-24 top-2/3 size-80 rounded-full bg-fuchsia-500/20 blur-3xl"
          style={{ animationDelay: "-7s" }}
        />
        <div className="spin-slow absolute right-[6%] top-[18%] size-24 rounded-3xl border-[3px] border-violet-500/30" />
        <div
          className="spin-slow absolute bottom-[12%] left-[5%] size-16 rounded-full border-[3px] border-dashed border-pink-500/40"
          style={{ animationDirection: "reverse" }}
        />
      </div>
      <Header view={view} go={go} />
      <div className="overflow-hidden border-b-[3px] border-[#14121f] bg-[#c6ff3d] py-2 text-[#14121f] dark:border-violet-400">
        <div className="marquee font-display text-sm uppercase tracking-widest">
          {[0, 1].map((repeat) => (
            <span key={repeat} className="flex shrink-0">
              {[
                "Reading",
                "Writing",
                "Listening",
                "Speaking",
                "Band 7+",
                "One step every day",
                "Vocabulary",
              ].map((label) => (
                <span key={label} className="mx-5 flex items-center gap-10">
                  {label}
                  <span>✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <main className="relative z-10 mx-auto max-w-7xl px-5 py-8">
        <div key={view} className="page-in">
          <View go={go} />
        </div>
      </main>
      <footer className="relative z-10 mt-10 overflow-hidden border-t-[3px] border-[#14121f] bg-[#14121f] py-5 text-[#c6ff3d] dark:border-violet-400">
        <div className="marquee font-display text-4xl uppercase tracking-tight">
          {[0, 1].map((repeat) => (
            <span key={repeat} className="flex shrink-0">
              {[
                "Read more",
                "Write better",
                "Listen closely",
                "Speak with confidence",
                `Aim for band ${s.target}`,
              ].map((label) => (
                <span key={label} className="mx-6 flex items-center gap-12">
                  {label}
                  <span className="text-pink-400">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </footer>
      {toast && (
        <div className="pop fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-slate-900 px-5 py-3 text-sm text-white shadow-2xl dark:bg-white dark:text-slate-900">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function FigmaApp() {
  return (
    <Provider>
      <Shell />
    </Provider>
  );
}
