# 🚀 MoonChat

Version

```
0.1.0-alpha
```

Sprint

```
Sprint 01
```

Status

```
Ready
```

---

# docs/sprint/sprint-01.md

# Sprint 01 — Authentication & User Identity

| Item     | Value               |
| -------- | ------------------- |
| Sprint   | Sprint 01           |
| Version  | v0.1.0-alpha        |
| Duration | 1 Week              |
| Status   | Ready               |
| Epic     | User Authentication |

---

# Sprint Goal

建立整个 MoonChat 的身份体系（Identity）。

Sprint 01 结束以后：

用户应该能够：

✅ 注册

✅ 登录

✅ 自动登录

✅ Token 刷新

✅ 查看自己的 Profile

这是整个系统以后所有功能的基础。

---

# Business Goal

MoonChat 的所有能力：

聊天

好友

语音

视频

都建立在：

Identity

之上。

因此：

Sprint01

必须：

做到：

Production Ready。

---

# User Story

---

## US-101

作为新用户

我希望：

可以注册账号

这样我能够开始使用 MoonChat。

Priority：

Highest

---

## US-102

作为已有用户

我希望：

可以登录

这样我能够恢复自己的身份。

Priority：

Highest

---

## US-103

作为用户

我希望：

App 重启以后

保持登录。

Priority：

Highest

---

## US-104

作为用户

我希望：

能够退出登录。

Priority：

High

---

## US-105

作为用户

我希望：

查看自己的 Profile。

Priority：

High

---

# Out Of Scope

Sprint01

不做：

Google Login

Apple Login

GitHub Login

Password Reset

Email Verify

Friend

Chat

Voice

Video

Push

E2EE

---

# Functional Requirements

---

## Register

字段：

Email

Username

Password

Confirm Password

---

验证：

Email

Password >=8

Username 唯一

---

成功：

自动登录。

---

## Login

字段：

Email

Password

成功：

返回：

Access Token

Refresh Token

User

---

## Refresh Token

App：

自动：

Refresh。

用户：

无感知。

---

## Logout

删除：

Token

Session

缓存。

---

## Me

获取：

当前用户信息。

---

# Navigation Flow

```text
Launch

↓

Splash

↓

Check Session

↓

Authenticated ?

↓

No → Login

↓

Yes

↓

Home
```

---

# Screen List

## Splash

作用：

检查：

Session。

UI：

Logo

Loading

---

## Login

组件：

Logo

Email

Password

Login Button

Register

---

## Register

组件：

Username

Email

Password

Confirm Password

Button

---

## Home

仅展示：

"Hello MoonChat"

用于验证：

登录流程。

---

## Profile

展示：

Avatar

Nickname

Email

Bio

Joined Date

---

# API Contract

## POST /auth/register

Request

```json
{
  "email": "",
  "username": "",
  "password": ""
}
```

Response

```json
{
  "access_token": "",
  "refresh_token": "",
  "user": {}
}
```

---

## POST /auth/login

Request

```json
{
  "email": "",
  "password": ""
}
```

---

## POST /auth/refresh

Request

```json
{
  "refresh_token": ""
}
```

---

## POST /auth/logout

Request

Bearer Token

---

## GET /users/me

Response

```json
{
  "id":"",
  "username":"",
  "avatar":"",
  "bio":""
}
```

---

# Database

User

```text
id

email

username

password_hash

avatar

bio

created_at

updated_at
```

---

# Engineering Tasks

## Backend

AUTH-101

初始化 Auth Module

---

AUTH-102

JWT

---

AUTH-103

Refresh Token

---

AUTH-104

Password Hash(Bcrypt/Argon2)

---

AUTH-105

Current User

---

## Mobile

MOB-101

Splash

---

MOB-102

Login

---

MOB-103

Register

---

MOB-104

Profile

---

MOB-105

Session Manager

---

MOB-106

Secure Storage

---

# Acceptance Criteria

注册：

* [ ] 可以注册

登录：

* [ ] 登录成功

Token：

* [ ] Access Token

* [ ] Refresh Token

自动登录：

* [ ] App 重启无需重新登录

Profile：

* [ ] 可以获取当前用户信息

Logout：

* [ ] 清空所有 Session

---

# Risks

Password Security

JWT Expire

Refresh Token

Session Restore

---

# Definition Of Done

* 登录可用

* 注册可用

* Session 可恢复

* JWT 可刷新

* 用户信息可获取

* Mobile 流程完整

* Backend API 完整

* 单元测试通过（核心认证逻辑）

---

# Sprint Review

Review：

UI

[]

API

[]

Security

[]

Code Style

[]

Architecture

[]

DX

[]

Ready For Sprint02

[]

---

# 🎨 UI Designer（Sprint 1）

这一阶段我们**不要追求炫酷**。

目标是：

> **像 Linear、Notion、Arc 一样克制。**

## 登录页

```
+--------------------------------+

             MoonChat

      Private by Design

-------------------------------

Email

┌──────────────────────────┐
│                          │
└──────────────────────────┘

Password

┌──────────────────────────┐
│ *************            │
└──────────────────────────┘

[ Login ]

-------------------------------

Don't have an account?

Create Account

+--------------------------------+
```

整个页面只有：

* 一个品牌 Logo
* 两个 Input
* 一个 CTA

不做插画。

---

# 👨‍💻 Tech Lead（你的开发顺序）

不要想到什么写什么。

请严格按照下面顺序。

### 第一步

Server

```
User Model
```

↓

Migration

↓

Postgres

---

### 第二步

JWT

↓

Login

↓

Register

↓

Refresh

---

### 第三步

RN

```
Navigation
```

↓

Splash

↓

Login

↓

Register

↓

Profile

---

### 第四步

Session

```
MMKV
```

↓

Restore

↓

Logout

---

### 第五步

Code Review

完成后我会 Review：

* API 设计
* Repository 分层
* Hook 是否合理
* 是否存在状态耦合
* Token 生命周期是否安全

---

# 📚 Sprint 1 新增 ADR

Sprint 1 我要求新增两份架构文档：

```
docs/adr/

ADR-002-authentication.md

ADR-003-token-strategy.md
```

内容分别包括：

* 为什么采用 JWT + Refresh Token，而不是服务端 Session。
* 为什么将 Access Token 设计为短生命周期，而 Refresh Token 负责续期。
* Token 存储策略（为什么使用 MMKV、哪些数据绝不能落盘）。
* 注销时的失效策略和未来多设备登录的扩展思路。

---

## 📌 最后，我再给 Sprint 1 加一个真实互联网项目都会有的要求

**不要把登录写成一个页面，而是写成一个可扩展的认证模块。**

建议从第一天开始就采用下面的目录：

```text
apps/mobile/src/features/auth/
├── api/
├── hooks/
├── screens/
├── components/
├── services/
├── store/
├── types/
└── index.ts
```

后面增加 Google Login、Apple Login、Magic Link、Passkey 时，几乎不用重构。

---

**Sprint 1 正式开始。**

从现在开始，我会默认你是 MoonChat 的唯一开发者，而我是负责产品、设计、架构和 Code Review 的 Tech Lead。后续你每完成一个模块（例如 User Model、JWT、Login 页面），都可以直接发给我，我会按真实团队 PR Review 的方式给你反馈，并决定是否可以进入下一项开发。
