# LinkedIn — HR leaders and plant HR officers

**Reader:** HR heads, HRBPs, plant HR officers at Indian manufacturing, logistics, pharma and SEZ
companies (200–2,000 people). They don't care about Bun or OpenFGA. They care about: month-end
reconciliation pain, audits, DPDP, and whether this will embarrass them in front of the plant head.
**Goal:** P1 (Cloud design-partner calls).
**Voice:** peer to peer. One concrete scene, one problem, one ask. No hashtag soup; 3 at most.
**Never mention:** the tech stack, GitHub stars, "open-source" as the headline (it's a trust detail for
this reader, not the hook).

---

## Post 1 — the launch post (founder's account)

Every plant HR officer I've met has a spreadsheet they don't talk about.

It's the one that fixes what the HR system got wrong this month:

→ The night-shift operator marked absent on Tuesday and on overtime on Wednesday — for one 22:00–06:00
shift.
→ The assembly line that gets alternate Saturdays off, whose leave balances are wrong every time a
leave spans a weekend.
→ The probationer whose EL request someone had to manually reject.
→ The comp-off that expired because nobody was tracking it.

None of that is an edge case in a factory. It's the workforce.

We built Avkash for companies that don't run Monday to Friday. Night shifts are one shift. Workweeks
follow your actual Saturday pattern. Probation rules apply themselves and lift on confirmation. And
salary or identity details are simply not sent to people who shouldn't see them — not hidden on screen,
not sent.

What it doesn't do yet: payroll and statutory compliance. We're upfront about that.

We're looking for 10 HR teams with at least one plant or shift-run site to work with us as design
partners on Avkash Cloud. You bring the rules your current system gets wrong; we make them work.

If that's your spreadsheet, comment "spreadsheet" or message me.

---

## Post 2 — DPDP angle (week 2)

"Who in HR can see Aadhaar numbers?"

Under the DPDP Act, "everyone in HR" is no longer a comfortable answer. The real question an auditor asks
is: who saw it, and why were they allowed to?

Two things we built into Avkash because of that question:

1. Employee data is grouped by sensitivity: contact, compensation, identity, medical. Access follows your
   org chart: reporting manager, HRBP, department head. If someone isn't allowed to see a group, the
   system doesn't hide it on their screen. It never sends it to them at all.
2. Sensitive reads are logged.

Most HR tools treat permissions as screens you can or can't open. We treat them as data you do or don't
receive.

If you're preparing for DPDP and want to talk through how your HR data access works today, my DMs are
open.

(Honesty note for the poster: claim the _mechanism_. Don't say "protects Aadhaar/PAN" — those columns
aren't in the employee schema yet. See claims.md.)

---

## DM template (after someone comments)

Hi [name], thanks for the comment. Quick question so I don't waste your time: which rule does your
current HR system get wrong most often? Is it night shifts, alternate Saturdays, comp-off, or something
else? If it's one of those, I'd like to show you how Avkash handles it in a 20-minute call. If it's
something we don't handle yet, I'd still like to hear it.

(Always ask on the call: "Where did you hear about us?" That answer goes on the scoreboard.)
