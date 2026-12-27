import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bot,
  BellRing,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardList,
  Lock,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useFavorites } from "@/lib/favorites";
import { buildIcs, downloadIcs } from "@/lib/ics";
import { UNIVERSITIES } from "@/data/extendedData";
import { cn } from "@/lib/utils";
import {
  CHECKLIST,
  FREE_APPLICATION_LIMIT,
  ROUNDS,
  ROUND_LABEL,
  STATUSES,
  STATUS_LABEL,
  byDeadline,
  daysUntil,
  deadlineEvents,
  progressOf,
  summarize,
  urgencyOf,
  type AppRound,
  type AppStatus,
  type Application,
  type Urgency,
} from "@/lib/applications";
import { useApplications } from "@/lib/use-applications";

const control =
  "w-full rounded-xl border border-border bg-velvet/50 px-3 py-2 text-sm outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-ring disabled:opacity-50";

const STATUS_TONE: Record<AppStatus, string> = {
  planning: "border-border bg-secondary/60 text-muted-foreground",
  in_progress: "border-primary/40 bg-primary/10 text-primary",
  submitted: "border-accent/50 bg-accent/10 text-accent",
  offer: "border-primary/60 bg-gradient-to-br from-gold-soft/25 to-gold/25 text-primary",
  accepted: "border-primary/60 bg-gradient-to-br from-gold-soft/25 to-gold/25 text-primary",
  rejected: "border-destructive/40 bg-destructive/10 text-destructive",
};

const LINKS: Partial<Record<string, { to: "/essay" | "/scholarships"; label: string }>> = {
  essay: { to: "/essay", label: "Analyze essay" },
  aid: { to: "/scholarships", label: "Find scholarships" },
};

function DeadlineChip({ app }: { app: Application }) {
  const { tt } = useI18n();
  const u: Urgency = urgencyOf(app);
  if (!app.deadline || u === "none") return null;
  const d = daysUntil(app.deadline);
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-2.5 py-0.5 text-xs tabular-nums",
        u === "passed" && "bg-destructive/15 text-destructive",
        u === "soon" && "bg-primary/20 text-primary",
        (u === "near" || u === "later") && "bg-secondary text-muted-foreground",
      )}
    >
      {d < 0 ? tt("Deadline passed") : d === 0 ? tt("Today") : `${d} ${tt("days")}`}
    </span>
  );
}

function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <span
      className={cn("block h-1.5 overflow-hidden rounded-full bg-border", className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
    >
      <span
        className="block h-full rounded-full bg-gradient-to-r from-gold-soft to-gold transition-[width] duration-500"
        style={{ width: `${Math.round(value * 100)}%` }}
      />
    </span>
  );
}

