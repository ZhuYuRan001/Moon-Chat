# MoonChat Architecture Overview

## Summary

MoonChat is a mobile-first, privacy-first instant communication platform.

Sprint 00 establishes the technical foundation only. It does not implement business features.

## Core Decisions

- Use a monorepo for applications, packages, and documentation.
- Use Expo + React Native for the primary mobile client.
- Use FastAPI for the backend gateway and modular monolith application.
- Use PostgreSQL for persistence and Redis for cache and presence.
- Start with HTTP + WebSocket and keep transport replaceable.
- Enforce a message pipeline from day one to preserve E2EE migration paths.
