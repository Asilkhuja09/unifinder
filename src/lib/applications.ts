/**
 * Application tracker: the pure logic behind the "My applications" hub (statuses, the checklist every
 * application has, progress, deadline urgency and the calendar export). All text is English; the UI
 * translates it with `tt`.
 */
import type { IcsEvent } from "@/lib/ics";

export type AppStatus =
  "planning" | "in_progress" | "submitted" | "offer" | "accepted" | "rejected";
export type AppRound = "early" | "regular" | "rolling";

export const STATUSES: readonly AppStatus[] = [
  "planning",
  "in_progress",
  "submitted",
  "offer",
  "accepted",
  "rejected",
];
export const ROUNDS: readonly AppRound[] = ["early", "regular", "rolling"];

export const STATUS_LABEL: Record<AppStatus, string> = {
  planning: "Planning",
  in_progress: "In progress",
  submitted: "Submitted",
  offer: "Offer received",
  accepted: "Accepted",
  rejected: "Not admitted",
};

export const ROUND_LABEL: Record<AppRound, string> = {
  early: "Early round",
  regular: "Regular round",
  rolling: "Rolling admission",
};

/** The steps every application goes through, in order. Stored by id, so the wording can change. */
export const CHECKLIST = [
  { id: "form", text: "Fill in the application form" },
  { id: "essay", text: "Write and tailor your essay" },
  { id: "recs", text: "Request recommendation letters" },
  { id: "transcripts", text: "Send transcripts and translations" },
  { id: "tests", text: "Send test scores (English test, SAT or ACT if required)" },
  { id: "aid", text: "Apply for financial aid or a scholarship" },
  { id: "fee", text: "Pay the application fee or request a waiver" },
  { id: "submit", text: "Submit the application" },
  { id: "portal", text: "Check the university portal for missing items" },
  { id: "interview", text: "Prepare for an interview, if offered" },
] as const;

export type ChecklistId = (typeof CHECKLIST)[number]["id"];
const CHECKLIST_IDS: ReadonlySet<string> = new Set(CHECKLIST.map((c) => c.id));

/** Applications a free account can track. Paid plans are not available yet. */
export const FREE_APPLICATION_LIMIT = 5;

export type Application = {
  id: string;
  universityId: string;
  universityName: string;
  status: AppStatus;
  round: AppRound;
  /** YYYY-MM-DD or null. */
  deadline: string | null;
  checklist: readonly string[];
  notes: string;
};

/** Fraction of the checklist that is ticked, 0..1. Unknown ids in old rows are ignored. */
export function progressOf(a: Pick<Application, "checklist">): number {
  const done = new Set(a.checklist.filter((c) => CHECKLIST_IDS.has(c)));
  return done.size / CHECKLIST.length;
}

/** Whole days from `today` to `iso` (negative when it has passed), counted by calendar day. */
export function daysUntil(iso: string, today: Date = new Date()): number {
  const t = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const [y, m, d] = iso.split("-").map(Number);
  return Math.round((Date.UTC(y ?? 0, (m ?? 1) - 1, d ?? 1) - t) / 86_400_000);
}

export type Urgency = "none" | "passed" | "soon" | "near" | "later";

/** An application that is already submitted or decided no longer needs a deadline warning. */
export function urgencyOf(
  a: Pick<Application, "deadline" | "status">,
  today: Date = new Date(),
): Urgency {
  if (!a.deadline) return "none";
  if (a.status !== "planning" && a.status !== "in_progress") return "none";
  const d = daysUntil(a.deadline, today);
  if (d < 0) return "passed";
  if (d <= 14) return "soon";
  if (d <= 45) return "near";
  return "later";
}

export type Summary = {
  total: number;
  submitted: number;
  offers: number;
  /** Mean checklist progress over the applications that are still being prepared, 0..1. */
  progress: number;
  /** The open application with the nearest upcoming deadline. */
  next: Application | null;
};

export function summarize(apps: readonly Application[], today: Date = new Date()): Summary {
  const open = apps.filter((a) => a.status === "planning" || a.status === "in_progress");
  const upcoming = open
    .filter((a) => a.deadline && daysUntil(a.deadline, today) >= 0)
    .sort((a, b) => (a.deadline ?? "").localeCompare(b.deadline ?? ""));
  return {
    total: apps.length,
    submitted: apps.filter((a) => a.status === "submitted").length,
    offers: apps.filter((a) => a.status === "offer" || a.status === "accepted").length,
    progress: open.length ? open.reduce((s, a) => s + progressOf(a), 0) / open.length : 0,
    next: upcoming[0] ?? null,
  };
}

/** Open applications with a deadline, soonest first (passed ones first, as they need attention). */
export function byDeadline(apps: readonly Application[]): Application[] {
  return apps
    .filter((a) => a.deadline && (a.status === "planning" || a.status === "in_progress"))
    .sort((a, b) => (a.deadline ?? "").localeCompare(b.deadline ?? ""));
}

/** One all-day calendar event per open deadline, plus a reminder two weeks earlier. */
export function deadlineEvents(
  apps: readonly Application[],
  tr: (text: string) => string = (x) => x,
): IcsEvent[] {
  const out: IcsEvent[] = [];
  for (const a of byDeadline(apps)) {
    if (!a.deadline) continue;
    const left = CHECKLIST.length - Math.round(progressOf(a) * CHECKLIST.length);
    const description = `${left} ${tr("steps left on your checklist")}. ${tr("Check the official deadline on the university website.")}`;
    out.push({
      uid: `application-${a.id}@unifinder`,
      date: a.deadline,
      title: `${tr("Deadline")}: ${a.universityName}`,
      description,
    });
    const early = new Date(`${a.deadline}T00:00:00Z`);
    early.setUTCDate(early.getUTCDate() - 14);
    out.push({
      uid: `application-${a.id}-reminder@unifinder`,
      date: early.toISOString().slice(0, 10),
      title: `${tr("Two weeks to the deadline")}: ${a.universityName}`,
      description,
    });
  }
  return out;
}

/** Row from the database to the shape the UI uses. Unknown values fall back to safe defaults. */
export function fromRow(r: {
  id: string;
  university_id: string;
  university_name: string;
  status: string;
  round: string;
  deadline: string | null;
  checklist: string[] | null;
  notes: string | null;
}): Application {
  return {
    id: r.id,
    universityId: r.university_id,
    universityName: r.university_name,
    status: (STATUSES as readonly string[]).includes(r.status)
      ? (r.status as AppStatus)
      : "planning",
    round: (ROUNDS as readonly string[]).includes(r.round) ? (r.round as AppRound) : "regular",
    deadline: r.deadline,
    checklist: r.checklist ?? [],
    notes: r.notes ?? "",
  };
}
