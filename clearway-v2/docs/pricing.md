# Clearway — Pricing

## Philosophy

**Gate on patient count, not features.** A solo therapist with 8 patients should get the full consumer experience. Gating features feels punitive to someone running their own practice. Gating on scale feels natural — you're growing, so you upgrade.

**Show value before the wall.** The best PLG companies don't wait for users to hit limits. They show users what they're missing before they hit the gate. Grayed-out features with real screenshots. Upgrade prompts tied to specific moments of value, not generic "you've reached your limit" banners.

**The upgrade should feel like growth, not punishment.**

---

## Tier Structure

### Free — $0 forever

**Gate:** Up to 25 active patients

**Included:**
- Scheduling + HIPAA-compliant telehealth (Daily.co)
- PHQ-9 + GAD-7 auto-scored and charted
- Secure in-app messaging (unlimited)
- Email notifications (unlimited)
- SMS reminders (30 per patient per month)
- AI session prep cards
- Patient between-session companion (mood check-in, exercises, progress)
- Session prep flow (patient answers 3 questions before each session)
- Basic outcomes dashboard (individual patient view)
- Onboarding in under 3 minutes, no credit card

**Why this is enough to be useful:**
A solo therapist starting out can run their entire practice on the free tier. They get clinical measurement, a patient engagement layer, and basic scheduling. The free tier creates real habit — patients open it, providers rely on it — which makes the upgrade decision easy when the practice grows.

---

### Growth — $49/month (or $39/month billed annually)

**Unlocks when:** Practice grows past 25 patients OR provider wants AI documentation

**Included (everything in Free, plus):**
- Unlimited active patients
- AI-drafted clinical notes (pulled from PHQ score + session prep answers)
- Unlimited SMS reminders with custom timing (72h + 24h + 1h before session)
- Two-way SMS (patient can reply to reschedule)
- Automated PHQ-9/GAD-7 delivery via SMS before sessions
- Full outcomes dashboard (panel-level trends, not just individual)
- Custom intake forms
- Compliance reporting (HEDIS FUH/FUM, basic payer-ready exports)
- Priority support

**Primary upgrade trigger:** SMS reminders.

A therapist billing $150/session who reduces no-shows by 1/month covers the Growth plan 3x over. The pitch: *"Most practices see 15–20% no-show reduction within 60 days of enabling unlimited reminders."*

**Secondary upgrade trigger:** AI notes.

Session notes are the #1 time drain for solo therapists. An AI draft that pulls from the patient's PHQ score and their pre-session answers is worth $49/month before the provider even finishes reading it.

---

### Team — $149/month + $45/seat

**Unlocks when:** Provider #2 joins the practice

**Included (everything in Growth, plus):**
- Multi-provider scheduling and shared patient records
- Supervisor dashboard (PHQ-9 population view across the whole panel)
- Role-based permissions (clinician, supervisor, biller, admin)
- Clinical quality reporting (caseload outcomes, session completion rates)
- Billing + insurance claims (ClaimMD integration)
- API access
- White-label option (custom domain, logo)
- Dedicated onboarding support

**The conversion moment:** Provider #1 shows the supervisor their outcome charts. Supervisor wants the whole practice on it. That's the Team sale — it's almost always inbound from a solo user who grew.

---

### Enterprise — Custom

For clinics, digital health startups, EAP programs.

- Everything in Team
- HIPAA BAA + Business Associate Agreement
- SOC 2 compliance documentation
- Custom integrations
- SLA + dedicated support
- Volume pricing

---

## Communication / Notification Cost Structure

| Channel | Cost | Free tier | Growth tier |
|---------|------|-----------|-------------|
| In-app messaging | ~$0 (own infra) | Unlimited | Unlimited |
| Email notifications | ~$0.001/email | Unlimited | Unlimited |
| SMS reminders | ~$0.008/SMS (Twilio) | 30/patient/month | Unlimited |
| Video (Daily.co) | $0 under 10k min/month | Covered | Covered |

**SMS is the gate because it's the only channel with meaningful unit cost at scale.** At 10,000 free users × 25 patients × 30 SMS/month = 3,000,000 SMS = ~$24,000/month in pure cost at scale. The 30/month cap is generous enough to be genuinely useful while keeping unit economics manageable.

---

## Competitive Pricing Context

| Competitor | Free tier | Paid entry |
|-----------|-----------|------------|
| Sessions Health | 3 patients | $39/month |
| Healthie | 14-day trial | $19.99/month (10 clients) |
| TherapyNotes | 30-day trial | $49/month |
| **Clearway** | **25 patients, forever** | **$49/month** |

Clearway's free tier is the most generous in the market by a significant margin. This is intentional — it accelerates bottom-up adoption and creates switching cost before the provider ever pays a dollar.
