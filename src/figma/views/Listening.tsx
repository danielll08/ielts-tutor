import { useEffect, useState } from "react";
import { listening } from "../data";
import { useApp } from "../store";
import { Btn, Card, Icon, PageHead, Result } from "../ui";

export default function Listening({ go }: { go: (v: string) => void }) {
  const { log } = useApp();
  const [i, setI] = useState(0);
  const [rate, setRate] = useState(0.9);
  const [playing, setPlaying] = useState(false);
  const [ans, setAns] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [show, setShow] = useState(false);
  const t = listening[i];
  useEffect(
    () => () => {
      speechSynthesis?.cancel();
    },
    [],
  );
  const play = () => {
    if (!("speechSynthesis" in window))
      return alert("Your browser does not support speech playback.");
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t.script);
    u.lang = "en-GB";
    u.rate = rate;
    u.onend = () => setPlaying(false);
    setPlaying(true);
    speechSynthesis.speak(u);
  };
  const stop = () => {
    speechSynthesis.cancel();
    setPlaying(false);
  };
  const ok = (k: number) =>
    t.qs[k].a.includes((ans[k] ?? "").trim().toLowerCase());
  const score = t.qs.filter((_, k) => ok(k)).length;
  const submit = () => {
    stop();
    setDone(true);
    log({
      type: "listening",
      title: t.title,
      score: `${Math.round((score / t.qs.length) * 100)}%`,
      xp: 10 + score * 5,
    });
  };
  const pick = (k: number) => {
    stop();
    setI(k);
    setAns([]);
    setDone(false);
    setShow(false);
  };
  return (
    <div>
      <PageHead
        icon="headset"
        title="Listening Practice"
        sub="Listen to the recording and fill in the missing details"
        grad="from-emerald-500 to-teal-600"
        onBack={() => go("home")}
      />
      <div className="mb-5 flex gap-2">
        {listening.map((x, k) => (
          <button
            key={x.id}
            onClick={() => pick(k)}
            className={`rounded-2xl px-4 py-2 text-sm font-medium ${k === i ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg" : "glass"}`}
          >
            {x.title}
          </button>
        ))}
      </div>
      {done ? (
        <Result
          score={score}
          total={t.qs.length}
          onRetry={() => pick(i)}
          onBack={() => go("home")}
        />
      ) : null}
      <div className={`grid gap-5 lg:grid-cols-2 ${done ? "mt-5" : ""}`}>
        <Card className="p-8 text-center">
          <div className="mx-auto flex h-20 items-end justify-center gap-1">
            {Array.from({ length: 28 }).map((_, k) => (
              <span
                key={k}
                className={`w-1.5 rounded-full bg-gradient-to-t from-emerald-500 to-teal-300 ${playing ? "bar" : ""}`}
                style={{
                  height: playing ? undefined : 8 + ((k * 7) % 5) * 6,
                  animationDelay: `${k * 55}ms`,
                }}
              />
            ))}
          </div>
          <button
            onClick={playing ? stop : play}
            className="mx-auto mt-6 grid size-20 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-500/30 transition hover:scale-105 active:scale-95"
          >
            <Icon n={playing ? "pause" : "play"} className="size-8" />
          </button>
          <div className="mt-6 flex items-center justify-center gap-3 text-sm">
            Speed
            {[0.7, 0.9, 1.1].map((r) => (
              <button
                key={r}
                onClick={() => setRate(r)}
                className={`rounded-lg px-3 py-1 ${rate === r ? "bg-emerald-500 text-white" : "glass"}`}
              >
                {r}x
              </button>
            ))}
          </div>
          <button
            onClick={() => setShow(!show)}
            className="mt-5 text-xs underline opacity-60"
          >
            {show ? "Hide" : "Show"} transcript
          </button>
          {show && (
            <p className="pop mt-3 text-left text-sm leading-7 opacity-80">
              {t.script}
            </p>
          )}
        </Card>
        <Card className="p-6">
          <p className="mb-4 font-semibold">Questions 1–{t.qs.length}</p>
          <div className="space-y-3">
            {t.qs.map((q, k) => (
              <label key={k} className="flex items-center gap-3 text-sm">
                <span className="w-6 font-bold text-emerald-500">{k + 1}</span>
                <span className="flex-1">{q.q}</span>
                <input
                  disabled={done}
                  value={ans[k] ?? ""}
                  onChange={(e) => {
                    const a = [...ans];
                    a[k] = e.target.value;
                    setAns(a);
                  }}
                  className={`w-36 rounded-xl border bg-transparent px-3 py-2 ${done ? (ok(k) ? "border-emerald-500" : "border-rose-500") : "border-black/10 dark:border-white/15"}`}
                />
                {done && !ok(k) && (
                  <span className="text-xs text-rose-500">{q.a[0]}</span>
                )}
              </label>
            ))}
          </div>
          {!done && (
            <Btn className="mt-6 w-full" onClick={submit}>
              Submit
            </Btn>
          )}
        </Card>
      </div>
    </div>
  );
}
