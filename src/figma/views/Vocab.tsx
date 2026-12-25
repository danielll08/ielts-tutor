import { useEffect, useMemo, useState } from "react";
import { allWords, topics, type Word } from "../data";
import { today, useApp } from "../store";
import { Btn, Card, Icon, PageHead, Ring, confetti, speak } from "../ui";

const GAP = [0, 1, 3, 7, 14, 30];
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
type Mode = "learn" | "spell" | "match";

export default function Vocab({ go }: { go: (v: string) => void }) {
  const { s } = useApp();
  const [mode, setMode] = useState<Mode>("learn");
  const [deck, setDeck] = useState("all");
  const due = (w: Word) => {
    const x = s.srs[w.w];
    return !x || x.due <= today();
  };
  const pool = useMemo(
    () =>
      deck === "all"
        ? allWords
        : deck === "due"
          ? allWords.filter((w) => s.srs[w.w] && due(w))
          : topics.find((t) => t.id === deck)!.words,
    [deck],
  ); // eslint-disable-line
  const mastered = (list: Word[]) =>
    list.filter((w) => (s.srs[w.w]?.box ?? 0) >= 3).length;
  const dueCount = allWords.filter((w) => s.srs[w.w] && due(w)).length;
  return (
    <div>
      <PageHead
        icon="layers"
        title="Vocabulary"
        sub={`${mastered(allWords)}/${allWords.length} words mastered · spaced repetition`}
        grad="from-fuchsia-500 to-purple-600"
        onBack={() => go("home")}
      />
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
        {[
          {
            id: "all",
            name: "All words",
            color: "from-slate-700 to-slate-900",
            words: allWords,
          },
          ...topics,
        ].map((t, i) => (
          <button
            key={t.id}
            onClick={() => setDeck(t.id)}
            style={{ animationDelay: `${i * 50}ms` }}
            className={`fade-up relative overflow-hidden rounded-2xl border-[2.5px] border-[#14121f] bg-gradient-to-br ${t.color} p-4 text-left text-white transition hover:-translate-y-1 dark:border-white/40 ${deck === t.id ? "shadow-[5px_5px_0_#c6ff3d] ring-4 ring-[#c6ff3d]" : "shadow-[4px_4px_0_#14121f]"}`}
          >
            <p className="font-display text-xl uppercase leading-none">
              {t.name}
            </p>
            <p className="mt-2 text-xs font-semibold opacity-90">
              {mastered(t.words)}/{t.words.length} mastered
            </p>
            <div className="mt-2 h-1.5 rounded-full bg-black/30">
              <div
                className="h-full rounded-full bg-[#c6ff3d] transition-all duration-700"
                style={{
                  width: `${(mastered(t.words) / t.words.length) * 100}%`,
                }}
              />
            </div>
          </button>
        ))}
        <button
          onClick={() => setDeck("due")}
          className={`rounded-2xl border-[2.5px] border-dashed border-[#14121f] p-4 text-left transition hover:-translate-y-1 dark:border-white/40 ${deck === "due" ? "bg-[#c6ff3d] text-[#14121f]" : ""}`}
        >
          <p className="font-display text-xl uppercase leading-none">
            Review today
          </p>
          <p className="mt-2 text-xs font-semibold">{dueCount} words due</p>
        </button>
      </div>
      <div className="mb-6 inline-flex gap-2 rounded-2xl border-[2.5px] border-[#14121f] p-1.5 dark:border-white/40">
        {(
          [
            ["learn", "Flashcards"],
            ["spell", "Listen & type"],
            ["match", "Match pairs"],
          ] as [Mode, string][]
        ).map(([m, l]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-xl px-5 py-2 text-sm font-bold transition ${mode === m ? "bg-[#14121f] text-[#c6ff3d] dark:bg-[#c6ff3d] dark:text-[#14121f]" : "opacity-70 hover:opacity-100"}`}
          >
            {l}
          </button>
        ))}
      </div>
      {pool.length === 0 ? (
        <Card className="p-12 text-center opacity-80">
          Nothing is due yet. Learn some new words in "All words" first.
        </Card>
      ) : mode === "learn" ? (
        <Learn key={deck + "l"} pool={pool} />
      ) : mode === "spell" ? (
        <Spell key={deck + "s"} pool={pool} />
      ) : (
        <Match key={deck + "m"} pool={pool} />
      )}
    </div>
  );
}

function Learn({ pool }: { pool: Word[] }) {
  const { s, set, log } = useApp();
  const queue = useMemo(() => shuffle(pool).slice(0, 10), [pool]);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [dir, setDir] = useState("");
  const [tally, setTally] = useState([0, 0, 0]);
  const w = queue[i];
  const rate = (g: 0 | 1 | 2) => {
    const box = Math.max(
      0,
      Math.min(5, (s.srs[w.w]?.box ?? 0) + (g === 2 ? 1 : g === 1 ? 0 : -9)),
    );
    const d = new Date();
    d.setDate(d.getDate() + GAP[box]);
    set({ srs: { ...s.srs, [w.w]: { box, due: today(d) } } });
    setTally(tally.map((x, k) => (k === g ? x + 1 : x)));
    setDir(g === 0 ? "out-l" : g === 2 ? "out-r" : "out-u");
    setTimeout(() => {
      setDir("");
      setFlip(false);
      const n = i + 1;
      setI(n);
      if (n === queue.length) {
        confetti();
        log({
          type: "vocab",
          title: `Reviewed ${queue.length} words`,
          xp: queue.length * 3,
        });
      }
    }, 280);
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (i >= queue.length || (e.target as HTMLElement).tagName === "INPUT")
        return;
      if (e.code === "Space") {
        e.preventDefault();
        setFlip((f) => !f);
      }
      if (flip) {
        if (e.key === "1") rate(0);
        if (e.key === "2") rate(1);
        if (e.key === "3") rate(2);
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });
  if (i >= queue.length)
    return (
      <Card className="pop p-10 text-center">
        <h2 className="font-display text-5xl uppercase">Session complete!</h2>
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-3 gap-3">
          {[
            ["Forgot", "bg-rose-400"],
            ["Hard", "bg-amber-300"],
            ["Easy", "bg-[#c6ff3d]"],
          ].map(([l, c], k) => (
            <div
              key={l}
              className={`${c} rounded-2xl border-2 border-[#14121f] p-4 text-[#14121f]`}
            >
              <p className="font-display text-4xl">{tally[k]}</p>
              <p className="text-xs font-bold uppercase">{l}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm opacity-70">
          +{queue.length * 3} XP · Hard words will come back sooner.
        </p>
        <Btn
          className="mt-6"
          onClick={() => {
            setI(0);
            setTally([0, 0, 0]);
          }}
        >
          Study again
        </Btn>
      </Card>
    );
  const anim = {
    "out-l": "-translate-x-40 -rotate-12 opacity-0",
    "out-r": "translate-x-40 rotate-12 opacity-0",
    "out-u": "-translate-y-32 opacity-0",
    "": "",
  }[dir];
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center gap-3 text-xs font-bold">
        <span>
          {i + 1}/{queue.length}
        </span>
        <div className="h-2.5 flex-1 rounded-full border-2 border-[#14121f] dark:border-white/40">
          <div
            className="h-full rounded-full bg-[#c6ff3d] transition-all duration-500"
            style={{ width: `${(i / queue.length) * 100}%` }}
          />
        </div>
      </div>
      <div className={`flip h-96 transition duration-300 ${anim}`}>
        <div
          role="button"
          aria-label="Flip card"
          onClick={() => setFlip(!flip)}
          className={`flip-in h-full cursor-pointer ${flip ? "flipped" : ""}`}
        >
          <div className="face glass grid place-items-center p-8 text-center">
            <div>
              <span className="rounded-full border-2 border-[#14121f] bg-violet-300 px-3 py-0.5 text-xs font-bold uppercase text-[#14121f]">
                {w.pos}
              </span>
              <h2 className="mt-5 font-display text-7xl">{w.w}</h2>
              <p className="mt-3 font-mono text-lg opacity-60">{w.ipa}</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  speak(w.w);
                }}
                aria-label="Pronounce"
                className="mx-auto mt-5 grid size-12 place-items-center rounded-full border-2 border-[#14121f] bg-[#c6ff3d] text-[#14121f] shadow-[3px_3px_0_#14121f] transition hover:scale-110"
              >
                <Icon n="sound" className="size-5" />
              </button>
              <p className="mt-5 text-xs opacity-50">
                Click or press Space to flip
              </p>
            </div>
          </div>
          <div className="face back glass grid place-items-center bg-gradient-to-br from-[#c6ff3d] to-emerald-300 p-8 text-center text-[#14121f]">
            <div>
              <h3 className="font-display text-5xl">{w.def}</h3>
              <p className="mx-auto mt-6 max-w-md text-lg italic">
                "
                {w.ex.split(new RegExp(`(${w.w})`, "i")).map((t, k) =>
                  t.toLowerCase() === w.w.toLowerCase() ? (
                    <b key={k} className="not-italic underline decoration-wavy">
                      {t}
                    </b>
                  ) : (
                    t
                  ),
                )}
                "
              </p>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`mt-6 grid grid-cols-3 gap-3 transition ${flip ? "" : "pointer-events-none opacity-30"}`}
      >
        <Btn variant="ghost" onClick={() => rate(0)}>
          1 · Forgot
        </Btn>
        <Btn variant="soft" onClick={() => rate(1)}>
          2 · Hard
        </Btn>
        <Btn onClick={() => rate(2)}>3 · Easy</Btn>
      </div>
    </div>
  );
}

