from fastapi import APIRouter

router = APIRouter()


@router.get("/me")
async def get_me() -> dict[str, object | None]:
    return {"data": None, "request_id": "req_placeholder"}
