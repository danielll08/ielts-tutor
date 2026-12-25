import { useMemo, useState } from "react";
import { writings } from "../data";
import { useApp } from "../store";
import { Btn, Card, Icon, PageHead, useTimer } from "../ui";

const links = [
  "however",
  "moreover",
  "furthermore",
  "in addition",
  "therefore",
  "consequently",
  "for example",
  "for instance",
  "on the other hand",
  "in conclusion",
  "while",
  "although",
  "whereas",
];

export default function Writing({ go }: { go: (v: string) => void }) {
  const { log } = useApp();
  const [w, setW] = useState(writings[0]);
  const [text, setText] = useState("");
  const [fb, setFb] = useState(false);
  const timer = useTimer(0, true);
  const m = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/) : [];
    const low = text.toLowerCase();
    const uniq = new Set(words.map((x) => x.toLowerCase().replace(/\W/g, "")));
    return {
      n: words.length,
      paras: text.split(/\n\s*\n/).filter(Boolean).length,
      links: links.filter((l) => low.includes(l)),
      lex: words.length ? Math.round((uniq.size / words.length) * 100) : 0,
    };
  }, [text]);
  const checks = [
    { ok: m.n >= w.min, t: `Reach ${w.min} words (now ${m.n})` },
    {
      ok: m.paras >= 4 || (w.task === "Task 1" && m.paras >= 3),
      t: "Clear paragraph structure",
    },
    { ok: m.links.length >= 4, t: `Use 4+ linking words (${m.links.length})` },
    { ok: m.lex >= 50, t: `Vocabulary variety 50%+ (${m.lex}%)` },
  ];
  const pct = Math.min(1, m.n / w.min);
  return (
    <div>
      <PageHead
        icon="pen"
        title="Writing Practice"
        sub="Write your answer and get instant structure feedback"
        grad="from-rose-500 to-orange-500"
        onBack={() => go("home")}
      />
      <div className="mb-5 flex flex-wrap gap-2">
        {writings.map((x) => (
          <button
            key={x.id}
            onClick={() => {
              setW(x);
              setText("");
              setFb(false);
              timer.reset();
            }}
            className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${w.id === x.id ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-lg" : "glass"}`}
          >
            {x.task}: {x.title}
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <Card className="p-6">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-500">
              {w.task} · {w.mins} min
            </span>
            <p className="mt-3 leading-7">{w.prompt}</p>
          </Card>
          {"data" in w && w.data && (
            <Card className="p-6">
              <p className="mb-4 text-sm font-semibold">
                Households with internet access (%)
              </p>
              <div className="space-y-3">
                {w.data.map(([c, a, b]) => (
                  <div key={c} className="text-xs">
                    <div className="mb-1 flex justify-between">
                      <span>{c}</span>
                      <span className="opacity-60">
                        {a}% → {b}%
                      </span>
                    </div>
                    <div className="relative h-2 rounded-full bg-black/10 dark:bg-white/10">
                      <div
                        className="absolute h-2 rounded-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all duration-1000"
                        style={{ width: `${b}%` }}
                      />
                      <div
                        className="absolute h-2 rounded-full bg-black/30 dark:bg-white/40"
                        style={{ width: `${a}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] opacity-50">
                Dark bar: 2000 · coloured bar: 2020
              </p>
            </Card>
          )}
          <Card className="p-6">
            <p className="mb-3 text-sm font-semibold">Checklist</p>
            {checks.map((c) => (
              <p
                key={c.t}
                className={`mb-2 flex items-center gap-2 text-sm transition ${c.ok ? "text-emerald-600 dark:text-emerald-400" : "opacity-60"}`}
              >
                <span
                  className={`grid size-5 place-items-center rounded-full ${c.ok ? "bg-emerald-500 text-white" : "border border-current"}`}
                >
                  {c.ok && <Icon n="check" className="size-3" />}
                </span>
                {c.t}
              </p>
            ))}
            {fb && (
              <p className="mt-3 text-xs opacity-70">
                Linking words used: {m.links.join(", ") || "none yet"}
              </p>
            )}
          </Card>
        </div>
        <Card className="flex flex-col p-6 lg:col-span-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-sm">
              <Icon n="clock" />
              {timer.fmt}
            </span>
            <span className="text-sm font-semibold">
              {m.n} / {w.min} words
            </span>
          </div>
          <div className="mb-4 h-1.5 rounded-full bg-black/10 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all"
              style={{ width: `${pct * 100}%` }}
            />
          </div>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (!timer.on) timer.start();
            }}
            placeholder="Start writing your answer here..."
            className="min-h-[360px] w-full flex-1 resize-y rounded-2xl border border-black/10 bg-white/40 p-5 leading-7 outline-none focus:border-rose-400 dark:border-white/15 dark:bg-black/20"
          />
          <div className="mt-4 flex justify-end gap-3">
            <Btn
              variant="ghost"
              onClick={() => {
                setText("");
                setFb(false);
                timer.reset();
              }}
            >
              Clear
            </Btn>
            <Btn
              disabled={m.n < 20}
              onClick={() => {
                timer.stop();
                setFb(true);
                log({
                  type: "writing",
                  title: `${w.task}: ${w.title}`,
                  score: `${checks.filter((c) => c.ok).length}/4`,
                  xp: 20 + Math.min(30, Math.floor(m.n / 10)),
                });
              }}
            >
              Submit
            </Btn>
          </div>
        </Card>
      </div>
    </div>
  );
}
