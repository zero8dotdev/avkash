# Avkash Technical README

This document covers the practical details for running and developing the Avkash open core. For the product story and open-core positioning, start with the root [README](../README.md).

---

## Self-Hosting

**Prerequisites:** Docker with Compose, Node >= 20 and pnpm (to sync the schema), and Bun if you run the
API outside Docker.

```bash
git clone https://github.com/zero8dotdev/avkash.git
cd avkash
cp .env.example .env        # optional: defaults work for a local evaluation
docker compose up -d --build
pnpm install
DATABASE_URL=postgres://avkash:avkash@localhost:5432/avkash pnpm db:push
curl localhost:3001/health/ready   # → {"status":"ready"}
```

Compose starts Postgres 16, Redis 7, OpenFGA (with its own logical database on the same Postgres), the API
on `:3001`, and the background worker. The API waits for OpenFGA to be healthy, then creates the OpenFGA
store and loads the authorization model on boot (look for `[authz] store=… model=…` in
`docker compose logs api`).

The worker logs `relation … does not exist` until `db:push` has run; it recovers on its own once the
schema exists.

If ports 5432, 6379, 3001 or 8080 are taken, set `POSTGRES_PORT`, `REDIS_PORT`, `API_PORT` or `FGA_PORT`
in `.env` (and use the matching port in `DATABASE_URL` for `db:push`).

For anything beyond local evaluation: set a real `BETTER_AUTH_SECRET` (32+ random bytes), point
`DATABASE_URL` and `REDIS_URL` at your own infrastructure, and run only the `api` and `worker` services.

### Schema

```bash
pnpm db:push   # drizzle-kit push; no migration files yet
```

There are no versioned migration files yet. `db:push` syncs the schema to the database. Switch to
`drizzle-kit generate` plus `migrate` before you have production data you cannot push over.

### Environment Variables

| Variable             | Required          | Default                  | Notes                                     |
| -------------------- | ----------------- | ------------------------ | ----------------------------------------- |
| `DATABASE_URL`       | yes               | set by compose           | Postgres connection string                |
| `BETTER_AUTH_SECRET` | yes, for real use | `dev-secret-change-me`   | At least 32 random bytes                  |
| `REDIS_URL`          | yes, for worker   | `redis://localhost:6379` | BullMQ broker                             |
| `FGA_API_URL`        | yes               | `http://localhost:8080`  | OpenFGA HTTP endpoint                     |
| `FGA_STORE_ID`       | no                | -                        | Found or created by the API on boot       |
| `CORS_ORIGIN`        | no                | `http://localhost:3000`  | Comma-separated allowed origins           |
| `PORT`               | no                | `3001`                   | API listen port                           |
| `RESEND_API_KEY`     | no                | -                        | Email delivery; console fallback if blank |
| `MSG91_AUTH_KEY`     | no                | -                        | SMS delivery; console fallback if blank   |
| `APP_URL`            | no                | `http://localhost:3000`  | Your front-end's URL (invitation links)   |
| `INTERNAL_API_TOKEN` | no                | `dev-cron-token`         | Guards `/internal` scheduler endpoints    |

---

## Development

```bash
pnpm install
pnpm dev        # starts api and worker via Turbo
pnpm typecheck  # authoritative; trust this over the editor LSP
pnpm lint
pnpm test
```

The API hot-reloads via `bun --watch`. To rebuild the Docker container after a schema change:

```bash
pnpm db:push
docker compose up -d --build --force-recreate api
```

`--force-recreate` is required. `--build` alone rebuilds the image but does not replace the running container.

---

## API

Base URL: `http://localhost:3001`

Auth: send the Better Auth session cookie from `POST /api/auth/sign-in/email` (or Google / phone OTP sign-in). API keys are not implemented yet. Attendance devices authenticate to `POST /attendance/punch` with a per-device secret.

Representative endpoints:

```text
GET    /health/ready
POST   /api/auth/sign-in/email
GET    /leaves
POST   /leaves
PATCH  /leaves/:id
GET    /attendance
POST   /attendance/punch
GET    /employees
GET    /me
GET    /balances
GET    /reports
```

There is no OpenAPI spec yet. The Hono `AppType` export in `apps/api/src/app.ts` is the type-safe contract. Consume it from a TypeScript client with `hc<AppType>()`.
