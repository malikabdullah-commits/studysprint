# StudySprint — PRD

Status: ready-for-agent

## Problem Statement

Students who need to memorise facts (vocabulary, definitions, formulas) waste study time
re-reading cards they already know and too rarely revisit the ones they keep getting wrong.
Paper flashcards and plain notes don't track which cards are weak. StudySprint is for a single
student, on desktop or phone, who wants to make decks of question/answer cards and study them
so that weak cards come up first.

## Solution

A small web app with no login. The student lands on a dashboard of their decks, creates a deck,
adds cards (front = question, back = answer) and studies a deck. Study mode uses Leitner boxes
1–5: a card answered correctly moves up one box, a card answered wrong goes back to box 1, and
cards in lower boxes are shown first. Progress is saved to Supabase after every answer.

## User Stories

1. As a student, I want to land on a dashboard of my decks, so that I can see what I can study.
2. As a student, I want to see each deck's name and card count on its tile, so that I know how big it is.
3. As a student, I want an "Open" button on each deck tile, so that I can manage its cards.
4. As a student, I want a "Study" button on each deck tile, so that I can start studying in one click.
5. As a new student, I want a friendly empty state when I have no decks, so that I know to create one.
6. As a student, I want to create a deck by typing a name, so that I can group related cards.
7. As a student, I want an error when the deck name is empty, so that I don't create unnamed decks.
8. As a student, I want an error when the deck name is over 80 characters, so that names stay readable.
9. As a student, I want an error when a deck with the same name already exists (ignoring case and spaces), so that my deck list has no duplicates.
10. As a student, I want to open a deck and see all its cards, so that I can review what's in it.
11a. As a student, I want the deck's cards grouped under one heading per box, so that I can see at a glance which cards I know well and which I don't.
11b. As a student, I want each box to say what it means (for example "2 in a row"), so that I understand why a card is in it.
11. As a student, I want to add a card with a front and a back, so that I can build my deck.
12. As a student, I want an error when the front or back is empty, so that every card is complete.
13. As a student, I want an error when the front or back is over 200 characters, so that cards stay short.
14. As a student, I want new cards to start in box 1, so that they are studied first.
15. As a student, I want to start a study session for a deck, so that I can practise its cards.
16. As a student, I want to see only the front first and reveal the back with "Show answer", so that I can test my recall.
17. As a student, I want to mark a card "Got it" or "Missed it", so that the app knows how well I know it.
18. As a student, I want a correct card to move up one box (max 5), so that I see it later in future sessions.
19. As a student, I want a missed card to go back to box 1, so that I see it first next time.
20. As a student, I want cards in lower boxes shown before higher boxes, so that I focus on weak cards.
21. As a student, I want each card shown once per session, so that a session has a clear end.
22. As a student, I want my answer saved immediately, so that leaving mid-session loses nothing.
23. As a student, I want a "Session complete" summary with my Got it / Missed it counts, so that I know how I did.
24. As a student, I want a "Back to deck" link after a session, so that I can add more cards or study again.
25. As a student with an empty deck, I want to see "Add a card to start studying" instead of a study screen, so that I'm not stuck.
26. As a student on a phone, I want every screen to work on a small screen, so that I can study anywhere.

## Acceptance Criteria

Deck creation
- Submitting a deck with an empty or whitespace-only name shows "Name is required" and saves nothing.
- Submitting an 81-character name shows "Name must be 80 characters or less"; an 80-character name is saved.
- With a deck "Spanish" saved, submitting " spanish " shows "A deck with this name already exists" and saves nothing.
- A saved name is stored trimmed and appears on the dashboard with card count 0.

Card creation
- Saving a card with an empty or whitespace-only front shows "Front is required".
- Saving a card with an empty or whitespace-only back shows "Back is required".
- Saving a card with a 201-character front shows "Front must be 200 characters or less" (same for back with "Back …"); 200 characters is accepted.
- A saved card appears in the deck's card list, is in box 1, and the deck's card count on the dashboard goes up by 1.
- The deck page shows a row of the five boxes with how many cards are in each (empty boxes show 0).
- Each box in the row shows a short label (Box 1 "New or missed", Box 2 "1 right", Box 3 "2 in a row", Box 4 "3 in a row", Box 5 "Mastered"), with the rule written under the row, and each box section in the card list shows a one-sentence description of that box. The wording comes from one `boxInfo(box)` table in the leitner module.
- The deck page groups cards under one heading per box ("Box 2 · 3 cards"), box 1 first, oldest first within a box; boxes with no cards are not shown.

