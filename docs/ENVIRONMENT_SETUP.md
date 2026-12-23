# Environment Setup

## Frontend (`frontend/.env`)
- `VITE_API_BASE_URL` — Backend REST API base URL (default: `http://localhost:5000/api`)
- `VITE_SITE_URL` — Frontend origin URL (default: `http://localhost:5173`)
- `VITE_SHOW_PLACEHOLDER_LABELS` — Set `false` in production once all images are populated

## Backend (`backend/.env`)
- `PORT` — API server port (default: `5000`)
- `NODE_ENV` — `development` | `production` | `test`
- `DATABASE_URL` — MySQL connection string (`mysql://user:pass@host:3306/db`)
- `FRONTEND_URL` — Allowed CORS origin (`http://localhost:5173`)
- `RAZORPAY_KEY_ID` — Phase 2 Razorpay public key
- `RAZORPAY_KEY_SECRET` — Phase 2 Razorpay secret (server-only)
- `RAZORPAY_WEBHOOK_SECRET` — Phase 2 Razorpay webhook secret (server-only)
- `JWT_SECRET` — Admin JWT signing secret
