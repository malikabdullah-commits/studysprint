# 04: Study mode with Leitner boxes

**What to build:** The student clicks "Study" on a deck and is shown one card at a time, front first. "Show answer" reveals the back, then they mark it "Got it" or "Missed it". A correct card moves up one box (max 5); a missed card goes back to box 1; the new box is saved to Supabase immediately. Cards are ordered by box ascending, then oldest first, with the order fixed at the start of the session so each card is shown once. After the last card, a "Session complete" summary shows the Got it / Missed it counts and a "Back to deck" link. A deck with no cards shows "Add a card to start studying".

**Blocked by:** 03 (Deck page: add and view cards)

**Status:** ready-for-agent

- [ ] `nextBox(box, correct)` and `studyOrder(cards)` are pure functions written test-first with Vitest
- [ ] Test: a card in box 2 answered correctly moves to box 3
- [ ] Test: a card in box 5 answered correctly stays in box 5
- [ ] Test: a card in box 4 answered wrong goes to box 1
- [ ] Test: a card in box 1 answered wrong stays in box 1
- [ ] Test: given cards in boxes 3, 1, 2, the first card is the box-1 card, then box 2, then box 3
- [ ] Test: two cards in the same box come oldest first (by created_at)
- [ ] `/decks/[id]/study` shows the front only until "Show answer" is clicked, then shows "Got it" and "Missed it"
- [ ] Each answer saves the new box on the server before moving to the next card
- [ ] Reloading mid-session keeps the boxes of the cards already answered
- [ ] After the last card, "Session complete" shows the right Got it and Missed it counts and a "Back to deck" link
- [ ] An empty deck shows "Add a card to start studying" with a link to the deck page
- [ ] The box update is validated on the server (card exists, result is a box from 1 to 5)
