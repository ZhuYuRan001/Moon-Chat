# MoonChat

MoonChat is a mobile-first, privacy-first instant communication platform.

This repository is currently in Sprint 00. The goal of this phase is to establish a production-grade monorepo foundation for future feature delivery.

## Architecture Summary

- Mobile: Expo + React Native + TypeScript
- Backend: FastAPI + Python + SQLAlchemy
- Database: PostgreSQL
- Cache / Presence: Redis
- Communication Phase 1: HTTP + WebSocket
- Architecture Style: Modular Monolith
- Development Style: Contract First

## Repository Structure

```text
MoonChat/
├── apps/
│   ├── mobile/
│   └── server/
├── packages/
├── proto/
├── docs/
├── docker/
├── scripts/
└── .github/
```

## Getting Started

Sprint 00 only provides project skeletons and conventions.

### Mobile

```bash
cd apps/mobile
npm install
npm run dev
```

### Server

```bash
cd apps/server
uv sync
uv run uvicorn app.main:app --reload
```

### Infrastructure

```bash
docker compose -f docker/docker-compose.yml up -d
```
