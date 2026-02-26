import { describe, expect, it } from "vitest";
import { parseCsv, summarizeNumeric } from "./dataset";

describe("dataset", () => {
  it("parses CSV rows and numbers", () => {
    const csv = `date,temperature,rainfall
2025-01-01,25.4,10
2025-01-02,26.1,0
`;

    const rows = parseCsv(csv);
    expect(rows).toHaveLength(2);
    expect(rows[0]?.date).toBe("2025-01-01");
    expect(rows[0]?.temperature).toBe(25.4);
    expect(rows[1]?.rainfall).toBe(0);
  });

  it("summarizes numeric columns", () => {
    const s = summarizeNumeric([1, 2, 3, undefined]);
    expect(s).not.toBeNull();
    expect(s?.count).toBe(3);
    expect(s?.min).toBe(1);
    expect(s?.max).toBe(3);
    expect(s?.mean).toBeCloseTo(2);
  });
});
