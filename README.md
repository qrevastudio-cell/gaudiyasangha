# gaudiyasangha

Official web platform for **International Gaudiya Sangha**, structured as an independently deployable **Frontend** and **Backend** monorepo.

## Architecture Overview

```text
international-gaudiya-sangha/
├── frontend/   # React 19 + Vite + TypeScript + Tailwind CSS + GSAP + Framer Motion
├── backend/    # Node.js + Express + TypeScript + Prisma ORM (MySQL) + Zod
├── docs/       # Architecture, API, Database Schema, Deployment, Env & Image guides
├── LICENSE     # GNU General Public License v3
└── README.md
```

- **Frontend (`frontend/`)**: Handles UI, routing, scroll-driven storytelling, and REST API communication via `VITE_API_BASE_URL`. All image paths are centralized in `frontend/src/constants/imageAssets.ts`.
- **Backend (`backend/`)**: Handles REST API endpoints, Zod validation, Prisma MySQL persistence, rate limiting, CORS, and Phase 2 Razorpay preparation.

## Local Development

### 1. Frontend (`http://localhost:5173`)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### 2. Backend (`http://localhost:5000`)

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npm run dev
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Environment Setup](docs/ENVIRONMENT_SETUP.md)
- [Image Asset Guide](docs/IMAGE_ASSET_GUIDE.md)

## License

Licensed under the GNU General Public License v3. See [LICENSE](LICENSE).
