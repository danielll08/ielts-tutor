import { useEffect, useRef, useState } from "react";
import { speaking } from "../data";
import { useApp } from "../store";
import { Btn, Card, Icon, PageHead, Ring, useTimer } from "../ui";

export default function Speaking({ go }: { go: (v: string) => void }) {
  const { log, flash } = useApp();
  const [t, setT] = useState(speaking[0]);
  const [phase, setPhase] = useState<"idle" | "prep" | "talk" | "done">("idle");
  const [url, setUrl] = useState<string | null>(null);
  const prep = useTimer(60),
    talk = useTimer(120);
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const reset = (x = t) => {
    setT(x);
    setPhase("idle");
    setUrl(null);
    prep.reset();
    talk.reset();
    rec.current?.stop();
  };
  const startPrep = () => {
    setPhase("prep");
    prep.start();
  };
  const startTalk = async () => {
    prep.stop();
    setPhase("talk");
    talk.start();
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(st);
      chunks.current = [];
      r.ondataavailable = (e) => chunks.current.push(e.data);
      r.onstop = () => {
        setUrl(URL.createObjectURL(new Blob(chunks.current)));
        st.getTracks().forEach((x) => x.stop());
      };
      r.start();
      rec.current = r;
    } catch {
      flash("Microphone unavailable. You can still practise with the timer.");
    }
  };
  const finish = () => {
    talk.stop();
    rec.current?.state === "recording" && rec.current.stop();
    setPhase("done");
    log({ type: "speaking", title: t.title, xp: 25 });
  };
  useEffect(() => {
    if (phase === "prep" && prep.t === 0) void startTalk();
  }, [phase, prep.t]); // eslint-disable-line
  return (
    <div>
      <PageHead
        icon="mic"
        title="Speaking Practice"
        sub="IELTS Speaking Part 2: 1 minute to prepare, 2 minutes to speak"
        grad="from-amber-500 to-pink-600"
        onBack={() => go("home")}
      />
      <div className="mb-5 flex flex-wrap gap-2">
        {speaking.map((x) => (
          <button
            key={x.id}
            onClick={() => reset(x)}
            className={`rounded-2xl px-4 py-2 text-sm font-medium ${t.id === x.id ? "bg-gradient-to-r from-amber-500 to-pink-600 text-white shadow-lg" : "glass"}`}
          >
            {x.title}
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="relative overflow-hidden p-8">
          <div className="absolute -right-10 -top-10 size-40 rounded-full bg-amber-400/20 blur-2xl" />
          <span className="text-xs font-bold uppercase tracking-wider text-pink-500">
            Cue card
          </span>
          <h2 className="mt-3 font-display text-3xl">{t.cue}</h2>
          <p className="mt-5 text-sm font-semibold opacity-70">
            You should say:
          </p>
          <ul className="mt-2 space-y-2">
            {t.bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-pink-500" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl bg-amber-500/10 p-4 text-sm">
            <p className="mb-1 font-semibold">Tips</p>
            {t.tips.map((x) => (
              <p key={x} className="opacity-80">
                • {x}
              </p>
            ))}
          </div>
        </Card>
        <Card className="grid place-items-center p-8 text-center">
          {phase === "idle" && (
            <div>
              <Ring value={0} size={170}>
                <Icon n="mic" className="size-10 opacity-60" />
              </Ring>
              <p className="mt-5 opacity-70">
                Ready? You have 1 minute to prepare.
              </p>
              <Btn className="mt-4" onClick={startPrep}>
                Start preparing
              </Btn>
            </div>
          )}
          {phase === "prep" && (
            <div>
              <Ring value={prep.t / 60} size={170}>
                <p className="font-mono text-3xl">{prep.fmt}</p>
                <p className="text-xs opacity-60">Prepare</p>
              </Ring>
              <Btn className="mt-6" onClick={startTalk}>
                Speak now
              </Btn>
            </div>
          )}
          {phase === "talk" && (
            <div>
              <Ring value={talk.t / 120} size={170}>
                <p className="font-mono text-3xl">{talk.fmt}</p>
                <p className="flex items-center justify-center gap-1 text-xs text-rose-500">
                  <span className="size-2 animate-pulse rounded-full bg-rose-500" />
                  Speaking
                </p>
              </Ring>
              <Btn className="mt-6" onClick={finish}>
                <Icon n="stop" />
                Finish
              </Btn>
            </div>
          )}
          {phase === "done" && (
            <div className="pop">
              <span className="mx-auto grid size-20 place-items-center rounded-full bg-emerald-500 text-white">
                <Icon n="check" className="size-10" />
              </span>
              <h3 className="mt-4 font-display text-2xl">Well done! +25 XP</h3>
              {url && <audio controls src={url} className="mt-4 w-full" />}
              <Btn className="mt-5" variant="ghost" onClick={() => reset()}>
                Try again
              </Btn>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
