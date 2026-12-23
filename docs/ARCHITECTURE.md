# System Architecture

## Overview

The platform enforces strict separation between presentation (`frontend/`) and business/data logic (`backend/`).

- **Frontend (`frontend/`)**:
  - React 19 + Vite + TypeScript + Tailwind CSS v4 + React Router DOM.
  - GSAP + ScrollTrigger for editorial scroll choreography; Framer Motion for UI transitions.
  - All external data flows through `src/services/api.ts` using `VITE_API_BASE_URL`.
  - All imagery is centralized in `src/constants/imageAssets.ts` and rendered via `ImagePlaceholder.tsx`.

- **Backend (`backend/`)**:
  - Express.js + TypeScript + Zod + Prisma ORM (MySQL).
  - Security middleware: `helmet`, `cors` (restricted to `FRONTEND_URL`), `express-rate-limit`, centralized error handler, and admin route guard (`requireAdminAuth`).
  - Graceful fallback to verified static catalog (`verifiedCatalog.ts`) when `DATABASE_URL` is unset in local preview mode.
