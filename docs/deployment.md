# Deployment Notes

## Recommended Deployment

- Backend: Render, Railway, Fly.io, or a container platform running `npm run build --workspace server` then `npm run start --workspace server`.
- Frontend: Vercel, Netlify, or any static host serving `client/dist` after `npm run build --workspace client`.
- Database: MongoDB Atlas.

## Required Environment Variables

Backend:

```bash
MONGODB_URI=mongodb+srv://...
PORT=4000
CLIENT_ORIGIN=https://your-frontend.example
```

Frontend:

```bash
VITE_API_BASE_URL=https://your-api.example/api
```

## Deployment Steps

1. Provision MongoDB Atlas and set `MONGODB_URI` on the backend host.
2. Deploy the backend and confirm `/health` returns `{ "status": "ok" }`.
3. Run the seed command once against the deployed database if demo data is needed.
4. Build the frontend with `VITE_API_BASE_URL` pointing to the deployed API.
5. Deploy the frontend static assets.

## Production Hardening Next Steps

- Add authentication, HR role-based authorization, and audit logging.
- Add rate limits and request tracing.
- Add encrypted backups and retention policies.
- Add salary-change history and approval workflows.
