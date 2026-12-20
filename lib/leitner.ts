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
