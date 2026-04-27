# NKVPN Admin Panel

Public engineering case study for the internal admin panel of a VPN SaaS platform. The production system is used to operate users, subscriptions, servers, support tickets, moderators, and infrastructure workflows.

This repository focuses on the engineering approach behind the admin surface: role-based access, auditability, operational safety, and a clean separation between UI screens and domain actions.

## Problem

Admin panels are high-risk systems. A small mistake can affect subscriptions, users, billing state, support workflows, or infrastructure access. The challenge is to move fast operationally while keeping privileged actions controlled and observable.

The admin product needs to answer questions like:

- who can perform a sensitive action;
- what changed and who changed it;
- how support and infrastructure teams share context;
- how to expose operational power without leaking credentials to the browser.

## Solution

The admin panel is structured around server-side domain actions and explicit permission checks:

- UI components render operational workflows.
- Server actions/API routes enforce permissions.
- Domain services own mutations and side effects.
- Audit logs record privileged actions.
- Support tooling integrates with Telegram bots through a shared ticket engine.

## Key Features

- Operational dashboard for users, subscriptions, and infrastructure.
- RBAC model for owner/admin/support/viewer roles.
- Support ticket management shared with Telegram bots.
- Server and subscription management screens.
- Safe handling of infrastructure credentials.
- Unit-tested permission boundaries.

## Architecture

```mermaid
flowchart LR
  Admin[Admin UI] --> Actions[Server Actions / API Routes]
  Actions --> Permissions[Permission Service]
  Actions --> Domain[Domain Services]
  Domain --> DB[(MySQL / Prisma)]
  Domain --> Support[Support Ticket Engine]
  Support --> Bots[Telegram Bots]
```

The browser is not treated as a security boundary. Frontend checks are useful for UX, but every privileged action must be enforced server-side.

## Tech Stack

- Next.js, React, TypeScript.
- Tailwind CSS, Radix UI, Recharts.
- MySQL, Prisma, JWT/Jose.
- Vitest and GitHub Actions for tests/CI.

## Engineering Highlights

- `docs/adr/0001-server-side-permission-checks.md` explains the permission model.
- `examples/permission-check/permissionCheck.ts` shows a public-safe RBAC sample.
- `tests/permissionCheck.test.ts` verifies role boundaries.
- `docs/production.md` covers auditability, destructive actions, observability, and operational safety.
- `docs/roadmap.md` outlines analytics read models, health aggregation, and module scaling.

## Production Considerations

For an admin product, production readiness is mostly about preventing accidental damage:

- server-side authorization for all privileged actions;
- audit logs for role, server, subscription, and support changes;
- confirmation flows for destructive actions;
- feature flags for risky operational tools;
- no infrastructure secrets exposed to frontend code.

## Public vs Private

Included in this repository:

- architecture notes;
- RBAC example;
- tests and CI;
- ADR and production docs;
- roadmap and scaling notes.

Excluded from this repository:

- production credentials;
- VPN panel cookies;
- real server inventory;
- SQL dumps;
- user data;
- billing rules;
- deployment config.

## Local Development

```bash
npm install
npm run typecheck
npm test
```
