export const DECK_NAME_MAX = 80;

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

/** Trim a form value; anything that isn't a string counts as empty. */
function clean(input: unknown): string {
  return typeof input === "string" ? input.trim() : "";
}

export function validateDeckName(
  input: unknown,
): ValidationResult<{ name: string }> {
  const name = clean(input);
  if (name.length === 0) {
    return { ok: false, errors: { name: "Name is required" } };
  }
  if (name.length > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Name must be ${DECK_NAME_MAX} characters or less` },
    };
  }
  return { ok: true, value: { name } };
}