function ApplicationCard({
  app,
  open,
  onToggle,
  onChange,
  onRemove,
}: {
  app: Application;
  open: boolean;
  onToggle: () => void;
  onChange: (
    patch: Partial<Pick<Application, "status" | "round" | "deadline" | "checklist" | "notes">>,
  ) => void;
  onRemove: () => void;
}) {
  const { tt } = useI18n();
  const [notes, setNotes] = useState(app.notes);
  const [confirm, setConfirm] = useState(false);
  const uni = UNIVERSITIES.find((u) => u.id === app.universityId);
  const progress = progressOf(app);
  const done = new Set(app.checklist);

  const toggle = (id: string) => {
    const next = done.has(id) ? app.checklist.filter((c) => c !== id) : [...app.checklist, id];
    // Ticking "Submit" is the moment to move on from planning.
    const submitting =
      id === "submit" &&
      !done.has(id) &&
      (app.status === "planning" || app.status === "in_progress");
    onChange(submitting ? { checklist: next, status: "submitted" } : { checklist: next });
  };

  return (
    <li className="glass overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center gap-3 p-4 sm:px-5">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronDown
            className={cn(
              "size-4 shrink-0 text-primary transition-transform",
              open && "rotate-180",
            )}
          />
          <span className="min-w-0">
            <span className="block truncate font-display text-lg text-foreground">
              {app.universityName}
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              {uni ? `${uni.city} · ${uni.country}` : "\u00A0"}
            </span>
          </span>
        </button>
        <DeadlineChip app={app} />
        <span
          className={cn("shrink-0 rounded-full border px-3 py-1 text-xs", STATUS_TONE[app.status])}
        >
          {tt(STATUS_LABEL[app.status])}
        </span>
        <span className="flex w-24 shrink-0 flex-col items-end gap-1">
          <span className="text-xs tabular-nums text-muted-foreground">
            {Math.round(progress * 100)}%
          </span>
          <ProgressBar value={progress} className="w-full" />
        </span>
      </div>

      {open && (
        <div className="space-y-5 border-t border-border/70 p-4 sm:p-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-xs text-muted-foreground">
              {tt("Status")}
              <select
                className={cn(control, "mt-1")}
                value={app.status}
                onChange={(e) => onChange({ status: e.target.value as AppStatus })}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {tt(STATUS_LABEL[s])}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs text-muted-foreground">
              {tt("Application round")}
              <select
                className={cn(control, "mt-1")}
                value={app.round}
                onChange={(e) => onChange({ round: e.target.value as AppRound })}
              >
                {ROUNDS.map((r) => (
                  <option key={r} value={r}>
                    {tt(ROUND_LABEL[r])}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs text-muted-foreground">
              {tt("Deadline")}
              <input
                type="date"
                className={cn(control, "mt-1")}
                value={app.deadline ?? ""}
                onChange={(e) => onChange({ deadline: e.target.value || null })}
              />
            </label>
          </div>
          <p className="text-xs text-muted-foreground">
            {tt("Always confirm the exact deadline on the university's official website.")}
          </p>

          <ul className="grid gap-2 sm:grid-cols-2">
            {CHECKLIST.map((c) => {
              const checked = done.has(c.id);
              const link = LINKS[c.id];
              return (
                <li key={c.id}>
                  <div
                    className={cn(
                      "flex items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors",
                      checked ? "border-primary/40 bg-primary/5" : "border-border bg-velvet/40",
                    )}
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      aria-label={tt(c.text)}
                      onClick={() => toggle(c.id)}
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-primary/40",
                      )}
                    >
                      {checked && <Check className="size-3.5" strokeWidth={3} />}
                    </button>
                    <span className="min-w-0 flex-1 text-sm leading-snug">
                      <span className={cn(checked && "text-muted-foreground line-through")}>
                        {tt(c.text)}
                      </span>
                      {link && !checked && (
                        <Link to={link.to} className="mt-0.5 block text-xs text-accent underline">
                          {tt(link.label)}
                        </Link>
                      )}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>

          <label className="block text-xs text-muted-foreground">
            {tt("Notes")}
            <textarea
              className={cn(control, "mt-1 min-h-24 resize-y")}
              maxLength={4000}
              value={notes}
              placeholder={tt("Portal login hints, contacts, scholarship names, questions to ask…")}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={() => notes !== app.notes && onChange({ notes })}
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {uni ? (
              <a
                href={uni.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent underline"
              >
                {tt("Official website")}
              </a>
            ) : (
              <span />
            )}
            {confirm ? (
              <span className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">{tt("Remove this application?")}</span>
                <button
                  type="button"
                  onClick={onRemove}
                  className="rounded-lg border border-destructive/50 px-3 py-1 text-destructive hover:bg-destructive/10"
                >
                  {tt("Remove")}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirm(false)}
                  className="rounded-lg border border-border px-3 py-1 hover:border-primary/50"
                >
                  {tt("Cancel")}
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirm(true)}
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-destructive"
              >
                <Trash2 className="size-4" />
                {tt("Remove")}
              </button>
            )}
          </div>
        </div>
      )}
    </li>
  );
}

function AddApplication({
  taken,
  full,
  onAdd,
}: {
  taken: ReadonlySet<string>;
  full: boolean;
  onAdd: (id: string, name: string) => Promise<void>;
}) {
  const { tt } = useI18n();
  const { favorites } = useFavorites();
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);

  const matches = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (needle.length < 2) return [];
    return UNIVERSITIES.filter(
      (u) => !taken.has(u.id) && `${u.name} ${u.city} ${u.country}`.toLowerCase().includes(needle),
    ).slice(0, 6);
  }, [q, taken]);
  const saved = favorites.filter((f) => !taken.has(f.university_id)).slice(0, 8);

  const add = async (id: string, name: string) => {
    setBusy(true);
    await onAdd(id, name);
    setBusy(false);
    setQ("");
  };

  if (full) {
    return (
      <div className="glass flex items-start gap-3 rounded-2xl p-5 text-sm">
        <Lock className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="text-muted-foreground">
          {tt("You are tracking the maximum number of applications on the free plan.")}{" "}
          {tt("Unlimited applications are coming with UniFinder Pro.")}
        </p>
      </div>
    );
  }

  return (
    <div className="glass space-y-4 rounded-2xl p-5">
      <h2 className="flex items-center gap-2 font-display text-xl text-primary">
        <Plus className="size-5" />
        {tt("Add an application")}
      </h2>
      <div className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          className={cn(control, "ps-9")}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={tt("Search a university by name, city or country")}
          aria-label={tt("Search a university by name, city or country")}
        />
      </div>
      {matches.length > 0 && (
        <ul className="grid gap-2 sm:grid-cols-2">
          {matches.map((u) => (
            <li key={u.id}>
              <button
                type="button"
                disabled={busy}
                onClick={() => void add(u.id, u.name)}
                className="flex w-full items-center gap-3 rounded-xl border border-border bg-velvet/40 px-4 py-2.5 text-start text-sm transition-colors hover:border-primary/60 disabled:opacity-50"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{u.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {u.city} · {u.country}
                  </span>
                </span>
                <Plus className="size-4 shrink-0 text-primary" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {q.trim().length >= 2 && matches.length === 0 && (
        <p className="text-sm text-muted-foreground">{tt("No university found.")}</p>
      )}
      {saved.length > 0 && q.trim().length < 2 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">{tt("From your saved list")}</p>
          <div className="flex flex-wrap gap-2">
            {saved.map((f) => (
              <button
                key={f.university_id}
                type="button"
                disabled={busy}
                onClick={() => void add(f.university_id, f.university_name)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-velvet/40 px-3.5 py-1.5 text-sm transition-colors hover:border-primary/60 disabled:opacity-50"
              >
                <Plus className="size-3.5 text-primary" />
                {f.university_name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ProCard({ icon: Icon, title, text }: { icon: typeof Bot; title: string; text: string }) {
  const { tt } = useI18n();
  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-velvet/40 p-5">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 90% 0%, color-mix(in oklab, var(--gold) 18%, transparent), transparent 55%)",
        }}
      />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-10 place-items-center rounded-xl border border-primary/40 bg-background/60 text-primary">
            <Icon className="size-5" />
          </span>
          <span className="rounded-full bg-gradient-to-br from-gold-soft to-gold px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">
            {tt("Pro")} · {tt("Coming soon")}
          </span>
        </div>
        <h3 className="mt-3 font-display text-lg text-foreground">{tt(title)}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{tt(text)}</p>
      </div>
    </div>
  );
}

export function ApplicationsHub() {
  const { tt } = useI18n();
  const { openGate } = useAuth();
  const { user, apps, loading, failed, add, update, remove, reload } = useApplications();
  const [openId, setOpenId] = useState<string | null>(null);

  const summary = useMemo(() => summarize(apps), [apps]);
  const upcoming = useMemo(() => byDeadline(apps), [apps]);
  const taken = useMemo(() => new Set(apps.map((a) => a.universityId)), [apps]);
  const full = apps.length >= FREE_APPLICATION_LIMIT;

  const report = (err: string | null) => {
    if (err) toast.error(tt(err));
  };

  const onAdd = async (id: string, name: string) => {
    const err = await add(id, name);
    report(err);
    if (!err) toast.success(tt("Application added"));
  };

  const exportCalendar = () => {
    const events = deadlineEvents(apps, tt);
    if (events.length === 0) {
      toast.info(tt("Set a deadline on an application first."));
      return;
    }
    downloadIcs("unifinder-applications.ics", buildIcs(events, "UniFinder"));
  };

  if (!user) {
    return (
      <div className="glass mx-auto max-w-xl space-y-4 rounded-3xl p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-primary/40 bg-velvet/70 text-primary">
          <ClipboardList className="size-7" />
        </span>
        <h1 className="font-display text-3xl text-gilded">{tt("My applications")}</h1>
        <p className="text-sm text-muted-foreground">
          {tt(
            "Sign in to track every application in one place: status, deadlines and a checklist for each university.",
          )}
        </p>
        <button
          type="button"
          onClick={openGate}
          className="rounded-full bg-gradient-to-br from-gold-soft to-gold px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_-8px_var(--gold)]"
        >
          {tt("Sign in")}
        </button>
      </div>
    );
  }

  const tiles = [
    { k: "Applications", v: `${summary.total}/${FREE_APPLICATION_LIMIT}` },
    { k: "Submitted", v: String(summary.submitted) },
    { k: "Offers", v: String(summary.offers) },
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-4xl text-gilded">{tt("My applications")}</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {tt(
            "One place for every university you are applying to: status, deadlines and a checklist for each one.",
          )}
        </p>
      </header>

      <section className="grid gap-3 sm:grid-cols-4" aria-label={tt("Summary")}>
        {tiles.map((t) => (
          <div key={t.k} className="glass rounded-2xl p-4">
            <p className="text-xs text-muted-foreground">{tt(t.k)}</p>
            <p className="mt-1 font-display text-3xl text-primary tabular-nums">{t.v}</p>
          </div>
        ))}
        <div className="glass rounded-2xl p-4">
          <p className="text-xs text-muted-foreground">{tt("Checklist progress")}</p>
          <p className="mt-1 font-display text-3xl text-primary tabular-nums">
            {Math.round(summary.progress * 100)}%
          </p>
          <ProgressBar value={summary.progress} className="mt-2" />
        </div>
      </section>

      {summary.next?.deadline && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-primary/40 bg-primary/10 px-5 py-3 text-sm">
          <CalendarDays className="size-5 shrink-0 text-primary" />
          <span className="min-w-0 flex-1">
            <span className="text-muted-foreground">{tt("Next deadline")}: </span>
            <span className="font-medium">{summary.next.universityName}</span>
            <span className="text-muted-foreground"> · {summary.next.deadline}</span>
          </span>
          <DeadlineChip app={summary.next} />
        </div>
      )}

      <AddApplication taken={taken} full={full} onAdd={onAdd} />

      {failed && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 px-5 py-3 text-sm">
          <span className="flex-1">{tt("Could not load your applications.")}</span>
          <button type="button" onClick={() => void reload()} className="underline">
            {tt("Try again")}
          </button>
        </div>
      )}

      {loading && apps.length === 0 ? (
        <p className="text-sm text-muted-foreground">{tt("Loading…")}</p>
      ) : apps.length === 0 && !failed ? (
        <div className="glass rounded-2xl p-8 text-center text-sm text-muted-foreground">
          {tt("No applications yet. Add your first university above.")}
        </div>
      ) : (
        <ul className="space-y-3">
          {apps.map((a) => (
            <ApplicationCard
              key={a.id}
              app={a}
              open={openId === a.id}
              onToggle={() => setOpenId((cur) => (cur === a.id ? null : a.id))}
              onChange={(patch) => void update(a.id, patch).then(report)}
              onRemove={() => void remove(a.id).then(report)}
            />
          ))}
        </ul>
      )}

      {apps.length > 0 && (
        <section className="glass space-y-3 rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-display text-xl text-primary">
              <CalendarDays className="size-5" />
              {tt("Deadlines")}
            </h2>
            <button
              type="button"
              onClick={exportCalendar}
              className="rounded-xl border border-primary/50 px-4 py-2 text-sm text-primary transition-colors hover:bg-primary/10"
            >
              {tt("Add deadlines to my calendar")}
            </button>
          </div>
          {upcoming.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {tt("Set a deadline on an application to see it here.")}
            </p>
          ) : (
            <ul className="space-y-2">
              {upcoming.map((a) => (
                <li
                  key={a.id}
                  className="flex items-center gap-3 rounded-xl border border-border bg-velvet/40 px-4 py-2.5 text-sm"
                >
                  <span className="min-w-0 flex-1 truncate">{a.universityName}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{a.deadline}</span>
                  <DeadlineChip app={a} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="grid gap-4 md:grid-cols-2" aria-label={tt("UniFinder Pro")}>
        <ProCard
          icon={Bot}
          title="AI application assistant"
          text="Get your essay checked against each university, a personal weekly plan and answers to your application questions."
        />
        <ProCard
          icon={BellRing}
          title="Deadline reminders"
          text="Get an email or Telegram message before every deadline, so no step is missed."
        />
      </section>
    </div>
  );
}
