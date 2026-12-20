# 06: Explain what each box means

**What to build:** On the deck page, tell the student what each Leitner box means. Each cell of the five-box row shows a short label under "Box N", and a line under the row explains the rule. Each box section in the card list shows a one-sentence description under its heading. The wording comes from one shared table in the leitner module, so both places always agree. It describes streaks of right answers, never due dates, because the app has none.

**Blocked by:** 05 (Polished, phone-friendly UI)

**Status:** resolved

- [x] A plan with the wording for each box is shown and approved before coding
- [x] `boxInfo(box)` returns a short label and a description for boxes 1 to 5, written test-first
- [x] Test: every box from 1 to 5 has a label and a description
- [x] Test: box 1 says missed cards land there and are studied first
- [x] Test: box 5 says "four or more" right answers in a row
- [x] Test: a box outside 1 to 5 throws
- [x] The five-box row shows each box's short label and a one-line rule under the row
- [x] Each box section in the card list shows that box's description
- [x] The labels fit five columns at 375px with no horizontal scroll
- [x] All existing tests still pass, and none are deleted or weakened
