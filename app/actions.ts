"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks";
import { validateDeckName } from "@/lib/validate";

export type DeckFormState = {
  error?: string;
  /** What the user typed, so the form can show it again after an error. */
  name?: string;
};

const DUPLICATE_NAME_ERROR = "A deck with this name already exists";

export async function createDeckAction(
  _prev: DeckFormState,
  formData: FormData,
): Promise<DeckFormState> {
  const formValue = formData.get("name");
  const submittedName = typeof formValue === "string" ? formValue : "";

  const result = validateDeckName(formValue);
  if (!result.ok) return { error: result.errors.name, name: submittedName };

  // Uniqueness (ignoring case) is enforced by the unique index on lower(name).
  const created = await createDeck(result.value.name);
  if (!created.ok) return { error: DUPLICATE_NAME_ERROR, name: submittedName };

  revalidatePath("/");
  return {};
}
