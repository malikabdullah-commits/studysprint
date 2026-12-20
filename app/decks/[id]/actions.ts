"use server";

import { revalidatePath } from "next/cache";
import { createCard } from "@/lib/cards";
import { isDeckId, validateCard } from "@/lib/validate";

export type CardFormState = {
  errors?: { front?: string; back?: string };
  /** Problem with the deck itself, not a field. */
  formError?: string;
  /** What the user typed, so the form can show it again after an error. */
  values?: { front: string; back: string };
};

const DECK_MISSING_ERROR = "This deck no longer exists";

function asText(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

/** Called with the deck id bound on the server: addCardAction.bind(null, deckId). */
export async function addCardAction(
  deckId: string,
  _prev: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const values = { front: asText(formData.get("front")), back: asText(formData.get("back")) };

  // Server actions can be called directly, so don't trust the bound id.
  if (!isDeckId(deckId)) return { formError: DECK_MISSING_ERROR, values };

  const result = validateCard(values);
  if (!result.ok) return { errors: result.errors, values };

  const created = await createCard(deckId, result.value.front, result.value.back);
  if (!created.ok) return { formError: DECK_MISSING_ERROR, values };

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return {};
}
