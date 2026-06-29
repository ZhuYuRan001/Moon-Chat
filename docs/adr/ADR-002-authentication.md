# ADR-002: Authentication Strategy — JWT + Refresh Token

| Field         | Value                        |
| ------------- | ---------------------------- |
| Status        | Accepted                     |
| Date          | 2026-06-26                   |
| Deciders      | MoonChat Tech Lead           |
| Supersedes    | None                         |
| Related       | ADR-003 Token Strategy       |

## Context

MoonChat is a mobile-first instant communication platform. We need an authentication strategy that:

1. Scales efficiently across multiple client types (Mobile, future Web).
2. Avoids server-side session state to keep the backend stateless and horizontally scalable.
3. Supports automatic session restoration after app restart (a core UX requirement from Sprint 01).
4. Does not require sticky sessions or centralized session stores for the simple HTTP APIs.
5. Prepares for future WebSocket connections where token-based auth is the natural fit.

## Decision

**We use JWT (Access Token + Refresh Token) instead of server-side HTTP sessions.**

- Access Token: Short-lived (15 minutes), self-contained JWT, carried in `Authorization: Bearer` header.
- Refresh Token: Long-lived (7 days), carried as a request body parameter to `/auth/refresh`.
- Tokens are stateless — the server does not store active tokens. Token validity is determined purely by signature + expiry.

## Alternatives Considered

### A. Server-side Sessions (cookies + session store)

- **Pros**: Simple to reason about, immediate invalidation.
- **Cons**: Requires a session store (Redis). Adds latency and complexity for every authenticated request. Does not align with future WebSocket auth (WebSocket handshake cannot carry cookies in all clients). Stateful servers complicate horizontal scaling.

### B. OAuth 2.0 / OpenID Connect self-hosted

- **Pros**: Industry standard, supports federated identity.
- **Cons**: Massive infrastructure overhead for a Sprint 01 project. Premature optimization.

### C. Long-lived single JWT (no refresh)

- **Pros**: Simplest token model.
- **Cons**: No way to revoke a stolen token within its lifetime. Forces users to re-login when the token expires rather than transparent refresh.

## Consequences

- **Positive**: Stateless backend — no session store dependency for auth. Easy horizontal scaling.
- **Positive**: Transparent token refresh — users never see a login prompt mid-session.
- **Positive**: Same token model works for HTTP APIs and future WebSocket `auth` frames.
- **Negative**: Cannot immediately revoke a stolen access token (mitigated by 15-minute TTL).
- **Negative**: Refresh token rotation (issuing new refresh tokens on each refresh) is not yet implemented in Sprint 01. Token blacklisting for logout is deferred to Sprint 02+.

## Compliance with Sprint 01 Requirements

| Requirement          | How JWT + Refresh Token meets it |
| -------------------- | -------------------------------- |
| Registration         | POST /auth/register returns tokens |
| Login                | POST /auth/login returns tokens |
| Auto-login (restore) | App reads refresh token from secure storage, calls /auth/refresh |
| Token refresh        | POST /auth/refresh with refresh_token in body |
| Logout               | Client deletes tokens from secure storage; server API is called for audit |
| Me (profile)         | GET /users/me with Bearer access token |
