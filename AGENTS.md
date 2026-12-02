# VOLOUR — working notes

Social app built with Next.js (App Router) + TypeScript + Tailwind CSS v4 + Prisma/Postgres.

## Run

```sh
docker compose -f docker-compose.base44.yml up -d --build
```

- `web` runs `next dev` from the bind-mounted source on host port 3000.
- `db` is Postgres 16; data lives in the `db_data` volume.
- Dependencies install into the `web_node_modules` volume on container start, then
  `prisma generate` + `prisma migrate deploy` run before the dev server.

## Database

- Schema: `prisma/schema.prisma`.
- After changing the schema, create a migration inside the container:
  ```sh
  docker compose -f docker-compose.base44.yml exec -T web npx prisma migrate dev --name <name>
  ```
  Commit the generated `prisma/migrations` folder — it is applied on every boot.

## Auth

- Email + password. Passwords hashed with bcrypt; sessions are signed JWTs in an
  httpOnly `oolay_session` cookie (30 days).
- `AUTH_SECRET` signs the session cookie. A dev placeholder lives in
  `.env.base44-defaults`; the platform-managed secret in `/run/base44/app.env`
  overrides it.
- `src/lib/auth.ts` — session helpers and `getCurrentUser()` used by server
  components; pages redirect to `/signin` when signed out.

## Preview

- `next.config.ts` adds `3000-${BASE44_PUBLIC_HOST_SUFFIX}` to
  `allowedDevOrigins` only when `BASE44_PREVIEW_MODE === "1"`, so dev assets and
  HMR work through the preview proxy. Without the flag the config is unchanged.

## System console

- `/dashboard`, `/services`, `/settings`, `/logs`, `/health-status`,
  `/container-manager`, `/environment-variables`, `/network-overview` are
  signed-in-only ops pages sharing `SystemShell`.
- `src/lib/system.ts` collects the live snapshot (uptime, memory, CPU load,
  DB latency/connections/size, env key presence). `/api/system/snapshot` and
  `/api/system/logs` serve it to the polling views.
- `SystemEvent` (table `system_events`) is the in-app event log; auth routes
  write to it through `logEvent()`. It is not a substitute for `docker logs`.
- Container lifecycle actions and env-var editing are intentionally disabled:
  no Docker socket in the app container, and secret values must never be
  read or written by the app.

## Checks

```sh
docker compose -f docker-compose.base44.yml exec -T web npm run typecheck
```
