# Avkash positioning — v2 open-core launch

One positioning. Every channel draft in `channels/` is a translation of this page, not a new idea.
Every factual sentence here has a row in [claims.md](claims.md); if it isn't in the ledger, it doesn't
go in copy.

## The line

> **The HR backend for companies that don't run Monday to Friday.**

Sub-line (developers): _Open-source (AGPL) API for leave, attendance and people data — built for night
shifts, alternate-week Saturdays, probation, and plants that run on different rules from head office._

Sub-line (HR leaders): _Your factory and your head office don't follow the same calendar. Your HR system
shouldn't pretend they do._

## The villain

**The Monday-to-Friday assumption.** Most HR software is designed around a person who works 9 to 6,
Monday to Friday, in one office, on one holiday calendar. Everything else is an "exception" handled in a
spreadsheet, a macro, or a WhatsApp message to HR.

In an Indian plant or logistics company, the exceptions _are_ the workforce:

- The night shift that clocks in at 22:00 and out at 06:00 — on a different date.
- The assembly line that gets every other Saturday off.
- The probationer who earns no EL until confirmation, then quietly should.
- The factory in Coimbatore with a different overtime threshold from the office in Bengaluru.
- The operator who worked a Sunday and is owed a comp-off before it expires.
- The quarter-end week when nobody in finance gets leave approved.

The villain is not "closed SaaS" (that's a feature-comparison argument nobody acts on). The villain is the
data model that treats half your workforce as an edge case.

## The hero

**Who adopts:** the engineer, IT lead, or HR-ops person at a 200–2,000-person Indian company with at least
one plant, warehouse, or shift-run site — the one who currently maintains the spreadsheet that corrects
what the HR tool gets wrong.

**Who pays (Cloud):** the HR head / plant HR officer at the same company. They want the spreadsheet gone
and an answer for the auditor.

**Who is _not_ the target at launch:** 20-person Mon–Fri startups (any HR tool works for them), and US/EU
companies (our India depth is the point; don't dilute it).

## Three rules we get right — and can prove

These lead every channel. Each is backed by a test you can read (see claims.md).

1. **The night shift that ends tomorrow.** A 22:00–06:00 shift is one shift, not two broken days.
   Attendance pairs the punches across midnight, marks late/early against that shift, and a half-day
   leave on a night shift splits at 02:00 — not at noon.
2. **The Saturday that's off every other week.** Workweeks are repeating multi-week patterns, not a
   Mon–Fri checkbox, and leave day-counting uses the same pattern. A leave across an off-Saturday doesn't
   cost a day; one across a working Saturday does.
3. **The probationer who can't touch EL — until they can.** Probation is an overlay on the leave policy
   (separate caps, accrual, encashability). When the probation end date passes, a daily job confirms the
   person and the overlay lifts on its own.

The fourth pillar, for the buyer:

4. **Data the wrong person never receives.** Employee fields are grouped by sensitivity (basic, contact,
   employment, compensation, identity, medical). If you're not allowed to see a group, it isn't masked —
   it isn't in the response at all. Sensitive reads are logged. If the authorization service is down,
   requests are refused, never waved through.

## Proof points we can use (supporting, not leading)

Comp-off with expiry · encashment · carry-forward with caps · monthly/quarterly accrual with mid-year
proration · blackout periods by leave type or location · approval delegation with time windows ·
escalation after N days · attendance regularisation · shift supervisors per site · overtime thresholds per
location · location labour regime (Standard / SEZ / Shops & Establishments) · muster roll · phone-OTP
login · Hindi error messages · India holiday calendar · ETag/If-Match concurrency · idempotent creates ·
relationship-based access via OpenFGA (reporting chain, HRBP, department head).

## What we are honest about — in every channel

- **API only.** The open core has no UI. The hosted UI is Avkash Cloud.
- **Pre-1.0.** Schema sync is `db:push`; versioned migrations aren't in yet. Build and evaluate on it
  today; don't put production payroll-adjacent data in a self-hosted instance until migrations land.
- **AGPL-3.0.** Commercial license exceptions exist for companies that can't use AGPL.
- **Not built:** payroll, PF/ESI/PT/TDS, Slack integration, API keys. We say so before anyone asks.

## Voice

- Talk like the plant HR officer and the engineer who sits next to them, not like a vendor.
- Lead with the rule, then the mechanism, then the proof. Never lead with the stack.
- Use Indian HR vocabulary without explaining it to Indians (CL/SL/EL, comp-off, RM, muster roll) —
  explain it only in channels with a global audience (Show HN).
- Numbers and specifics over adjectives. "22:00–06:00" beats "flexible shift support".
- Admit the gaps in the same breath as the strengths. It's the strongest trust signal we have.
- Banned words are enforced by `bun scripts/lint-copy.ts`; see the list there.

## Claims we cut (and why it hurt)

See the bottom of [claims.md](claims.md). Short version: the old README promised Slack, the architecture
doc promised API keys, and the obvious India headline ("April–March leave year") isn't true yet — leave
years reset on 1 January.
