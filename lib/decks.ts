import { getSupabase } from "./supabase";

export type DeckSummary = {
  id: string;
  name: string;
  cardCount: number;
};

export type CreateDeckResult =
  | { ok: true; id: string }
  | { ok: false; reason: "duplicate" };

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
    cardCount: (row.cards as { count: number }[])[0]?.count ?? 0,
  }));
}

/** True if a deck already has this name, ignoring case. */
export async function deckNameExists(name: string): Promise<boolean> {
  const { count, error } = await getSupabase()
    .from("decks")
    .select("id", { count: "exact", head: true })
    .ilike("name", escapeLike(name));
  if (error) throw new Error(`Could not check deck name: ${error.message}`);
  return (count ?? 0) > 0;
}

/** Insert a deck. `name` must already be validated and trimmed. */
export async function createDeck(name: string): Promise<CreateDeckResult> {
  const { data, error } = await getSupabase()
    .from("decks")
    .insert({ name })
    .select("id")
    .single();
  if (error) {
    if (error.code === UNIQUE_VIOLATION) return { ok: false, reason: "duplicate" };
    throw new Error(`Could not create deck: ${error.message}`);
  }
  return { ok: true, id: data.id };
}

/** Escape LIKE wildcards so ilike does an exact, case-insensitive match. */
function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (ch) => `\\${ch}`);
}
