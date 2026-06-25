# MoonChat Architecture Overview

| Item | Value |
| --- | --- |
| Project | MoonChat |
| Version | 0.1.0-alpha |
| Status | Planning |
| Document Type | Architecture Design |
| Target Path | docs/architecture/architecture-overview.md |
| Owner | PM / Staff Engineer / Tech Lead / UI Designer |

---

# 1. Purpose

MoonChat is a mobile-first, privacy-first, production-grade instant communication platform.

This document defines the baseline architecture for Sprint 00 and prepares the project for Sprint 01 development. It focuses on engineering boundaries, module responsibilities, communication contracts, scalability direction, and long-term evolution toward RPC, WebRTC, offline-first messaging, and E2EE.

Sprint 00 does not implement business features. The goal is to establish the technical foundation.

---

# 2. Architecture Goals

MoonChat architecture is designed around the following goals:

1. **Production-grade structure**  
   The repository, modules, documentation, and engineering conventions should resemble a real startup MVP rather than a simple demo.

2. **Mobile-first experience**  
   React Native with Expo is the primary client. Web and desktop are future platforms, not current priorities.

3. **Replaceable communication layer**  
   HTTP, WebSocket, custom RPC, Connect-RPC, streaming, and WebRTC should be introduced progressively without rewriting business logic.

4. **Privacy-first evolution**  
   The system must prepare for E2EE from day one by enforcing a unified Message Pipeline.

5. **Offline-first readiness**  
   The client architecture should support local cache, message queue, retry, reconnect, and future SQLite integration.

6. **Observability from day one**  
   Logging, request IDs, WebSocket lifecycle logs, and future tracing should be considered foundational infrastructure.

7. **Contract-first development**  
   API contracts, schemas, and events must be designed before implementation.

---

# 3. High-Level System Architecture

```text
┌────────────────────────────────────────────┐
│                Mobile App                  │
│          React Native + Expo               │
└─────────────────────┬──────────────────────┘
                      │
                      │ HTTP / WebSocket
                      │ Future: RPC / Streaming
                      ▼
┌────────────────────────────────────────────┐
│              API Gateway Layer             │
│              FastAPI Routers               │
└─────────────────────┬──────────────────────┘
                      │
                      ▼
┌────────────────────────────────────────────┐
│              Service Layer                 │
│ Auth / Profile / Friend / Chat / Realtime  │
└─────────────────────┬──────────────────────┘
                      │
                      ▼
┌────────────────────────────────────────────┐
│            Repository Layer                │
│        SQLAlchemy Data Access              │
└──────────────┬─────────────────┬───────────┘
               │                 │
               ▼                 ▼
      ┌────────────────┐  ┌────────────────┐
      │   PostgreSQL   │  │     Redis      │
      │ Persistent DB  │  │ Presence/Cache │
      └────────────────┘  └────────────────┘
```

---

# 4. Repository Structure

The repository uses a monorepo structure.

```text
MoonChat/
├── apps/
│   ├── mobile/
│   └── server/
│
├── packages/
│   ├── shared-types/        # Future
│   ├── crypto/              # Future
│   ├── sdk/                 # Future
│   └── ui/                  # Future
│
├── proto/
│
├── docs/
│   ├── README.md
│   ├── vision.md
│   ├── roadmap.md
│   ├── prd/
│   ├── architecture/
│   ├── adr/
│   ├── rfc/
│   ├── sprint/
│   ├── meeting/
│   ├── api/
│   ├── database/
│   ├── ui/
│   ├── tech/
│   └── review/
│
├── docker/
│   └── docker-compose.yml
│
├── scripts/
├── .github/
├── README.md
├── LICENSE
├── CODEOWNERS
├── .editorconfig
└── .gitignore
```

## Repository Principles

- `apps/` contains deployable applications.
- `packages/` contains reusable internal packages.
- `proto/` contains future protobuf contracts.
- `docs/` is treated as a first-class engineering artifact.
- `docker/` contains local infrastructure definitions.
- `.github/` contains future CI workflows, issue templates, and pull request templates.

---

# 5. Mobile Architecture

## 5.1 Technology Stack

```text
React Native
Expo
TypeScript
React Navigation
TanStack Query
Zustand
React Hook Form
MMKV
FlashList
NativeWind optional
```

## 5.2 Mobile Directory Structure

