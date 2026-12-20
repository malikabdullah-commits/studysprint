import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks";

/** Deck tiles, read fresh from the database on every request. */
export async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-neutral-300 p-8 text-center text-neutral-600">
        No decks yet. Create your first deck above to start studying.
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {decks.map((deck) => (
        <li key={deck.id} className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-4">
          <div>
            <h2 className="break-words text-lg font-semibold">{deck.name}</h2>
            <p className="text-sm text-neutral-600">
              {deck.cardCount} {deck.cardCount === 1 ? "card" : "cards"}
            </p>
          </div>
          <div className="mt-auto flex gap-2">
            <Link href={`/decks/${deck.id}`} className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm">
              Open
            </Link>
            <Link href={`/decks/${deck.id}/study`} className="rounded-md bg-neutral-900 px-3 py-1.5 text-sm text-white">
              Study
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
