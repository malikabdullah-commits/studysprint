import Link from "next/link";
import { Suspense } from "react";
import { FreshOnNavigate } from "@/app/fresh-on-navigate";
import { plural, primaryButton } from "@/app/ui";
import { AddCardForm } from "./add-card-form";
import { BoxRail } from "./box-rail";
import { CardList } from "./card-list";
import { loadDeckWithCards } from "./load-deck";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-8">
      <Suspense fallback={<p className="text-pencil">Loading deck…</p>}>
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
      <header className="flex flex-col gap-4">
        <Link href="/" className="self-start text-pencil underline-offset-4 hover:underline">
          ← All decks
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-[2.5rem] leading-tight font-bold tracking-tight break-words">{deck.name}</h1>
            <p className="text-pencil">{plural(cards.length, "card")}</p>
          </div>
          {cards.length > 0 && (
            <Link href={`/decks/${deck.id}/study`} className={`${primaryButton} px-6`}>
              Study this deck
            </Link>
          )}
        </div>
        {cards.length > 0 && <BoxRail cards={cards} />}
      </header>
      <FreshOnNavigate>
        <AddCardForm deckId={deck.id} />
      </FreshOnNavigate>
      <CardList cards={cards} />
    </>
  );
}
