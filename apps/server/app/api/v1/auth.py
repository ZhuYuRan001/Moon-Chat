from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user_id
from app.db.session import get_db
from app.schemas.auth import AuthLoginRequest, AuthRegisterRequest, RefreshRequest
from app.services.auth import AuthService

router = APIRouter()


@router.post("/register", response_model=dict)
async def register(request: AuthRegisterRequest, db: AsyncSession = Depends(get_db)) -> dict:
    service = AuthService(db)
    tokens, user = await service.register(request)
    return {"access_token": tokens.access_token, "refresh_token": tokens.refresh_token, "user": user.model_dump(mode="json")}


@router.post("/login", response_model=dict)
async def login(request: AuthLoginRequest, db: AsyncSession = Depends(get_db)) -> dict:
    service = AuthService(db)
    tokens, user = await service.login(request)
    return {"access_token": tokens.access_token, "refresh_token": tokens.refresh_token, "user": user.model_dump(mode="json")}


@router.post("/refresh", response_model=dict)
async def refresh(request: RefreshRequest, db: AsyncSession = Depends(get_db)) -> dict:
    service = AuthService(db)
    tokens, user = await service.refresh(request.refresh_token)
    return {"access_token": tokens.access_token, "refresh_token": tokens.refresh_token, "user": user.model_dump(mode="json")}


@router.post("/logout")
async def logout(user_id: str = Depends(get_current_user_id)) -> dict:
    # Token invalidation via blacklist will be implemented in a future sprint.
    return {"status": "ok"}
