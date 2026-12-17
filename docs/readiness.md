# Backend and product readiness

This page separates the current static-site behavior from product capabilities
that would require additional design and implementation.

| Area | Current evidence | Status |
| --- | --- | --- |
| HTTP/backend | `server.cjs` serves project files; no application routes or API contract are present. | Static hosting only |
| Authentication | No login flow, identity provider, credential handling, or server-side sessions found. | Not implemented |
| Authorization/RBAC | No user roles, permissions, or protected backend resources found. | Not implemented |
| Saved systems | Names are stored in browser `localStorage`; this is device/browser-local, not an account feature. | Implemented client-side only |
| Subscription | No entitlement model, plans, or subscription logic found. | Not implemented |
| Payments | No payment flow, provider integration, webhook, or payment configuration found. Brand descriptions in catalog data are content, not integrations. | Not implemented |
| Persistence | No database client, schema, or database configuration found. | Not present in inspected files |

## Proposed readiness work (not commitments)

Before adding accounts or paid features:

1. Define product requirements, data ownership, and whether server-side state is
   actually needed.
2. Specify identity, session lifecycle, and a least-privilege authorization
   model before implementing protected actions.
3. If subscriptions are required, define plans, lifecycle states, access
   entitlements, cancellations, and recovery behavior.
4. If payments are required, select an integration only after requirements and
   operational ownership are established; document verified server-side
   checkout and payment-event handling. Never treat browser state as payment or
   entitlement proof.
5. Record the chosen architecture, threat review, tests, and operational
   procedures before describing any of these capabilities as ready.

No API shape, vendor, credential, database, or production integration is
specified here.
