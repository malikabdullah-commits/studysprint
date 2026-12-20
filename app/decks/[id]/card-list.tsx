import type { Card } from "@/lib/cards";

export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-neutral-300 p-6 text-center text-neutral-600">
        No cards yet. Add your first card above.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {cards.map((card) => (
        <li key={card.id} className="grid gap-2 rounded-lg border border-neutral-200 p-3 sm:grid-cols-[1fr_1fr_auto]">
          <p className="break-words">
            <span className="block text-xs uppercase text-neutral-500">Front</span>
            {card.front}
          </p>
          <p className="break-words">
            <span className="block text-xs uppercase text-neutral-500">Back</span>
            {card.back}
          </p>
          <p className="text-sm text-neutral-600 sm:self-center">Box {card.box}</p>
        </li>
      ))}
    </ul>
  );
}
