import type { AgentRun, DossierEvent, Person, PersonMemory, Recommendation } from "./types";

export const user = {
  id: "u_1",
  name: "Brandon",
  goals: [
    "Meet healthcare AI investors",
    "Find a technical co-founder for the agent infra side project",
    "Reconnect with people I owe replies",
  ],
  tone: "Direct, friendly, low-cringe.",
};

export const people: Person[] = [
  {
    id: "p_maya",
    name: "Maya Chen",
    role: "Partner",
    company: "Greylock",
    bio: "Healthcare AI investor. Leads workflow + clinical ops bets. Ex-Verily PM.",
    avatarHue: 12,
    publicLinks: [
      { kind: "linkedin", url: "https://linkedin.com/in/mayachen" },
      { kind: "twitter", url: "https://x.com/mayac" },
    ],
    signalNotes: [
      "Posted twice this week about workflow-first healthcare AI",
      "Mutual: Alex Kim (1st degree)",
      "Active on the AI Founder Party guest list since Tuesday",
    ],
  },
  {
    id: "p_sarah",
    name: "Sarah Lee",
    role: "Founder",
    company: "Glimmer Health",
    bio: "Building ambient scribing for primary care. YC W24.",
    avatarHue: 320,
    publicLinks: [{ kind: "linkedin", url: "https://linkedin.com/in/sarahleegh" }],
    signalNotes: [
      "You met at Cerebral Valley dinner (2026-04-08)",
      "Asked you a question about agent eval — you said you'd send notes",
      "Has not heard from you in 31 days",
    ],
  },
  {
    id: "p_alex",
    name: "Alex Kim",
    role: "Founder",
    company: "Stagehand",
    bio: "Agent infrastructure. Open-source browser agent runtime. Ex-Stripe.",
    avatarHue: 210,
    publicLinks: [
      { kind: "twitter", url: "https://x.com/alexk" },
      { kind: "site", url: "https://stagehand.dev" },
    ],
    signalNotes: [
      "Shipped a v0.4 release yesterday — good opener hook",
      "You both follow each other on X",
      "Lives 6 blocks from venue — likely arrives early",
    ],
  },
  {
    id: "p_ryan",
    name: "Ryan Patel",
    role: "Operator-in-Residence",
    company: "Conviction",
    bio: "Connector. Knows the SF healthcare AI scene cold.",
    avatarHue: 145,
    publicLinks: [{ kind: "linkedin", url: "https://linkedin.com/in/ryanpatel" }],
    signalNotes: [
      "Knows 3 people on your intro wishlist (Maya included)",
      "Replies fast to DMs (ref: prior thread Mar 22)",
    ],
  },
  {
    id: "p_priya",
    name: "Priya Rao",
    role: "Engineer",
    company: "Anthropic",
    bio: "Eval infra. Recently posted about agent memory.",
    avatarHue: 268,
    publicLinks: [{ kind: "twitter", url: "https://x.com/priyarao" }],
    signalNotes: [
      "Wrote a blog post Apr 30 on episodic memory",
      "Also on the guest list for the dinner you skipped last week",
    ],
  },
  {
    id: "p_jake",
    name: "Jake Marlon",
    role: "Stealth founder",
    bio: "Bio reads 'building the future of X.' No product link. 14 podcast clips pinned.",
    avatarHue: 35,
    publicLinks: [{ kind: "instagram", url: "https://instagram.com/jakemarlon" }],
    signalNotes: [
      "No code, no product, no commits",
      "Tagged in 9 'founder dinner' posts last month",
      "Asked 4 different people for intros to same investor",
    ],
  },
  {
    id: "p_dana",
    name: "Dana Wexler",
    role: "Marketing",
    company: "(unclear)",
    bio: "Posts a lot. Pivoted three times in six months.",
    avatarHue: 0,
    publicLinks: [],
    signalNotes: ["Low signal — no project consistency", "Likely pitching, not building"],
  },
  {
    id: "p_eli",
    name: "Eli Ortega",
    role: "ML Researcher",
    company: "Stanford",
    bio: "Works on RAG eval. Quiet on socials.",
    avatarHue: 188,
    publicLinks: [{ kind: "site", url: "https://eliortega.dev" }],
    signalNotes: ["Friend of Priya", "Rarely goes to events — worth a hello"],
  },
];

export const event: DossierEvent = {
  id: "e_aifp",
  name: "AI Founder Party",
  venue: "Shack15 · Ferry Building",
  startsAt: "2026-05-09T20:00:00-07:00",
  source: "partiful",
  attendeeIds: people.map((p) => p.id).concat(
    Array.from({ length: 39 }, (_, i) => `p_npc_${i}`),
  ),
  status: "upcoming",
};

export const personMemory: Record<string, PersonMemory> = {
  p_sarah: {
    personId: "p_sarah",
    lastInteraction: "2026-04-08 · Cerebral Valley dinner",
    notes: "Asked about agent eval frameworks. You promised to send links. Never did.",
    followUpStatus: "pending",
    importanceScore: 84,
  },
  p_alex: {
    personId: "p_alex",
    lastInteraction: "2026-03-15 · DM exchange about MCP",
    notes: "Open to grabbing coffee. Last message: him.",
    followUpStatus: "pending",
    importanceScore: 78,
  },
  p_ryan: {
    personId: "p_ryan",
    lastInteraction: "2026-03-22 · Twitter DM",
    notes: "Offered intros. You haven't taken him up on it.",
    followUpStatus: "pending",
    importanceScore: 71,
  },
};

