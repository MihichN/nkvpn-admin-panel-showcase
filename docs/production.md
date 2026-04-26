# Production Concerns

## Security

- Enforce permissions on the server for every privileged action.
- Audit role changes, server changes, subscription edits, and support actions.
- Keep VPN panel credentials and cookies outside the browser and outside Git.
- Use short-lived sessions and rotate administrative secrets.

## Reliability

- Separate read-only dashboard queries from mutating operations.
- Keep administrative repair actions idempotent where possible.
- Use transactional updates for role and subscription changes.

## Observability

- Track failed admin actions, permission denials, server sync failures, and support ticket SLA.
- Log audit events with actor, action, target, and correlation ID.

## Operational Safety

- Add confirmation steps for destructive actions.
- Prefer feature flags for risky admin tools.
- Maintain a rollback path for server and subscription changes.
