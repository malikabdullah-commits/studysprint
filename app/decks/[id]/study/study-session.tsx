"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { fieldError, primaryButton, secondaryButton } from "@/app/ui";
import { nextSessionOrder } from "@/lib/leitner";
import { answerCardAction } from "./actions";
import { FlipCard } from "./flip-card";
import { SessionSummary } from "./session-summary";

export type StudyCard = { id: string; front: string; back: string; box: number; createdAt: string };

/**
 * One pass through the deck. `cards` arrive already in study order and that order is
 * fixed for the session, so each card is shown exactly once. The page wraps this in
 * FreshOnNavigate so clicking "Study" always starts a new session.
 */
export function StudySession({ deckId, cards: initialCards }: { deckId: string; cards: StudyCard[] }) {
  // The session's cards live in state, so the re-sorted list the server sends after each
  // saved answer is ignored. Only "Study again" replaces them, starting a new pass.
  const [cards, setCards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [counts, setCounts] = useState({ gotIt: 0, missedIt: 0 });
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
  // New boxes the server saved this session, used to order the next session.
  const savedBoxes = useRef(new Map<string, number>());
  const actionButton = useRef<HTMLButtonElement>(null);

  // Keep keyboard focus on the main button so Space/Enter flips and answers.
  // `saving` is included so focus comes back after a failed save re-enables the button.
  useEffect(() => actionButton.current?.focus(), [index, revealed, saving]);

  function studyAgain() {
    const next = nextSessionOrder(cards, savedBoxes.current);
    savedBoxes.current.clear();
    setCards(next);
    setCounts({ gotIt: 0, missedIt: 0 });
    setIndex(0);
  }

  if (index >= cards.length) {
    return <SessionSummary deckId={deckId} {...counts} onStudyAgain={studyAgain} />;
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
        savedBoxes.current.set(card.id, result.box);
      } catch {
        setError("Your answer wasn't saved. Check your connection and try again.");
        return;
      }
      setCounts((c) => (correct ? { ...c, gotIt: c.gotIt + 1 } : { ...c, missedIt: c.missedIt + 1 }));
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <p className="shrink-0 text-pencil">
          Card {index + 1} of {cards.length}
        </p>
        <div
          role="progressbar"
          aria-label="Session progress"
          aria-valuemin={0}
          aria-valuemax={cards.length}
          aria-valuenow={index}
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10"
        >
          <div className="h-full bg-ballpoint transition-[width]" style={{ width: `${(index / cards.length) * 100}%` }} />
        </div>
      </div>

      <FlipCard key={card.id} front={card.front} back={card.back} flipped={revealed} />
      {/* Focus moves to "Got it" on reveal, so announce the answer for screen readers. */}
      <p aria-live="polite" className="sr-only">
        {revealed ? `Answer: ${card.back}` : ""}
      </p>

      {error && (
        <p role="alert" className={fieldError}>
          {error}
        </p>
      )}

      {revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => answer(false)}
            disabled={saving}
            className={`${secondaryButton} border-redpen/40 py-4 text-lg text-redpen hover:border-redpen`}
          >
            Missed it
          </button>
          <button
            ref={actionButton}
            type="button"
            onClick={() => answer(true)}
            disabled={saving}
            className={`${primaryButton} py-4 text-lg`}
          >
            Got it
          </button>
        </div>
      ) : (
        <button ref={actionButton} type="button" onClick={() => setRevealed(true)} className={`${primaryButton} py-4 text-lg`}>
          Show answer
        </button>
      )}
    </section>
  );
}
