import { useState } from "react";
import { bandFromCorrect, readings } from "../data";
import { useApp } from "../store";
import { Btn, Card, Icon, PageHead, Result, useTimer } from "../ui";

export default function Reading({
  go,
  startId,
}: {
  go: (v: string) => void;
  startId?: string;
}) {
  const [id, setId] = useState<string | null>(startId ?? null);
  const p = readings.find((r) => r.id === id);
  if (!p)
    return (
      <div>
        <PageHead
          icon="book"
          title="Reading Practice"
          sub="Choose a passage to begin"
          grad="from-sky-500 to-indigo-600"
          onBack={() => go("home")}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {readings.map((r, i) => (
            <Card key={r.id} hover className="fade-up cursor-pointer p-7">
              <div
                style={{ animationDelay: `${i * 80}ms` }}
                onClick={() => setId(r.id)}
              >
                <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-600 dark:text-sky-300">
                  {r.level}
                </span>
                <h3 className="mt-4 font-display text-2xl">{r.title}</h3>
                <p className="mt-2 flex items-center gap-4 text-sm opacity-60">
                  <span className="flex items-center gap-1">
                    <Icon n="clock" />
                    {r.mins} min
                  </span>
                  <span>{r.qs.length} questions</span>
                </p>
                <Btn className="mt-5" variant="soft">
                  Start <Icon n="arrow" />
                </Btn>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  return <Practice key={p.id} p={p} back={() => setId(null)} go={go} />;
}

function Practice({
  p,
  back,
  go,
}: {
  p: (typeof readings)[number];
  back: () => void;
  go: (v: string) => void;
}) {
  const { log, set, s } = useApp();
  const timer = useTimer(p.mins * 60);
  const [ans, setAns] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);
  const check = (q: (typeof p.qs)[number]) => {
    const y = (ans[q.id] ?? "").trim().toLowerCase();
    return q.type === "mcq"
      ? y === String(q.a)
      : y === String(q.a).toLowerCase();
  };
  const submit = () => {
    timer.stop();
    const score = p.qs.filter(check).length;
    const wrong = p.qs
      .filter((q) => !check(q))
      .map((q) => ({
        q: q.q,
        yours:
          q.type === "mcq" ? (q.opts[+ans[q.id]] ?? "—") : ans[q.id] || "—",
        correct: q.type === "mcq" ? q.opts[q.a] : String(q.a),
        why: q.why,
        from: p.title,
      }));
    set({ mistakes: [...s.mistakes, ...wrong] });
    log({
      type: "reading",
      title: p.title,
      score: `${Math.round((score / p.qs.length) * 100)}%`,
      xp: 10 + score * 5,
    });
    setDone(true);
  };
  const score = p.qs.filter(check).length;
  if (done && !started)
    return (
      <Result
        score={score}
        total={p.qs.length}
        band={bandFromCorrect(score, p.qs.length)}
        onRetry={() => {
          setAns({});
          setDone(false);
          timer.reset();
        }}
        onBack={() => go("home")}
      />
    );
  return (
    <div>
      <PageHead
        icon="book"
        title={p.title}
        sub={`${p.level} · ${p.qs.length} questions`}
        grad="from-sky-500 to-indigo-600"
        onBack={back}
      />
      <div className="sticky top-20 z-10 mb-4 flex items-center justify-between rounded-2xl glass px-5 py-3">
        <span
          className={`flex items-center gap-2 font-mono text-lg font-semibold ${timer.t < 60 && timer.on ? "text-rose-500" : ""}`}
        >
          <Icon n="clock" />
          {timer.fmt}
        </span>
        <div className="flex gap-2">
          {!done &&
            (timer.on ? (
              <Btn variant="ghost" onClick={timer.stop}>
                <Icon n="pause" />
                Pause
              </Btn>
            ) : (
              <Btn variant="soft" onClick={timer.start}>
                <Icon n="play" />
                {timer.t === p.mins * 60 ? "Start timer" : "Resume"}
              </Btn>
            ))}
          {!done ? (
            <Btn onClick={submit}>Submit</Btn>
          ) : (
            <Btn onClick={() => go("home")}>Done</Btn>
          )}
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="max-h-[70vh] overflow-auto p-7">
          {p.text.map((t, i) => (
            <p
              key={i}
              className="mb-4 leading-8 first-letter:font-display first-letter:text-lg"
            >
              <span className="mr-2 rounded bg-sky-500/10 px-1.5 text-xs font-bold text-sky-600 dark:text-sky-300">
                {String.fromCharCode(65 + i)}
              </span>
              {t}
            </p>
          ))}
        </Card>
        <div className="max-h-[70vh] space-y-4 overflow-auto">
          {p.qs.map((q, i) => {
            const ok = done && check(q);
            return (
              <Card
                key={q.id}
                className={`p-5 ${done ? (ok ? "ring-2 ring-emerald-500/50" : "ring-2 ring-rose-500/50") : ""}`}
              >
                <p className="font-medium">
                  <span className="mr-2 text-violet-500">{i + 1}.</span>
                  {q.q}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {q.type === "mcq" &&
                    q.opts.map((o, k) => (
                      <button
                        key={o}
                        disabled={done}
                        onClick={() => setAns({ ...ans, [q.id]: String(k) })}
                        className={`rounded-xl border px-3 py-2 text-left text-sm transition ${ans[q.id] === String(k) ? "border-violet-500 bg-violet-500/15" : "border-black/10 hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"}`}
                      >
                        {o}
                      </button>
                    ))}
                  {q.type === "tfng" &&
                    ["True", "False", "Not Given"].map((o) => (
                      <button
                        key={o}
                        disabled={done}
                        onClick={() => setAns({ ...ans, [q.id]: o })}
                        className={`rounded-xl border px-4 py-2 text-sm transition ${ans[q.id] === o ? "border-violet-500 bg-violet-500/15" : "border-black/10 hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"}`}
                      >
                        {o}
                      </button>
                    ))}
                  {q.type === "fill" && (
                    <input
                      disabled={done}
                      value={ans[q.id] ?? ""}
                      onChange={(e) =>
                        setAns({ ...ans, [q.id]: e.target.value })
                      }
                      placeholder="Type your answer"
                      className="rounded-xl border border-black/10 bg-transparent px-3 py-2 text-sm dark:border-white/15"
                    />
                  )}
                </div>
                {done && (
                  <p
                    className={`mt-3 text-sm ${ok ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}
                  >
                    {ok
                      ? "Correct. "
                      : `Answer: ${q.type === "mcq" ? q.opts[q.a] : q.a}. `}
                    <span className="opacity-70">{q.why}</span>
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
