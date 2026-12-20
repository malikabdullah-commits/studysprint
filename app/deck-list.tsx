import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks";
import { plural } from "@/lib/format";
import { primaryButton, secondaryButton } from "./ui";

/** Deck tiles, read fresh from the database on every request. */
export async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return (
      <p className="rounded-xl border-2 border-dashed border-ink/15 p-10 text-center text-pencil">
        Create your first deck to start studying.
      </p>
    );
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {decks.map((deck) => (
        <li key={deck.id} className="index-card flex min-h-44 flex-col rounded-xl px-5 pt-4 pb-5 [background-image:none]">
          {/* Red line as a border, so it always sits under the title however many lines it wraps to. */}
          <h2 className="-mx-5 border-b-2 border-redpen px-5 pb-2.5 text-xl leading-snug font-bold break-words">
            {deck.name}
          </h2>
          <p className="mt-3 text-pencil">{plural(deck.cardCount, "card")}</p>
          <div className="mt-auto flex gap-2 pt-4">
            <Link href={`/decks/${deck.id}/study`} className={`${primaryButton} flex-1`}>
              Study
            </Link>
            <Link href={`/decks/${deck.id}`} className={`${secondaryButton} flex-1`}>
              Open
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
