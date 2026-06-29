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
