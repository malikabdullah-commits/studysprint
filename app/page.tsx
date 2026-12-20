import { Suspense } from "react";
import { DeckList } from "./deck-list";
import { FreshOnNavigate } from "./fresh-on-navigate";
import { NewDeckForm } from "./new-deck-form";

export default function DashboardPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-8">
      <h1 className="text-[2.5rem] leading-tight font-bold tracking-tight">Your decks</h1>
      <FreshOnNavigate>
        <NewDeckForm />
      </FreshOnNavigate>
      <Suspense fallback={<p className="text-pencil">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
