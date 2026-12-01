Bhangra AI
Understand the moves. Learn the routine. Own the performance.

Bhangra AI is an AI-powered choreography learning platform that helps
dancers break down Bhangra routines into understandable, count-by-count
instructions.

Dancers can upload a video of an individual performance or choreography
segment and receive a structured breakdown of observed movements,
timestamps, sections, and musical counts. Instead of repeatedly watching
a video and trying to figure out each movement, dancers get a more
organized way to understand, practice, and learn choreography.

The initial focus is on collegiate Bhangra teams and individual dancers,
with the long-term goal of making choreography analysis and dance
practice more accessible through AI.
Core Features
Initial MVP

- Video upload: Upload Bhangra choreography videos in supported
  formats.
- Choreography breakdown: Generate structured descriptions of
  observed movements.
- Count-based segmentation: Organize choreography into musical
  counts, initially using an 8-count structure.
- Timestamp navigation: Connect individual movements to their
  corresponding moments in the video.
- AI-assisted editing: Review, correct, and refine AI-generated
  choreography descriptions.
- Processing status: Track video processing and analysis progress.
  Future Features
- Compare a dancer's performance against a reference routine.
- Identify differences in timing, movement, and execution.
- Provide personalized practice feedback.
- Support team-based choreography libraries and collaboration.
- Build a verified Bhangra movement dataset to improve recognition.
  Tech Stack
  Layer Technology
  Frontend Next.js, React, TypeScript, Tailwind CSS
  UI Components shadcn/ui, Lucide
  Backend Python, FastAPI
  Database PostgreSQL
  ORM and migrations SQLAlchemy, Alembic
  Background jobs Celery, Redis
  Video processing FFmpeg, FFprobe
  Pose estimation MediaPipe
  Audio analysis Librosa
  Machine learning NumPy, SciPy, Pandas, XGBoost
  Object storage MinIO locally; Cloudflare R2 planned
  Infrastructure Docker, Docker Compose
  Architecture
  Bhangra AI uses a web frontend, API backend, and asynchronous processing
  pipeline.

1. A dancer uploads a video through the Next.js frontend.
2. FastAPI validates the upload and creates a video record.
3. The video is stored in object storage rather than directly in
   PostgreSQL.
4. A background Celery worker processes the video.
5. FFmpeg extracts video and audio metadata.
6. Audio analysis identifies beats and musical timing.
7. Pose estimation extracts body landmarks and movement information.
8. AI models interpret observed movements and generate structured
   choreography descriptions.
9. The results are stored in PostgreSQL and displayed in an interactive
   choreography interface.
   Video analysis runs asynchronously so large uploads and computationally
   expensive tasks do not block normal API requests.
   Repository Structure
   bhangra-ai/
   ├── frontend/
   │ ├── src/
   │ │ ├── app/
   │ │ ├── components/
   │ │ ├── hooks/
   │ │ ├── lib/
   │ │ └── types/
   │ └── package.json
   │
   ├── backend/
   │ ├── app/
   │ │ ├── api/
   │ │ │ └── v1/
   │ │ ├── core/
   │ │ ├── db/
   │ │ ├── models/
   │ │ ├── schemas/
   │ │ ├── services/
   │ │ ├── workers/
   │ │ └── main.py
   │ ├── alembic/
   │ ├── tests/
   │ └── pyproject.toml
   │
   ├── ml/
   │ ├── audio/
   │ ├── pose/
   │ ├── segmentation/
   │ ├── classification/
   │ ├── interpretation/
   │ ├── evaluation/
   │ └── experiments/
   │
   ├── data/
   │ ├── samples/
   │ └── annotations/
   │
   ├── infrastructure/
   │ └── docker/
   │
   ├── docs/
   │ ├── architecture.md
   │ ├── api.md
   │ └── dataset.md
   │
   ├── docker-compose.yml
   ├── .env.example
   ├── .gitignore
   └── README.md
   Local Development
   Prerequisites

- Node.js and npm
- Python 3.12
- uv
- Docker and Docker Compose
- FFmpeg and FFprobe
- Git

1. Clone the repository
   git clone <repository-url>
   cd bhangra-ai
2. Configure environment variables
   cp .env.example .env
   Update the environment variables for your local setup. Never commit
   .env or expose secret keys through frontend environment variables.
3. Start local infrastructure
   docker compose up -d
   This starts the local PostgreSQL database, Redis instance, and object
   storage service, if configured in Docker Compose.
4. Start the backend
   cd backend
   uv sync
   uv run uvicorn app.main:app --reload --port 8000
   API documentation:

http://localhost:8000/docs

5. Start the frontend
   In another terminal:
   cd frontend
   npm install
   npm run dev
   Frontend:

http://localhost:3000
Development Roadmap

- [ ] Initialize the monorepo and development infrastructure.
- [ ] Implement database models and migrations.
- [ ] Build video upload and object storage integration.
- [ ] Implement asynchronous video processing.
- [ ] Extract audio and musical timing.
- [ ] Implement pose estimation and movement segmentation.
- [ ] Develop structured choreography generation.
- [ ] Build an interactive choreography review interface.
- [ ] Pilot with collegiate Bhangra dancers and teams.
- [ ] Explore performance comparison and feedback.
      Product Principles
- Accuracy over assumptions: Describe movements that are actually
  observed. Do not invent traditional Bhangra step names when the
  model cannot confidently identify them.
- Human in the loop: Dancers should be able to review and correct
  AI-generated choreography.
- Performance-focused: The product should help dancers learn
  routines, not overwhelm them with unnecessary dashboards.
- Respect for the culture: Develop Bhangra terminology and
  movement classifications with knowledgeable dancers and instructors.
- Privacy and consent: Uploaded videos should remain private by
  default. Videos must not be used for model training without explicit
  permission.
  Current Status
  Bhangra AI is in early development. The first milestone is a working
  video upload, storage, and processing pipeline. AI-powered choreography
  breakdown will be introduced incrementally as the video-processing
  foundation is established.
