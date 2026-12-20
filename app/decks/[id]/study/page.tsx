import Link from "next/link";
import { Suspense } from "react";
import { FreshOnNavigate } from "@/app/fresh-on-navigate";
import { primaryButton } from "@/app/ui";
import { studyOrder } from "@/lib/leitner";
import { loadDeckWithCards } from "../load-deck";
import { StudySession } from "./study-session";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <Suspense fallback={<p className="text-pencil">Loading cards…</p>}>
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
        <Link href={deckLink} className="self-start text-pencil underline-offset-4 hover:underline">
          ← {deck.name}
        </Link>
        <h1 className="text-[2rem] leading-tight font-bold tracking-tight">Study</h1>
      </header>
      {cards.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-ink/15 p-10 text-center">
          <p className="text-lg">Add a card to start studying.</p>
          <Link href={deckLink} className={primaryButton}>
            Add cards to {deck.name}
          </Link>
        </div>
      ) : (
        <FreshOnNavigate>
          <StudySession
            deckId={deck.id}
            cards={studyOrder(cards).map(({ id, front, back, box, createdAt }) => ({
              id,
              front,
              back,
              box,
              createdAt,
            }))}
          />
        </FreshOnNavigate>
      )}
    </>
  );
}
