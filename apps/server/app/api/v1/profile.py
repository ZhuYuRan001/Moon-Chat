import uuid
from fastapi import APIRouter, Depends, File, HTTPException, Query, UploadFile, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user_id
from app.db.session import get_db
from app.repositories.user import UserRepository
from app.schemas.user import (
    ProfileUpdateRequest,
    UserDetailResponse,
    UserProfileResponse,
    UserResponse,
    UserSearchResponse,
)
from app.services.auth import AuthService
from app.services.friend import FriendService

router = APIRouter()


@router.get("/me")
async def get_me(
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> dict:
    service = AuthService(db)
    user = await service.get_me(user_id)
    return user.model_dump(mode="json")


@router.get("/search", response_model=UserSearchResponse)
async def search_users(
    q: str = Query(..., min_length=1, description="Search query (username)"),
    limit: int = Query(20, ge=1, le=50),
    offset: int = Query(0, ge=0),
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> UserSearchResponse:
    repo = UserRepository(db)

    users = await repo.search(q, limit=limit, offset=offset)
    total = await repo.search_count(q)

    items = [UserProfileResponse.model_validate(u) for u in users]
    return UserSearchResponse(items=items, total=total, limit=limit, offset=offset)


@router.get("/{id}", response_model=UserDetailResponse)
async def get_user(
    id: str,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> UserDetailResponse:
    repo = UserRepository(db)
    friend_service = FriendService(db)

    target_id = uuid.UUID(id)
    user = await repo.get_by_id(target_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    fs = await friend_service.get_friendship_status(user_id, id)
    return UserDetailResponse(
        id=user.id,
        username=user.username,
        avatar=user.avatar,
        bio=user.bio,
        created_at=user.created_at,
        friend_status=fs["status"],
    )


@router.patch("/me", response_model=UserResponse)
async def update_profile(
    body: ProfileUpdateRequest,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> UserResponse:
    repo = UserRepository(db)
    uid = uuid.UUID(user_id)

    if body.nickname is not None and (len(body.nickname.strip()) < 1 or len(body.nickname) > 64):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Nickname must be between 1 and 64 characters",
        )

    if body.bio is not None and len(body.bio) > 500:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Bio must be at most 500 characters",
        )

    user = await repo.update_profile(uid, nickname=body.nickname, bio=body.bio, avatar=body.avatar)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    return UserResponse.model_validate(user)


@router.post("/avatar")
async def upload_avatar(
    file: UploadFile = File(...),
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> dict:
    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File must be an image",
        )

    content = await file.read()
    max_size = 5 * 1024 * 1024  # 5MB
    if len(content) > max_size:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File size must be less than 5MB",
        )

    # Phase 1: local storage — save to static/avatars/
    import os
    avatar_dir = os.path.join("static", "avatars")
    os.makedirs(avatar_dir, exist_ok=True)

    ext = os.path.splitext(file.filename or "avatar.png")[1] or ".png"
    filename = f"{user_id}{ext}"
    filepath = os.path.join(avatar_dir, filename)

    with open(filepath, "wb") as f:
        f.write(content)

    avatar_url = f"/static/avatars/{filename}"

    repo = UserRepository(db)
    uid = uuid.UUID(user_id)
    await repo.update_profile(uid, avatar=avatar_url)

    return {"avatar_url": avatar_url}
