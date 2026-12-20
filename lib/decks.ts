import { getSupabase } from "./supabase";

export type DeckSummary = {
  id: string;
  name: string;
  cardCount: number;
};

export type CreateDeckResult = { ok: true } | { ok: false; reason: "duplicate" };

/** Postgres error code for a unique-constraint violation. */
const UNIQUE_VIOLATION = "23505";

/** All decks with their card counts, newest first. */
export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load decks: ${error.message}`);

  return data.map((row) => ({
    id: row.id,
    name: row.name,
    // Supabase returns an embedded count as [{ count: n }].
    cardCount: (row.cards as { count: number }[])[0]?.count ?? 0,
  }));
}

/** One deck by id, or null if there's no such deck. `id` must already be a valid UUID. */
export async function getDeck(id: string): Promise<{ id: string; name: string } | null> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data;
}

/**
 * Insert a deck. `name` must already be validated and trimmed.
 * The unique index on lower(name) rejects names that differ only by case.
 */
export async function createDeck(name: string): Promise<CreateDeckResult> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) {
    if (error.code === UNIQUE_VIOLATION) return { ok: false, reason: "duplicate" };
    throw new Error(`Could not create deck: ${error.message}`);
  }
  return { ok: true };
}
