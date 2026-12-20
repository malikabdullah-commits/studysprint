# 01: Dashboard: create and list decks

**What to build:** A student opens the app and lands on a dashboard. They can type a deck name and create a deck, which is saved in Supabase and appears as a tile showing its name, its card count (0 for now), an "Open" button and a "Study" button. With no decks, the dashboard shows a friendly empty state inviting them to create one. Deck names are validated on the server: required, max 80 characters, and unique ignoring case and surrounding spaces. This ticket also sets up the project skeleton (Next.js App Router + TypeScript, Tailwind, Vitest, the Supabase server client) and provides the schema SQL from the spec, including the unique index on the lowercased deck name. Database access happens only in server code using `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work
- [ ] Schema SQL (decks + cards tables, unique index on `lower(name)`, RLS enabled on both) is in the repo, ready to run in the Supabase SQL editor
- [ ] `/` shows a "New deck" form and the list of deck tiles, newest-first or alphabetical (pick one and be consistent)
- [ ] With no decks, the dashboard shows an empty state prompting to create the first deck
- [ ] Each tile shows the deck name, its card count, an "Open" link to `/decks/[id]` and a "Study" link to `/decks/[id]/study` (target pages may be placeholders until tickets 03/04)
- [ ] Empty or whitespace-only name shows "Name is required" and saves nothing
- [ ] 81-character name shows "Name must be 80 characters or less"; 80 characters is saved
- [ ] With "Spanish" saved, " spanish " shows "A deck with this name already exists" and saves nothing (server check, plus a database unique-violation mapped to the same message)
- [ ] Names are stored trimmed
- [ ] `validateDeckName` is written test-first with Vitest: empty, whitespace-only, 80 vs 81 characters, trimming
- [ ] No Supabase access or secret key in any client component
