# Dossier

## One-line pitch

Dossier is a pre-event intelligence agent that texts you who matters, what to say, and what to remember before you walk into a room.

## Hook

**Know the room before you enter it.**

Funny version:

**Find the main characters before you waste your night on NPCs.**

## Product idea

Dossier works like an AI-powered Messages app for your social/professional life.

Instead of opening a CRM dashboard, you get a text-style briefing before events:

> “You’re going to the AI Founder Party tonight. I found 5 people worth meeting, 2 clout risks, and 1 person you forgot to follow up with.”

## Problem

People walk into events blind.

They do not know:

- who is important
- who they have met before
- who is worth talking to
- what to say
- who is fake / low-signal
- who they should follow up with after

Event pages, LinkedIn, Instagram, notes, and past interactions are scattered everywhere.

## First-principles insight

Before entering a room, people need three things:

1. **Who matters**
2. **What to say**
3. **What to remember**

That is the whole product.

## User workflow

1. User signs up.
2. User links or pastes:
   - Luma
   - Partiful
   - Google Calendar
   - attendee list
   - LinkedIn/Instagram snippets
   - personal notes
3. Dossier runs in the background before the event.
4. Dossier builds a room brief.
5. Dossier texts the user a summary.
6. User attends event.
7. Dossier drafts follow-ups after.
8. Dossier updates memory for next time.

## Core UX

The app should feel like **Apple Messages / Google Messages**, not a CRM.

The main interface is a conversation with your agent.

Example:

### Dossier

You have **AI Founder Party** tonight at 8 PM.

I scanned 47 attendees.

**Talk to first:**
1. Maya Chen — healthcare AI investor
2. Alex Kim — founder building agent infra
3. Ryan Patel — knows 3 people you want intros to

**Avoid pitching:**
Jake — says “stealth founder,” no product, 14 podcast clips.

**Forgotten follow-up:**
You met Sarah at Cerebral Valley last month and never followed up.

Want the quick brief?

`[Send me the brief] [Draft openers] [Show clout risks]`

## Example text summary

**AI Founder Party — Tonight**

I found **5 people worth meeting**.

### 1. Maya Chen — 94 Greenlight

Healthcare AI investor. Mutual friend: Alex. Interested in workflow AI.

**Say this:**

> “Are you seeing more healthcare AI founders start with workflow wedges or diagnostics?”

### 2. Sarah Lee — 88 Greenlight

You met her last month and forgot to follow up.

**Say this:**

> “Wait, we met at the Cerebral Valley dinner — I owe you a follow-up.”

### 3. Jake — 31 Clout Risk

Bio says stealth founder. No product link. Lots of podcasts.

**Move:**

Talk if bored. Do not pitch.

## First-principles workflow

```mermaid
flowchart LR
    Event[Event] --> Context[Context]
    Context --> Memory[Memory]
    Memory --> Ranking[Ranking]
    Ranking --> Brief[Text Brief]
    Brief --> Action[Openers + Follow-ups]
    Action --> Memory
```

## Engineering workflow

```mermaid
flowchart TD
    A[User links Luma / Partiful / Calendar] --> B[Event Ingest]
    B --> C[Attendee List]
    C --> D[Nia Context Index]
    D --> E[Agent Run]
    E --> F[Memory Lookup]
    F --> G[Rank People]
    G --> H[Generate Text Brief]
    H --> I[Messages-style UI]
    I --> J[After-event Follow-ups]
    J --> K[Update Memory]
    K --> F
```

## Agent behavior

### Runs in background

Dossier runs:

- 24 hours before event
- 1 hour before event
- when guest list changes
- after the event ends
- next morning for follow-ups

### Keeps memory

Dossier remembers:

- who you met
- who you ignored
- who you followed up with
- who replied
- who is useful to your goals
- which openers worked
- which people were low-signal

### Makes decisions

The agent decides:

- who is worth meeting
- who to talk to first
- who is a clout risk
- what opener to use
- when to follow up
- whether someone is already in your network