```text
apps/mobile/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── auth/
│   │   └── login.tsx
│   └── tabs/
│       ├── _layout.tsx
│       ├── chats.tsx
│       ├── friends.tsx
│       └── profile.tsx
│
├── src/
│   ├── app/
│   │   ├── providers/
│   │   └── navigation/
│   │
│   ├── shared/
│   │   ├── ui/
│   │   ├── theme/
│   │   ├── constants/
│   │   └── lib/
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── profile/
│   │   ├── friends/
│   │   └── chat/
│   │
│   ├── entities/
│   │   ├── user/
│   │   ├── friend/
│   │   ├── conversation/
│   │   └── message/
│   │
│   ├── services/
│   │   ├── auth/
│   │   ├── storage/
│   │   ├── http/
│   │   ├── websocket/
│   │   ├── transport/
│   │   ├── observability/
│   │   └── message-pipeline/
│   │
│   ├── repositories/
│   │   ├── auth.repository.ts
│   │   ├── profile.repository.ts
│   │   ├── friend.repository.ts
│   │   └── chat.repository.ts
│   │
│   └── store/
│       ├── auth.store.ts
│       ├── realtime.store.ts
│       └── ui.store.ts
│
├── assets/
├── package.json
└── tsconfig.json
```

## 5.3 Mobile Layering

```text
Screen
  ↓
Hook
  ↓
Repository
  ↓
Service
  ↓
Transport
  ↓
Backend
```

### Screen

Responsibilities:

- Render UI.
- Bind form values.
- Show loading states.
- Show errors.
- Trigger navigation.

Screens must not:

- Call `fetch`.
- Open WebSocket directly.
- Read/write tokens directly.
- Contain business rules.

### Hook

Responsibilities:

- Connect UI with repository calls.
- Compose TanStack Query mutation/query.
- Transform UI events into application actions.

Example:

```ts
const { login, isPending } = useLogin();
```

### Repository

Responsibilities:

- Provide feature-level data operations.
- Hide HTTP, WebSocket, RPC, or local cache details.
- Define stable business-facing interfaces.

Example:

```ts
export interface AuthRepository {
  login(input: LoginInput): Promise<AuthSession>;
  refreshSession(): Promise<AuthSession>;
  logout(): Promise<void>;
  getCurrentSession(): Promise<AuthSession | null>;
}
```

### Service

Responsibilities:

- Implement domain workflows.
- Coordinate transport, storage, and message pipeline.
- Keep protocol details outside UI.

### Transport

Responsibilities:

- Send HTTP requests.
- Manage WebSocket connection.
- Later support custom RPC, Connect-RPC, and streaming.

---

# 6. Mobile State Management

## 6.1 TanStack Query

Used for server state:

```text
current profile
friend list
friend requests
chat list
message history
```

## 6.2 Zustand

Used for client runtime state:

```text
auth status
current session metadata
WebSocket connection status
presence state
lightweight UI state
```

## 6.3 MMKV / Secure Storage

Used for local persistence:

```text
access token
refresh token
device id
theme preference
local feature flags
```

Sensitive tokens should use secure storage where possible. MMKV is acceptable for non-sensitive preferences and high-performance local state.

## 6.4 Future SQLite

SQLite is reserved for offline-first messaging.

Future responsibilities:

```text
message cache
outbox queue
local conversation index
retry state
sync cursor
conflict resolution metadata
```

---

# 7. Backend Architecture

## 7.1 Technology Stack

```text
Python 3.13+
FastAPI
Uvicorn
uv
SQLAlchemy 2.0
Alembic
Pydantic
PostgreSQL
Redis
WebSocket
Docker
PyNaCl future
Celery future
```

## 7.2 Backend Directory Structure

