import { describe, expect, it } from "vitest";
import { plural } from "./format";

describe("plural", () => {
  it("uses the singular for exactly one", () => {
    expect(plural(1, "card")).toBe("1 card");
  });

  it("uses the plural for zero and many", () => {
    expect(plural(0, "card")).toBe("0 cards");
    expect(plural(5, "card")).toBe("5 cards");
  });
});
