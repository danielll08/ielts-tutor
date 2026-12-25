import { useEffect, useRef, useState, type ReactNode } from "react";
import { useApp } from "./store";
import { Btn, Icon, type IconName } from "./ui";
import { usePracticeLocale } from "@/components/PracticeLocaleProvider";

const practice: [string, string, IconName][] = [
  ["reading", "Reading", "book"],
  ["writing", "Writing", "pen"],
  ["listening", "Listening", "headset"],
  ["speaking", "Speaking", "mic"],
];
const bands = Array.from({ length: 11 }, (_, i) => (5 + i * 0.5).toFixed(1));

function useOutside(close: () => void) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = (e: MouseEvent) => {
      if (r.current && !r.current.contains(e.target as Node)) close();
    };
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("mousedown", f);
    document.addEventListener("keydown", k);
    return () => {
      document.removeEventListener("mousedown", f);
      document.removeEventListener("keydown", k);
    };
  });
  return r;
}

const pill = (on: boolean) =>
  `flex items-center gap-2 rounded-xl border-2 px-3.5 py-2 text-sm font-semibold transition ${on ? "border-[#14121f] bg-violet-400 text-[#14121f] shadow-[2px_2px_0_#14121f] dark:border-violet-300" : "border-transparent opacity-75 hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"}`;

