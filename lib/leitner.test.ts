import { describe, expect, it } from "vitest";
import {
  MAX_BOX,
  MIN_BOX,
  boxCounts,
  boxInfo,
  groupByBox,
  isBox,
  nextBox,
  nextSessionOrder,
  studyOrder,
} from "./leitner";

describe("nextSessionOrder", () => {
  const card = (id: string, box: number, createdAt: string) => ({ id, box, createdAt });

  it("re-orders cards using the boxes saved this session", () => {
    const cards = [
      card("a", 1, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-02T00:00:00Z"),
      card("c", 3, "2026-01-03T00:00:00Z"),
    ];
    // a was answered right (box 2), c was missed (box 1), b wasn't answered.
    const saved = new Map([["a", 2], ["c", 1]]);
    const next = nextSessionOrder(cards, saved);
    expect(next.map((x) => [x.id, x.box])).toEqual([["b", 1], ["c", 1], ["a", 2]]);
  });

  it("includes every card exactly once", () => {
    const cards = [card("a", 2, "2026-01-01T00:00:00Z"), card("b", 1, "2026-01-02T00:00:00Z")];
    expect(nextSessionOrder(cards, new Map()).map((x) => x.id).sort()).toEqual(["a", "b"]);
  });
});

describe("boxCounts", () => {
  it("counts cards in each of the five boxes, including empty ones", () => {
    const cards = [{ box: 1 }, { box: 3 }, { box: 1 }, { box: 5 }];
    expect(boxCounts(cards)).toEqual([
      { box: 1, count: 2 },
      { box: 2, count: 0 },
      { box: 3, count: 1 },
      { box: 4, count: 0 },
      { box: 5, count: 1 },
    ]);
  });
});

describe("groupByBox", () => {
  const card = (id: string, box: number, createdAt: string) => ({ id, box, createdAt });

  it("groups cards into boxes from 1 up, oldest first, skipping empty boxes", () => {
    const cards = [
      card("b2-new", 2, "2026-01-03T00:00:00Z"),
      card("b1", 1, "2026-01-02T00:00:00Z"),
      card("b2-old", 2, "2026-01-01T00:00:00Z"),
    ];
    const groups = groupByBox(cards).map((g) => ({ box: g.box, ids: g.cards.map((c) => c.id) }));
    expect(groups).toEqual([
      { box: 1, ids: ["b1"] },
      { box: 2, ids: ["b2-old", "b2-new"] },
    ]);
  });

  it("returns no groups for no cards", () => {
    expect(groupByBox([])).toEqual([]);
  });
});

describe("isBox", () => {
  it("accepts whole numbers 1 to 5 only", () => {
    expect([1, 2, 3, 4, 5].every(isBox)).toBe(true);
    expect([0, 6, 2.5, NaN].some(isBox)).toBe(false);
  });
});

describe("nextBox", () => {
  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a card in box 4 answered wrong to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it("keeps a card in box 1 answered wrong in box 1", () => {
    expect(nextBox(1, false)).toBe(1);
  });
});

describe("studyOrder", () => {
  const card = (id: string, box: number, createdAt: string) => ({ id, box, createdAt });

  it("shows the box-1 card first given cards in boxes 3, 1, 2", () => {
    const cards = [
      card("c3", 3, "2026-01-01T00:00:00Z"),
      card("c1", 1, "2026-01-02T00:00:00Z"),
      card("c2", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["c1", "c2", "c3"]);
  });

  it("shows cards in the same box oldest first", () => {
    const cards = [
      card("newer", 1, "2026-01-05T00:00:00Z"),
      card("older", 1, "2026-01-01T00:00:00Z"),
    ];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["older", "newer"]);
  });

  it("does not change the input array", () => {
    const cards = [card("b", 2, "2026-01-01T00:00:00Z"), card("a", 1, "2026-01-01T00:00:00Z")];
    studyOrder(cards);
    expect(cards.map((c) => c.id)).toEqual(["b", "a"]);
  });
});

describe("boxInfo", () => {
  it("gives every box from 1 to 5 a label and a description", () => {
    for (let box = MIN_BOX; box <= MAX_BOX; box++) {
      expect(boxInfo(box).label.length).toBeGreaterThan(0);
      expect(boxInfo(box).description.length).toBeGreaterThan(0);
    }
  });

  it("says box 1 holds missed cards and is studied first", () => {
    expect(boxInfo(1).description).toMatch(/missed/i);
    expect(boxInfo(1).description).toMatch(/first/i);
  });

  it("says box 5 needs four or more right answers in a row", () => {
    expect(boxInfo(5).description).toMatch(/four or more/i);
  });

  it("throws for a box outside 1 to 5", () => {
    expect(() => boxInfo(0)).toThrow();
    expect(() => boxInfo(6)).toThrow();
    expect(() => boxInfo(2.5)).toThrow();
  });
});
