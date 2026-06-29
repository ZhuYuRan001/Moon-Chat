from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    app_name: str = "MoonChat Server"
    app_version: str = "0.1.0-alpha"

    database_url: str = (
        "postgresql+asyncpg://moonchat:moonchat@localhost:5432/moonchat"
    )
    database_url_sync: str = (
        "postgresql://moonchat:moonchat@localhost:5432/moonchat"
    )

    jwt_secret_key: str = "moonchat-dev-secret-change-in-production"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 7


@lru_cache
def get_settings() -> Settings:
    return Settings()
