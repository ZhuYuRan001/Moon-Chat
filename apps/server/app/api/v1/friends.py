from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user_id
from app.db.session import get_db
from app.schemas.friend import FriendRequestCreate, FriendRequestResponse, FriendRequestWithUser, FriendResponse
from app.services.friend import FriendService

router = APIRouter()


@router.post("/request", response_model=FriendRequestResponse)
async def send_friend_request(
    body: FriendRequestCreate,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> FriendRequestResponse:
    service = FriendService(db)
    return await service.send_request(user_id, str(body.to_user_id))


@router.post("/{request_id}/accept", response_model=FriendRequestResponse)
async def accept_friend_request(
    request_id: str,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> FriendRequestResponse:
    service = FriendService(db)
    return await service.accept_request(user_id, request_id)


@router.post("/{request_id}/reject", response_model=FriendRequestResponse)
async def reject_friend_request(
    request_id: str,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> FriendRequestResponse:
    service = FriendService(db)
    return await service.reject_request(user_id, request_id)


@router.get("/requests", response_model=list[FriendRequestWithUser])
async def get_friend_requests(
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> list[FriendRequestWithUser]:
    service = FriendService(db)
    return await service.get_received_requests(user_id)


@router.get("", response_model=list[FriendResponse])
async def list_friends(
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> list[FriendResponse]:
    service = FriendService(db)
    return await service.get_friends(user_id)
