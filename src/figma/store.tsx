import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { badges, type Stats } from "./data";
import { confetti } from "./ui";

export type Entry = {
  date: string;
  type: "reading" | "writing" | "listening" | "speaking" | "vocab";
  title: string;
  score?: string;
  xp: number;
};
export type Mistake = {
  q: string;
  yours: string;
  correct: string;
  why: string;
  from: string;
};
export type State = {
  dark: boolean;
  target: string;
  exam: string;
  history: Entry[];
  mistakes: Mistake[];
  srs: Record<string, { box: number; due: string }>;
  name: string;
  email: string;
  size: "sm" | "md" | "lg";
  calm: boolean;
  goal: number;
};
const init: State = {
  dark: false,
  target: "7.0",
  exam: "",
  history: [],
  mistakes: [],
  srs: {},
  name: "",
  email: "",
  size: "md",
  calm: false,
  goal: 2,
};
export const today = (d = new Date()) => d.toISOString().slice(0, 10);

type Ctx = {
  s: State;
  set: (p: Partial<State>) => void;
  log: (e: Omit<Entry, "date">) => void;
  stats: Stats;
  unlocked: string[];
  toast: string | null;
  flash: (m: string) => void;
};
const C = createContext<Ctx>(null as never);
export const useApp = () => useContext(C);

export function Provider({ children }: { children: ReactNode }) {
  // Render the deterministic defaults on the server and during hydration, then
  // load the stored state after mount. Reading localStorage in useState caused
  // the first client render to differ from the server markup, leaving the
  // hydrated DOM with stale theme classes and attributes.
  const [s, setS] = useState<State>(init);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let saved: Partial<State> = {};
    try {
      saved = JSON.parse(localStorage.getItem("ielts") || "{}");
    } catch {
      saved = {};
    }
    const dark =
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark");
    setS((current) => ({ ...current, ...saved, dark }));
    setReady(true);
  }, []);
  const set = useCallback<Ctx["set"]>(
    (patch) => {
      if (typeof patch.dark === "boolean" && typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", patch.dark);
        try {
          localStorage.setItem("ielts_exam_theme", patch.dark ? "dark" : "light");
        } catch {
          /* ignore storage failures */
        }
      }
      setS((current) => ({ ...current, ...patch }));
    },
    [],
  );
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("ielts", JSON.stringify(s));
  }, [s, ready]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 3200);
      return () => clearTimeout(t);
    }
  }, [toast]);

  const days = new Set(s.history.map((h) => h.date));
  let streak = 0;
  for (let i = days.has(today()) ? 0 : 1; ; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    if (days.has(today(d))) streak++;
    else break;
  }
  const cnt = (t: string) => s.history.filter((h) => h.type === t).length;
  const stats: Stats = {
    total: s.history.length,
    streak,
    reading: cnt("reading"),
    writing: cnt("writing"),
    listening: cnt("listening"),
    speaking: cnt("speaking"),
    words: Object.values(s.srs).filter((x) => x.box >= 3).length,
    xp: s.history.reduce((a, h) => a + h.xp, 0),
    perfect: s.history.some((h) => h.score === "100%"),
  };
  const unlocked = badges.filter((b) => b.ok(stats)).map((b) => b.id);

  const seen = useRef<string[] | null>(null);
  useEffect(() => {
    if (!ready) return;
    if (seen.current) {
      const fresh = unlocked.filter((x) => !seen.current!.includes(x));
      if (fresh.length) {
        confetti(160);
        setToast(`Badge unlocked: ${badges.find((b) => b.id === fresh[0])!.t}`);
      }
    }
    seen.current = unlocked;
  }, [unlocked.join(), ready]); // eslint-disable-line

  const log: Ctx["log"] = (e) => {
    const before = unlocked.length;
    setS((p) => ({ ...p, history: [...p.history, { ...e, date: today() }] }));
    setToast(`+${e.xp} XP · ${e.title}`);
    void before;
  };
  return (
    <C.Provider
      value={{
        s,
        set,
        log,
        stats,
        unlocked,
        toast,
        flash: setToast,
      }}
    >
      {children}
    </C.Provider>
  );
}
