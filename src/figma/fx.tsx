import { useEffect, useRef, useState, type ReactNode } from "react";

const calm = () => document.documentElement.classList.contains("calm");

export function ParticleField({
  className = "",
  dot = "rgba(255,255,255,.85)",
  line = "198,255,61",
}: {
  className?: string;
  dot?: string;
  line?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      g = c.getContext("2d")!;
    let w = 0,
      h = 0,
      raf = 0;
    const mouse = { x: -999, y: -999 };
    const fit = () => {
      w = c.width = c.offsetWidth;
      h = c.height = c.offsetHeight;
    };
    fit();
    const n = Math.min(80, Math.floor((w * h) / 14000));
    const ps = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: 1 + Math.random() * 2,
    }));
    const mv = (e: MouseEvent) => {
      const b = c.getBoundingClientRect();
      mouse.x = e.clientX - b.left;
      mouse.y = e.clientY - b.top;
    };
    addEventListener("mousemove", mv);
    addEventListener("resize", fit);
    const draw = () => {
      g.clearRect(0, 0, w, h);
      for (const p of ps) {
        if (!calm()) {
          p.x += p.vx;
          p.y += p.vy;
        }
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x,
          dy = p.y - mouse.y,
          d = Math.hypot(dx, dy);
        if (d < 120 && !calm()) {
          p.x += (dx / d) * 1.8;
          p.y += (dy / d) * 1.8;
        }
        g.fillStyle = dot;
        g.beginPath();
        g.arc(p.x, p.y, p.r, 0, 7);
        g.fill();
      }
      for (let i = 0; i < ps.length; i++)
        for (let j = i + 1; j < ps.length; j++) {
          const d = Math.hypot(ps[i].x - ps[j].x, ps[i].y - ps[j].y);
          if (d < 110) {
            g.strokeStyle = `rgba(${line},${(1 - d / 110) * 0.45})`;
            g.beginPath();
            g.moveTo(ps[i].x, ps[i].y);
            g.lineTo(ps[j].x, ps[j].y);
            g.stroke();
          }
        }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("mousemove", mv);
      removeEventListener("resize", fit);
    };
  }, [dot, line]);
  return (
    <canvas
      ref={ref}
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    />
  );
}

export function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i];
    const t = setTimeout(
      () => {
        if (!del && n < w.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else {
          setDel(false);
          setI((i + 1) % words.length);
        }
      },
      !del && n === w.length ? 1400 : del ? 40 : 90,
    );
    return () => clearTimeout(t);
  }, [n, del, i, words]);
  return (
    <span>
      {words[i].slice(0, n)}
      <span className="caret">|</span>
    </span>
  );
}

export function Magnetic({ children }: { children: ReactNode }) {
  const r = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={r}
      className="inline-block transition-transform duration-200 ease-out"
      onMouseMove={(e) => {
        const b = r.current!.getBoundingClientRect();
        r.current!.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px, ${(e.clientY - b.top - b.height / 2) * 0.35}px)`;
      }}
      onMouseLeave={() => {
        r.current!.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}

/** Mouse spotlight + scroll progress bar, mounted once in the app shell. */
export function GlobalFx() {
  const glow = useRef<HTMLDivElement>(null),
    bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches) return;
    const mv = (e: MouseEvent) => {
      if (glow.current)
        glow.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    };
    const sc = () => {
      const h = document.documentElement;
      if (bar.current)
        bar.current.style.width = `${(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100}%`;
    };
    const rip = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest(
        "button",
      ) as HTMLElement | null;
      if (!b || calm()) return;
      const r = b.getBoundingClientRect(),
        d = Math.max(r.width, r.height) * 2,
        el = document.createElement("span");
      Object.assign(el.style, {
        position: "absolute",
        left: `${e.clientX - r.left - d / 2}px`,
        top: `${e.clientY - r.top - d / 2}px`,
        width: `${d}px`,
        height: `${d}px`,
      });
      el.className = "ripple";
      if (getComputedStyle(b).position === "static")
        b.style.position = "relative";
      b.style.overflow = b.style.overflow || "hidden";
      b.appendChild(el);
      setTimeout(() => el.remove(), 650);
    };
    addEventListener("mousemove", mv);
    addEventListener("scroll", sc, { passive: true });
    addEventListener("click", rip);
    return () => {
      removeEventListener("mousemove", mv);
      removeEventListener("scroll", sc);
      removeEventListener("click", rip);
    };
  }, []);
  return (
    <>
      <div className="fixed left-0 top-0 z-[70] h-1.5 w-full">
        <div
          ref={bar}
          className="h-full w-0 bg-gradient-to-r from-[#c6ff3d] via-fuchsia-500 to-violet-500"
        />
      </div>
      <div
        ref={glow}
        className="cursor-glow pointer-events-none fixed left-0 top-0 z-0 size-[400px] rounded-full"
      />
    </>
  );
}

export function XpBar({ xp }: { xp: number }) {
  const lvl = Math.floor(xp / 100) + 1,
    pct = xp % 100;
  return (
    <div className="w-full max-w-md">
      <div className="mb-1.5 flex justify-between text-xs font-extrabold uppercase">
        <span>Level {lvl}</span>
        <span>
          {pct}/100 XP · {100 - pct} XP to level {lvl + 1}
        </span>
      </div>
      <div className="h-4 overflow-hidden rounded-full border-2 border-[#14121f] bg-black/30">
        <div
          className="xp-fill h-full rounded-full"
          style={{ width: `${Math.max(4, pct)}%` }}
        />
      </div>
    </div>
  );
}

export const quotes = [
  ["Every practice today is a band point on exam day.", "Reminder"],
  ["You do not need to be perfect. Just be consistent.", "Reminder"],
  [
    "Vocabulary is the brick, grammar is the mortar. Build a little every day.",
    "Reminder",
  ],
  ["Band 7 is not magic. It is 100 hours of smart practice.", "Reminder"],
  ["Wrong today, right on exam day.", "Reminder"],
];
