import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { Check, ChevronLeft, Compass, RotateCcw, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  DRIVERS,
  PRIORITIES,
  QUESTION_COUNT,
  STAGES,
  TRAITS,
  nextQuestion,
  pathSoFar,
  resolveDirection,
  type RootId,
} from "@/lib/direction";
import { DirectionArt } from "./DirectionArt";
import { OptionCard, stagger } from "./WizardParts";

const STORAGE_KEY = "unifinder.direction.v2";
const LETTERS = ["A", "B", "C", "D"] as const;

/** Accent colour of each root direction (site theme variables). */
const ACCENT: Record<RootId, string> = {
  tech: "var(--accent)",
  engineering: "var(--gold-soft)",
  life: "var(--accent)",
  humanities: "var(--primary)",
  creative: "var(--gold-soft)",
  quant: "var(--gold)",
};

function loadAnswers(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (
      Array.isArray(parsed) &&
      parsed.length === QUESTION_COUNT &&
      parsed.every((n) => Number.isInteger(n) && n >= 0 && n <= 3) &&
      resolveDirection(parsed as number[])
    ) {
      return parsed as number[];
    }
  } catch {
    /* storage can be blocked; start fresh */
  }
  return [];
}

function saveAnswers(answers: number[] | null) {
  try {
    if (answers) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/** The card that opens the test, shown above the major list. */
export function DirectionTeaser({
  onOpen,
  icons,
}: {
  onOpen: () => void;
  icons: ComponentType<{ className?: string }>[];
}) {
  const { tt } = useI18n();
  return (
    <button
      type="button"
      onClick={onOpen}
      className="wiz-rise group relative block w-full overflow-hidden rounded-2xl border border-primary/45 p-5 text-start outline-none transition-all duration-300 hover:-translate-y-0.5 hover:border-primary focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] sm:p-6"
      style={{ boxShadow: "0 0 46px -22px var(--gold)" }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(circle at 8% 20%, color-mix(in oklab, var(--gold) 22%, transparent), transparent 46%), radial-gradient(circle at 92% 90%, color-mix(in oklab, var(--accent) 20%, transparent), transparent 50%)",
        }}
      />
      <span
        aria-hidden
        className="wiz-sheen pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
      />
      <span className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
        <span className="wiz-float grid size-16 shrink-0 place-items-center rounded-2xl border border-primary/50 bg-background/60 text-primary backdrop-blur-md">
          <Compass className="size-8" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-display text-2xl text-gilded">{tt("Find my direction")}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-br from-gold-soft to-gold px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">
              <Sparkles className="size-3" />
              {tt("New")}
            </span>
          </span>
          <span className="mt-1.5 block max-w-xl text-sm text-muted-foreground">
            {tt(
              "Not sure what to study? Answer seven short questions and we will find the direction that fits you.",
            )}
          </span>
          <span className="mt-3 flex flex-wrap items-center gap-2 text-xs text-primary/85">
            <span className="rounded-full border border-primary/30 bg-background/40 px-2.5 py-1">
              {tt("7 questions")}
            </span>
            <span className="rounded-full border border-primary/30 bg-background/40 px-2.5 py-1">
              {tt("About 3 minutes")}
            </span>
            <span className="flex -space-x-1.5 rtl:space-x-reverse" aria-hidden>
              {icons.map((Icon, i) => (
                <span
                  key={i}
                  className="grid size-6 place-items-center rounded-full border border-primary/30 bg-background/70 text-primary/80"
                >
                  <Icon className="size-3.5" />
                </span>
              ))}
            </span>
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-gold-soft to-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_-8px_var(--gold)] transition-transform group-hover:scale-[1.03]">
          {tt("Start the test")}
          <ChevronLeft className="size-4 rotate-180 rtl:rotate-0" />
        </span>
      </span>
    </button>
  );
}

