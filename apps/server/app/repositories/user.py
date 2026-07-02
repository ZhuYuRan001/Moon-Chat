import uuid

from sqlalchemy import or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user import User


class UserRepository:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db

    async def get_by_email(self, email: str) -> User | None:
        result = await self.db.execute(select(User).where(User.email == email))
        return result.scalar_one_or_none()

    async def get_by_username(self, username: str) -> User | None:
        result = await self.db.execute(select(User).where(User.username == username))
        return result.scalar_one_or_none()

    async def get_by_id(self, user_id: uuid.UUID) -> User | None:
        result = await self.db.execute(select(User).where(User.id == user_id))
        return result.scalar_one_or_none()

    async def create(self, email: str, username: str, password_hash: str) -> User:
        user = User(email=email, username=username, password_hash=password_hash)
        self.db.add(user)
        await self.db.flush()
        await self.db.refresh(user)
        return user

    async def search(
        self, query: str, exclude_ids: list[uuid.UUID] | None = None, limit: int = 20, offset: int = 0
    ) -> list[User]:
        stmt = select(User).where(
            or_(
                User.username.ilike(f"%{query}%"),
            )
        )
        if exclude_ids:
            stmt = stmt.where(User.id.notin_(exclude_ids))
        stmt = stmt.order_by(User.username).limit(limit).offset(offset)
        result = await self.db.execute(stmt)
        return list(result.scalars().all())

    async def search_count(
        self, query: str, exclude_ids: list[uuid.UUID] | None = None
    ) -> int:
        from sqlalchemy import func

        stmt = select(func.count(User.id)).where(
            or_(
                User.username.ilike(f"%{query}%"),
            )
        )
        if exclude_ids:
            stmt = stmt.where(User.id.notin_(exclude_ids))
        result = await self.db.execute(stmt)
        return result.scalar_one()

    async def update_profile(
        self,
        user_id: uuid.UUID,
        *,
        nickname: str | None = None,
        bio: str | None = None,
        avatar: str | None = None,
    ) -> User | None:
        user = await self.get_by_id(user_id)
        if not user:
            return None
        if nickname is not None:
            user.username = nickname
        if bio is not None:
            user.bio = bio
        if avatar is not None:
            user.avatar = avatar
        await self.db.flush()
        await self.db.refresh(user)
        return user
