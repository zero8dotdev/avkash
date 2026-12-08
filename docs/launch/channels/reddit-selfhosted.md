# r/selfhosted

**Reader:** people who run their own stack at home or for a small company. They care about: what
containers, what it needs, can it run on a small box, is the license honest, is there a UI. They hate
"open core" bait-and-switch.
**Goal:** P2 (self-host inquiries), S3/S4.
**Rules:** follow the subreddit's self-promotion rules (check the current sidebar); post as the author,
say so in line one, answer every comment.
**Pre-flight:** claims.md launch blocker #1 fixed. This audience runs `docker compose up` before reading.

---

## Title

`I built Avkash, a self-hosted HR backend (leave, attendance, shifts) – AGPL, API-only, Docker Compose`

## Body

I'm the author. Avkash is an HR backend you run yourself: leave, attendance, shifts and people data,
with relationship-based permissions.

**Up front, because this sub deserves it: there is no UI in the open-source version.** It's an API. The
hosted UI is our paid product. If you want a click-around HR app for your homelab, this isn't it (yet).
If you want HR data on your own box and are happy to hit an API or build a small front-end, read on.

**What runs:**

- Postgres 16
- Redis 7 (job queue)
- OpenFGA (authorization; uses a separate database on the same Postgres)
- API (Bun + Hono)
- Worker (BullMQ — accruals, probation confirmation, escalations, holiday refresh)

Only `DATABASE_URL` is strictly required; email (Resend) and SMS (MSG91) fall back to logging to the
console if you don't configure them.

**What it's good at:** companies where people don't all work Monday to Friday — overnight shifts,
every-other-Saturday patterns, probation rules, comp-off, blackout periods, different overtime thresholds
per site.

**Honest gaps:**

- Pre-1.0: schema is synced with `drizzle-kit push`, no versioned migrations yet. Don't put real
  employee data in it until those land.
- No Slack integration, no API keys yet.
- AGPL-3.0 (commercial exceptions available).

Repo: https://github.com/zero8dotdev/avkash

Happy to answer anything about the stack or the self-host setup. Particularly interested in what you'd
need before trusting it with real data, beyond migrations.
