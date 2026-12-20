"use server";

import { revalidatePath } from "next/cache";
import { getCardBox, setCardBox } from "@/lib/cards";
import { isBox, nextBox } from "@/lib/leitner";
import { isCardId, isDeckId } from "@/lib/validate";

export type AnswerResult = { ok: true; box: number } | { ok: false; error: string };

const CARD_MISSING_ERROR = "This card no longer exists";

/**
 * Record an answer. The browser only says right or wrong; the server reads the
 * card's current box and works out the new one, so a request can't set any box it likes.
 */
export async function answerCardAction(
  deckId: string,
  cardId: string,
  correct: boolean,
): Promise<AnswerResult> {
  if (!isDeckId(deckId) || !isCardId(cardId)) return { ok: false, error: CARD_MISSING_ERROR };

  const box = await getCardBox(deckId, cardId);
  if (box === null) return { ok: false, error: CARD_MISSING_ERROR };

  const newBox = nextBox(box, correct === true);
  if (!isBox(box) || !isBox(newBox)) return { ok: false, error: "This card has an invalid box" };
  await setCardBox(deckId, cardId, newBox);

  revalidatePath(`/decks/${deckId}`);
  return { ok: true, box: newBox };
}
