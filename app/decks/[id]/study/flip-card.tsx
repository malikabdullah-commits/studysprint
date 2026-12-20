/** A big index card: the question on the front, the answer on the back. Flips when `flipped`. */
export function FlipCard({ front, back, flipped }: { front: string; back: string; flipped: boolean }) {
  return (
    <div className="flip-scene">
      <div className="flip-card" data-flipped={flipped}>
        <Face side="front" label="Question" text={front} hidden={flipped} />
        <Face side="back" label="Answer" text={back} hidden={!flipped} />
      </div>
    </div>
  );
}

function Face({
  side,
  label,
  text,
  hidden,
}: {
  side: "front" | "back";
  label: string;
  text: string;
  hidden: boolean;
}) {
  return (
    <section
      aria-hidden={hidden}
      aria-label={label}
      className={`flip-face flip-face-${side} index-card ruled flex min-h-64 flex-col rounded-2xl px-6 pt-3 pb-8 sm:min-h-80`}
    >
      <p className="flex h-9 items-end pb-1.5 text-sm text-pencil">{label}</p>
      <p className="my-auto pt-6 text-center text-[1.75rem] leading-snug font-bold break-words sm:text-[2rem]">
        {text}
      </p>
    </section>
  );
}
