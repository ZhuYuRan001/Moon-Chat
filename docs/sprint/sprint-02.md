# docs/sprint/sprint-02.md

# Sprint 02 — User Profile & Social Graph

| Item     | Value         |
| -------- | ------------- |
| Sprint   | Sprint 02     |
| Version  | v0.1.0-alpha  |
| Status   | Ready         |
| Duration | 1~2 Weeks     |
| Epic     | User Identity |

---

# Sprint Goal

完善 MoonChat 的用户身份体系（Identity）。

Sprint 02 完成后：

用户应该能够：

* 查看自己的主页
* 修改自己的资料
* 查看其他用户主页
* 搜索用户
* 发送好友申请
* 接收好友申请
* 同意/拒绝好友申请

**注意：**

Sprint02 不开发聊天功能。

---

# Why

聊天之前。

必须先有：

Identity。

Social Graph。

否则：

聊天对象：

不存在。

---

# User Story

---

## US-201

作为用户

我希望：

查看自己的 Profile。

---

## US-202

我希望：

修改昵称。

---

## US-203

我希望：

修改 Bio。

---

## US-204

我希望：

上传头像。

---

## US-205

我希望：

搜索其他用户。

---

## US-206

我希望：

查看其他用户主页。

---

## US-207

我希望：

发送好友申请。

---

## US-208

我希望：

收到好友申请。

---

## US-209

我希望：

接受好友申请。

---

## US-210

我希望：

拒绝好友申请。

---

# Screen

新增页面：

Splash（已有）

Login（已有）

Register（已有）

Home

↓

新增：

Search

Profile

Edit Profile

Friend Requests

User Detail

---

# Home

登录以后：

不是聊天。

而是：

Discover。

顶部：

Search。

下面：

Friend Requests。

下面：

Recommended Users（Mock）。

---

# User Profile

展示：

Avatar

Nickname

Username

Bio

Joined Date

Friend Status

---

# Edit Profile

允许修改：

Avatar

Nickname

Bio

以后：

Username

不可修改。

---

# Search

搜索：

Username

Nickname

支持：

分页。

---

# Friend Request

状态：

Pending

Accepted

Rejected

Canceled

---

# Database

新增：

FriendRequest

```text
id

from_user_id

to_user_id

status

created_at
```

新增：

Friend

```text
id

user_id

friend_id

created_at
```

---

# API

新增：

GET /users/search

GET /users/{id}

PATCH /users/me

POST /friends/request

POST /friends/{id}/accept

POST /friends/{id}/reject

GET /friends/request

GET /friends

---

# Mobile Tasks

MOB-201

Search Page

---

MOB-202

Profile Page

---

MOB-203

Edit Profile

---

MOB-204

Friend Request List

---

MOB-205

User Detail

---

# Backend Tasks

BE-201

Search API

---

BE-202

Profile Update

---

BE-203

Avatar Upload

（Phase1 可先使用本地存储，后续迁移 MinIO）

---

BE-204

Friend Request

---

BE-205

Friend Relation

---

# Acceptance

用户：

* [ ] 可以修改资料

* [ ] 可以搜索用户

* [ ] 可以查看用户主页

* [ ] 可以发送好友申请

* [ ] 可以接受好友申请

* [ ] 可以拒绝好友申请

* [ ] 可以查看好友列表

---

# Out Of Scope

聊天

WebSocket

RPC

Connect

WebRTC

E2EE

Push

Message

Typing

Presence

全部：

延期。

---

# DoD

Sprint02 完成时：

Identity：

完整。

Friend：

完整。

聊天：

尚未开始。
