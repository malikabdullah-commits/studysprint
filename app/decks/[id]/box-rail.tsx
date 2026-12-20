import { boxCounts } from "@/lib/leitner";

/** Five Leitner boxes side by side with how many cards are in each. */
export function BoxRail({ cards }: { cards: { box: number }[] }) {
  return (
    <ol aria-label="Cards in each box" className="grid grid-cols-5 gap-2">
      {boxCounts(cards).map(({ box, count }) => (
        <li
          key={box}
          className={`flex flex-col items-center rounded-lg border-2 px-1 py-2 ${
            count > 0 ? "border-ballpoint/30 bg-card" : "border-dashed border-ink/15"
          }`}
        >
          <span className="text-2xl leading-none font-bold">{count}</span>
          <span className="mt-1 text-sm text-pencil">Box {box}</span>
        </li>
      ))}
    </ol>
  );
}