```text
apps/server/
├── app/
│   ├── main.py
│   │
│   ├── api/
│   │   ├── deps.py
│   │   └── v1/
│   │       ├── router.py
│   │       ├── auth.py
│   │       ├── profile.py
│   │       ├── friends.py
│   │       └── chats.py
│   │
│   ├── core/
│   │   ├── config.py
│   │   ├── security.py
│   │   ├── errors.py
│   │   ├── logging.py
│   │   └── request_context.py
│   │
│   ├── db/
│   │   ├── base.py
│   │   ├── session.py
│   │   └── migrations/
│   │
│   ├── models/
│   │   ├── user.py
│   │   ├── profile.py
│   │   ├── session.py
│   │   ├── friend.py
│   │   ├── conversation.py
│   │   └── message.py
│   │
│   ├── schemas/
│   │   ├── auth.py
│   │   ├── profile.py
│   │   ├── friend.py
│   │   ├── chat.py
│   │   └── realtime.py
│   │
│   ├── repositories/
│   │   ├── user_repository.py
│   │   ├── profile_repository.py
│   │   ├── session_repository.py
│   │   ├── friend_repository.py
│   │   ├── conversation_repository.py
│   │   └── message_repository.py
│   │
│   ├── services/
│   │   ├── auth_service.py
│   │   ├── profile_service.py
│   │   ├── friend_service.py
│   │   ├── chat_service.py
│   │   ├── realtime_service.py
│   │   └── message_pipeline.py
│   │
│   ├── websocket/
│   │   ├── router.py
│   │   ├── manager.py
│   │   ├── events.py
│   │   └── presence.py
│   │
│   └── utils/
│       ├── ids.py
│       └── time.py
│
├── tests/
├── alembic.ini
├── pyproject.toml
├── Dockerfile
└── README.md
```

## 7.3 Backend Layering

```text
API Router
  ↓
Service
  ↓
Repository
  ↓
Database
```

### API Router

Responsibilities:

- HTTP request parsing.
- Dependency injection.
- Authentication dependency.
- Response formatting.
- Error mapping.

Must not:

- Implement business logic.
- Perform raw SQL.
- Contain message delivery rules.

### Service

Responsibilities:

- Business logic.
- Transaction boundaries.
- Permission checks.
- Domain workflow orchestration.
- Calling repositories and realtime service.

### Repository

Responsibilities:

- SQLAlchemy queries.
- Persistence operations.
- Data retrieval.
- Database-specific implementation details.

### Models

Responsibilities:

- SQLAlchemy ORM models.
- Database table mapping only.

### Schemas

Responsibilities:

- Pydantic request and response models.
- API contract definitions.
- Event payload contracts.

---

# 8. Backend Modules

## 8.1 Auth Module

Responsibilities:

```text
register
login
refresh token
logout
session restore
password hashing
JWT issue
JWT verify
session revocation
```

## 8.2 Profile Module

Responsibilities:

```text
current user profile
public profile
nickname
avatar
bio
```

## 8.3 Friend Module

Responsibilities:

```text
search user
send friend request
receive friend request
accept friend request
reject friend request
friend list
```

## 8.4 Chat Module

Responsibilities:

```text
conversation creation
private conversation lookup
message creation
message history
message status preparation
image message metadata preparation
```

## 8.5 Realtime Module

Responsibilities:

```text
WebSocket connection registry
user presence
event publish
event broadcast
friend request push
message push
connection cleanup
```

---

# 9. Communication Architecture

## 9.1 Evolution Plan

```text
Phase 1: HTTP + WebSocket
Phase 2: Custom JSON RPC
Phase 3: Protobuf + Connect-RPC
Phase 4: Streaming
Phase 5: WebRTC
```

## 9.2 Phase 1

HTTP is used for command/query APIs:

```text
login
refresh token
profile
friend request
message history
send message
```

WebSocket is used for realtime events:

```text
message.created
friend_request.created
friend_request.accepted
presence.updated
session.revoked
```

## 9.3 Future RPC Boundary

RPC should replace only the transport/API boundary.

The following layers must remain stable:

```text
Mobile Repository
Mobile Service
Backend Service
Backend Repository
Database Model
```

Only these layers should change:

```text
Mobile Transport
Backend API Adapter
Contract Definition
```

---

# 10. API Convention

## 10.1 Base Path

```text
/api/v1
```

## 10.2 Success Response

```json
{
  "data": {},
  "request_id": "req_xxx"
}
```

## 10.3 Error Response

```json
{
  "error": {
    "code": "AUTH_INVALID_CREDENTIALS",
    "message": "Invalid email or password"
  },
  "request_id": "req_xxx"
}
```

## 10.4 Authentication APIs

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
GET  /api/v1/auth/session
```

## 10.5 Profile APIs

```text
GET   /api/v1/me
PATCH /api/v1/me
GET   /api/v1/users/{user_id}
```

## 10.6 Friend APIs

```text
GET  /api/v1/users/search?q=
POST /api/v1/friends/requests
GET  /api/v1/friends/requests
POST /api/v1/friends/requests/{request_id}/accept
POST /api/v1/friends/requests/{request_id}/reject
GET  /api/v1/friends
```

## 10.7 Chat APIs

```text
GET  /api/v1/chats
GET  /api/v1/chats/{chat_id}/messages
POST /api/v1/chats/{chat_id}/messages
```

## 10.8 WebSocket

```text
GET /api/v1/ws
```

---

# 11. Realtime Event Convention

## 11.1 Event Envelope

```json
{
  "id": "evt_xxx",
  "type": "message.created",
  "payload": {},
  "created_at": "2026-06-25T10:00:00Z",
  "request_id": "req_xxx"
}
```

## 11.2 Event Types

```text
message.created
message.delivered
message.read
friend_request.created
friend_request.accepted
friend_request.rejected
presence.updated
session.revoked
```

## 11.3 Client Event Flow

```text
WebSocket Event
  ↓
