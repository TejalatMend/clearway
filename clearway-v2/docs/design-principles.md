# Clearway — Design Principles

## The Core Principle

**The patient side should feel like a wellness companion. The provider side should feel like a precision clinical tool. Data flows seamlessly between them.**

This is a genuinely new category. It's not an EHR. It's not a wellness app. It's the relationship layer between a therapist and their patient — designed with consumer-grade intention.

---

## What We're Reacting Against

Every clinical software product defaults to:
- Dense tables, small fonts, information overload
- Gray, blue, or white color schemes with no visual identity
- Feature-first design (here are all the things you can do)
- Patient portals that feel like DMV forms
- Data that lives in spreadsheets nobody opens

This is the anti-pattern. It's what the hospital-employed therapist was escaping when they started their own practice.

---

## Design References

| Reference | What We Borrow |
|-----------|---------------|
| **Headspace** | Patient-side tone, breathing exercises, gentle progress tracking |
| **Calm** | Warmth, organic palette, non-clinical language |
| **Duolingo** | Streak mechanics, between-session habit loop, celebratory moments |
| **Robinhood** | Portfolio-style data visualization — clean, meaningful, something you want to open |
| **Linear** | Provider-side density done right — information-rich without feeling cluttered |
| **Airbnb** | Onboarding simplicity, trust-building, emotional warmth in a functional product |

---

## Typography

**Display / headings:** Fraunces (serif)
- Used for: Page titles, large numbers, hero moments, patient-facing emotional content
- Why: Warm, editorial, feels human not clinical. Unexpected in a health product.

**UI / body:** DM Sans
- Used for: Labels, body copy, buttons, data
- Why: Clean, readable, modern without being cold

**Never use:** Inter, Roboto, Arial, system fonts. These are the default choice and signal no design intention.

---

## Color

**Primary palette:**
- Dark forest green: `#1a2e1a` — primary backgrounds, sidebar, dark cards
- Mid green: `#4a7c59` — CTAs, active states, positive indicators
- Light green: `#6fa67d` — accents, secondary actions
- Pale green: `#a5d6a7` — success states, "done" indicators
- Background: `#f0f4f0` — off-white with green undertone, never pure white

**Clinical severity palette (PHQ/GAD scores):**
- Severe: `#e57373` (muted red)
- Moderate: `#ffb74d` (amber)
- Mild: `#81c784` (soft green)
- Minimal: `#64b5f6` (soft blue)

**Principle:** The product should feel like a forest, not a hospital. Green signals growth, health, nature — not clinical sterility.

---

## Spatial Principles

**Generous whitespace.** Clinical software packs everything in. We don't. Cards breathe. Content has room.

**Rounded corners everywhere.** 12–24px border radius on all cards. Nothing sharp. Softness signals safety, which matters in a mental health context.

**Layered depth.** White cards on `#f0f4f0` background. Dark cards (`#1a2e1a`) for hero moments (AI prep card, progress narrative, streak). Creates visual hierarchy without complexity.

**Max width on mobile-first content.** Patient flows max at 480px. Provider dashboard is full-width. The patient experience is a phone experience. The provider experience is a desktop experience.

---

## Tone of Voice

**Patient-facing:**
- Warm, human, never clinical
- First person, direct: "How are you feeling?" not "Please complete your daily mood assessment"
- Celebrates progress without being saccharine: "You've been in the minimal range for 3 weeks. That's real, measurable progress. 🌿"
- Honest about what data is shared: "This is just for you and Dr. Rivera."
- Never anxious or pressuring: no countdown timers, no streak-shame

**Provider-facing:**
- Precise and efficient — they're busy, respect their time
- Clinical language is fine (PHQ-9, GAD-7, MBC) — they know these terms
- AI surfaces insights, doesn't instruct: "Consider discussing maintenance phase today" not "You must discuss..."
- Upgrade prompts are value-forward: show what's possible, don't guilt

---

## Patient UX Patterns (from Headspace/Calm)

**Streaks:** Weekly check-in streak displayed on home screen. Reinforces consistency, which is the whole clinical point. Not punishing when broken — just honest.

**Progress narrative:** Plain language summary of the patient's arc. "Over the last 13 weeks, your PHQ-9 has moved from severe to minimal." Not just a number — a story.

**Milestone moments:** When a patient crosses a PHQ-9 threshold (severe → moderate → mild → minimal), the app acknowledges it quietly. Not confetti — something meaningful.

**Between-session exercises:** Short, assigned by provider, marked complete. Library of breathing, CBT, mindfulness, gratitude. Feels like Headspace content, feeds clinical data to provider.

**Session prep flow:** 3 questions before each appointment. What went well, what was hard, what do you want to focus on. Replaces the awkward first 5 minutes of every session. Provider sees answers in their AI prep card.

---

## Provider UX Patterns (from Linear/Robinhood)

**AI session prep card:** The hero element of the provider dashboard. Loads automatically before each session. PHQ trend, GAD score, patient's prep answers, suggested talking points. Feels like having a great clinical assistant.

**Patient panel:** Clean table with severity color coding. Click any patient to drill in. No modals — inline expansion or dedicated view.

**PHQ/GAD charts:** Bar charts with severity color coding. Should feel like a portfolio chart — something you want to open, not avoid.

**Upgrade prompts:** Never disruptive. Grayed-out features with real content visible behind the lock. "AI Note Draft — Growth feature" with a visible partial draft. Show what's there, don't hide it.

---

## What We Never Do

- **Never use clinical gray** (`#666`, `#999` as primary UI) — it signals hospital, not wellness
- **Never pack information** — if a screen feels dense, cut something
- **Never use anxiety-inducing mechanics** — no countdown timers, no streak-shame, no aggressive upgrade CTAs
- **Never show raw data without context** — a PHQ-9 of 14 means nothing; "Moderate — improved from 18" means something
- **Never make the patient feel like a medical record** — they're a person in therapy, not a chart number
