# Clearway — Product Strategy

## The Problem

Every behavioral health SaaS is built for the org, not the clinician. Mend, Netsmart, Kipu — all sold top-down to administrators. The therapist has no say, the software is unusable, and the patient portal gets ignored.

The patient side is even worse. Clinical portals feel like DMV forms. Patients don't open them. Which means the therapist has no data between sessions, no way to track progress meaningfully, and no tool that helps the therapeutic relationship extend beyond the 50-minute hour.

---

## The Insight

Two things are true simultaneously:

1. **Consumer wellness apps** (Headspace, Calm, Duolingo) have cracked patient engagement. Beautiful UX, habit loops, streaks, progress celebration. Patients open them daily.

2. **Clinical measurement tools** (PHQ-9, GAD-7, MBC platforms) have strong evidence bases but terrible UX. They're spreadsheets dressed up as software.

Nobody has combined them. Clearway is the connective tissue — a product where the provider and patient are in the same experience, consumer-grade design makes both want to use it, and data flows seamlessly between them.

---

## ICP (Ideal Customer Profile)

**Primary:** Licensed outpatient therapist (LCSW, LPC, PhD), solo or small group practice (2–10 providers), private pay or simple insurance, doing weekly talk therapy.

**Psychographic:** Left a hospital system or CMHC because the EHR was unbearable. Now running their own practice. Makes their own software decisions. Sees 15–30 patients/week. Drowning in notes and scheduling. Wants outcomes data to justify their clinical approach. Has never had a tool that felt designed for them.

**Clinical scope:** Mild to moderate depression and anxiety. PHQ-9 5–15. GAD-7 5–12. Patients who are functioning but struggling. Weekly 50-minute sessions, CBT or DBT-informed, goal-directed, time-limited.

---

## What Clearway Is NOT For

Being explicit about this is a strategic asset — it sharpens the ICP and avoids overbuilding.

| Use Case | Why Out of Scope |
|----------|-----------------|
| Acute crisis / inpatient | Different liability posture, crisis protocols, coordination requirements |
| Substance use disorder / residential | ASAM criteria, MAT tracking, group notes, bed management — different product |
| Hospital-employed BH | Locked into Epic/Cerner, can't get in without EHR partnership |
| School-based mental health | FERPA not HIPAA, different billing, different workflow |
| Psychiatric prescribers | E-prescribing, lab integrations, prior auth — out of scope |
| Court-ordered / mandated treatment | Legal documentation, compliance reporting — different product |

**The clinical boundary:** PHQ-9 question 9 (suicidal ideation scoring 2–3) triggers a warm handoff prompt to the provider and crisis resources to the patient. This keeps Clearway in the "wellness tool" lane and out of "clinical decision support" territory.

---

## Growth Strategy

**Motion:** Product-led, bottom-up through the therapist.

Solo therapist signs up free on a Tuesday → has a patient complete a PHQ-9 by Thursday → shows their clinical director the outcome chart by Friday → practice wants everyone on it.

The paid conversion event isn't "we need more features." It's "I showed my supervisor and now we want the whole practice on it."

**Upgrade triggers (show value, don't gate abruptly):**
- Provider writes a session note manually → "Want AI to draft this? Upgrade to Growth."
- Practice hits patient #8 → "2 patients from your limit. Here's what Growth unlocks."
- Supervisor wants team outcomes → grayed-out Team Dashboard tile with real screenshot behind blur.

---

## Freemium Architecture

### What's free forever
- In-app messaging (WebSocket, near-zero cost)
- Email notifications (Resend, ~$0 at scale)
- Scheduling + telehealth (Daily.co free tier covers small volumes)
- PHQ-9 + GAD-7 auto-scored (2 forms, the clinical wedge)
- AI session prep cards (ambient intelligence, not a chatbot)
- Daily mood check-in, between-session exercises, progress narrative
- Up to 10 active patients

### What Growth unlocks ($49/month)
- Unlimited patients
- AI-drafted clinical notes (the killer feature — every therapist says notes kill them)
- Unlimited SMS reminders (Twilio, gated at 2/month on free)
- Custom forms
- Full compliance / outcomes reporting

### What Team unlocks ($149/month + $45/seat)
- Multi-provider panel view
- Supervisor dashboards
- Billing + insurance claims
- API access
- White-label option

---

## Differentiation vs Competitors

| Competitor | Their wedge | Their gap |
|-----------|-------------|-----------|
| Sessions Health | Freemium mechanics, simple UX | No patient-side experience, no AI |
| Healthie | All-in-one, self-serve | Not BH-specific, no MBC, generic UX |
| TherapyNotes | EHR depth, billing | Terrible patient portal, no engagement layer |
| BetterHelp / Talkspace | Patient acquisition | Collapsed provider/patient into marketplace, no practice ownership |
| Headspace / Calm | Patient engagement | Zero provider layer, no clinical data |

**The gap nobody owns:** A platform where the patient experience is as considered as the provider experience, with clinical data flowing between them.

---

## Positioning

**One-liner:** "The therapy platform patients actually open between sessions."

**For providers:** Finally, a tool designed for the therapist — not the hospital administrator.

**For patients:** Your mental health journey, not a medical portal. Progress that feels real, exercises that actually help, a connection to your therapist between sessions.

---

## Expansion Path

1. **Now:** Own solo therapist + small group private practice
2. **Next:** Mid-size group practices growing into Team tier
3. **Later:** EAP programs and digital-first therapy startups needing white-label infrastructure (API/Enterprise tier)
4. **Long-term:** Payer integrations, value-based care reporting, HEDIS compliance