Realtime Event Bus
  ↓
Feature Event Handler
  ↓
TanStack Query Invalidate / Zustand Update
  ↓
UI Update
```

## 11.4 Server Event Flow

```text
Service Creates Domain Event
  ↓
Realtime Service
  ↓
Connection Manager
  ↓
Target User Connections
  ↓
WebSocket Send
```

---

# 12. Message Pipeline

The Message Pipeline is mandatory from day one.

## 12.1 Current Phase

```text
Message Input
  ↓
Validate
  ↓
Normalize
  ↓
Persist
  ↓
Broadcast
```

## 12.2 Future E2EE Phase

```text
Client Plain Message
  ↓
Client Encrypt
  ↓
Ciphertext Message
  ↓
Transport
  ↓
Server Persist
  ↓
Receiver Transport
  ↓
Receiver Decrypt
  ↓
UI Render
```

The server must not depend on plaintext message content in the future.

## 12.3 Pipeline Rules

- UI must not bypass the pipeline.
- Chat service must not directly send raw message payloads.
- Message persistence should support future encrypted payloads.
- Client messages must include `client_message_id` for idempotency.

---

# 13. Offline-First Architecture

Offline-first is not implemented in Sprint 00, but the architecture must reserve space for it.

## 13.1 Future Client Components

```text
Local Message Store
Outbox Queue
Retry Scheduler
Sync Cursor
Conflict Resolver
Network State Detector
```

## 13.2 Future Message Send Flow

```text
User Sends Message
  ↓
Create Local Pending Message
  ↓
Store In Outbox
  ↓
Try Send
  ↓
Server Ack
  ↓
