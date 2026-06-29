# ADR-003: Token Strategy — Lifecycle, Storage, and Invalidation

| Field         | Value                        |
| ------------- | ---------------------------- |
| Status        | Accepted                     |
| Date          | 2026-06-26                   |
| Deciders      | MoonChat Tech Lead           |
| Supersedes    | None                         |
| Related       | ADR-002 Authentication       |

## Context

ADR-002 decided to use JWT Access Tokens + Refresh Tokens. This ADR defines the detailed lifecycle, storage strategy, and invalidation model.

## Decision 1: Token TTL Values

- **Access Token: 15 minutes**. Short enough that a stolen token has limited blast radius. Long enough to avoid excessive refresh calls.
- **Refresh Token: 7 days**. Balances security (user must re-login after a week of inactivity) with UX (not forced to log in daily).

### Rationale

- 15 minutes is the standard recommendation from IETF OAuth 2.0 BCP and major identity providers (Auth0, Okta).
- 7 days matches the expectation of a chat app — users expect to stay logged in for extended periods.

## Decision 2: Token Storage (Mobile)

### Access Token → `expo-secure-store` (Keychain / Keystore)

- Stored in the OS-level encrypted keychain (iOS Keychain / Android Keystore).
- Never stored in plaintext, never written to app sandbox filesystem.
- Considered "Secure Enclave-backed" on devices that support it.

### Refresh Token → `expo-secure-store` (Keychain / Keystore)

- Same security level as Access Token.
- Higher-value target (longer lifetime), so must never be in plaintext storage.

### User Cache → `react-native-mmkv`

- Non-sensitive user profile data (username, avatar URL, bio) is cached in MMKV for instant display on app launch.
- MMKV is synchronous, fast, and suitable for read-heavy cached data.
- **Never** stores tokens in MMKV — it is not encrypted at rest.

### What NEVER goes to disk (even MMKV)

| Data                     | Storage            |
| ------------------------ | ------------------ |
| Access Token             | expo-secure-store  |
| Refresh Token            | expo-secure-store  |
| Password (any form)      | Never stored       |
| User profile (cache)     | react-native-mmkv  |

## Decision 3: Logout and Token Invalidation

### Sprint 01 (Current)

- **Client-side logout**: Delete both tokens from secure storage. Call `POST /auth/logout` (currently a no-op audit endpoint).
- **No server-side invalidation**: Tokens remain valid until their natural expiry. This is acceptable for Sprint 01 with a 15-minute access token TTL.

### Future (Sprint 02+)

- **Token Blacklist**: Store revoked tokens (by JTI) in Redis with TTL matching the token's remaining lifetime.
- **Refresh Token Rotation**: Each refresh call issues a new refresh token and invalidates the old one.
- **Multi-device logout**: A user can log out all devices by incrementing a `token_version` on the User record. All tokens issued before the version bump are rejected. This enables "Log out everywhere" without maintaining a per-device token list.

## Decision 4: Token Structure

### Access Token JWT Payload

```json
{
  "sub": "<user_uuid>",
  "exp": <unix_timestamp>,
  "iat": <unix_timestamp>,
  "type": "access"
}
```

### Refresh Token JWT Payload

```json
{
  "sub": "<user_uuid>",
  "exp": <unix_timestamp>,
  "iat": <unix_timestamp>,
  "type": "refresh"
}
```

- The `type` claim prevents token confusion — a Refresh Token cannot be used as an Access Token and vice versa.
- The `sub` claim is the user's UUID, used for database lookups in authenticated endpoints.

## Decision 5: Refresh Flow

```text
App Launch
  ↓
Read Access Token from SecureStore
  ↓
Call GET /users/me
  ↓
  200 → User is authenticated, proceed to Home
  401 → Access Token expired
    ↓
    Read Refresh Token from SecureStore
    ↓
    Call POST /auth/refresh { refresh_token }
    ↓
      200 → Store new tokens, proceed to Home
      401 → Both tokens invalid, redirect to Login
```

## Consequences

- **Positive**: Token confusion is prevented by the `type` claim — even if an attacker obtains a refresh token, it cannot be used as an access token in API calls.
- **Positive**: Clear separation of storage: sensitive tokens go to the OS keychain, caches go to MMKV.
- **Negative**: Logout does not immediately invalidate tokens in Sprint 01. The window is limited to 15 minutes (access token TTL), which is acceptable for an MVP.
- **Negative**: No device fingerprinting or refresh token rotation yet. These are planned for Sprint 03 (Security Hardening).
