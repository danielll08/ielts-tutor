import { useMemo, useState } from "react";
import { bandFromCorrect } from "../data";
import { useApp } from "../store";
import { Card, Icon, PageHead, Reveal } from "../ui";

type Tab = "plan" | "tips" | "phrases" | "band";
const bands = Array.from({ length: 13 }, (_, i) => (4 + i * 0.5).toFixed(1));
const sel =
  "rounded-xl border-2 border-[#14121f] bg-transparent px-3 py-2.5 text-sm font-semibold dark:border-white/40";

const tips: {
  skill: string;
  color: string;
  items: { t: string; how: string; ex: string }[];
}[] = [
  {
    skill: "Reading",
    color: "bg-sky-300",
    items: [
      {
        t: "True / False / Not Given",
        how: "False means the text says the OPPOSITE. Not Given means the text never mentions it. Use only information from the passage.",
        ex: '"All birds migrate" vs "most birds migrate" in the text = False.',
      },
      {
        t: "Completion tasks",
        how: "Find the keywords in the question, scan for the matching spot in the text, then check the word limit.",
        ex: 'ONE WORD ONLY means you cannot write "the hooks".',
      },
      {
        t: "Matching headings",
        how: "Read the first and last sentence of each paragraph. Choose the heading by main idea, not by repeated words.",
        ex: "Identical words between heading and text are often a trap.",
      },
    ],
  },
  {
    skill: "Writing",
    color: "bg-rose-300",
    items: [
      {
        t: "Task 1: the overview",
        how: "Write one overview paragraph with the 2 biggest trends. Do NOT include detailed numbers.",
        ex: "Overall, internet access rose dramatically in all four countries.",
      },
      {
        t: "Task 2: four paragraphs",
        how: "Introduction (paraphrase + opinion), two body paragraphs (idea + explanation + example), conclusion.",
        ex: "PEEL: Point, Explain, Example, Link.",
      },
      {
        t: "Marking criteria",
        how: "Task Response, Coherence, Lexical Resource and Grammar are worth 25% each.",
        ex: "A few accurate complex sentences beat many faulty ones.",
      },
    ],
  },
  {
    skill: "Listening",
    color: "bg-emerald-300",
    items: [
      {
        t: "Predict before you listen",
        how: "Use the preparation time to underline keywords and guess the answer type: number, name or place.",
        ex: 'A gap after "at" is usually a time or an address.',
      },
      {
        t: "Watch for self-corrections",
        how: "Speakers often change their mind. The answer is the LAST thing they say.",
        ex: '"Monday... no, sorry, Tuesday" = Tuesday.',
      },
      {
        t: "Spelling counts",
        how: "Wrong spelling and missing plurals lose marks. Review the words you often misspell.",
        ex: "accommodation, receive, separate.",
      },
    ],
  },
  {
    skill: "Speaking",
    color: "bg-amber-300",
    items: [
      {
        t: "Part 1",
        how: "Answer in 2-3 sentences: answer + reason + short example. Avoid one-word replies.",
        ex: "Yes, I do, mainly because... For instance...",
      },
      {
        t: "Part 2",
        how: "Use the minute to note keywords, tell the story in time order and aim for the full 2 minutes.",
        ex: 'Finish with a reflection: "Looking back, ..."',
      },
      {
        t: "Part 3",
        how: "Give opinions, compare past and present, and predict the future.",
        ex: "It depends on... / In the long run...",
      },
    ],
  },
];

const phrases: { cat: string; list: string[] }[] = [
  {
    cat: "Introductions",
    list: [
      "It is often argued that...",
      "Nowadays, an increasing number of people...",
      "This essay will discuss both views and give my opinion.",
    ],
  },
  {
    cat: "Giving opinions",
    list: [
      "In my opinion, ...",
      "I strongly believe that...",
      "From my perspective, ...",
    ],
  },
  {
    cat: "Adding and exemplifying",
    list: [
      "Furthermore, ...",
      "In addition to this, ...",
      "For instance, ... / A case in point is...",
    ],
  },
  {
    cat: "Contrasting",
    list: [
      "However, ...",
      "On the other hand, ...",
      "Although..., ... / Whereas...",
    ],
  },
  {
    cat: "Results",
    list: ["As a result, ...", "Consequently, ...", "This leads to..."],
  },
  {
    cat: "Describing charts",
    list: [
      "rose sharply / fell dramatically",
      "remained stable at...",
      "accounted for 25% of the total",
      "peaked at... before declining",
    ],
  },
  {
    cat: "Conclusions",
    list: [
      "In conclusion, ...",
      "To sum up, ...",
      "Taking everything into account, ...",
    ],
  },
  {
    cat: "Speaking fillers",
    list: [
      "That is a tough question, let me think...",
      "What I mean is...",
      "To be honest, ...",
      "If I had to choose, I would say...",
    ],
  },
];