Mark As Sent
```

## 13.3 Offline States

```text
pending
sending
sent
delivered
read
failed
```

---

# 14. Observability Architecture

## 14.1 Day 1 Requirements

```text
request_id
structured backend logs
mobile network logs in development
WebSocket lifecycle logs
error boundary
standard error codes
```

## 14.2 Future Requirements

```text
trace_id
span_id
Sentry
OpenTelemetry
metrics
slow query logs
WebSocket connection metrics
RPC latency metrics
```

## 14.3 Logging Principles

- Logs should be structured.
- Sensitive data must not be logged.
- Message plaintext must not be logged.
- Request ID should be returned in every API response.
- Realtime events should be traceable by event ID.

---

# 15. Database Architecture

## 15.1 Database

```text
PostgreSQL
```

## 15.2 Cache / Presence

```text
Redis
```

## 15.3 First Version Tables

```text
users
profiles
sessions
friend_requests
friendships
conversations
conversation_members
messages
message_attachments
```

## 15.4 Naming Convention

```text
table: snake_case plural
primary key: id
foreign key: user_id, message_id, conversation_id
timestamps: created_at, updated_at
soft delete: deleted_at
status fields: status
```

## 15.5 Message Table Evolution

Phase 1:

```text
id
conversation_id
sender_id
type
content
client_message_id
created_at
updated_at
```

Future E2EE:

```text
id
conversation_id
sender_id
type
ciphertext
nonce
key_version
client_message_id
created_at
updated_at
```

The migration must be additive where possible.

---

# 16. Security Architecture

## 16.1 Sprint 01 Security Scope

```text
password hashing
JWT access token
refresh token
refresh token storage
session revocation
basic auth middleware
```

## 16.2 Future Security Scope

```text
device identity
key exchange
identity keys
prekeys
message encryption
message signature
replay protection
session rotation
```

## 16.3 Security Principles

- Server is not trusted for message confidentiality.
- Plaintext message handling is temporary.
- Token leakage risk must be minimized.
- Refresh tokens must be revocable.
- Future E2EE must not require UI rewrite.

---

# 17. Design System Architecture

Design tokens are stored as source-of-truth values.

## 17.1 Token Categories

```text
Color
Typography
Radius
Spacing
Shadow
Motion
```

## 17.2 Initial Tokens

### Color

```text
primary: #4F7CFF
accent: #7C5CFF
background.dark: #09090B
card.dark: #18181B
border.dark: #2E2E33
error: #EF4444
success: #22C55E
```

### Radius

```text
button: 12
input: 12
card: 20
bubble: 18
```

### Typography

```text
display: 34
title: 28
h1: 24
body: 16
caption: 13
```

### Spacing

```text
4
8
12
16
20
24
32
48
```

## 17.3 UI Principle

```text
Minimal
Native
Comfortable
Readable
Dark First
```

---

# 18. Engineering Conventions

## 18.1 Git Flow

```text
main
develop
feature/*
```

## 18.2 Commit Convention

Use Conventional Commit.

Examples:

```text
feat(auth): add login contract
fix(ws): handle reconnect state
refactor(chat): introduce message pipeline
docs(adr): add FastAPI decision
```

## 18.3 Branch Protection

`main` must not allow direct pushes.

## 18.4 Code Review Principle

Every PR should answer:

```text
What changed?
Why changed?
How was it tested?
What risk exists?
```

---

# 19. ADR Strategy

ADR follows Michael Nygard style.

Template:

```text
# ADR-XXX Title

## Status

Proposed | Accepted | Deprecated | Superseded

## Context

## Decision

## Consequences
```

Initial ADR list:

```text
ADR-001 Use Monorepo
ADR-002 Use Expo for Mobile
ADR-003 Use FastAPI for Backend
ADR-004 Use Modular Monolith
ADR-005 Use Repository-Service Pattern
ADR-006 Use Message Pipeline
ADR-007 Use HTTP + WebSocket Before RPC
ADR-008 Prepare for E2EE From Day 1
ADR-009 Reserve Offline-First Architecture
ADR-010 Establish Observability Convention
```

---

# 20. RFC Strategy

RFC is used for larger architecture proposals.

Template:

```text
# RFC-XXX Title

## Status

## Abstract

## Background

## Goals

## Non-Goals

## Proposal

## Alternatives

## Risks

## Migration Plan

## Open Questions
```

Initial RFC list:

```text
RFC-001 System Architecture
RFC-002 API Convention
RFC-003 Realtime Event Convention
RFC-004 Message Pipeline
RFC-005 Offline-First Messaging
RFC-006 E2EE Architecture
RFC-007 RPC Evolution
RFC-008 WebRTC Signaling
```

---

# 21. Sprint 00 Architecture Deliverables

Sprint 00 should produce:

```text
docs/architecture/architecture-overview.md
docs/architecture/mobile-architecture.md
docs/architecture/server-architecture.md
docs/api/api-convention.md
docs/api/realtime-event-convention.md
docs/database/database-convention.md
docs/ui/design-system.md
docs/adr/ADR-001-use-monorepo.md
docs/adr/ADR-002-use-expo-for-mobile.md
docs/adr/ADR-003-use-fastapi-for-backend.md
docs/rfc/RFC-001-system-architecture.md
```

---

# 22. Non-Goals For Sprint 00

Sprint 00 must not implement:

```text
login
register
chat UI
friend system
message sending
WebRTC
E2EE
push notification
file upload
CI deployment
monitoring integration
```

Sprint 00 may initialize project skeletons only.

---

# 23. Architecture Decision Summary

MoonChat v0.1.0-alpha uses:

```text
Mobile: Expo + React Native + TypeScript
Backend: Python + FastAPI
Database: PostgreSQL
Cache / Presence: Redis
Communication Phase 1: HTTP + WebSocket
Architecture Style: Modular Monolith
Development Style: Contract First
Privacy Strategy: Message Pipeline from Day 1
Offline Strategy: Reserved local-first architecture
Observability Strategy: Request ID + structured logs from Day 1
```

The architecture intentionally avoids premature complexity while preserving clear upgrade paths toward RPC, Connect-RPC, streaming, E2EE, offline-first messaging, and WebRTC.

---

# 24. Definition of Ready For Sprint 01

Sprint 01 may start only when the following are true:

- Repository structure exists.
- Mobile project can start.
- Server project can start.
- Docker Compose can start PostgreSQL and Redis.
- Architecture overview is accepted.
- API convention is drafted.
- Database convention is drafted.
- ADR folder is initialized.
- RFC folder is initialized.
- Design tokens are documented.
- Sprint 01 scope is clear: Authentication and Profile foundation.

