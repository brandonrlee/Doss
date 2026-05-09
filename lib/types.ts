export type Source = "luma" | "partiful" | "calendar" | "manual";

export type Person = {
  id: string;
  name: string;
  role: string;
  company?: string;
  bio: string;
  avatarHue: number;
  publicLinks?: { kind: "linkedin" | "twitter" | "instagram" | "site"; url: string }[];
  signalNotes: string[];
};

export type PersonMemory = {
  personId: string;
  lastInteraction?: string;
  notes?: string;
  followUpStatus: "none" | "pending" | "done";
  importanceScore: number;
};

export type DossierEvent = {
  id: string;
  name: string;
  venue: string;
  startsAt: string;
  source: Source;
  attendeeIds: string[];
  status: "upcoming" | "live" | "past";
};

export type Recommendation = {
  personId: string;
  greenlight: number;
  cloutRisk: number;
  reason: string;
  opener: string;
  category: "talk_first" | "warm_revisit" | "clout_risk" | "low_signal";
  followUpDraft?: string;
};

export type AgentRun = {
  id: string;
  eventId: string;
  trigger: "T-24h" | "T-1h" | "guest_change" | "post_event" | "next_morning";
  status: "queued" | "running" | "done" | "failed";
  startedAt: string;
  finishedAt?: string;
  summary?: string;
};

export type ChipAction =
  | "send_brief"
  | "draft_openers"
  | "show_clout_risks"
  | "show_forgotten"
  | "mark_event_done"
  | "draft_followups"
  | "open_memory"
  | "show_timeline";

export type Chip = { label: string; action: ChipAction; tone?: "primary" | "ghost" };

export type Message =
  | { id: string; from: "agent" | "user"; kind: "text"; ts: string; text: string }
  | { id: string; from: "agent"; kind: "event_card"; ts: string; eventId: string }
  | { id: string; from: "agent"; kind: "chips"; ts: string; chips: Chip[] }
  | { id: string; from: "agent"; kind: "brief"; ts: string; eventId: string }
  | { id: string; from: "agent"; kind: "openers"; ts: string; eventId: string }
  | { id: string; from: "agent"; kind: "clout_risks"; ts: string; eventId: string }
  | { id: string; from: "agent"; kind: "forgotten"; ts: string; eventId: string }
  | { id: string; from: "agent"; kind: "followups"; ts: string; eventId: string }
  | { id: string; from: "agent"; kind: "timeline"; ts: string; eventId: string };
