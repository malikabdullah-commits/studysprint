"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { answerCardAction } from "./actions";

export type StudyCard = { id: string; front: string; back: string };
type SessionProps = { deckId: string; cards: StudyCard[] };

/**
 * Next keeps recently visited pages alive (React Activity), which would bring back a
 * finished session. bfcacheId changes on every link/push navigation, so keying on it
 * starts a fresh session each time "Study" is clicked, while browser Back/Forward
 * still restores the session in progress.
 */
export function StudySession(props: SessionProps) {
  const { bfcacheId } = useRouter();
  return <Session key={bfcacheId} {...props} />;
}

/**
 * One pass through the deck. `cards` arrive already in study order and that
 * order is fixed for the session, so each card is shown exactly once.
 */
function Session({ deckId, cards: initialCards }: SessionProps) {
  // Freeze the order: saving an answer refreshes the page on the server, which
  // sends a re-sorted list; ignoring it keeps each card shown exactly once.
  const [cards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [counts, setCounts] = useState({ gotIt: 0, missedIt: 0 });
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  if (index >= cards.length) {
    return (
      <section className="flex flex-col items-center gap-4 rounded-lg border border-neutral-200 p-8 text-center">
        <h2 className="text-2xl font-bold">Session complete</h2>
        <p className="text-neutral-700">
          Got it: {counts.gotIt} · Missed it: {counts.missedIt}
        </p>
        <Link href={`/decks/${deckId}`} className="rounded-md bg-neutral-900 px-4 py-2 text-white">
          Back to deck
        </Link>
      </section>
    );
  }

  const card = cards[index];

  function answer(correct: boolean) {
    setError(null);
    startSaving(async () => {
      try {
        const result = await answerCardAction(deckId, card.id, correct);
        if (!result.ok) {
          setError(result.error);
          return;
        }
      } catch {
        setError("Couldn't save your answer. Check your connection and try again.");
        return;
      }
      setCounts((c) => (correct ? { ...c, gotIt: c.gotIt + 1 } : { ...c, missedIt: c.missedIt + 1 }));
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-neutral-600">
        Card {index + 1} of {cards.length}
      </p>
      <div className="flex min-h-48 flex-col justify-center gap-4 rounded-lg border border-neutral-200 p-6 text-center">
        <p className="break-words text-xl font-semibold">{card.front}</p>
        {revealed && <p className="break-words border-t border-neutral-200 pt-4 text-lg">{card.back}</p>}
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      {revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => answer(false)}
            disabled={saving}
            className="rounded-md border border-neutral-300 px-4 py-3 disabled:opacity-60"
          >
            Missed it
          </button>
          <button
            onClick={() => answer(true)}
            disabled={saving}
            className="rounded-md bg-neutral-900 px-4 py-3 text-white disabled:opacity-60"
          >
            Got it
          </button>
        </div>
      ) : (
        <button onClick={() => setRevealed(true)} className="rounded-md bg-neutral-900 px-4 py-3 text-white">
          Show answer
        </button>
      )}
    </section>
  );
}
