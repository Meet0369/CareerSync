# Deploying CareerSync Live on Railway via GitHub

This guide deploys **CareerSync** (`github.com/Meet0369/CareerSync`) to [Railway](https://railway.com) with automatic deployments on every push to `main`.

Because CareerSync is a monorepo with a FastAPI backend, a Next.js frontend, and a PostgreSQL database, you create **3 services** inside one Railway project.

---

## 1. Create the Railway Project & PostgreSQL

1. Sign in to [Railway](https://railway.com) using your **GitHub (`Meet0369`)** account.
2. Click **New Project** -> **Database** -> **Add PostgreSQL**.

---

## 2. Deploy the Backend Service (`backend/`)

1. In the same Railway project, click **+ Create** -> **GitHub Repo** -> select **`Meet0369/CareerSync`**.
2. Open the new service's **Settings**:
   - **Root Directory:** `backend` (Railway will automatically pick up `backend/railway.toml` and `backend/Dockerfile`).
   - **Networking -> Public Networking:** click **Generate Domain** (e.g. `https://careersync-backend-production.up.railway.app`).
3. Open **Variables** on the `backend` service and add:
   - `APP_ENV` = `production`
   - `DATABASE_URL` = `${{Postgres.DATABASE_URL}}` (use Railway's **Add Reference** button to link the PostgreSQL service)
   - `JWT_SECRET` = a strong random string of **at least 32 characters** (required in `production`; the backend refuses to start with the dev default or `< 32` characters)
   - `ENABLE_DEMO_LOGIN` = `true` (set to `false` if you want to disable the 1-click demo account)
   - `AI_API_KEY` = *(optional)* your Gemini API key
   - `CORS_ORIGINS` = `https://<your-frontend-domain>.up.railway.app` *(update this as soon as you generate the frontend domain in Step 3)*
   - `FRONTEND_URL` = `https://<your-frontend-domain>.up.railway.app`
4. Verify `/api/health` returns `{"status": "healthy", "service": "CareerSync API"}`.

---

## 3. Deploy the Frontend Service (`frontend/`)

1. In the same Railway project, click **+ Create** -> **GitHub Repo** -> select **`Meet0369/CareerSync`** again.
2. Open the new service's **Settings**:
   - **Root Directory:** `frontend` (Railway will automatically pick up `frontend/railway.toml` and `frontend/Dockerfile`).
   - **Networking -> Public Networking:** click **Generate Domain** (e.g. `https://careersync-frontend-production.up.railway.app`).
3. Open **Variables** on the `frontend` service and add **before building** (since `frontend/Dockerfile` bakes `NEXT_PUBLIC_*` at build time):
   - `NEXT_PUBLIC_API_URL` = `https://<your-backend-domain>.up.railway.app` *(no trailing slash)*
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` = *(optional, must match `GOOGLE_CLIENT_ID` on the backend)*
4. Trigger a **Redeploy** on the `frontend` service if you added `NEXT_PUBLIC_API_URL` after the first build.
5. Go back to the `backend` service's **Variables**, set `CORS_ORIGINS` and `FRONTEND_URL` to your exact frontend `https://...up.railway.app` domain, and let it redeploy.

---

## 4. Automatic Deployments from GitHub

Both services are connected to the `main` branch of `Meet0369/CareerSync`:
- Every `git push origin main` automatically runs `.github/workflows/ci.yml` on GitHub and triggers Railway to rebuild and deploy any changed service.
