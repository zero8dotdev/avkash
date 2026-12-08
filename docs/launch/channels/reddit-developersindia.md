# r/developersIndia

**Reader:** Indian developers, many of whom have worked at (or built internal tools for) companies with
CL/SL/EL, comp-off and shift floors. They know the pain personally — from the employee side. Skeptical of
"Indian startup launches X" posts; respond to builders sharing real problems.
**Goal:** P3 (developers reporting real rules from their own companies), referrals into P1.
**Rules:** check the sub's current self-promotion/showcase rules and use the designated flair or thread.

---

## Title

`Built an open-source HR backend that actually understands comp-off, CL/SL/EL and night shifts — feedback welcome`

## Body

Every company I've worked with has the same ritual: the HR tool gets attendance or leave wrong for
anyone not on a 9-to-6, Mon–Fri schedule, and someone in HR (or IT) fixes it in Excel at month end.

Night shift 22:00–06:00? The tool marks you absent on one day and overtime on the next. Factory gets
alternate Saturdays off? Your leave across that weekend gets counted wrong. Probationer applied for EL?
Someone has to remember they're not eligible yet.

So we built **Avkash** — an open-source (AGPL) HR backend where those are the normal case:

- Overnight shifts pair across midnight; a half-day on a night shift splits at 02:00
- Workweeks are multi-week patterns (alternate Saturdays), and leave counting uses them
- Probation overlay on leave policy (e.g. no EL until confirmed), auto-confirmed by a daily job
- Comp-off with expiry, EL encashment, carry-forward with caps, quarter-end blackout periods
- Two locations, two holiday calendars (plant vs HQ)
- Phone OTP login, SMS via MSG91, error messages in Hindi (partially translated)
- Salary/identity/medical-type fields hidden by relationship — absent from the API response, not masked

Stack: Bun + Hono + Drizzle + Postgres + OpenFGA, Turborepo monorepo.

What it's **not** (yet): no UI in the open core (API only), no payroll/PF/ESI/PT, leave year is
Jan–Dec (April–March is on the list), pre-1.0.

Repo: https://github.com/zero8dotdev/avkash
There's a walkthrough written for Indian HR folks — explains each practice, then shows it in the API:
`docs/demo-india-hr.md`.

**Ask:** what's the weirdest leave or attendance rule at your company? Sandwich rule, 2nd/4th Saturday,
something worse? I'm collecting real rules to decide what to build next.
