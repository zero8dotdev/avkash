# Show HN

**Reader:** global developers, skeptical, will clone it and read the code within minutes. Rewards
specificity, honesty about gaps, and an interesting problem. Punishes marketing voice instantly.
**Goal:** P2 (licensing / self-host inquiries) and P3 (self-hosters reporting a real rule).
**Post on:** a weekday, ~08:00–09:00 US Eastern. Founder posts and stays in the thread for 6+ hours.
**Pre-flight:** re-run the self-host quickstart in `docs/technical-readme.md` on a clean machine the day before. Non-negotiable.

---

## Title (pick one; ≤ 80 chars)

1. `Show HN: Avkash – open-source HR backend for shift workers, not 9-to-5 offices`
2. `Show HN: Avkash – an HR API where a 22:00–06:00 shift is one day, not two`
3. `Show HN: Avkash – AGPL leave/attendance API built for Indian factories`

Recommended: **#2**. It names a concrete modelling problem HN will want to argue about.

## Body

Hi HN — I'm [name], building Avkash (https://github.com/zero8dotdev/avkash).

Most HR software is designed around one person: works 9 to 6, Monday to Friday, one office, one holiday
calendar. We kept meeting Indian companies where that person is the minority — plants and warehouses
where the shift floor runs on rules the HR tool treats as exceptions, so someone maintains a spreadsheet
that corrects it every month.

Avkash is the backend we wanted for them. A few of the modelling problems that turned out to be the
interesting part:

- **A night shift is one shift.** 22:00–06:00 punches pair across midnight, lateness is judged against the
  shift's start, and a half-day leave on that shift splits at 02:00. Getting this right touches
  attendance, leave and timezones at once.
- **Workweeks are cycles, not checkboxes.** An assembly line that gets every other Saturday off is a
  2-week pattern from a reference date, and leave day-counting reads the same pattern — so a leave
  spanning an off-Saturday doesn't cost a day.
- **Probation is an overlay.** A probationer has different caps/accrual on the same leave type (often:
  no Earned Leave yet). A daily job confirms people when probation ends and the overlay disappears.
- **Hidden means absent.** Fields are grouped by sensitivity (compensation, identity, medical…). If you
  can't see a group, it's not masked — it's not in the JSON, and you can't sort by it to infer it.
  Authorization is OpenFGA (reporting chain, HRBP, department head); if FGA is unreachable, requests
  fail closed with a 503.

Stack: Bun, Hono, Drizzle, Postgres 16, Better Auth, OpenFGA, BullMQ. It's a pnpm/Turborepo monorepo
with strict layering (domain packages own their tables; orchestration can't touch the DB directly).

Being upfront about what it isn't:

- **API only.** No UI in the open core; the hosted UI is our commercial product (Avkash Cloud). That's
  also how we pay for this.
- **Pre-1.0.** We sync schema with `drizzle-kit push`; versioned migrations aren't in yet.
- **AGPL-3.0**, with commercial exceptions if AGPL doesn't work for you.
- Not built yet: payroll, Indian statutory compliance, April–March leave years, Slack, API keys.

Every claim in the README links to the code and test behind it (docs/launch/claims.md) — partly
discipline, partly because I expect you to check.

I'd love to hear from anyone who has modelled shift work or leave rules before: what did your data
model get wrong first?

---

## Prepared answers (paste-ready, adjust tone live)

**"Why AGPL?"** — The core is meant to be useful self-hosted, and AGPL keeps modified hosted versions
open. If that blocks you, we offer commercial exceptions — email us. We'd rather know.

**"Why no UI? Feels like open-washing."** — Fair challenge. The open core is the full HR rules engine
(leave, attendance, people, authz), not a demo. The UI is what we charge for. If you build your own
front-end on the API, that's a supported use case.

**"How is this different from [existing HRMS]?"** — We don't claim feature parity with anyone. The bet
is the data model: shift-first instead of office-first. If your HR tool already handles a 22:00–06:00
half-day correctly, you don't need us.

**"Can I use this in production?"** — Not with production data yet: migrations aren't versioned. Build on
it, evaluate it, file what breaks. We'll announce when migrations land.

**"Does it do 2nd/4th Saturday?"** — Today it does N-week cycles (e.g. alternate weeks), not "Nth
Saturday of the month". That's a known gap — tell us if it matters to you.

**Never say in the thread:** star counts, "trusted by", customer names we don't have, test-coverage
figures, anything from the ❌ list in claims.md.
