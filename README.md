# NKVPN Admin Panel Showcase

Public-safe showcase of an admin panel for a VPN SaaS platform. The private version manages users, subscriptions, servers, support tickets, moderators, and internal operations.

## Highlights

- Operational dashboard for users, subscriptions, and infrastructure.
- Role-based admin/moderator flows.
- Support ticket engine used by web UI and Telegram bots.
- Server and subscription management screens.
- MySQL-backed data model in the private implementation.

## Tech Stack

- Next.js, React, TypeScript, Tailwind CSS.
- MySQL, Prisma, JWT/Jose.
- Radix UI, Recharts, server-side actions/APIs.

## Included

- `docs/architecture.md` - high-level admin panel structure.
- `docs/adr/` - architecture decision records.
- `docs/production.md` - security, reliability, observability, and operational safety notes.
- `docs/roadmap.md` - scaling and leadership roadmap.
- `examples/permission-check/permissionCheck.ts` - safe RBAC example.
- `tests/` - unit tests for permission boundaries.
- `.github/workflows/ci.yml` - CI pipeline for typecheck and tests.

## Engineering Quality

```bash
npm install
npm run typecheck
npm test
```

## Not Included

Production credentials, SQL dumps, VPN panel cookies, server inventory, real user data, billing rules, and private deployment config are excluded.
