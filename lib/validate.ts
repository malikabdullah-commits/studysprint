export const DECK_NAME_MAX = 80;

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

export function validateDeckName(
  input: unknown,
): ValidationResult<{ name: string }> {
  const name = toTrimmedString(input);
  if (name.length === 0) {
    return { ok: false, errors: { name: "Name is required" } };
  }
  if (charLength(name) > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Name must be ${DECK_NAME_MAX} characters or less` },
    };
  }
  return { ok: true, value: { name } };
}
