import { BOX_RULE, boxCounts, boxInfo } from "@/lib/leitner";

/** Five Leitner boxes side by side: how many cards are in each and what each box means. */
export function BoxRail({ cards }: { cards: { box: number }[] }) {
  return (
    <div>
      <ol aria-label="Cards in each box" className="grid grid-cols-5 gap-2">
        {boxCounts(cards).map(({ box, count }) => (
          <li
            key={box}
            className={`flex flex-col items-center rounded-lg border-2 px-1 py-2 text-center ${
              count > 0 ? "border-ballpoint/30 bg-card" : "border-dashed border-ink/15"
            }`}
          >
            <span className="text-2xl leading-none font-bold">{count}</span>
            <span className="mt-1 text-sm font-semibold">Box {box}</span>
            <span className="mt-0.5 text-xs leading-tight text-pencil sm:text-sm">{boxInfo(box).label}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-sm text-pencil">{BOX_RULE}</p>
    </div>
  );
}
