import { getSupabase } from "./supabase";

export type Card = {
  id: string;
  front: string;
  back: string;
  box: number;
  createdAt: string;
};

export type CreateCardResult = { ok: true } | { ok: false; reason: "deck-missing" };

/** Postgres error code for a foreign-key violation (the deck doesn't exist). */
const FOREIGN_KEY_VIOLATION = "23503";

/** All cards in a deck, oldest first. */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load cards: ${error.message}`);

  return data.map((row) => ({
    id: row.id,
    front: row.front,
    back: row.back,
    box: row.box,
    createdAt: row.created_at,
  }));
}

/** Insert a card in box 1. `front` and `back` must already be validated and trimmed. */
export async function createCard(
  deckId: string,
  front: string,
  back: string,
): Promise<CreateCardResult> {
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front, back });
  if (error) {
    if (error.code === FOREIGN_KEY_VIOLATION) return { ok: false, reason: "deck-missing" };
    throw new Error(`Could not create card: ${error.message}`);
  }
  return { ok: true };
}
