# 02: Deploy to Vercel

**What to build:** The app from ticket 01 is live on a public Vercel URL, reading and writing the Supabase database. The student can open the live URL, create a deck and see it on the dashboard. After this, every push to `main` redeploys automatically, so later tickets ship themselves.

**Blocked by:** 01 (Dashboard: create and list decks)

**Status:** ready-for-human

- [ ] The repo is pushed to a public GitHub repository with no `.env*` file or secret in its history
- [ ] The Vercel project is imported from GitHub with the Next.js preset
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set as Vercel environment variables (not in code)
- [ ] `npm run build` passes locally before deploying
- [ ] On the live URL, creating a deck saves it and it appears on the dashboard
- [ ] On the live URL, a duplicate deck name shows "A deck with this name already exists"
