/** Shared class names so every screen uses the same buttons and fields. */

const button =
  "inline-flex items-center justify-center rounded-lg px-4 py-2.5 font-semibold transition-colors disabled:opacity-60";

export const primaryButton = `${button} bg-ballpoint text-white hover:bg-ballpoint-dark`;

export const secondaryButton = `${button} border-2 border-ink/15 bg-card text-ink hover:border-ink/40`;

export const field =
  "w-full rounded-lg border-2 border-ink/15 bg-card px-3 py-2 text-ink placeholder:text-pencil/70 aria-[invalid=true]:border-redpen";

export const fieldError = "text-sm font-semibold text-redpen";

export function plural(count: number, word: string): string {
  return `${count} ${count === 1 ? word : `${word}s`}`;
}
