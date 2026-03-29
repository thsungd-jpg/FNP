import { describe, expect, it } from "vitest";
import { matchesPrepTimeRange } from "./prep-time";

describe("matchesPrepTimeRange", () => {
  it("keeps shorter recipes out of the 31-60 minute bucket", () => {
    expect(matchesPrepTimeRange(15, "31-to-60")).toBe(false);
    expect(matchesPrepTimeRange(30, "31-to-60")).toBe(false);
    expect(matchesPrepTimeRange(45, "31-to-60")).toBe(true);
    expect(matchesPrepTimeRange(60, "31-to-60")).toBe(true);
    expect(matchesPrepTimeRange(75, "31-to-60")).toBe(false);
  });

  it("treats 60-plus as strictly above 60 minutes", () => {
    expect(matchesPrepTimeRange(60, "60-plus")).toBe(false);
    expect(matchesPrepTimeRange(61, "60-plus")).toBe(true);
  });
});