/** The seven levels, filling in as the test gets deeper. */
function Rail({ done, current }: { done: number; current: number }) {
  const { tt } = useI18n();
  return (
    <ol className="flex items-start" aria-label={tt("Direction finder")}>
      {STAGES.map((name, i) => {
        const isDone = i < done;
        const isNow = i === current;
        return (
          <li
            key={name}
            className="flex flex-1 items-start last:flex-none"
            aria-current={isNow ? "step" : undefined}
          >
            <div className="flex w-10 flex-col items-center gap-1.5 sm:w-16">
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-full border text-xs font-semibold transition-all duration-500",
                  isDone &&
                    "border-primary bg-gradient-to-br from-gold-soft to-gold text-primary-foreground",
                  isNow && "wiz-pulse-ring border-primary bg-primary/15 text-primary",
                  !isDone && !isNow && "border-border bg-velvet/40 text-muted-foreground",
                )}
              >
                {isDone ? <Check className="wiz-pop size-4" strokeWidth={3} /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-center text-[11px] leading-tight transition-colors",
                  isNow ? "block text-primary" : "hidden text-muted-foreground sm:block",
                )}
              >
                {tt(name)}
              </span>
            </div>
            {i < STAGES.length - 1 && (
              <span
                className="mx-1 mt-4 h-0.5 flex-1 overflow-hidden rounded-full bg-border sm:mx-2"
                aria-hidden
              >
                <span
                  className="block h-full origin-left rounded-full bg-gradient-to-r from-gold-soft to-gold transition-transform duration-700 rtl:origin-right"
                  style={{ transform: `scaleX(${isDone ? 1 : 0})` }}
                />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function DirectionFinder({
  onPick,
  onClose,
}: {
  /** Called with a major from the result; the caller stores it in the profile. */
  onPick: (major: string) => void;
  onClose: () => void;
}) {
  const { t, tt } = useI18n();
  const [answers, setAnswers] = useState<number[]>(loadAnswers);
  const [chosen, setChosen] = useState<number | null>(null);
  const dir = useRef<"fwd" | "back">("fwd");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const question = nextQuestion(answers);
  const result = resolveDirection(answers);
  const path = pathSoFar(answers);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (result) saveAnswers(answers);
  }, [result, answers]);

  const choose = (i: number) => {
    if (chosen !== null || !question) return;
    setChosen(i);
    timer.current = setTimeout(() => {
      dir.current = "fwd";
      setAnswers((a) => [...a, i]);
      setChosen(null);
    }, 380);
  };

  const back = () => {
    clearTimeout(timer.current);
    setChosen(null);
    if (answers.length === 0) {
      onClose();
      return;
    }
    dir.current = "back";
    setAnswers((a) => a.slice(0, -1));
  };

  const retake = () => {
    saveAnswers(null);
    dir.current = "back";
    setAnswers([]);
  };

  // Number keys 1-4 pick an answer.
  useEffect(() => {
    if (!question) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable))
        return;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) choose(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const accent = result ? ACCENT[result.root.id] : "var(--gold)";

  return (
    <div className="space-y-6" role="region" aria-label={tt("Direction finder")}>
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-velvet/40 px-3.5 py-1.5 text-sm text-muted-foreground outline-none transition-colors hover:border-primary/60 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="size-4 rtl:rotate-180" />
          {tt("Back to majors")}
        </button>
        {result && (
          <button
            type="button"
            onClick={retake}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-velvet/40 px-3.5 py-1.5 text-sm text-muted-foreground outline-none transition-colors hover:border-primary/60 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw className="size-3.5" />
            {tt("Retake the test")}
          </button>
        )}
      </div>

      <Rail
        done={result ? QUESTION_COUNT : answers.length}
        current={result ? -1 : answers.length}
      />

      {question && (
        <div
          key={question.id}
          className={cn("space-y-5", dir.current === "fwd" ? "wiz-in-fwd" : "wiz-in-back")}
        >
          <div className="space-y-2">
            <p className="text-xs text-primary/80">
              {tt(STAGES[question.stage])} · {answers.length + 1}/{QUESTION_COUNT}
            </p>
            {path.root && (
              <p className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-primary/90">
                  {tt(path.root.label)}
                </span>
                {path.leaf && (
                  <>
                    <ChevronLeft className="size-3 rotate-180 rtl:rotate-0" aria-hidden />
                    <span className="rounded-full border border-border bg-velvet/50 px-2.5 py-0.5 text-foreground/85">
                      {tt(path.leaf.title)}
                    </span>
                  </>
                )}
              </p>
            )}
            <h3 className="font-display text-2xl leading-snug text-gilded sm:text-3xl">
              {tt(question.prompt)}
            </h3>
            <p className="text-sm text-muted-foreground">
              {tt("Choose the answer that feels most like you")}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2" role="group" aria-label={tt(question.prompt)}>
            {question.options.map((o, i) => (
              <OptionCard
                key={o.text}
                index={i}
                selected={chosen === i}
                onClick={() => choose(i)}
                className="p-4"
              >
                <span className="flex items-start gap-3">
                  <span
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-lg border text-xs font-semibold transition-colors",
                      chosen === i
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-primary/35 text-primary/85",
                    )}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="pe-6 text-sm leading-snug text-foreground">{tt(o.text)}</span>
                </span>
              </OptionCard>
            ))}
          </div>
          <button
            type="button"
            onClick={back}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="size-4 rtl:rotate-180" />
            {t("back")}
          </button>
        </div>
      )}

      {result && (
        <div key="result" className="wiz-in-fwd space-y-6">
          <div
            className="relative overflow-hidden rounded-3xl border p-5 sm:p-7"
            style={{
              borderColor: `color-mix(in oklab, ${accent} 55%, transparent)`,
              boxShadow: `0 0 60px -24px ${accent}`,
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background: `radial-gradient(circle at 18% 30%, color-mix(in oklab, ${accent} 24%, transparent), transparent 55%), radial-gradient(circle at 90% 100%, color-mix(in oklab, var(--primary) 16%, transparent), transparent 55%)`,
              }}
            />
            <div className="relative grid items-center gap-6 md:grid-cols-[260px_1fr]">
              <DirectionArt
                root={result.root.id}
                className="wiz-pop mx-auto aspect-square w-full max-w-[260px]"
              />
              <div className="min-w-0 space-y-4">
                <div>
                  <p className="text-xs text-primary/80">{tt("Your root direction")}</p>
                  <h3
                    className="wiz-rise font-display text-3xl leading-tight text-gilded sm:text-4xl"
                    style={stagger(1)}
                  >
                    {tt(result.root.label)}
                  </h3>
                  <p className="wiz-rise mt-1 text-base text-foreground/90" style={stagger(2)}>
                    {tt(result.root.tagline)}
                  </p>
                </div>
                <p
                  className="wiz-rise text-sm leading-relaxed text-muted-foreground"
                  style={stagger(3)}
                >
                  {tt(result.root.description)}
                </p>
                <div className="wiz-rise flex flex-wrap items-center gap-2" style={stagger(4)}>
                  <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm text-primary">
                    {tt(result.leaf.title)}
                  </span>
                  <span className="rounded-full border border-border bg-velvet/50 px-3 py-1 text-sm text-foreground/85">
                    {tt(TRAITS[result.trait].title)}
                  </span>
                  {result.alsoClose && (
                    <span className="rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground">
                      {tt("Also close to")}: {tt(result.alsoClose.label)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div
              className="wiz-rise rounded-2xl border border-border bg-velvet/40 p-5"
              style={stagger(5)}
            >
              <p className="text-xs text-primary/80">{tt("Your specialization")}</p>
              <p className="mt-1 text-lg font-semibold text-foreground">{tt(result.leaf.title)}</p>
              <p className="mt-1 text-sm text-primary/90">{tt(result.focus)}</p>
              <p className="mt-3 text-xs text-primary/80">{tt("Typical paths")}</p>
              <p className="mt-1 text-sm text-muted-foreground">{tt(result.root.careers)}</p>
            </div>
            <div
              className="wiz-rise rounded-2xl border border-border bg-velvet/40 p-5"
              style={stagger(6)}
            >
              <p className="text-xs text-primary/80">{tt("How you work")}</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {tt(TRAITS[result.trait].title)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {tt(TRAITS[result.trait].description)}
              </p>
            </div>
            <div
              className="wiz-rise rounded-2xl border border-border bg-velvet/40 p-5"
              style={stagger(7)}
            >
              <p className="text-xs text-primary/80">{tt("What drives you")}</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {tt(DRIVERS[result.driver].title)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {tt(DRIVERS[result.driver].description)}
              </p>
            </div>
            <div
              className="wiz-rise rounded-2xl border border-border bg-velvet/40 p-5"
              style={stagger(8)}
            >
              <p className="text-xs text-primary/80">{tt("What matters most to you")}</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {tt(PRIORITIES[result.priority].title)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {tt(PRIORITIES[result.priority].hint)}
              </p>
            </div>
          </div>

          <div className="wiz-rise space-y-3" style={stagger(9)}>
            <div>
              <p className="text-sm font-medium text-primary/90">{tt("Majors that fit you")}</p>
              <p className="text-xs text-muted-foreground">
                {tt("Tap a major to choose it for your profile.")}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.majors.map((m, i) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onPick(m)}
                  style={stagger(10 + i) as CSSProperties}
                  className="wiz-rise inline-flex items-center gap-1.5 rounded-full border border-border bg-velvet/40 px-4 py-2 text-sm outline-none transition-all hover:border-primary/70 hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
                >
                  {tt(m)}
                  {i === 0 && (
                    <span className="rounded-full bg-gradient-to-br from-gold-soft to-gold px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
                      {tt("Best fit")}
                    </span>
                  )}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => result.majors[0] && onPick(result.majors[0])}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold-soft to-gold px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_-8px_var(--gold)] outline-none transition-transform hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
            >
              <Check className="size-4" strokeWidth={3} />
              {tt("Choose this direction")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
