import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validate";

describe("validateDeckName", () => {
  it("rejects an empty name", () => {
    expect(validateDeckName("")).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("rejects a whitespace-only name", () => {
    expect(validateDeckName("   ")).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("rejects an 81-character name", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      errors: { name: "Name must be 80 characters or less" },
    });
  });

  it("accepts an 80-character name", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, value: { name } });
  });

  it("trims surrounding spaces", () => {
    expect(validateDeckName("  Spanish  ")).toEqual({
      ok: true,
      value: { name: "Spanish" },
    });
  });

  it("checks length after trimming", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(`  ${name}  `)).toEqual({
      ok: true,
      value: { name },
    });
  });

  it("counts characters the way Postgres does (emoji = 1)", () => {
    const name = "🙂".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, value: { name } });
    expect(validateDeckName("🙂".repeat(81))).toEqual({
      ok: false,
      errors: { name: "Name must be 80 characters or less" },
    });
  });

  it("treats a missing value as empty", () => {
    expect(validateDeckName(null)).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });
});
