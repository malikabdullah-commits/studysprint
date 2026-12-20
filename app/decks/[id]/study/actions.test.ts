import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/cards", () => ({ getCardBox: vi.fn(), setCardBox: vi.fn() }));

import { getCardBox, setCardBox } from "@/lib/cards";
import { answerCardAction } from "./actions";

const mockGetCardBox = vi.mocked(getCardBox);
const mockSetCardBox = vi.mocked(setCardBox);
const DECK_ID = "3f2b8c1e-9a4d-4e7f-8b21-0c5d6e7f8a9b";
const CARD_ID = "7a1c2d3e-4f50-4a6b-9c7d-8e9f0a1b2c3d";

describe("answerCardAction", () => {
  beforeEach(() => {
    mockGetCardBox.mockReset();
    mockSetCardBox.mockReset();
  });

  it("saves box 3 for a box-2 card answered correctly", async () => {
    mockGetCardBox.mockResolvedValue(2);
    const result = await answerCardAction(DECK_ID, CARD_ID, true);
    expect(mockSetCardBox).toHaveBeenCalledWith(DECK_ID, CARD_ID, 3);
    expect(result).toEqual({ ok: true, box: 3 });
  });

  it("saves box 1 for a box-4 card answered wrong", async () => {
    mockGetCardBox.mockResolvedValue(4);
    const result = await answerCardAction(DECK_ID, CARD_ID, false);
    expect(mockSetCardBox).toHaveBeenCalledWith(DECK_ID, CARD_ID, 1);
    expect(result).toEqual({ ok: true, box: 1 });
  });

  it("rejects a card that isn't in the deck without saving", async () => {
    mockGetCardBox.mockResolvedValue(null);
    const result = await answerCardAction(DECK_ID, CARD_ID, true);
    expect(mockSetCardBox).not.toHaveBeenCalled();
    expect(result).toEqual({ ok: false, error: "This card no longer exists" });
  });

  it("rejects malformed ids without touching the database", async () => {
    const result = await answerCardAction("nope", "also-nope", true);
    expect(mockGetCardBox).not.toHaveBeenCalled();
    expect(mockSetCardBox).not.toHaveBeenCalled();
    expect(result.ok).toBe(false);
  });

  it("refuses to save when the stored box is outside 1 to 5", async () => {
    mockGetCardBox.mockResolvedValue(7);
    const result = await answerCardAction(DECK_ID, CARD_ID, true);
    expect(mockSetCardBox).not.toHaveBeenCalled();
    expect(result.ok).toBe(false);
  });

  it("treats anything other than true as a wrong answer", async () => {
    mockGetCardBox.mockResolvedValue(3);
    await answerCardAction(DECK_ID, CARD_ID, "yes" as unknown as boolean);
    expect(mockSetCardBox).toHaveBeenCalledWith(DECK_ID, CARD_ID, 1);
  });
});
