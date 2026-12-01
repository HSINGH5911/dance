from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.redis import get_redis_client, close_redis_client
from app.core.storage import get_storage_client, ensure_bucket_exists
from app.db.session import get_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: ensure storage bucket exists if MinIO is accessible
    try:
        ensure_bucket_exists()
    except Exception:
        pass
    yield
    # Shutdown: close redis connections
    await close_redis_client()


app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Choreography analysis and learning platform",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "service": settings.PROJECT_NAME,
        "environment": settings.ENVIRONMENT,
        "status": "healthy",
    }


@app.get("/health")
async def health_check(db: AsyncSession = Depends(get_db)):
    """Comprehensive health check endpoint verifying DB, Redis, and MinIO."""
    # 1. Check PostgreSQL
    db_status = "disconnected"
    try:
        await db.execute(text("SELECT 1"))
        db_status = "connected"
    except Exception as e:
        db_status = f"error: {str(e)}"

    # 2. Check Redis
    redis_status = "disconnected"
    try:
        client = get_redis_client()
        pong = await client.ping()
        if pong:
            redis_status = "connected"
    except Exception as e:
        redis_status = f"error: {str(e)}"

    # 3. Check MinIO Storage
    storage_status = "disconnected"
    try:
        s_client = get_storage_client()
        s_client.list_buckets()
        storage_status = "connected"
    except Exception as e:
        storage_status = f"error: {str(e)}"

    overall_healthy = (
        db_status == "connected"
        and redis_status == "connected"
        and storage_status == "connected"
    )

    return {
        "status": "ok" if overall_healthy else "degraded",
        "database": db_status,
        "redis": redis_status,
        "storage": storage_status,
    }
