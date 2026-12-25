import { useEffect, useRef, useState, type ReactNode } from "react";

const P: Record<string, string> = {
  book: "M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z",
  pen: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  headset: "M3 14v-2a9 9 0 0 1 18 0v2M3 14h3v6H3zM18 14h3v6h-3z",
  mic: "M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v1a7 7 0 0 1-14 0v-1M12 18v4",
  flame:
    "M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-3 2-4 5-4 7-2-1-3-3-3-5-2 2-3 5-3 8a7 7 0 0 0 7 7z",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
  home: "M3 11 12 3l9 8M5 10v10h14V10",
  layers: "m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  cap: "M22 9 12 4 2 9l10 5zM6 11v5c3 2 9 2 12 0v-5",
  moon: "M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 1v2M12 21v2M4 4l1.5 1.5M18.5 18.5 20 20M1 12h2M21 12h2M4 20l1.5-1.5M18.5 5.5 20 4",
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  warn: "M12 3 2 20h20zM12 10v5M12 18h.01",
  trophy:
    "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H3v1a4 4 0 0 0 4 4M17 6h4v1a4 4 0 0 1-4 4",
  target:
    "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  check: "m5 12 5 5 9-10",
  x: "M6 6l12 12M18 6 6 18",
  clock: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 6v6l4 2",
  play: "M6 4l14 8-14 8z",
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
  stop: "M5 5h14v14H5z",
  star: "m12 2 3 7 7 .6-5.3 4.8 1.6 7.3L12 17.8 5.7 21.7l1.6-7.3L2 9.6 9 9z",
  cal: "M3 5h18v16H3zM3 10h18M8 2v4M16 2v4",
  menu: "M3 6h18M3 12h18M3 18h18",
  refresh:
    "M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  logout: "M9 21H5V3h4M16 17l5-5-5-5M21 12H9",
  down: "m6 9 6 6 6-6",
  sound: "M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14",
  spark: "M12 2l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
};
export type IconName = keyof typeof P;
export function Icon({
  n,
  className = "",
}: {
  n: IconName;
  className?: string;
}) {
  if (!/\b(size|w|h)-/.test(className))
    className = `size-4 shrink-0 ${className}`;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d={P[n]} />
    </svg>
  );
}

export function Card({
  children,
  className = "",
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div className={`glass rounded-3xl ${hover ? "lift " : ""} ${className}`}>
      {children}
    </div>
  );
}

