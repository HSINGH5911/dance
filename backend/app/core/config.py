from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

# Determine project root path
BASE_DIR = Path(__file__).resolve().parent.parent.parent


class Settings(BaseSettings):
    # Application
    PROJECT_NAME: str = "Bhangra AI"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    SECRET_KEY: str = "change-this-in-production"
    API_V1_STR: str = "/api/v1"

    # Database (PostgreSQL)
    POSTGRES_SERVER: str = "localhost"
    POSTGRES_PORT: int = 5432
    POSTGRES_USER: str = "bhangra"
    POSTGRES_PASSWORD: str = "bhangrapassword"
    POSTGRES_DB: str = "bhangra_ai"
    DATABASE_URL: str = (
        "postgresql+asyncpg://bhangra:bhangrapassword@localhost:5432/bhangra_ai"
    )

    # Redis / Celery
    REDIS_URL: str = "redis://localhost:6379/0"
    CELERY_BROKER_URL: str = "redis://localhost:6379/0"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379/1"

    # Object Storage (MinIO)
    STORAGE_ENDPOINT: str = "localhost:9000"
    STORAGE_ACCESS_KEY: str = "minioadmin"
    STORAGE_SECRET_KEY: str = "minioadmin"
    STORAGE_BUCKET_NAME: str = "bhangra-videos"
    STORAGE_USE_SSL: bool = False

    model_config = SettingsConfigDict(
        env_file=[str(BASE_DIR.parent / ".env"), str(BASE_DIR / ".env"), ".env"],
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
