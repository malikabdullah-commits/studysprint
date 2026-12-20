"use server";

import { revalidatePath } from "next/cache";
import { createDeck, deckNameExists } from "@/lib/decks";
import { validateDeckName } from "@/lib/validate";

export type DeckFormState = {
  error?: string;
  /** What the user typed, so the form can show it again after an error. */
  name?: string;
};

const DUPLICATE = "A deck with this name already exists";

export async function createDeckAction(
  _prev: DeckFormState,
  formData: FormData,
): Promise<DeckFormState> {
  const raw = formData.get("name");
  const typed = typeof raw === "string" ? raw : "";
  const result = validateDeckName(raw);
  if (!result.ok) return { error: result.errors.name, name: typed };

  const { name } = result.value;
  if (await deckNameExists(name)) return { error: DUPLICATE, name: typed };

  // The unique index still guards against two requests racing past the check above.
  const created = await createDeck(name);
  if (!created.ok) return { error: DUPLICATE, name: typed };

  revalidatePath("/");
  return {};
}
