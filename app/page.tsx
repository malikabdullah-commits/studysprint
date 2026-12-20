import { Suspense } from "react";
import { DeckList } from "./deck-list";
import { NewDeckForm } from "./new-deck-form";

export default function DashboardPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-10">
      <header>
        <h1 className="text-3xl font-bold">StudySprint</h1>
        <p className="text-neutral-600">Your decks</p>
      </header>
      <NewDeckForm />
      <Suspense fallback={<p className="text-neutral-600">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
