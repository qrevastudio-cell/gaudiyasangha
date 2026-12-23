# API Documentation

Base URL (local): `http://localhost:5000/api`

## Health
- `GET /health` — Returns `{ ok: true, service: "igs-backend" }`

## Branches
- `GET /api/branches?region=&q=` — Lists all 22 branch records (3 verified + 19 pending placeholders) with optional regional and search filters.
- `GET /api/branches/:id` — Fetches a single branch by `id` or `slug`.

## Sacred Centres
- `GET /api/centres` — Lists all 6 primary holy centres.
- `GET /api/centres/:id` — Fetches a single centre by `id` or `slug`.

## Festivals
- `GET /api/festivals` — Lists published festivals.
- `GET /api/festivals/:id` — Fetches a single festival by `id` or `slug`.

## Contact Enquiries
- `POST /api/contact` — Validates `{ name, email, phone?, subject, message }` via Zod and records the enquiry (`201 Created`).
- `GET /api/contact` — Admin-protected (`Authorization: Bearer <token>`).

## Donations (Phase 2 Preparation)
- `POST /api/donations/create-order` — Prepared for Razorpay order creation (returns `503` until live keys are configured).
- `POST /api/donations/verify` — Verifies Razorpay HMAC SHA256 signature server-side.
- `POST /api/webhooks/razorpay` — Verifies Razorpay webhook signature server-side.
- `GET /api/donations/:id` — Admin-protected donation lookup.