function Spell({ pool }: { pool: Word[] }) {
  const { log } = useApp();
  const list = useMemo(() => shuffle(pool).slice(0, 8), [pool]);
  const [i, setI] = useState(0);
  const [v, setV] = useState("");
  const [res, setRes] = useState<null | boolean>(null);
  const [sc, setSc] = useState(0);
  const w = list[i];
  useEffect(() => {
    if (w) setTimeout(() => speak(w.w, 0.7), 300);
  }, [i]); // eslint-disable-line
  if (!w)
    return (
      <Card className="pop p-10 text-center">
        <h2 className="font-display text-5xl uppercase">
          {sc}/{list.length} correct
        </h2>
        <Btn
          className="mt-6"
          onClick={() => {
            setI(0);
            setSc(0);
            setV("");
            setRes(null);
          }}
        >
          Play again
        </Btn>
      </Card>
    );
  const check = () => {
    if (res !== null) {
      const n = i + 1;
      setI(n);
      setV("");
      setRes(null);
      if (n === list.length) {
        if (sc + 0 >= list.length - 1) confetti();
        log({
          type: "vocab",
          title: "Listen and type",
          score: `${Math.round((sc / list.length) * 100)}%`,
          xp: 4 + sc * 2,
        });
      }
      return;
    }
    const ok = v.trim().toLowerCase() === w.w.toLowerCase();
    setRes(ok);
    if (ok) setSc(sc + 1);
  };
  return (
    <Card
      className={`mx-auto max-w-xl p-8 text-center ${res === false ? "shake" : ""}`}
    >
      <p className="text-xs font-bold uppercase opacity-60">
        Question {i + 1}/{list.length} · Score {sc}
      </p>
      <button
        onClick={() => speak(w.w, 0.7)}
        aria-label="Listen again"
        className="mx-auto my-6 grid size-24 place-items-center rounded-full border-[3px] border-[#14121f] bg-[#c6ff3d] text-[#14121f] shadow-[5px_5px_0_#14121f] transition hover:scale-105 active:scale-95"
      >
        <Icon n="sound" className="size-10" />
      </button>
      <p className="mb-4 text-sm opacity-70">
        Meaning: <b>{w.def}</b> · {w.pos}
      </p>
      <input
        autoFocus
        value={v}
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && check()}
        disabled={res !== null}
        placeholder={`${w.w.length} letters...`}
        className={`w-full rounded-2xl border-[3px] bg-transparent px-5 py-4 text-center font-display text-3xl outline-none ${res === null ? "border-[#14121f] dark:border-white/40" : res ? "border-emerald-500" : "border-rose-500"}`}
      />
      {res !== null && (
        <p
          className={`pop mt-3 font-semibold ${res ? "text-emerald-600" : "text-rose-500"}`}
        >
          {res ? (
            "Correct!"
          ) : (
            <>
              Answer: <b>{w.w}</b>
            </>
          )}
        </p>
      )}
      <Btn className="mt-5 w-full" onClick={check}>
        {res === null ? "Check" : "Next"}
      </Btn>
    </Card>
  );
}

