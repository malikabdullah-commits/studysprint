# 05: Polished, phone-friendly UI

**What to build:** Using the frontend-design skill, give all three screens (dashboard, deck page, study mode) a coherent visual design: a calm study app with a warm off-white background and one strong accent colour. In study mode, a big readable card sits in the centre and flips to show the answer, with clear "Got it" / "Missed it" buttons. Everything works on a phone screen. Behaviour does not change: this is a visual pass only.

**Blocked by:** 04 (Study mode with Leitner boxes)

**Status:** resolved

- [x] A plan listing the components is shown and approved before coding
- [x] All three screens share one palette: warm off-white background, one accent colour
- [x] Study mode shows a large centred card that flips (animated) from front to back on "Show answer"
- [x] "Got it" and "Missed it" are large, clearly distinct buttons
- [x] Deck tiles on the dashboard lay out as a responsive grid
- [x] Every screen is usable at 375px wide with no horizontal scroll
- [x] Validation errors are shown next to the field they belong to
- [x] All existing tests still pass, and none are deleted or weakened
- [x] No new npm package without asking first

## Comments

- Design: index-card theme. Paper #F7F5EF, ink #1C2333, red-pen line #C93C3C (also errors), one accent ballpoint blue #2346C9; Atkinson Hyperlegible Next via next/font. Ruled lines and the 3D flip only on the study card (reduced-motion: fade).
- Approved extras: the five-box row on the deck page (stretch goal "cards per box, per deck", `boxCounts` tested first); "Study again" on the summary; forms and the study session reset on fresh navigation (`FreshOnNavigate`, keyed on `router.bfcacheId`) so stale errors don't reappear.
- Checked at 1280px and 375px: no horizontal scroll on any page; Space flips the card and focus moves to "Got it".
