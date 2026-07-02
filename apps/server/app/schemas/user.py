from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class UserResponse(BaseModel):
    model_config = {"from_attributes": True}

    id: UUID
    email: str
    username: str
    avatar: str | None = None
    bio: str | None = None
    created_at: datetime
    updated_at: datetime


class UserProfileResponse(BaseModel):
    model_config = {"from_attributes": True}

    id: UUID
    username: str
    avatar: str | None = None
    bio: str | None = None


class UserDetailResponse(BaseModel):
    model_config = {"from_attributes": True}

    id: UUID
    username: str
    avatar: str | None = None
    bio: str | None = None
    created_at: datetime
    friend_status: str = "none"  # self, friend, pending_sent, pending_received, none


class ProfileUpdateRequest(BaseModel):
    nickname: str | None = None
    bio: str | None = None
    avatar: str | None = None


class UserSearchResponse(BaseModel):
    items: list[UserProfileResponse]
    total: int
    limit: int
    offset: int