Study mode
- A card in box 2 marked "Got it" is saved in box 3.
- A card in box 5 marked "Got it" stays in box 5.
- A card in box 4 marked "Missed it" is saved in box 1.
- Given cards in boxes 3, 1, 2, the first card shown is the box-1 card, then box 2, then box 3.
- Two cards in the same box are shown oldest first (by created_at).
- After the last card, the screen shows "Session complete" with the number of Got it and Missed it answers.
- Opening study mode on a deck with no cards shows "Add a card to start studying".
- Reloading the page mid-session keeps the boxes of cards already answered.

## Implementation Decisions

Screens
- `/` Dashboard: "New deck" form, grid of deck tiles (name, card count, Open, Study), empty state. No statistics or charts.
- `/decks/[id]` Deck page: cards grouped by box (one section per non-empty box, box 1 first, oldest first within a box), "Add card" form, Study button. Grouping is a pure `groupByBox(cards)` in the leitner module, sharing `studyOrder`'s ordering. Above the list, a five-box row shows the count per box from a pure `boxCounts(cards)` (stretch goal: cards per box, per deck).
- `/decks/[id]/study` Study mode: one card at a time, Show answer → Got it / Missed it, then the session summary.

Server boundary
- All database access goes through server code (server actions / server components) using `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`. Nothing in client components touches Supabase.
- Every write is validated on the server with the validation module before hitting the database. The database constraints are a second safety net, not the user-facing check.
- A Supabase unique-violation on deck name is mapped to "A deck with this name already exists" (covers races past the server check).

Modules (the test seams)
- **leitner** (pure, no I/O):
  - `nextBox(box, correct)` → new box number.
  - `studyOrder(cards)` → cards sorted for a session.
- **validate** (pure, no I/O):
  - `validateCard({ front, back })` → `{ ok: true, value }` with trimmed text, or `{ ok: false, errors }` keyed by field.
  - `validateDeckName(name)` → same shape. The uniqueness check is done by the server action against the database, not by this function.
- A thin data-access module wraps the Supabase queries (list decks with card counts, create deck, list cards, create card, update card box).

Leitner rules (exact)
- Boxes are integers 1 to 5. A new card starts in box 1.
- Correct ("Got it"): box becomes `min(box + 1, 5)`.
- Wrong ("Missed it"): box becomes 1.
- Session order: all cards in the deck, sorted by box ascending, then created_at ascending (oldest first). The order is fixed when the session starts, using each card's box at that moment; a card answered during the session is not shown again in that session.
- There are no due dates: higher boxes "come back less often" only because they are shown later in every session.
- The new box is written to the database immediately after each answer.

Data model (Supabase Postgres)

```sql
create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz default now()
);
create unique index decks_name_unique on decks (lower(name));

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz default now()
);

alter table decks enable row level security;
alter table cards enable row level security;
```

RLS is on with no policies, so only the server (secret key) can read or write.

Validation rules
- Text is trimmed before checking; whitespace-only counts as empty.
- Card front and back: required, max 200 characters each.
- Deck name: required, max 80 characters, unique ignoring case.

## Testing Decisions

- Good tests check behaviour through the public function, not internals: given inputs, assert the returned box, order or validation result.
- Tests are written first (red → green) with Vitest.
- **leitner** tests: box 2 correct → 3; box 5 correct → 5; box 4 wrong → 1; box 1 wrong → 1; boxes [3, 1, 2] → box-1 card first; same box ordered by created_at.
- **validate** tests: empty front → "Front is required"; whitespace-only back → "Back is required"; 201-character back rejected; 200 characters accepted; values are trimmed; empty deck name → "Name is required"; 81-character name rejected.
- The data-access module and UI are checked by hand (`npm run dev`) and on the live Vercel URL, not with automated tests, to fit the 2-hour budget.
- A GitHub Actions workflow (`.github/workflows/test.yml`) runs `npm test` on every push, on any branch. It needs no secrets, because the tests mock the database.
- No prior art yet: this is a new repo.

## Out of Scope

- Login, accounts or sharing between users.
- Editing or deleting decks or cards (deleting a deck is a stretch goal).
- Due dates, review intervals or scheduling per box.
- Typed answers or automatic answer checking.
- Images, rich text, import or export.
- Statistics pages, charts, streaks or reminders (cards per box per deck is a stretch goal).
- Any paid service, AI, or API key other than Supabase.

## Further Notes

- 2-hour assignment: if time runs short, cut features, not tests, commits or deploy.
- Deploy to Vercel right after the first ticket works; every later push to main redeploys.
- Supabase free projects pause after inactivity; restore from the dashboard if the live app stops working.
