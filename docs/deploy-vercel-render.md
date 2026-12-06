# Deploying CareerSync on Vercel (Frontend) + Render (Backend & PostgreSQL)

Both services auto-deploy from `github.com/Meet0369/CareerSync` on every push to `main`.

---

## Step 1: Deploy Backend + PostgreSQL on Render

1. Sign in to [Render](https://dashboard.render.com) with **GitHub (`Meet0369`)**.
2. Click **New +** -> **Blueprint**.
3. Select repository **`Meet0369/CareerSync`** (`render.yaml` at the repo root configures `careersync-db` PostgreSQL and `careersync-api` automatically).
4. When prompted for unsynced environment variables:
   - `CORS_ORIGINS`: temporarily enter `http://localhost:3000` (we will update this to your Vercel URL in Step 3).
   - `FRONTEND_URL`: temporarily enter `http://localhost:3000`.
   - `AI_API_KEY`: *(optional)* paste your Gemini API key, or leave blank to use the built-in fallback engine.
5. Click **Apply** and wait for `careersync-api` to finish building.
6. Copy your backend URL (e.g. `https://careersync-api.onrender.com`) and verify `https://<your-backend>.onrender.com/api/health` returns `{"status":"healthy","service":"CareerSync API"}`.

---

## Step 2: Deploy Frontend on Vercel

1. Sign in to [Vercel](https://vercel.com) with **GitHub (`Meet0369`)**.
2. Click **Add New...** -> **Project** -> import **`Meet0369/CareerSync`**.
3. In **Configure Project**:
   - **Root Directory:** click **Edit** and select **`frontend`**.
   - **Framework Preset:** Next.js (auto-detected).
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_API_URL` = `https://<your-backend>.onrender.com` *(no trailing slash)*
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` = *(optional, if using Google Sign-In)*
5. Click **Deploy**. Once finished, copy your live Vercel URL (e.g. `https://career-sync.vercel.app`).

---

## Step 3: Connect Render CORS to Your Live Vercel URL

1. Open `careersync-api` on Render -> **Environment**.
2. Update:
   - `CORS_ORIGINS` = `https://<your-vercel-domain>.vercel.app` *(no trailing slash)*
   - `FRONTEND_URL` = `https://<your-vercel-domain>.vercel.app`
3. Save changes (Render restarts the backend automatically), then open your live `https://<your-vercel-domain>.vercel.app` link!
