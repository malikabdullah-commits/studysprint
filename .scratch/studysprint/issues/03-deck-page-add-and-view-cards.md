# 03: Deck page: add and view cards

**What to build:** From the dashboard, the student opens a deck and sees its name and every card in it (front, back and current box). An "Add card" form takes a front (question) and back (answer); valid cards are saved in Supabase in box 1 and appear in the list, and the deck's card count on the dashboard goes up. Card text is validated on the server with the exact messages from the spec. The page links back to the dashboard and has a "Study" button.

**Blocked by:** 01 (Dashboard: create and list decks)

**Status:** resolved

- [x] `/decks/[id]` shows the deck name, its cards (front, back, box) and an "Add card" form
- [x] An unknown deck id shows a not-found page
- [x] Empty or whitespace-only front shows "Front is required"; same for back with "Back is required"
- [x] A 201-character front shows "Front must be 200 characters or less"; same for back with "Back …"; 200 characters is accepted
- [x] Front and back are stored trimmed
- [x] A saved card is in box 1 and appears in the list without a manual refresh
- [x] The deck's card count on the dashboard reflects the new card
- [x] `validateCard` is written test-first with Vitest, covering at least: empty front, whitespace-only back, 201-character back rejected, 200 characters accepted, trimming
- [x] Database access stays in server code

## Comments

- Change requested after ticket 04 testing: the deck page groups cards under one heading per box ("Box 2 · 3 cards"), box 1 first, oldest first within a box, empty boxes hidden. Built on branch `ticket-4` (`feat: group deck cards by box`) with `groupByBox` tested in `lib/leitner.test.ts`. Spec updated to match.
