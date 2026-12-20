import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/cards", () => ({ createCard: vi.fn() }));

import { createCard } from "@/lib/cards";
import { addCardAction } from "./actions";

const mockCreateCard = vi.mocked(createCard);
const DECK_ID = "3f2b8c1e-9a4d-4e7f-8b21-0c5d6e7f8a9b";

function form(front: string, back: string): FormData {
  const data = new FormData();
  data.set("front", front);
  data.set("back", back);
  return data;
}

describe("addCardAction", () => {
  beforeEach(() => mockCreateCard.mockReset());

  it("saves a valid card trimmed and clears the form", async () => {
    mockCreateCard.mockResolvedValue({ ok: true });
    const state = await addCardAction(DECK_ID, {}, form(" Hello ", " Hola "));
    expect(mockCreateCard).toHaveBeenCalledWith(DECK_ID, "Hello", "Hola");
    expect(state).toEqual({});
  });

  it("returns field errors and keeps what was typed, without saving", async () => {
    const state = await addCardAction(DECK_ID, {}, form("", "x".repeat(201)));
    expect(mockCreateCard).not.toHaveBeenCalled();
    expect(state).toEqual({
      errors: {
        front: "Front is required",
        back: "Back must be 200 characters or less",
      },
      values: { front: "", back: "x".repeat(201) },
    });
  });

  it("rejects a malformed deck id without saving", async () => {
    const state = await addCardAction("not-a-uuid", {}, form("Hello", "Hola"));
    expect(mockCreateCard).not.toHaveBeenCalled();
    expect(state.formError).toBe("This deck no longer exists");
  });

  it("reports a deck that was removed", async () => {
    mockCreateCard.mockResolvedValue({ ok: false, reason: "deck-missing" });
    const state = await addCardAction(DECK_ID, {}, form("Hello", "Hola"));
    expect(state.formError).toBe("This deck no longer exists");
  });
});