function Match({ pool }: { pool: Word[] }) {
  const { log } = useApp();
  const init = () => shuffle(pool).slice(0, 6);
  const [set, setSet] = useState(init);
  const left = useMemo(() => shuffle(set), [set]),
    right = useMemo(() => shuffle(set), [set]);
  const [pick, setPick] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [bad, setBad] = useState<string | null>(null);
  const [moves, setMoves] = useState(0);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (done.length === set.length) return;
    const id = setInterval(() => setT((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [done.length, set.length]);
  useEffect(() => {
    if (done.length === set.length && set.length) {
      confetti();
      log({ type: "vocab", title: "Vocabulary matching", xp: 15 });
    }
  }, [done.length]); // eslint-disable-line
  const click = (side: "l" | "r", w: Word) => {
    if (done.includes(w.w)) return;
    if (side === "l") {
      setPick(w.w);
      return;
    }
    if (!pick) return;
    setMoves(moves + 1);
    if (pick === w.w) {
      setDone([...done, w.w]);
      setPick(null);
    } else {
      setBad(w.w);
      setTimeout(() => setBad(null), 500);
    }
  };
  const finished = done.length === set.length;
  return (
    <div>
      <div className="mb-4 flex items-center gap-6 text-sm font-bold">
        <span>Time: {t}s</span>
        <span>Moves: {moves}</span>
        <span>
          {done.length}/{set.length}
        </span>
        <Btn
          variant="ghost"
          className="ml-auto !py-1.5"
          onClick={() => {
            setSet(init());
            setDone([]);
            setPick(null);
            setMoves(0);
            setT(0);
          }}
        >
          Play again
        </Btn>
      </div>
      {finished && (
        <Card className="pop mb-4 p-6 text-center">
          <h2 className="font-display text-4xl uppercase">Finished in {t}s!</h2>
        </Card>
      )}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-3">
          {left.map((w) => (
            <button
              key={w.w}
              onClick={() => click("l", w)}
              className={`w-full rounded-2xl border-[2.5px] border-[#14121f] p-4 font-display text-2xl transition dark:border-white/40 ${done.includes(w.w) ? "scale-95 bg-[#c6ff3d] text-[#14121f] opacity-50" : pick === w.w ? "bg-violet-400 text-[#14121f] shadow-[4px_4px_0_#14121f]" : "bg-white text-[#14121f] hover:-translate-y-0.5 dark:bg-white/5 dark:text-slate-100"}`}
            >
              {w.w}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {right.map((w) => (
            <button
              key={w.w}
              onClick={() => click("r", w)}
              className={`w-full rounded-2xl border-[2.5px] border-[#14121f] p-4 text-lg font-semibold transition dark:border-white/40 ${done.includes(w.w) ? "scale-95 bg-[#c6ff3d] text-[#14121f] opacity-50" : bad === w.w ? "shake bg-rose-300 text-[#14121f]" : "bg-white text-[#14121f] hover:-translate-y-0.5 dark:bg-white/5 dark:text-slate-100"}`}
            >
              {w.def}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-center text-xs opacity-60">
        Pick a word on the left, then its matching definition on the right.
      </p>
    </div>
  );
}
