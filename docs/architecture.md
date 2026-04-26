# Architecture

```text
Admin UI -> Server Actions/API Routes -> Domain Services -> MySQL
     |                 |
     v                 v
 Support UI       Telegram Bot APIs
```

## Notes

- UI screens are separated from domain services.
- Permissions are checked server-side, not only in the frontend.
- Support tickets are shared by the admin UI and Telegram moderation tools.
- Infrastructure credentials are never exposed to the browser.

## Sequence: Privileged Action

```mermaid
sequenceDiagram
  participant Admin
  participant UI
  participant ServerAction
  participant PermissionService
  participant AuditLog

  Admin->>UI: Submit server update
  UI->>ServerAction: Mutating request
  ServerAction->>PermissionService: Check role and permission
  PermissionService-->>ServerAction: Allow
  ServerAction->>AuditLog: Record actor/action/target
  ServerAction-->>UI: Updated result
```
