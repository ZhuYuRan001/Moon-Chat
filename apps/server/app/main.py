from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
import os

from app.api.v1.router import api_router
from app.core.logging import configure_logging

configure_logging()

app = FastAPI(title="MoonChat Server", version="0.1.0-alpha")
app.include_router(api_router, prefix="/api/v1")

# Mount static files for avatar uploads
static_dir = os.path.join(os.path.dirname(__file__), "..", "static")
os.makedirs(static_dir, exist_ok=True)
app.mount("/static", StaticFiles(directory=static_dir), name="static")


@app.get("/health")
async def healthcheck() -> dict[str, str]:
    return {"status": "ok"}
