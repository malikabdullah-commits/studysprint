import Link from "next/link";
import { Suspense } from "react";
import { AddCardForm } from "./add-card-form";
import { CardList } from "./card-list";
import { loadDeckWithCards } from "./load-deck";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10">
      <Link href="/" className="text-sm underline">
        ← Back to decks
      </Link>
      <Suspense fallback={<p className="text-neutral-600">Loading deck…</p>}>
        <DeckDetail params={params} />
      </Suspense>
    </main>
  );
}

/** Reads the deck id from the URL at request time, then loads the deck and its cards. */
async function DeckDetail({ params }: { params: Promise<{ id: string }> }) {
  const { deck, cards } = await loadDeckWithCards(params);

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="break-words text-3xl font-bold">{deck.name}</h1>
          <p className="text-neutral-600">
            {cards.length} {cards.length === 1 ? "card" : "cards"}
          </p>
        </div>
        <Link href={`/decks/${deck.id}/study`} className="rounded-md bg-neutral-900 px-4 py-2 text-white">
          Study
        </Link>
      </header>
      <AddCardForm deckId={deck.id} />
      <CardList cards={cards} />
    </>
  );
}
