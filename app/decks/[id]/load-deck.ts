import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { isDeckId } from "@/lib/validate";

/**
 * Read the deck id from the route and load the deck with its cards.
 * Shows the 404 page for a malformed or unknown id. Call inside <Suspense>.
 */
export async function loadDeckWithCards(params: Promise<{ id: string }>) {
  const { id } = await params;
  if (!isDeckId(id)) notFound();

  const [deck, cards] = await Promise.all([getDeck(id), listCards(id)]);
  if (!deck) notFound();
  return { deck, cards };
}
