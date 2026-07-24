GardenMate — Gemma 4 Hackathon demo

Overview

GardenMate is a full‑stack demo: a smart garden assistant that tracks plants, shows simple telemetry, and provides AI-like advice (rule-based) for watering and light.

Quick dev

1. Backend (local dev): cd backend && npm install && npm run dev
2. Frontend: cd frontend && npm install && npm run dev

To deploy both frontend and backend on Vercel (recommended for hackathon):
- The repo includes serverless API endpoints under /api that implement the backend logic. Deploy the repository root to Vercel and the frontend will be served with the API available at /api/*.
- In production you should replace the in-memory/file-based store with a managed DB (Supabase, Postgres, or Vercel KV) for persistence.

Docker (backend only): docker build -t gardenmate-backend ./backend && docker run -p 3000:3000 gardenmate-backend

Features
- REST API for plants (CRUD) via serverless functions
- Simple advice engine based on plant type, soil moisture, and sunlight
- React frontend (Vite) that lists plants and requests advice

Notes
- The serverless API uses a module-scoped in-memory store seeded from backend/garden.json for demo purposes. On Vercel, filesystem writes are ephemeral — for persistent data use an external DB.

Vercel deployment steps
1. Create a Vercel account and connect your GitHub repo.
2. Add the repo and select the project root for deployment.
3. Add the following environment variables in the Vercel project settings:
   - SUPABASE_URL = <your-supabase-url>
   - SUPABASE_SERVICE_ROLE_KEY = <your-service-role-key>  (server-side only; keep secret)
   - SUPABASE_ANON_KEY = <your-anon-key> (used by serverless if needed)
   - VITE_SUPABASE_URL = same as SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY = your anon key
4. Verify the build command (Vercel will run the frontend build) and the output directory. Vercel will serve API functions from /api.
5. Deploy and visit the site. The API will be available at /api/plants and /api/advice.

Supabase setup
1. Create a Supabase project at https://app.supabase.com
2. Open SQL editor and run the SQL in supabase_schema.sql to create the plants table
3. Copy the project URL and anon/service_role keys into Vercel env vars above
4. (Optional) Enable Row Level Security and add policies to restrict access to authenticated users; see supabase_schema.sql for sample policy snippets.

Project defense (elevator pitch + talking points)

Elevator pitch (20s): GardenMate is a lightweight smart-garden assistant that helps home gardeners maintain healthy plants by tracking moisture and sunlight and giving concise, actionable advice. It’s built for quick deployment (serverless + static frontend) so judges can try it instantly.

Architecture (30s):
- Frontend: Vite + React UI served as a static site.
- Backend: Serverless API endpoints under /api (Vercel) implementing CRUD and an advice engine.
- Data: Demo uses a small JSON seed; recommend Supabase/Postgres for production.

Demo script (60s):
1. Open the app, show the Plants list.
2. Select a plant and click "Get advice" — show recommendations change based on moisture/sunlight.
3. Create a new plant (use API) and show how advice adapts.

Key technical decisions (30s):
- Vite + React for fast client development and quick UI iteration.
- Serverless APIs for zero-infra deployment and easy scaling at hackathon pace.
- Rule-based advice now; easy to replace with an LLM or ML model later.

Risks & mitigations (30s):
- Ephemeral storage on Vercel — mitigate by using Supabase/Vercel KV for persistence.
- Cold-starts for serverless functions — minimize work in handlers and use warm-up if needed.

Potential extensions (30s):
- Integrate local IoT sensors (ESP32) to stream real telemetry.
- Add ML model for plant disease detection from images.
- Add authentication and user accounts, per-user garden data.

FAQ prep (short answers):
- Q: How is data stored? A: Demo uses seeded JSON for quick deploy; use Supabase for production persistence.
- Q: How would you add an LLM? A: Replace advice endpoint to call an LLM with context and constraints; cache results.

Contact / Next steps
- If you want, deploy to Vercel now and I’ll prepare a 3-slide demo and speaker notes.