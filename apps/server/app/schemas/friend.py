from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class FriendRequestCreate(BaseModel):
    to_user_id: UUID


class FriendRequestResponse(BaseModel):
    model_config = {"from_attributes": True}

    id: UUID
    from_user_id: UUID
    to_user_id: UUID
    status: str
    created_at: datetime


class FriendRequestWithUser(BaseModel):
    model_config = {"from_attributes": True}

    id: UUID
    from_user_id: UUID
    to_user_id: UUID
    status: str
    created_at: datetime
    from_username: str
    from_avatar: str | None = None


class FriendResponse(BaseModel):
    model_config = {"from_attributes": True}

    id: UUID
    user_id: UUID
    friend_id: UUID
    created_at: datetime
    username: str
    avatar: str | None = None
    bio: str | None = None