function Menu({ view, go }: { view: string; go: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const { locale } = usePracticeLocale();
  const r = useOutside(() => setOpen(false));
  const active = practice.some(([v]) => v === view) || view === "mistakes";
  const labels: Record<string, string> =
    locale === "vi"
      ? {
          reading: "Luyện Đọc",
          writing: "Luyện Viết",
          listening: "Luyện Nghe",
          speaking: "Luyện Nói",
        }
      : {};
  return (
    <div ref={r} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={pill(active)}
      >
        <Icon n="pen" />
        {locale === "vi" ? "Luyện tập" : "Practice"}
        <Icon
          n="down"
          className={`size-4 transition ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="pop absolute left-0 top-full z-50 mt-3 w-64 rounded-2xl border-[2.5px] border-[#14121f] bg-white p-2 shadow-[6px_6px_0_#14121f] dark:border-violet-300 dark:bg-[#15112a] dark:shadow-[6px_6px_0_#7c3aed]">
          {[
            ...practice,
            ["mistakes", "Mistake Book", "warn"] as [string, string, IconName],
          ].map(([v, t, i]) => (
            <button
              key={v}
              onClick={() => {
                go(v);
                setOpen(false);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold hover:bg-[#c6ff3d] hover:text-[#14121f]"
            >
              <Icon n={i} className="size-5" />
              {labels[v] ?? t}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider opacity-60">
        {label}
      </span>
      {children}
    </label>
  );
}
const input =
  "w-full rounded-xl border-2 border-[#14121f] bg-transparent px-3 py-2.5 text-sm dark:border-white/30 dark:[color-scheme:dark]";

function Toggle({
  on,
  set,
  label,
  hint,
}: {
  on: boolean;
  set: (v: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      onClick={() => set(!on)}
      role="switch"
      aria-checked={on}
      className="flex w-full items-center justify-between gap-4 rounded-xl p-2 text-left hover:bg-black/5 dark:hover:bg-white/5"
    >
      <span>
        <b className="block text-sm">{label}</b>
        {hint && <span className="text-xs opacity-60">{hint}</span>}
      </span>
      <span
        className={`flex h-7 w-12 shrink-0 items-center rounded-full border-2 border-[#14121f] px-0.5 transition dark:border-white/40 ${on ? "bg-[#c6ff3d]" : "bg-black/10 dark:bg-white/10"}`}
      >
        <span
          className={`size-5 rounded-full border-2 border-[#14121f] bg-white transition ${on ? "translate-x-5" : ""}`}
        />
      </span>
    </button>
  );
}

function Drawer({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-[60]"
      role="dialog"
      aria-modal
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <aside className="drawer absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l-[3px] border-[#14121f] bg-[#fff4d6] text-[#14121f] dark:border-violet-300 dark:bg-[#0f0b1f] dark:text-slate-100">
        <div className="flex items-center justify-between border-b-[3px] border-[#14121f] p-5 dark:border-violet-300">
          <h2 className="font-display text-3xl uppercase">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid size-10 place-items-center rounded-xl border-2 border-[#14121f] bg-white hover:bg-[#c6ff3d] dark:border-white/30 dark:bg-transparent dark:hover:bg-white/10"
          >
            <Icon n="x" />
          </button>
        </div>
        <div className="flex-1 space-y-6 overflow-y-auto p-5">{children}</div>
      </aside>
    </div>
  );
}

function Settings({ onClose }: { onClose: () => void }) {
  const { s, set, flash } = useApp();
  const Seg = <T extends string | number>({
    v,
    opts,
    on,
  }: {
    v: T;
    opts: [T, string][];
    on: (x: T) => void;
  }) => (
    <div className="grid auto-cols-fr grid-flow-col gap-2">
      {opts.map(([k, l]) => (
        <button
          key={String(k)}
          onClick={() => on(k)}
          className={`rounded-xl border-2 border-[#14121f] py-2 text-sm font-bold transition dark:border-white/30 ${v === k ? "bg-[#c6ff3d] text-[#14121f] shadow-[2px_2px_0_#14121f]" : "bg-white/60 dark:bg-white/5"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
  return (
    <Drawer title="Settings" onClose={onClose}>
      <section className="space-y-4">
        <h3 className="font-display text-xl uppercase">Study goals</h3>
        <Field label="Target band">
          <select
            value={s.target}
            onChange={(e) => set({ target: e.target.value })}
            className={input}
          >
            {bands.map((b) => (
              <option key={b} className="text-black">
                {b}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Exam date">
          <input
            type="date"
            value={s.exam}
            onChange={(e) => set({ exam: e.target.value })}
            className={input}
          />
        </Field>
        <Field label="Daily practice goal">
          <Seg
            v={s.goal}
            opts={[
              [1, "1"],
              [2, "2"],
              [3, "3"],
              [5, "5"],
            ]}
            on={(goal) => set({ goal })}
          />
        </Field>
      </section>
      <section className="space-y-3">
        <h3 className="font-display text-xl uppercase">Appearance</h3>
        <Field label="Colour mode">
          <Seg
            v={s.dark ? "dark" : "light"}
            opts={[
              ["light", "Light"],
              ["dark", "Dark"],
            ]}
            on={(m) => set({ dark: m === "dark" })}
          />
        </Field>
        <Field label="Text size">
          <Seg
            v={s.size}
            opts={[
              ["sm", "Small"],
              ["md", "Medium"],
              ["lg", "Large"],
            ]}
            on={(size) => set({ size })}
          />
        </Field>
        <Toggle
          on={s.calm}
          set={(calm) => set({ calm })}
          label="Reduce motion"
          hint="Turn off background animation and floating effects"
        />
      </section>
      <section className="space-y-3">
        <h3 className="font-display text-xl uppercase">Data</h3>
        <p className="text-xs opacity-60">
          Your progress is saved in this browser.
        </p>
        <div className="flex flex-wrap gap-2">
          <Btn
            variant="ghost"
            onClick={() => {
              const b = new Blob([JSON.stringify(s, null, 2)], {
                type: "application/json",
              });
              const a = document.createElement("a");
              a.href = URL.createObjectURL(b);
              a.download = "ielts-progress.json";
              a.click();
            }}
          >
            Export data
          </Btn>
          <Btn
            variant="ghost"
            onClick={() => {
              if (confirm("Delete all of your progress?")) {
                set({ history: [], mistakes: [], srs: {} });
                flash("Progress reset");
                onClose();
              }
            }}
          >
            Reset progress
          </Btn>
        </div>
      </section>
    </Drawer>
  );
}

function Login({ onClose }: { onClose: () => void }) {
  const { set, flash } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center p-4"
      role="dialog"
      aria-modal
      aria-label="Log in"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          set({ name: name.trim(), email });
          flash(`Welcome, ${name.trim()}!`);
          onClose();
        }}
        className="pop relative w-full max-w-md space-y-4 rounded-3xl border-[3px] border-[#14121f] bg-white p-8 text-[#14121f] shadow-[10px_10px_0_#14121f] dark:border-violet-300 dark:bg-[#15112a] dark:text-slate-100 dark:shadow-[10px_10px_0_#7c3aed]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 opacity-60 hover:opacity-100"
        >
          <Icon n="x" />
        </button>
        <span className="grid size-14 place-items-center rounded-2xl border-2 border-[#14121f] bg-[#c6ff3d] text-[#14121f] sticker">
          <Icon n="user" className="size-7" />
        </span>
        <h2 className="font-display text-4xl uppercase">Log in</h2>
        <p className="text-sm opacity-70">
          Save your name and progress on this device. No password needed.
        </p>
        <Field label="Your name">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Nguyen"
            className={input}
            autoFocus
          />
        </Field>
        <Field label="Email (optional)">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className={input}
          />
        </Field>
        <Btn type="submit" className="w-full !py-3">
          Start learning
        </Btn>
      </form>
    </div>
  );
}

function Account({
  go,
  openSettings,
}: {
  go: (v: string) => void;
  openSettings: () => void;
}) {
  const { s, set, stats } = useApp();
  const [open, setOpen] = useState(false);
  const r = useOutside(() => setOpen(false));
  return (
    <div ref={r} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Account"
        className="grid size-10 place-items-center rounded-xl border-2 border-[#14121f] bg-pink-400 font-display text-lg text-[#14121f] shadow-[2px_2px_0_#14121f] dark:border-violet-300"
      >
        {s.name[0]?.toUpperCase()}
      </button>
      {open && (
        <div className="pop absolute right-0 top-full z-50 mt-3 w-72 rounded-2xl border-[2.5px] border-[#14121f] bg-white p-3 text-[#14121f] shadow-[6px_6px_0_#14121f] dark:border-violet-300 dark:bg-[#15112a] dark:text-slate-100 dark:shadow-[6px_6px_0_#7c3aed]">
          <div className="p-2">
            <p className="font-display text-xl">{s.name}</p>
            <p className="truncate text-xs opacity-60">
              {s.email || "No email"}
            </p>
            <p className="mt-2 text-xs font-semibold">
              {stats.xp} XP · {stats.streak}-day streak
            </p>
          </div>
          <hr className="my-2 border-black/10 dark:border-white/10" />
          {(
            [
              ["Dashboard", "home", () => go("home")],
              ["Settings", "gear", openSettings],
            ] as const
          ).map(([t, i, f]) => (
            <button
              key={t}
              onClick={() => {
                setOpen(false);
                f();
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[#c6ff3d] hover:text-[#14121f]"
            >
              <Icon n={i} className="size-5" />
              {t}
            </button>
          ))}
          <button
            onClick={() => {
              set({ name: "", email: "" });
              setOpen(false);
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-100"
          >
            <Icon n="logout" className="size-5" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

export default function Header({
  view,
  go,
  onOpenSettings,
  onOpenAuth,
  onToggleTheme,
}: {
  view: string;
  go: (v: string) => void;
  onOpenSettings?: () => void;
  onOpenAuth?: (mode: "signin" | "signup") => void;
  onToggleTheme?: () => void;
}) {
  const { s, set, stats } = useApp();
  const { locale } = usePracticeLocale();
  const [settings, setSettings] = useState(false);
  const [login, setLogin] = useState(false);
  const [mobile, setMobile] = useState(false);
  const openSettings = () => {
    if (onOpenSettings) onOpenSettings();
    else setSettings(true);
  };
  const openAuth = (mode: "signin" | "signup" = "signin") => {
    if (onOpenAuth) onOpenAuth(mode);
    else setLogin(true);
  };
  const nav = (v: string, t: string, i: IconName) => (
    <button key={v} onClick={() => go(v)} className={pill(view === v)}>
      <Icon n={i} />
      {t}
    </button>
  );
  const sq =
    "grid size-10 place-items-center rounded-xl border-2 border-[#14121f] bg-white transition hover:bg-[#c6ff3d] hover:text-[#14121f] dark:border-white/30 dark:bg-transparent dark:hover:bg-white/10";
  return (
    <>
      <header className="sticky top-0 z-40 border-b-[3px] border-[#14121f] bg-[#fff4d6] text-[#14121f] dark:border-violet-400 dark:bg-[#0b0914] dark:text-slate-100">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
          <button
            onClick={() => go("home")}
            className="flex items-center gap-2.5"
          >
            <span className="sticker grid size-10 place-items-center rounded-xl border-2 border-[#14121f] bg-[#c6ff3d] text-[#14121f] shadow-[3px_3px_0_#14121f]">
              <Icon n="book" className="size-5" />
            </span>
            <span className="font-display text-2xl uppercase">IELTS Tutor</span>
          </button>
          <nav className="hidden items-center gap-1 lg:flex">
            {nav("home", "Overview", "home")}
            <Menu view={view} go={go} />
            {nav("vocab", "Vocabulary", "layers")}
            {nav("guide", "Strategy", "cap")}
          </nav>
          <div className="flex items-center gap-2">
            <span
              title="Study streak"
              className="hidden items-center gap-1.5 rounded-xl bg-orange-400 px-3 py-2 text-sm font-extrabold text-[#14121f] sm:flex"
            >
              <Icon n="flame" />
              {stats.streak}
            </span>
            <button
              onClick={() => {
                if (onToggleTheme) onToggleTheme();
                else set({ dark: !s.dark });
              }}
              aria-label="Toggle theme"
              className={sq}
            >
              <Icon n={s.dark ? "sun" : "moon"} />
            </button>
            <button
              onClick={openSettings}
              aria-label="Settings"
              className={sq}
            >
              <Icon n="gear" />
            </button>
            {s.name && !onOpenAuth ? (
              <Account go={go} openSettings={openSettings} />
            ) : (
              <Btn
                onClick={() => openAuth("signin")}
                className="hidden !py-2 sm:inline-flex"
              >
                Log in
              </Btn>
            )}
            <button
              onClick={() => setMobile(!mobile)}
              aria-label="Menu"
              className={`${sq} lg:hidden`}
            >
              <Icon n={mobile ? "x" : "menu"} />
            </button>
          </div>
        </div>
        {mobile && (
          <div className="pop grid grid-cols-2 gap-2 border-t-[3px] border-[#14121f] p-4 lg:hidden dark:border-violet-400">
            {[
              ["home", "Overview", "home"],
              ...practice.map(([v, t, i]) => [
                v,
                locale === "vi"
                  ? {
                      reading: "Luyện Đọc",
                      writing: "Luyện Viết",
                      listening: "Luyện Nghe",
                      speaking: "Luyện Nói",
                    }[v] ?? t
                  : t,
                i,
              ] as [string, string, IconName]),
              ["vocab", "Vocabulary", "layers"],
              ["guide", "Strategy", "cap"],
              ["mistakes", "Mistake Book", "warn"],
            ].map(([v, t, i]) => (
              <button
                key={v}
                onClick={() => {
                  go(v);
                  setMobile(false);
                }}
                className="flex items-center gap-2 rounded-xl border-2 border-[#14121f] bg-white px-3 py-3 text-sm font-bold text-[#14121f] dark:border-white/30 dark:bg-white/5 dark:text-slate-100"
              >
                <Icon n={i as IconName} />
                {t}
              </button>
            ))}
            {!s.name && (
              <Btn
                onClick={() => {
                  setMobile(false);
                  openAuth("signin");
                }}
                className="col-span-2"
              >
                Log in
              </Btn>
            )}
          </div>
        )}
      </header>
      {!onOpenSettings && settings && (
        <Settings onClose={() => setSettings(false)} />
      )}
      {!onOpenAuth && login && <Login onClose={() => setLogin(false)} />}
    </>
  );
}
