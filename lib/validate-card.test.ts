import { describe, expect, it } from "vitest";
import { isDeckId, validateCard } from "./validate";

describe("validateCard", () => {
  it("rejects an empty front", () => {
    expect(validateCard({ front: "", back: "Hola" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a whitespace-only back", () => {
    expect(validateCard({ front: "Hello", back: "   " })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ front: "a".repeat(201), back: "b" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or less" },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "a", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or less" },
    });
  });

  it("accepts 200 characters on both sides", () => {
    const card = { front: "a".repeat(200), back: "b".repeat(200) };
    expect(validateCard(card)).toEqual({ ok: true, value: card });
  });

  it("trims both sides", () => {
    expect(validateCard({ front: "  Hello ", back: " Hola  " })).toEqual({
      ok: true,
      value: { front: "Hello", back: "Hola" },
    });
  });

  it("reports both errors at once", () => {
    expect(validateCard({ front: " ", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: {
        front: "Front is required",
        back: "Back must be 200 characters or less",
      },
    });
  });

  it("treats missing values as empty", () => {
    expect(validateCard({ front: null, back: undefined })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });
});

describe("isDeckId", () => {
  it("accepts a UUID", () => {
    expect(isDeckId("3f2b8c1e-9a4d-4e7f-8b21-0c5d6e7f8a9b")).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isDeckId("abc")).toBe(false);
    expect(isDeckId("")).toBe(false);
    expect(isDeckId(null)).toBe(false);
    expect(isDeckId("3f2b8c1e-9a4d-4e7f-8b21-0c5d6e7f8a9b; drop")).toBe(false);
  });
});
