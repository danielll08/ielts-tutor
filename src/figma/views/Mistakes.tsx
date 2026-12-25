import { useApp } from "../store";
import { Btn, Card, PageHead } from "../ui";

export default function Mistakes({ go }: { go: (v: string) => void }) {
  const { s, set } = useApp();
  return (
    <div>
      <PageHead
        icon="warn"
        title="Mistake Book"
        sub={`${s.mistakes.length} questions to review`}
        grad="from-orange-500 to-red-600"
        onBack={() => go("home")}
      />
      {s.mistakes.length === 0 ? (
        <Card className="p-12 text-center opacity-70">
          No mistakes yet. Take a Reading test and your wrong answers will be
          saved here.
        </Card>
      ) : (
        <div className="space-y-3">
          {s.mistakes.map((m, i) => (
            <Card key={i} className="fade-up p-5">
              <p className="text-xs opacity-50">{m.from}</p>
              <p className="mt-1 font-medium">{m.q}</p>
              <p className="mt-2 text-sm">
                <span className="text-rose-500 line-through">{m.yours}</span> →{" "}
                <b className="text-emerald-600 dark:text-emerald-400">
                  {m.correct}
                </b>
              </p>
              <p className="mt-1 text-sm opacity-60">{m.why}</p>
              <Btn
                variant="ghost"
                className="mt-3 !py-1.5"
                onClick={() =>
                  set({ mistakes: s.mistakes.filter((_, k) => k !== i) })
                }
              >
                Got it
              </Btn>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
