from fastapi import APIRouter

router = APIRouter()


@router.get("/session")
async def get_session() -> dict[str, object | None]:
    return {"data": None, "request_id": "req_placeholder"}
