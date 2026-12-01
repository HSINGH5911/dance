from minio import Minio
from app.core.config import settings

_storage_client: Minio | None = None


def get_storage_client() -> Minio:
    """Return a configured MinIO client instance."""
    global _storage_client
    if _storage_client is None:
        _storage_client = Minio(
            endpoint=settings.STORAGE_ENDPOINT,
            access_key=settings.STORAGE_ACCESS_KEY,
            secret_key=settings.STORAGE_SECRET_KEY,
            secure=settings.STORAGE_USE_SSL,
        )
    return _storage_client


def ensure_bucket_exists(bucket_name: str | None = None) -> bool:
    """Ensure that the primary storage bucket exists, creating it if needed."""
    client = get_storage_client()
    target_bucket = bucket_name or settings.STORAGE_BUCKET_NAME
    if not client.bucket_exists(target_bucket):
        client.make_bucket(target_bucket)
        return True
    return False
