import uuid

from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user import User
from app.repositories.friend import FriendRepository
from app.repositories.user import UserRepository
from app.schemas.friend import (
    FriendRequestResponse,
    FriendRequestWithUser,
    FriendResponse,
)


class FriendService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.friend_repo = FriendRepository(db)
        self.user_repo = UserRepository(db)

    async def send_request(
        self, from_user_id: str, to_user_id: str
    ) -> FriendRequestResponse:
        from_id = uuid.UUID(from_user_id)
        to_id = uuid.UUID(to_user_id)

        if from_id == to_id:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot send friend request to yourself",
            )

        target_user = await self.user_repo.get_by_id(to_id)
        if not target_user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="User not found"
            )

        already_friends = await self.friend_repo.are_friends(from_id, to_id)
        if already_friends:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT, detail="Already friends"
            )

        existing = await self.friend_repo.get_pending_request(from_id, to_id)
        if existing:
            return FriendRequestResponse.model_validate(existing)

        # Check reverse direction too (the other user already sent a request)
        reverse = await self.friend_repo.get_pending_request(to_id, from_id)
        if reverse:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="This user has already sent you a friend request",
            )

        req = await self.friend_repo.create_request(from_id, to_id)
        return FriendRequestResponse.model_validate(req)

    async def accept_request(
        self, user_id: str, request_id: str
    ) -> FriendRequestResponse:
        uid = uuid.UUID(user_id)
        rid = uuid.UUID(request_id)

        req = await self.friend_repo.get_request_by_id(rid)
        if not req:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Request not found"
            )
        if req.to_user_id != uid:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to accept this request",
            )
        if req.status != "pending":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Request is already {req.status}",
            )

        req = await self.friend_repo.update_request_status(rid, "accepted")
        # Create bidirectional friendship
        await self.friend_repo.add_friend(req.from_user_id, req.to_user_id)
        await self.friend_repo.add_friend(req.to_user_id, req.from_user_id)
        return FriendRequestResponse.model_validate(req)

    async def reject_request(
        self, user_id: str, request_id: str
    ) -> FriendRequestResponse:
        uid = uuid.UUID(user_id)
        rid = uuid.UUID(request_id)

        req = await self.friend_repo.get_request_by_id(rid)
        if not req:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Request not found"
            )
        if req.to_user_id != uid:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to reject this request",
            )
        if req.status != "pending":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Request is already {req.status}",
            )

        req = await self.friend_repo.update_request_status(rid, "rejected")
        return FriendRequestResponse.model_validate(req)

    async def get_received_requests(
        self, user_id: str
    ) -> list[FriendRequestWithUser]:
        uid = uuid.UUID(user_id)
        requests = await self.friend_repo.get_received_requests(uid)

        result: list[FriendRequestWithUser] = []
        for req in requests:
            from_user = await self.user_repo.get_by_id(req.from_user_id)
            result.append(
                FriendRequestWithUser(
                    id=req.id,
                    from_user_id=req.from_user_id,
                    to_user_id=req.to_user_id,
                    status=req.status,
                    created_at=req.created_at,
                    from_username=from_user.username if from_user else "Unknown",
                    from_avatar=from_user.avatar if from_user else None,
                )
            )
        return result

    async def get_friends(self, user_id: str) -> list[FriendResponse]:
        uid = uuid.UUID(user_id)
        friends = await self.friend_repo.get_friends(uid)

        result: list[FriendResponse] = []
        for f in friends:
            friend_user = await self.user_repo.get_by_id(f.friend_id)
            result.append(
                FriendResponse(
                    id=f.id,
                    user_id=f.user_id,
                    friend_id=f.friend_id,
                    created_at=f.created_at,
                    username=friend_user.username if friend_user else "Unknown",
                    avatar=friend_user.avatar if friend_user else None,
                    bio=friend_user.bio if friend_user else None,
                )
            )
        return result

    async def get_friendship_status(
        self, user_id: str, target_id: str
    ) -> dict:
        uid = uuid.UUID(user_id)
        tid = uuid.UUID(target_id)

        if uid == tid:
            return {"status": "self"}

        are_friends = await self.friend_repo.are_friends(uid, tid)
        if are_friends:
            return {"status": "friend"}

        pending_sent = await self.friend_repo.get_pending_request(uid, tid)
        if pending_sent:
            return {"status": "pending_sent"}

        pending_received = await self.friend_repo.get_pending_request(tid, uid)
        if pending_received:
            return {"status": "pending_received"}

        return {"status": "none"}
