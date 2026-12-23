# Deployment Guide (Hostinger + Cloudflare)

## 1. Backend Deployment (Node.js Hosting)
1. Upload `backend/` to your Node.js hosting environment (e.g., Hostinger Node.js app).
2. Configure environment variables (`PORT`, `NODE_ENV=production`, `DATABASE_URL`, `FRONTEND_URL`, `JWT_SECRET`).
3. Run:
   ```bash
   npm install --omit=dev
   npx prisma generate
   npx prisma migrate deploy
   npm run build
   npm start
   ```

## 2. Frontend Deployment (Static / Vite Build)
1. Set `VITE_API_BASE_URL` to your production API URL (e.g., `https://api.gaudiyasangha.org/api`) and `VITE_SHOW_PLACEHOLDER_LABELS=false` once client photographs are inserted.
2. Build:
   ```bash
   cd frontend
   npm install
   npm run build
   ```
3. Serve `frontend/dist/` behind Cloudflare Free (HTTPS, caching, DNS).
