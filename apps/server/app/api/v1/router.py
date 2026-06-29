from fastapi import APIRouter

from app.api.v1 import auth, chats, friends, profile

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(profile.router, prefix="/users", tags=["profile"])
api_router.include_router(friends.router, prefix="/friends", tags=["friends"])
api_router.include_router(chats.router, prefix="/chats", tags=["chats"])
