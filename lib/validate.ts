export const DECK_NAME_MAX = 80;
export const CARD_TEXT_MAX = 200;

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

/** A form value as a trimmed string; anything that isn't a string counts as empty. */
function toTrimmedString(input: unknown): string {
  return typeof input === "string" ? input.trim() : "";
}

/** Length in characters (code points), matching Postgres char_length, so an emoji counts as 1. */
function charLength(text: string): number {
  return [...text].length;
}

/** The error for one required text field, or undefined if it's fine. */
function textError(label: string, text: string, max: number): string | undefined {
  if (text.length === 0) return `${label} is required`;
  if (charLength(text) > max) return `${label} must be ${max} characters or less`;
  return undefined;
}

export function validateDeckName(
  input: unknown,
): ValidationResult<{ name: string }> {
  const name = toTrimmedString(input);
  const error = textError("Name", name, DECK_NAME_MAX);
  if (error) return { ok: false, errors: { name: error } };
  return { ok: true, value: { name } };
}

export function validateCard(input: {
  front: unknown;
  back: unknown;
}): ValidationResult<{ front: string; back: string }> {
  const front = toTrimmedString(input.front);
  const back = toTrimmedString(input.back);
  const frontError = textError("Front", front, CARD_TEXT_MAX);
  const backError = textError("Back", back, CARD_TEXT_MAX);

  if (frontError || backError) {
    const errors: { front?: string; back?: string } = {};
    if (frontError) errors.front = frontError;
    if (backError) errors.back = backError;
    return { ok: false, errors };
  }
  return { ok: true, value: { front, back } };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** True if the value is shaped like a UUID, so it's safe to query by. */
export function isUuid(value: unknown): value is string {
  return typeof value === "string" && UUID.test(value);
}

export const isDeckId = isUuid;
export const isCardId = isUuid;
