import { plural } from "@/lib/format";
import type { Card } from "@/lib/cards";
import { boxInfo, groupByBox } from "@/lib/leitner";

/** The deck's cards, one divider-tab section per Leitner box (box 1 first, empty boxes left out). */
export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="rounded-xl border-2 border-dashed border-ink/15 p-8 text-center text-pencil">
        No cards yet. Add your first card above, then study the deck.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {groupByBox(cards).map((group) => (
        <section key={group.box} aria-labelledby={`box-${group.box}`}>
          <h2 id={`box-${group.box}`} className="flex items-baseline gap-3">
            <span className="rounded-t-lg bg-ink px-4 pt-1.5 pb-1 font-bold text-white">Box {group.box}</span>
            <span className="text-pencil">{plural(group.cards.length, "card")}</span>
          </h2>
          <div className="overflow-hidden rounded-b-xl rounded-tr-xl border-2 border-ink bg-card">
            <p className="border-b border-ink/10 bg-paper px-4 py-2 text-sm text-pencil">
              {boxInfo(group.box).description}
            </p>
            <ul className="flex flex-col divide-y divide-ink/10">
              {group.cards.map((card) => (
                <li key={card.id} className="grid gap-1 px-4 py-3 sm:grid-cols-2 sm:gap-6">
                  <p className="font-semibold break-words">{card.front}</p>
                  <p className="break-words text-pencil">{card.back}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
