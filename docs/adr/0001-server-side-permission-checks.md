# ADR 0001: Server-Side Permission Checks

## Status

Accepted

## Context

Admin panels often hide UI controls based on role, but frontend-only checks are not security boundaries. A user can still call server endpoints directly if the backend does not enforce permissions.

## Decision

Keep UI permission checks for usability, but enforce all sensitive permissions on the server side before mutating state or exposing privileged data.

## Consequences

- Backend endpoints remain secure even if UI state is stale or bypassed.
- Permission logic can be unit-tested independently from React components.
- Role changes require careful migration and audit logging.
