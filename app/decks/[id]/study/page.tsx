import Link from "next/link";

// Placeholder: ticket 04 replaces this with study mode.
export default function StudyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10">
      <Link href="/" className="text-sm underline">
        ← Back to decks
      </Link>
      <p className="mt-6 text-neutral-600">Study mode is coming soon.</p>
    </main>
  );
}
