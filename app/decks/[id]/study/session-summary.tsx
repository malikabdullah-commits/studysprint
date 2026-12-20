"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { primaryButton, secondaryButton } from "@/app/ui";

/** End of a session: how it went, and where to go next. */
export function SessionSummary({
  deckId,
  gotIt,
  missedIt,
  onStudyAgain,
}: {
  deckId: string;
  gotIt: number;
  missedIt: number;
  onStudyAgain: () => void;
}) {
  // Move focus here when the session ends so keyboard users land on the next step.
  const studyAgainButton = useRef<HTMLButtonElement>(null);
  useEffect(() => studyAgainButton.current?.focus(), []);

  return (
    <section className="index-card flex flex-col items-center gap-6 rounded-2xl px-6 pt-3 pb-8 text-center">
      <h2 className="flex h-9 items-end self-start pb-1.5 text-sm text-pencil">Session complete</h2>
      <div className="grid w-full max-w-sm grid-cols-2 gap-4 pt-4">
        <p className="flex flex-col">
          <span className="text-5xl font-bold text-ballpoint">{gotIt}</span>
          <span className="text-pencil">Got it</span>
        </p>
        <p className="flex flex-col">
          <span className="text-5xl font-bold text-redpen">{missedIt}</span>
          <span className="text-pencil">Missed it</span>
        </p>
      </div>
      <p className="max-w-sm text-pencil">
        Cards you got moved up a box. Cards you missed went back to box 1 and come first next time.
      </p>
      <div className="flex w-full max-w-sm flex-col gap-2 sm:flex-row">
        <button ref={studyAgainButton} type="button" onClick={onStudyAgain} className={`${primaryButton} flex-1`}>
          Study again
        </button>
        <Link href={`/decks/${deckId}`} className={`${secondaryButton} flex-1`}>
          Back to deck
        </Link>
      </div>
    </section>
  );
}
