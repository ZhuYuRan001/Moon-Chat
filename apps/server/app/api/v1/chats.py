from fastapi import APIRouter

router = APIRouter()


@router.get("")
async def list_chats() -> dict[str, object]:
    return {"data": [], "request_id": "req_placeholder"}