export default function Guide({ go }: { go: (v: string) => void }) {
  const { s, flash } = useApp();
  const [tab, setTab] = useState<Tab>("plan");
  const [cur, setCur] = useState("6.0");
  const [weeks, setWeeks] = useState(8);
  const [hours, setHours] = useState(2);
  const [skill, setSkill] = useState(0);
  const [correct, setCorrect] = useState(30);
  const [open, setOpen] = useState<number | null>(0);

  const plan = useMemo(() => {
    const gap = Math.max(0.5, +s.target - +cur);
    const focus = [
      "Foundations: question types and vocabulary",
      "Speed up: timed practice",
      "Deep dive: Writing and Speaking",
      "Mock tests and error review",
    ];
    return Array.from({ length: weeks }, (_, i) => {
      const ph = Math.min(3, Math.floor((i / weeks) * 4));
      return {
        w: i + 1,
        focus: focus[ph],
        tasks: [
          ["Reading", "reading", ph < 2 ? 2 : 3],
          ["Writing", "writing", ph >= 2 ? 3 : 1],
          ["Listening", "listening", 2],
          ["Speaking", "speaking", ph >= 2 ? 2 : 1],
        ].map(([n, v, c]) => ({
          n: n as string,
          v: v as string,
          c: Math.max(1, Math.round(((c as number) * hours) / 2)),
        })),
      };
    })
      .concat([])
      .map((x) => ({ ...x, gap }));
  }, [cur, weeks, hours, s.target]);

  const tabs: [Tab, string][] = [
    ["plan", "Study plan"],
    ["tips", "Question tips"],
    ["phrases", "Phrase bank"],
    ["band", "Band calculator"],
  ];
  const copy = (t: string) => {
    navigator.clipboard?.writeText(t);
    flash(`Copied: ${t}`);
  };
  const [sc, setSc] = useState({
    Listening: "6.5",
    Reading: "7.0",
    Writing: "6.0",
    Speaking: "6.5",
  });
  const overall = (
    Math.round((Object.values(sc).reduce((a, b) => a + +b, 0) / 4) * 2) / 2
  ).toFixed(1);

  return (
    <div>
      <PageHead
        icon="cap"
        title="Strategy"
        sub={`Tools to help you reach band ${s.target}`}
        onBack={() => go("home")}
      />
      <div className="mb-8 inline-flex flex-wrap gap-2 rounded-2xl border-[2.5px] border-[#14121f] p-1.5 dark:border-white/40">
        {tabs.map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`rounded-xl px-5 py-2 text-sm font-bold transition ${tab === k ? "bg-[#14121f] text-[#c6ff3d] dark:bg-[#c6ff3d] dark:text-[#14121f]" : "opacity-70 hover:opacity-100"}`}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === "plan" && (
        <div className="fade-up grid gap-6 lg:grid-cols-[320px_1fr]">
          <Card className="h-fit space-y-5 p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl uppercase">Build your plan</h2>
            <label className="block text-xs font-bold uppercase opacity-70">
              Current band
              <select
                value={cur}
                onChange={(e) => setCur(e.target.value)}
                className={`${sel} mt-1.5 w-full`}
              >
                {bands.map((b) => (
                  <option key={b} className="text-black">
                    {b}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-center justify-between rounded-xl bg-[#c6ff3d] px-4 py-3 text-[#14121f]">
              <span className="text-xs font-bold uppercase">Target</span>
              <b className="font-display text-3xl">{s.target}</b>
            </div>
            <label className="block text-xs font-bold uppercase opacity-70">
              Weeks: {weeks}
              <input
                type="range"
                min={4}
                max={16}
                value={weeks}
                onChange={(e) => setWeeks(+e.target.value)}
                className="mt-2 w-full accent-violet-600"
              />
            </label>
            <label className="block text-xs font-bold uppercase opacity-70">
              Study hours per day: {hours}h
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={hours}
                onChange={(e) => setHours(+e.target.value)}
                className="mt-2 w-full accent-violet-600"
              />
            </label>
            <p className="text-xs opacity-60">
              You need +{Math.max(0, +s.target - +cur).toFixed(1)} band in{" "}
              {weeks} weeks. Change your target in Settings.
            </p>
          </Card>
          <div className="relative space-y-4 pl-8 before:absolute before:bottom-2 before:left-3 before:top-2 before:w-[3px] before:bg-[#14121f] dark:before:bg-white/30">
            {plan.map((p, i) => (
              <Reveal key={p.w} delay={(i % 4) * 60}>
                <div className="relative">
                  <span className="absolute -left-[34px] top-5 grid size-7 place-items-center rounded-full border-[3px] border-[#14121f] bg-[#c6ff3d] text-[10px] font-extrabold text-[#14121f]">
                    {p.w}
                  </span>
                  <Card className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl uppercase">
                        Week {p.w}
                      </h3>
                      <span className="rounded-full bg-violet-400 px-3 py-0.5 text-xs font-bold text-[#14121f]">
                        {p.focus}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tasks.map((t) => (
                        <button
                          key={t.n}
                          onClick={() => go(t.v)}
                          className="rounded-xl border-2 border-[#14121f] px-3 py-1.5 text-sm font-semibold transition hover:bg-[#c6ff3d] hover:text-[#14121f] dark:border-white/40"
                        >
                          {t.n} × {t.c}
                        </button>
                      ))}
                    </div>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {tab === "tips" && (
        <div className="fade-up">
          <div className="mb-6 flex flex-wrap gap-2">
            {tips.map((t, i) => (
              <button
                key={t.skill}
                onClick={() => {
                  setSkill(i);
                  setOpen(0);
                }}
                className={`rounded-2xl border-[2.5px] border-[#14121f] px-6 py-3 font-display text-xl uppercase transition ${skill === i ? `${t.color} text-[#14121f] shadow-[4px_4px_0_#14121f]` : "hover:-translate-y-0.5"}`}
              >
                {t.skill}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {tips[skill].items.map((it, i) => (
              <Card key={it.t} className="overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center gap-4 p-5 text-left"
                >
                  <span
                    className={`grid size-10 place-items-center rounded-xl border-2 border-[#14121f] font-display text-lg text-[#14121f] ${tips[skill].color}`}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1 font-display text-xl">{it.t}</span>
                  <Icon
                    n="down"
                    className={`size-5 transition ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pl-[76px]">
                      <p className="leading-7">{it.how}</p>
                      <p className="mt-3 rounded-xl border-2 border-dashed border-[#14121f] p-3 text-sm dark:border-white/40">
                        <b>Example: </b>
                        {it.ex}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === "phrases" && (
        <div className="fade-up grid gap-4 md:grid-cols-2">
          {phrases.map((g, i) => (
            <Reveal key={g.cat} delay={(i % 2) * 80}>
              <Card className="p-5">
                <h3 className="mb-3 font-display text-xl uppercase">{g.cat}</h3>
                <div className="space-y-2">
                  {g.list.map((p) => (
                    <button
                      key={p}
                      onClick={() => copy(p)}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl border-2 border-transparent bg-black/5 px-4 py-2.5 text-left text-sm transition hover:border-[#14121f] hover:bg-[#c6ff3d] hover:text-[#14121f] dark:bg-white/5"
                    >
                      {p}
                      <span className="text-[10px] font-bold uppercase opacity-0 transition group-hover:opacity-100">
                        Copy
                      </span>
                    </button>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      )}

      {tab === "band" && (
        <div className="fade-up grid gap-6 md:grid-cols-2">
          <Card className="p-6">
            <h2 className="font-display text-2xl uppercase">
              Correct answers to band
            </h2>
            <p className="mt-1 text-xs opacity-60">
              For Listening and Reading (40 questions)
            </p>
            <div className="my-6 flex items-center gap-5">
              <input
                type="range"
                min={0}
                max={40}
                value={correct}
                onChange={(e) => setCorrect(+e.target.value)}
                className="flex-1 accent-violet-600"
              />
              <div className="grid size-24 place-items-center rounded-2xl border-[3px] border-[#14121f] bg-[#c6ff3d] text-[#14121f] shadow-[4px_4px_0_#14121f]">
                <div className="text-center">
                  <p className="text-[10px] font-bold">{correct}/40</p>
                  <p className="font-display text-4xl">
                    {bandFromCorrect(correct).toFixed(1)}
                  </p>
                </div>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="font-display text-2xl uppercase">Overall score</h2>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {(Object.keys(sc) as (keyof typeof sc)[]).map((k) => (
                <label
                  key={k}
                  className="text-center text-xs font-bold uppercase opacity-80"
                >
                  {k}
                  <select
                    value={sc[k]}
                    onChange={(e) => setSc({ ...sc, [k]: e.target.value })}
                    className={`${sel} mt-1 w-full !px-1`}
                  >
                    {bands.map((b) => (
                      <option key={b} className="text-black">
                        {b}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-violet-500 px-5 py-4 text-white">
              <span className="text-sm">Overall (rounded to 0.5)</span>
              <b className="font-display text-5xl">{overall}</b>
            </div>
            <p className="mt-3 text-center text-sm opacity-70">
              {+overall >= +s.target
                ? "You have reached your target!"
                : `${(+s.target - +overall).toFixed(1)} more bands to reach ${s.target}`}
            </p>
          </Card>
        </div>
      )}
    </div>
  );
}
