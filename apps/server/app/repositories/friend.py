import uuid

from sqlalchemy import and_, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.friend import Friend, FriendRequest


class FriendRepository:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db

    # ---- FriendRequest ----

    async def create_request(
        self, from_user_id: uuid.UUID, to_user_id: uuid.UUID
    ) -> FriendRequest:
        req = FriendRequest(from_user_id=from_user_id, to_user_id=to_user_id, status="pending")
        self.db.add(req)
        await self.db.flush()
        await self.db.refresh(req)
        return req

    async def get_request_by_id(self, request_id: uuid.UUID) -> FriendRequest | None:
        result = await self.db.execute(
            select(FriendRequest).where(FriendRequest.id == request_id)
        )
        return result.scalar_one_or_none()

    async def get_pending_request(
        self, from_user_id: uuid.UUID, to_user_id: uuid.UUID
    ) -> FriendRequest | None:
        result = await self.db.execute(
            select(FriendRequest).where(
                and_(
                    FriendRequest.from_user_id == from_user_id,
                    FriendRequest.to_user_id == to_user_id,
                    FriendRequest.status == "pending",
                )
            )
        )
        return result.scalar_one_or_none()

    async def get_received_requests(
        self, user_id: uuid.UUID
    ) -> list[FriendRequest]:
        result = await self.db.execute(
            select(FriendRequest)
            .where(
                and_(
                    FriendRequest.to_user_id == user_id,
                    FriendRequest.status == "pending",
                )
            )
            .order_by(FriendRequest.created_at.desc())
        )
        return list(result.scalars().all())

    async def update_request_status(
        self, request_id: uuid.UUID, status: str
    ) -> FriendRequest | None:
        req = await self.get_request_by_id(request_id)
        if req:
            req.status = status
            await self.db.flush()
        return req

    # ---- Friend ----

    async def add_friend(
        self, user_id: uuid.UUID, friend_id: uuid.UUID
    ) -> Friend:
        friend = Friend(user_id=user_id, friend_id=friend_id)
        self.db.add(friend)
        await self.db.flush()
        await self.db.refresh(friend)
        return friend

    async def are_friends(
        self, user_id: uuid.UUID, friend_id: uuid.UUID
    ) -> bool:
        result = await self.db.execute(
            select(Friend)
            .where(
                or_(
                    and_(Friend.user_id == user_id, Friend.friend_id == friend_id),
                    and_(Friend.user_id == friend_id, Friend.friend_id == user_id),
                )
            )
            .limit(1)
        )
        return result.scalar() is not None

    async def get_friends(self, user_id: uuid.UUID) -> list[Friend]:
        result = await self.db.execute(
            select(Friend)
            .where(Friend.user_id == user_id)
            .order_by(Friend.created_at.desc())
        )
        return list(result.scalars().all())

    async def get_friend_ids(self, user_id: uuid.UUID) -> list[uuid.UUID]:
        friends = await self.get_friends(user_id)
        return [f.friend_id for f in friends]
