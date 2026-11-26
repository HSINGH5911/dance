# Bhangra AI - API Documentation

## Overview
The Bhangra AI API is built with FastAPI. It provides endpoints for video uploads, choreography breakdown extraction, musical beat timestamps, and user feedback.

## Base URL
- Local Development: `http://localhost:8000`
- API V1 Prefix: `/api/v1`

## Key Endpoints (Planned MVP)
- `POST /api/v1/videos/upload`: Upload a dance routine video.
- `GET /api/v1/videos/{video_id}/status`: Check status of background video processing.
- `GET /api/v1/videos/{video_id}/choreography`: Retrieve count-by-count choreography breakdown and timestamps.
- `PATCH /api/v1/choreography/{choreography_id}`: Review, update, and refine movement classifications and counts.
