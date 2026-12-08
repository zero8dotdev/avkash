# Avkash

**The HR backend for companies that don't run Monday to Friday.**

Open-source (AGPL-3.0) API for leave, attendance, and people data — built for night shifts,
alternate-week Saturdays, probation, and plants that run on different rules from head office.

> **v2.0.0 — June 2026.** Complete rewrite: Bun + Hono + Drizzle + OpenFGA. API-only; the hosted UI is
> [Avkash Cloud](#open-core-vs-cloud). v1 (Next.js) is preserved on the [`v1`](../../tree/v1) tag.

---

## The problem

Most HR software assumes everyone works 9 to 6, Monday to Friday, in one office, on one holiday calendar.
Everyone else is an exception handled in a spreadsheet.

In a company with a plant, a warehouse, or a shift floor, the exceptions are the workforce. Avkash models
them as first-class rules instead.

## Three rules Avkash gets right

**1. The night shift that ends tomorrow.**
A 22:00–06:00 shift is one shift, not two broken days. Punches pair across midnight, late and early are
judged against that shift, and a half-day leave on it splits at 02:00 — not at noon.

**2. The Saturday that's off every other week.**
Workweeks are repeating multi-week patterns, not a Mon–Fri checkbox. Leave day-counting uses the same
pattern, so a leave across an off-Saturday doesn't cost a day and one across a working Saturday does.

**3. The probationer who can't touch EL — until they can.**
Probation is an overlay on leave policy, with its own caps and accrual. When the probation end date passes,
a daily job confirms the person and the overlay lifts.

And for whoever answers to the auditor: **employee fields are grouped by sensitivity** (basic, contact,
employment, compensation, identity, medical). If you can't see a group, it isn't masked — it isn't in the
response. Sensitive reads are logged. If the authorization service is down, requests are refused, never
allowed.

Every claim on this page is mapped to the code and tests behind it in
[docs/launch/claims.md](docs/launch/claims.md).

---

## What's in the open core

- **People** — employees, profiles, teams, departments, business units, org levels, location and
  department transfers
- **Leave** — requests, approvals, balances, monthly/quarterly accrual with proration, carry-forward,
  comp-off with expiry, encashment, delegation, escalation, blackout periods, half-day leave tied to the
  shift
- **Attendance** — punches from web or devices, shifts (including overnight), multi-week workweek
  patterns, shift supervisors, punch confirmation, regularisation, overtime thresholds per location,
  muster roll
- **Holidays** — India (and other country) calendar suggestions, org-wide or per-location holidays
- **Policies** — versioned HR policy documents with tracked acknowledgements
- **Access control** — relationship-based permissions with OpenFGA (reporting chain, HRBP, department
  head) plus field-group visibility
- **Notifications** — email (Resend) and SMS (MSG91), with console fallback and retrying outbox
- **Sign-in** — email + password, Google Workspace, phone-number OTP
- **API hygiene** — ETag / If-Match on updates, idempotency keys on creates, error messages in English and
  Hindi (partial)
- **Multi-tenancy** — every query is scoped to the caller's organisation

## What's not built (yet)

We'd rather you read this here than find it in an issue.

- **No UI** in the open core. The hosted UI is Avkash Cloud.
- **Pre-1.0.** Schema sync is `db:push`; versioned migrations aren't in yet. Build and evaluate on it today;
  wait for migrations before trusting a self-hosted instance with production data.
- **Leave years run January–December.** April–March leave years aren't supported yet.
- **No Slack integration, no API keys, no sandwich-rule toggle, no geofenced punches** yet.
- **No payroll or statutory compliance** (PF / ESI / PT / TDS) — planned as Avkash Cloud modules.

---

## Open core vs Cloud

| Area                                | Open core                  | Avkash Cloud       |
| ----------------------------------- | -------------------------- | ------------------ |
| Hosting                             | Self-hosted API and worker | Managed            |
| UI                                  | Not included               | Hosted UI          |
| People, leave, attendance, policy   | Included                   | Included           |
| OpenFGA authorization               | Included                   | Included           |
| Payroll                             | Not included               | Commercial module  |
| Statutory compliance                | Not included               | Commercial module  |
| Performance, recruitment, analytics | Not included               | Commercial modules |
| License                             | AGPL-3.0                   | Commercial         |

Commercial license exceptions are available for organisations that can't use AGPL.

## Who it's for

- **Engineers and IT leads** at Indian companies with a plant, warehouse, or shift-run site, who maintain
  the spreadsheet that corrects what their HR tool gets wrong
- **HR-tech builders** who need a backend that already knows CL/SL/EL, comp-off and night shifts
- **Teams that need HR data on their own infrastructure**

Want the UI, managed hosting, and payroll instead? That's Avkash Cloud.

---

## Documentation

- [Technical README](docs/technical-readme.md) — self-hosting, environment variables, development
  commands, API entry points
- [Architecture README](docs/architecture-readme.md) — stack, package layout, open-core boundary, current
  status
- [Avkash for Indian HR](docs/demo-india-hr.md) — CL/SL/EL, two holiday calendars, alternate Saturdays,
  comp-off, blackouts, DPDP — explained, then shown
- [Enterprise authorization demo](docs/demo-enterprise-authz.md) — OpenFGA and field-access walkthrough
- [Pluggable data flow](docs/pluggable-data-flow.md) — how core facts and module capabilities move both
  ways
- [LMS module guide](docs/lms-module-guide.md) — worked example for a mandatory-training module

---

## License

- Open core: AGPL-3.0. See [LICENSE](LICENSE).
- Copyright: Zero8 Dot Dev Pvt Ltd.
- Contributions may require signing the [Contributor License Agreement](CLA.md).
- Commercial license exceptions are available through Zero8 Dot Dev Pvt Ltd.

## Contributing

- Open an issue before a non-trivial pull request.
- Keep changes scoped and aligned with the open-core boundary.
- By contributing, you agree that your contribution is licensed under the project license.
- A signed [CLA](CLA.md) may be required before merge.
