import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/decks", () => ({ createDeck: vi.fn() }));

import { createDeck } from "@/lib/decks";
import { createDeckAction } from "./actions";

const mockCreateDeck = vi.mocked(createDeck);

function form(name: string): FormData {
  const data = new FormData();
  data.set("name", name);
  return data;
}

describe("createDeckAction", () => {
  beforeEach(() => mockCreateDeck.mockReset());

  it("saves a valid name trimmed and clears the form", async () => {
    mockCreateDeck.mockResolvedValue({ ok: true });
    const state = await createDeckAction({}, form("  Spanish  "));
    expect(mockCreateDeck).toHaveBeenCalledWith("Spanish");
    expect(state).toEqual({});
  });

  it("rejects an empty name without touching the database", async () => {
    const state = await createDeckAction({}, form("   "));
    expect(mockCreateDeck).not.toHaveBeenCalled();
    expect(state).toEqual({ error: "Name is required", name: "   " });
  });

  it("reports a duplicate name and keeps what the user typed", async () => {
    mockCreateDeck.mockResolvedValue({ ok: false, reason: "duplicate" });
    const state = await createDeckAction({}, form(" spanish "));
    expect(state).toEqual({
      error: "A deck with this name already exists",
      name: " spanish ",
    });
  });

  it("passes names with wildcard characters through unchanged", async () => {
    mockCreateDeck.mockResolvedValue({ ok: true });
    await createDeckAction({}, form("Math* 100%_"));
    expect(mockCreateDeck).toHaveBeenCalledWith("Math* 100%_");
  });
});
