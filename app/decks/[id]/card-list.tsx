import type { Card } from "@/lib/cards";
import { groupByBox } from "@/lib/leitner";

/** The deck's cards, one section per Leitner box (box 1 first, empty boxes left out). */
export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-neutral-300 p-6 text-center text-neutral-600">
        No cards yet. Add your first card above.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {groupByBox(cards).map((group) => (
        <section key={group.box} aria-labelledby={`box-${group.box}`} className="flex flex-col gap-2">
          <h2 id={`box-${group.box}`} className="font-semibold">
            Box {group.box}{" "}
            <span className="font-normal text-neutral-600">
              · {group.cards.length} {group.cards.length === 1 ? "card" : "cards"}
            </span>
          </h2>
          <ul className="flex flex-col gap-2">
            {group.cards.map((card) => (
              <li key={card.id} className="grid gap-2 rounded-lg border border-neutral-200 p-3 sm:grid-cols-2">
                <p className="break-words">
                  <span className="block text-xs uppercase text-neutral-500">Front</span>
                  {card.front}
                </p>
                <p className="break-words">
                  <span className="block text-xs uppercase text-neutral-500">Back</span>
                  {card.back}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