export function Btn({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "soft";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const v = {
    primary:
      "border-2 border-[#14121f] bg-[#c6ff3d] text-[#14121f] shadow-[4px_4px_0_#14121f] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#14121f] dark:shadow-[4px_4px_0_#7c3aed]",
    ghost:
      "border-2 border-[#14121f] bg-white text-[#14121f] hover:bg-yellow-200 dark:border-white/30 dark:bg-transparent dark:text-slate-100 dark:hover:bg-white/10",
    soft: "border-2 border-[#14121f] bg-violet-300 text-[#14121f] hover:bg-violet-400 dark:border-violet-300",
  }[variant];
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide transition active:scale-95 disabled:pointer-events-none disabled:opacity-40 ${v} ${className}`}
    >
      {children}
    </button>
  );
}

export function Count({ to, dur = 900 }: { to: number; dur?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const f = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [to, dur]);
  return <>{v}</>;
}

export function Ring({
  value,
  size = 120,
  stroke = 10,
  trackColor,
  progressColor,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  trackColor?: string;
  progressColor?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2,
    c = 2 * Math.PI * r;
  return (
    <div
      className="relative grid place-items-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="rg" x1="0" x2="1">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#f472b6" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor ?? "currentColor"}
          strokeOpacity={trackColor ? undefined : ".1"}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={progressColor ?? "url(#rg)"}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, value))}
          style={{
            transition: "stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)",
          }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        {children}
      </div>
    </div>
  );
}

export function useTimer(seconds: number, up = false) {
  const [t, setT] = useState(up ? 0 : seconds);
  const [on, setOn] = useState(false);
  const ref = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!on) return;
    ref.current = window.setInterval(
      () => setT((x) => (up ? x + 1 : Math.max(0, x - 1))),
      1000,
    );
    return () => clearInterval(ref.current);
  }, [on, up]);
  useEffect(() => {
    if (!up && t === 0) setOn(false);
  }, [t, up]);
  const fmt = `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
  return {
    t,
    fmt,
    on,
    start: () => setOn(true),
    stop: () => setOn(false),
    reset: () => {
      setOn(false);
      setT(up ? 0 : seconds);
    },
  };
}

export function PageHead({
  icon,
  title,
  sub,
  onBack,
  grad = "from-violet-600 to-fuchsia-600",
}: {
  icon: IconName;
  title: string;
  sub: string;
  onBack?: () => void;
  grad?: string;
}) {
  return (
    <div className="fade-up mb-8 flex items-center gap-4">
      {onBack && (
        <button
          onClick={onBack}
          aria-label="Back"
          className="grid size-11 place-items-center rounded-2xl border border-black/10 transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
        >
          <Icon n="back" />
        </button>
      )}
      <span
        className={`wiggle grid size-14 place-items-center rounded-2xl border-2 border-[#14121f] bg-gradient-to-br ${grad} text-white shadow-[4px_4px_0_#14121f]`}
      >
        <Icon n={icon} className="size-7" />
      </span>
      <div>
        <h1 className="grad-text font-display text-4xl uppercase tracking-tight md:text-5xl">
          {title}
        </h1>
        <p className="text-sm opacity-60">{sub}</p>
      </div>
    </div>
  );
}

export function Result({
  score,
  total,
  band,
  onRetry,
  onBack,
}: {
  score: number;
  total: number;
  band?: number;
  onRetry: () => void;
  onBack: () => void;
}) {
  const pct = score / total;
  useEffect(() => {
    if (pct >= 0.8) confetti();
  }, [pct]);
  return (
    <Card className="pop p-8 text-center">
      <Ring value={pct} size={160} stroke={14}>
        <p className="font-display text-4xl">
          {score}/{total}
        </p>
        <p className="text-xs opacity-60">{Math.round(pct * 100)}%</p>
      </Ring>
      <h2 className="mt-4 font-display text-3xl">
        {pct >= 0.8
          ? "Outstanding!"
          : pct >= 0.5
            ? "Well done!"
            : "Keep practising!"}
      </h2>
      {band && (
        <p className="mt-1 opacity-70">
          Estimated band:{" "}
          <b className="text-violet-600 dark:text-violet-300">
            {band.toFixed(1)}
          </b>
        </p>
      )}
      <div className="mt-6 flex justify-center gap-3">
        <Btn variant="ghost" onClick={onRetry}>
          <Icon n="refresh" />
          Try again
        </Btn>
        <Btn onClick={onBack}>Finish</Btn>
      </div>
    </Card>
  );
}

/* ---------- effects ---------- */
export function confetti(n = 90) {
  if (document.documentElement.classList.contains("calm")) return;
  const c = document.createElement("canvas");
  Object.assign(c.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "100",
  });
  c.width = innerWidth;
  c.height = innerHeight;
  document.body.appendChild(c);
  const g = c.getContext("2d")!;
  const cols = ["#c6ff3d", "#8b5cf6", "#f472b6", "#fbbf24", "#38bdf8"];
  const ps = Array.from({ length: n }, () => ({
    x: c.width / 2,
    y: c.height * 0.6,
    vx: (Math.random() - 0.5) * 18,
    vy: -Math.random() * 18 - 6,
    s: 6 + Math.random() * 8,
    r: Math.random() * 6,
    vr: (Math.random() - 0.5) * 0.4,
    c: cols[(Math.random() * cols.length) | 0],
  }));
  let f = 0;
  const tick = () => {
    g.clearRect(0, 0, c.width, c.height);
    ps.forEach((p) => {
      p.vy += 0.5;
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.vr;
      g.save();
      g.translate(p.x, p.y);
      g.rotate(p.r);
      g.fillStyle = p.c;
      g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      g.restore();
    });
    if (++f < 120) requestAnimationFrame(tick);
    else c.remove();
  };
  tick();
}

export function Tilt({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const r = useRef<HTMLDivElement>(null);
  const mv = (e: React.MouseEvent) => {
    const el = r.current!,
      b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5,
      y = (e.clientY - b.top) / b.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg) translateY(-6px) scale(1.02)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  return (
    <div
      ref={r}
      onMouseMove={mv}
      onMouseLeave={() => {
        r.current!.style.transform = "";
      }}
      className={`group relative transition-transform duration-200 ${className}`}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[1.25rem] opacity-0 transition group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(260px circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.35), transparent 55%)",
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const r = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    r.current && io.observe(r.current);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={r}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

export function speak(text: string, rate = 0.85) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB";
  u.rate = rate;
  speechSynthesis.speak(u);
}
