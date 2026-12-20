import Link from "next/link";
import { Suspense } from "react";
import { studyOrder } from "@/lib/leitner";
import { loadDeckWithCards } from "../load-deck";
import { StudySession } from "./study-session";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-10">
      <Suspense fallback={<p className="text-neutral-600">Loading cards…</p>}>
        <StudyLoader params={params} />
      </Suspense>
    </main>
  );
}

/** Loads the deck at request time and fixes the session's card order. */
async function StudyLoader({ params }: { params: Promise<{ id: string }> }) {
  const { deck, cards } = await loadDeckWithCards(params);

  const deckLink = `/decks/${deck.id}`;
  return (
    <>
      <header className="flex flex-col gap-1">
        <Link href={deckLink} className="text-sm underline">
          ← Back to deck
        </Link>
        <h1 className="break-words text-2xl font-bold">Study: {deck.name}</h1>
      </header>
      {cards.length === 0 ? (
        <p className="rounded-lg border border-dashed border-neutral-300 p-8 text-center text-neutral-600">
          Add a card to start studying.{" "}
          <Link href={deckLink} className="underline">
            Go to the deck
          </Link>
        </p>
      ) : (
        <StudySession
          deckId={deck.id}
          cards={studyOrder(cards).map(({ id, front, back }) => ({ id, front, back }))}
        />
      )}
    </>
  );
}
