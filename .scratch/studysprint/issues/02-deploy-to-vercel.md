# 02: Deploy to Vercel

**What to build:** The app from ticket 01 is live on a public Vercel URL, reading and writing the Supabase database. The student can open the live URL, create a deck and see it on the dashboard. After this, every push to `main` redeploys automatically, so later tickets ship themselves.

**Blocked by:** 01 (Dashboard: create and list decks)

**Status:** resolved

- [x] The repo is pushed to a public GitHub repository with no `.env*` file or secret in its history
- [x] The Vercel project is imported from GitHub with the Next.js preset
- [x] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set as Vercel environment variables (not in code)
- [x] `npm run build` passes locally before deploying
- [x] On the live URL, creating a deck saves it and it appears on the dashboard
- [x] On the live URL, a duplicate deck name shows "A deck with this name already exists"

## Comments

- Deployed: https://studysprint-flame.vercel.app/ (Vercel, auto-deploys on push to `main`). Env vars `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set in Vercel; Supabase Vercel integration deliberately not used so only the two server-side variables exist.
