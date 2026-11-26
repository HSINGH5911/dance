# Bhangra AI Architecture

Bhangra AI uses a web frontend, API backend, and asynchronous processing pipeline.

1. A dancer uploads a video through the Next.js frontend.
2. FastAPI validates the upload and creates a video record.
3. The video is stored in object storage rather than directly in PostgreSQL.
4. A background Celery worker processes the video.
5. FFmpeg extracts video and audio metadata.
6. Audio analysis identifies beats and musical timing.
7. Pose estimation extracts body landmarks and movement information.
8. AI models interpret observed movements and generate structured choreography descriptions.
9. The results are stored in PostgreSQL and displayed in an interactive choreography interface.
