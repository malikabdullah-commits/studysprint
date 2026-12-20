/** Leitner boxes run from 1 (study most) to 5 (study least). */
export const MIN_BOX = 1;
export const MAX_BOX = 5;

/** True for a valid box number: a whole number from 1 to 5. */
export function isBox(value: number): boolean {
  return Number.isInteger(value) && value >= MIN_BOX && value <= MAX_BOX;
}

/** The box a card moves to: up one if correct (max 5), back to 1 if wrong. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

/** Cards in study order: lowest box first, then oldest first. Returns a new array. */
export function studyOrder<T extends { box: number; createdAt: string }>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) => a.box - b.box || Date.parse(a.createdAt) - Date.parse(b.createdAt),
  );
}

/** Cards grouped by box, box 1 first, oldest first within a box. Empty boxes are left out. */
export function groupByBox<T extends { box: number; createdAt: string }>(
  cards: T[],
): { box: number; cards: T[] }[] {
  const groups: { box: number; cards: T[] }[] = [];
  for (const card of studyOrder(cards)) {
    const last = groups.at(-1);
    if (last?.box === card.box) last.cards.push(card);
    else groups.push({ box: card.box, cards: [card] });
  }
  return groups;
}

/** How many cards sit in each of the five boxes, empty boxes included. */
export function boxCounts(cards: { box: number }[]): { box: number; count: number }[] {
  const boxes = Array.from({ length: MAX_BOX - MIN_BOX + 1 }, (_, i) => MIN_BOX + i);
  return boxes.map((box) => ({ box, count: cards.filter((c) => c.box === box).length }));
}

/** Order for the next session, using the boxes saved this session (cards not answered keep their box). */
export function nextSessionOrder<T extends { id: string; box: number; createdAt: string }>(
  cards: T[],
  savedBoxes: ReadonlyMap<string, number>,
): T[] {
  return studyOrder(cards.map((c) => ({ ...c, box: savedBoxes.get(c.id) ?? c.box })));
}
