# Clearway

> The therapy platform patients actually open.

Clearway is a freemium behavioral health SaaS product built for **outpatient talk therapy** — solo therapists and small group practices (2–10 providers) doing weekly sessions with mild-to-moderate depression and anxiety patients.

---

## What this is

A self-serve practice management platform where the **patient experience matches consumer wellness apps** (Headspace, Calm) in quality, while the **provider side functions as a precision clinical tool** — with seamless data flow between both.

This is **not** Mend. It is a separate, greenfield product.

---

## Who it's for

**Primary ICP:** Licensed outpatient therapist (LCSW, LPC, PhD), solo or small group practice, private pay or simple insurance, doing weekly talk therapy.

*"The therapist who left the hospital system because the software was unbearable."*

**Out of scope (explicitly):**
- Acute crisis / inpatient care
- Substance use disorder / residential treatment
- Medication management / psychiatric prescribing
- Court-ordered or mandated treatment

---

## Product tiers

| Tier | Price | Gate |
|------|-------|------|
| Free | $0 forever | Up to 10 active patients |
| Growth | $49/month | Unlimited patients + AI notes + compliance reporting |
| Team | $149/month + $45/seat | Multi-provider + billing + API |

**Primary upgrade trigger:** SMS reminders (free = 2/month per patient, Growth = unlimited). No-show reduction pays for Growth 3x over at 1 avoided session/month.

---

## Differentiators

1. **Consumer-grade patient experience** — daily mood check-ins, streaks, progress celebrations, between-session exercises. Feels like Headspace, not a hospital portal.
2. **PHQ-9 & GAD-7 out of the box** — auto-scored, auto-charted, delivered before every session. Charts look like Robinhood, not an EHR spreadsheet.
3. **AI that knows the caseload** — session prep cards, note drafts, clinical alerts. Ambient intelligence, not a bolted-on chatbot.
4. **Session prep from the patient side** — patient answers 3 questions before each appointment. Provider sees answers before the session starts. Nobody else does this.

---

## Prototype files

All prototypes are in `/prototypes`. Each is a single self-contained React JSX file.

| File | Description |
|------|-------------|
| `clearway-v2.jsx` | Full prototype — patient companion, provider dashboard, onboarding, landing/pricing |

### How to run a prototype

1. Go to [claude.ai](https://claude.ai)
2. Start a new chat
3. Upload the `.jsx` file
4. Ask Claude: *"Render this React prototype"*

Or drop the file into any React sandbox (CodeSandbox, StackBlitz).

---

## Screens in v2

**Patient flows:**
- Home (streak, check-in CTA, session prep, PHQ progress, exercises)
- Daily Check-In (mood + sleep + note — 3 steps)
- Session Prep (3 questions → sent to provider)
- Exercises (assigned + library, interactive Box Breathing)
- My Progress (PHQ narrative, milestones, mood chart)

**Provider flows:**
- Dashboard (AI prep card, patient panel, stats)
- Onboarding (4-step setup including clinical scope screen)

**Marketing:**
- Landing + Pricing page

Use the **⊞ button** (bottom right) to switch between all flows.

---

## Design language

- **Fonts:** Fraunces (serif display) + DM Sans (UI)
- **Primary color:** Dark forest green `#1a2e1a`
- **Accent:** `#4a7c59` / `#6fa67d`
- **Aesthetic:** Consumer wellness meets clinical precision. Robinhood/Linear as reference, not EHR incumbents.
- **Anti-pattern:** Clinical gray, dense tables, anything that looks like Epic.

---

## Tech decisions (current thinking)

| Need | Decision | Notes |
|------|----------|-------|
| Video | Daily.co | Free tier covers small volumes, HIPAA BAA available |
| SMS | Twilio | Gate at 2/month free, unlimited on Growth |
| Email notifications | Resend / SendGrid | ~$0 at this scale, give away free |
| In-app messaging | WebSocket (own infra) | Near-zero cost, give away free forever |
| Auth | Clerk or Supabase Auth | Self-serve, no sales call |
| Database | Supabase (Postgres) | HIPAA-eligible, fast to prototype |

---

## Competitive references

- **Sessions Health** — freemium mechanics (3-patient free tier → auto-upgrade at 4)
- **Healthie** — tiered pricing, self-serve onboarding
- **Headspace / Calm** — patient UX and engagement patterns
- **Duolingo** — between-session habit loop
- **Robinhood / Linear** — design reference for data visualization and clean UI

---

## Repo structure

```
clearway/
├── README.md
├── prototypes/
│   └── clearway-v2.jsx
├── docs/
│   ├── product-strategy.md
│   ├── pricing.md
│   └── design-principles.md
└── assets/
```