### Takes action

The agent creates:

- event brief
- person cards
- openers
- follow-up drafts
- reminders
- memory updates

## Sponsor fit

### Nia

Nia indexes the context:

- event pages
- attendee lists
- screenshots
- public bios
- LinkedIn snippets
- Instagram bio text
- personal notes
- past event memory

**Pitch:**

> Nia gives Dossier fresh context on the room.

### Tensorlake

Tensorlake runs the background agent:

- scheduled event scans
- guest list change triggers
- pre-event brief generation
- after-event follow-up generation
- retry / recovery if the run fails

**Pitch:**

> Tensorlake makes Dossier an always-on agent, not a manual search tool.

### InsForge

InsForge powers the shipped app:

- auth
- database
- saved events
- saved people
- saved briefs
- deployed demo

**Pitch:**

> InsForge makes Dossier a real product, not a localhost demo.

### Hyperspell

Hyperspell can power deeper memory:

- Gmail
- Slack
- Drive
- Notion
- previous follow-ups
- professional relationship context

**Pitch:**

> Hyperspell turns your relationship history into agent memory.

## MVP scope

Build only:

- Messages-style interface
- event input
- fake/synthetic attendee list
- agent timeline
- pre-event text summary
- person cards
- greenlight score
- clout risk score
- opener generator
- follow-up draft
- memory panel

Do not build:

- real Instagram scraping
- real LinkedIn scraping
- automatic DMs
- dating-specific single detector
- full CRM dashboard
- complicated graph view

## Screens

### 1. Messages home

A chat with Dossier.

### 2. Event card

Shows upcoming event and agent status.

### 3. Brief message

Text-style summary of who matters.

### 4. Person card

Each person has:

- name
- role
- score
- why they matter
- opener
- risk flag
- memory

### 5. Follow-up drafts

After event, Dossier texts:

> “Want me to draft follow-ups for the 3 people you met?”

## Data model

### users

- id
- name
- goals
- tone

### events

- id
- user_id
- name
- date
- url
- status

### people

- id
- name
- role
- company
- bio
- public_links

### event_attendees

- event_id
- person_id
- source

### person_memory

- user_id
- person_id
- last_interaction
- notes
- follow_up_status
- importance_score

### agent_runs

- id
- event_id
- trigger_type
- status
- summary

### recommendations

- event_id
- person_id
- greenlight_score
- clout_risk_score
- reason
- opener
- follow_up_draft

## 60-second demo script

“Most people walk into events blind. Dossier is an always-on event intel agent that texts you a brief before you arrive.

Here’s an event tonight. The agent woke up one hour before, scanned the attendee list, checked public context, remembered who I met before, ranked who matters, flagged clout risks, and wrote openers.

Instead of a dashboard, it feels like Messages. It texts me: ‘I found 5 people worth meeting, 2 people to avoid pitching, and 1 person you forgot to follow up with.’

This is not a chatbot. It ran in the background, used memory, made decisions, and created actions before I asked.”

## Wow moments

- “Dossier found the 5 people worth meeting before I got there.”
- “You met this person last month and forgot to follow up.”
- “This person is a high-signal healthcare AI investor.”
- “This person is a clout risk: no product, lots of podcasts.”
- “Here is the exact opener to use.”

## Taglines

- Know the room before you enter it.
- CIA briefing for your social life.
- Never walk in blind.
- Find the main characters before you waste your night on NPCs.
- Social due diligence before every event.
- Your pregame brief for people.
- The room has a search engine now.
- Know who is signal and who is noise.
- Stop walking into rooms cold.
- Turn every event into a warm intro.

## Best name

**Dossier**

Best Gen Z alternative:

**WhoDis**

Best provocative alternative:

**CloutCheck**

## Final product sentence

Dossier is a Messages-style pre-event intelligence agent that scans your upcoming events, remembers who you know, ranks who matters, and texts you exactly what to say before you walk into the room.