export const recommendations: Recommendation[] = [
  {
    personId: "p_maya",
    greenlight: 94,
    cloutRisk: 6,
    category: "talk_first",
    reason:
      "Healthcare AI investor with active workflow-AI thesis. 1st-degree mutual via Alex. High alignment with your goal #1.",
    opener:
      "Are you seeing more healthcare AI founders start with workflow wedges or diagnostics? Curious where you'd push someone today.",
    followUpDraft:
      "Maya — really enjoyed the workflow-vs-diagnostics riff. Sending the two founders I mentioned. Would love 20 min next week if you're around.",
  },
  {
    personId: "p_sarah",
    greenlight: 88,
    cloutRisk: 4,
    category: "warm_revisit",
    reason:
      "You met at Cerebral Valley. She asked you a question and you ghosted. Easy reset and she's exactly in your goal lane.",
    opener:
      "Wait — Sarah! I owe you those agent eval notes from Cerebral Valley. I'll send them tomorrow. How's Glimmer going?",
    followUpDraft:
      "Sarah — promised, delivered. Here are the eval frameworks I use (Braintrust, Inspect, our internal one). Want to swap notes on scribing-specific evals next week?",
  },
  {
    personId: "p_alex",
    greenlight: 86,
    cloutRisk: 5,
    category: "talk_first",
    reason:
      "Agent infra founder, shipped v0.4 yesterday. Aligned with your co-founder search. You already follow each other.",
    opener:
      "Saw the v0.4 ship — congrats. The browser agent runtime piece — are you running it on Firecracker or something custom?",
    followUpDraft:
      "Alex — was great catching up. Want to do a working session next Friday on the agent infra co-build idea? I'll bring a doc.",
  },
  {
    personId: "p_ryan",
    greenlight: 81,
    cloutRisk: 8,
    category: "talk_first",
    reason:
      "Connector. Knows Maya, plus two others on your intro wishlist. Fast replies. Use the room itself as the intro.",
    opener:
      "Ryan — you owe me zero, but if you're talking to Maya tonight, would you grab me for the intro?",
    followUpDraft:
      "Ryan — thanks for the Maya intro tonight, that landed. Coffee on me — pick a week.",
  },
  {
    personId: "p_priya",
    greenlight: 74,
    cloutRisk: 7,
    category: "talk_first",
    reason:
      "Wrote a sharp post on episodic memory last week — directly relevant to your agent memory work.",
    opener:
      "Loved your episodic memory post. The retrieval-vs-summarization tradeoff — where did you land for long-running agents?",
  },
  {
    personId: "p_eli",
    greenlight: 62,
    cloutRisk: 9,
    category: "talk_first",
    reason:
      "Quiet researcher who shows up rarely. RAG eval is adjacent to your stack. Worth a hello, low cost.",
    opener: "Eli — Priya pointed me to your RAG eval work. What's the most underrated metric people skip?",
  },
  {
    personId: "p_jake",
    greenlight: 31,
    cloutRisk: 88,
    category: "clout_risk",
    reason:
      "Stealth founder claim, no product, 14 pinned podcast clips, asked 4 people for the same intro. Pattern: clout collector.",
    opener: "Polite hello only. Do not pitch, do not offer intros.",
  },
  {
    personId: "p_dana",
    greenlight: 28,
    cloutRisk: 71,
    category: "low_signal",
    reason: "Three pivots in six months. No throughline. Not malicious, just noisy.",
    opener: "Skip unless you're bored or she's already in your group.",
  },
];

export const agentRuns: AgentRun[] = [
  {
    id: "run_1",
    eventId: event.id,
    trigger: "T-24h",
    status: "done",
    startedAt: "2026-05-08T20:00:00-07:00",
    finishedAt: "2026-05-08T20:01:42-07:00",
    summary: "Indexed 47 attendees. 5 high-signal, 2 clout risks, 1 forgotten follow-up.",
  },
  {
    id: "run_2",
    eventId: event.id,
    trigger: "guest_change",
    status: "done",
    startedAt: "2026-05-09T11:14:00-07:00",
    finishedAt: "2026-05-09T11:14:31-07:00",
    summary: "Guest list grew by 6. Maya Chen added — bumped to top of brief.",
  },
  {
    id: "run_3",
    eventId: event.id,
    trigger: "T-1h",
    status: "done",
    startedAt: "2026-05-09T19:00:00-07:00",
    finishedAt: "2026-05-09T19:00:54-07:00",
    summary: "Final brief generated. Openers drafted for top 6.",
  },
  {
    id: "run_4",
    eventId: event.id,
    trigger: "post_event",
    status: "queued",
    startedAt: "2026-05-09T22:30:00-07:00",
    summary: "Will run after event ends to draft follow-ups.",
  },
];

export function getPerson(id: string): Person | undefined {
  return people.find((p) => p.id === id);
}

export function getRec(id: string): Recommendation | undefined {
  return recommendations.find((r) => r.personId === id);
}

export function topTalkFirst(n = 3): Recommendation[] {
  return recommendations
    .filter((r) => r.category === "talk_first" || r.category === "warm_revisit")
    .sort((a, b) => b.greenlight - a.greenlight)
    .slice(0, n);
}

export function fullBrief(): Recommendation[] {
  return recommendations
    .filter((r) => r.category === "talk_first" || r.category === "warm_revisit")
    .sort((a, b) => b.greenlight - a.greenlight);
}

export function cloutRisks(): Recommendation[] {
  return recommendations.filter((r) => r.category === "clout_risk" || r.category === "low_signal");
}

export function forgotten(): Recommendation | undefined {
  return recommendations.find((r) => r.category === "warm_revisit");
}
