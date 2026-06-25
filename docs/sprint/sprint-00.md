# docs/sprint/sprint-00.md

# Sprint 00 - Project Initialization

| Item     | Value                             |
| -------- | --------------------------------- |
| Sprint   | Sprint 00                         |
| Version  | v0.1.0-alpha                      |
| Status   | Planning                          |
| Duration | 3~5 Days                          |
| Owner    | Tech Lead / Product               |
| Goal     | 完成 MoonChat 项目初始化，为 Sprint 01 开发做好准备 |

---

# Sprint Goal

完成 MoonChat 的基础工程建设，包括：

* Repository 初始化
* Monorepo 结构设计
* 技术选型确认
* Design System 初始化
* 工程规范
* 文档体系
* ADR / RFC 初始化

Sprint 00 **不开发业务功能**。

---

# Epic

EPIC-000

Project Initialization

---

# Background

MoonChat 是一个 Mobile First 的即时通信平台。

目标不是完成一个聊天 Demo，而是按照真实互联网团队的方式，从需求分析、架构设计、文档建设到最终交付，完整实现一个 Production-grade 项目。

Sprint 00 的主要目标是完成整个项目的基础设施建设，而不是业务开发。

---

# Deliverables

Sprint 00 完成后，应具备以下内容：

## Repository

* Git Repository
* Git Flow
* README
* License
* CODEOWNERS

---

## Project Structure

建立 Monorepo：

```text
MoonChat/

apps/
    mobile/
    server/

packages/

proto/

docs/

docker/

scripts/

.github/
```

---

## Mobile Project

初始化：

* Expo
* React Native
* TypeScript

不开发任何业务页面。

---

## Backend Project

初始化：

* Python 3.13+
* FastAPI
* uv
* SQLAlchemy
* Alembic
* PostgreSQL
* Redis

仅完成工程初始化。

---

## Docker

初始化：

* docker-compose.yml

包含：

* postgres
* redis

---

## Documentation

建立：

```text
docs/

architecture/

api/

database/

meeting/

prd/

review/

roadmap/

rfc/

adr/

sprint/

tech/

ui/
```

每个目录创建 README.md。

---

## Design System

建立：

Design Token：

* Color
* Radius
* Typography
* Spacing

仅完成规范。

不开发 UI。

---

# Technical Stack

## Mobile

* React Native
* Expo
* TypeScript
* React Navigation
* TanStack Query
* Zustand
* MMKV
* FlashList

---

## Backend

* Python
* FastAPI
* SQLAlchemy
* Alembic
* PostgreSQL
* Redis

---

## Future

后续引入：

* WebSocket
* Protobuf
* Connect-RPC
* WebRTC
* E2EE

---

# Engineering Principles

## Contract First

所有接口必须先定义 Contract，再实现。

禁止：

先写接口，再补文档。

---

## Layered Architecture

所有业务：

```text
Screen

↓

Hook

↓

Service

↓

Repository

↓

Transport

↓

Backend
```

禁止：

页面直接请求接口。

---

## Single Responsibility

每个模块：

只负责一件事。

---

## Replaceable Transport

Transport 必须可替换。

Phase1：

HTTP

Phase2：

WebSocket

Phase3：

Connect RPC

业务代码：

无需修改。

---

# Jira Tasks

## INF-001

创建 Repository

Priority：

High

---

## INF-002

初始化 Mobile

Priority：

High

---

## INF-003

初始化 Backend

Priority：

High

---

## INF-004

初始化 Docker

Priority：

High

---

## INF-005

建立 Docs

Priority：

High

---

## INF-006

建立 ADR

Priority：

Medium

---

## INF-007

建立 RFC

Priority：

Medium

---

## INF-008

建立 UI Design System

Priority：

Medium

---

## INF-009

Roadmap

Priority：

Medium

---

# Acceptance Criteria

Sprint 00 完成时：

Repository：

* [ ] Repository 创建完成
* [ ] README 完成
* [ ] Git Flow 建立

Mobile：

* [ ] Expo 初始化完成
* [ ] 可运行

Backend：

* [ ] FastAPI 初始化完成
* [ ] PostgreSQL 可连接
* [ ] Redis 可连接

Docker：

* [ ] docker compose 可启动

Documentation：

* [ ] docs 建立完成
* [ ] Sprint 文档建立
* [ ] ADR 建立
* [ ] RFC 建立

Architecture：

* [ ] 技术栈确认
* [ ] 项目结构确认

---

# Risks

当前风险：

| Risk     | Level  |
| -------- | ------ |
| 技术栈变化    | Low    |
| UI 未设计   | Medium |
| RPC 学习成本 | Medium |
| E2EE 复杂度 | High   |

---

# Definition of Done

Sprint 00 完成标准：

* Repository 已建立
* Mobile 可运行
* Backend 可运行
* PostgreSQL 正常
* Redis 正常
* Docker 正常
* 文档完整
* ADR 初始化
* RFC 初始化

不要求：

任何业务功能。

---

# Sprint Review Checklist

Review：

Repository

* [ ]

Architecture

* [ ]

Documentation

* [ ]

Engineering

* [ ]

Docker

* [ ]

Development Experience

* [ ]

Ready For Sprint01

* [ ]

---

# Sprint Retrospective

Sprint 00 结束后补充：

## Keep

（待填写）

## Problem

（待填写）

## Action

（待填写）
