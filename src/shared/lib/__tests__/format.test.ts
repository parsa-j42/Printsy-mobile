import { describe, expect, it } from "vitest";
import {
  formatDistance,
  formatMoney,
  formatTimeAgo,
  formatTurnaround,
  formatTurnaroundShort,
  money,
} from "../format";

describe("formatMoney", () => {
  it("drops cents for whole dollar amounts", () => {
    expect(formatMoney(money(12))).toBe("$12");
  });

  it("keeps cents for partial dollar amounts", () => {
    expect(formatMoney(money(12.5))).toBe("$12.50");
  });

  it("formats zero as a whole dollar amount", () => {
    expect(formatMoney(money(0))).toBe("$0");
  });

  it("formats large amounts with thousands separators", () => {
    expect(formatMoney(money(1234567))).toBe("$1,234,567");
  });

  it("formats large amounts with cents", () => {
    expect(formatMoney(money(1234567.89))).toBe("$1,234,567.89");
  });
});

describe("formatDistance", () => {
  it("rounds sub-kilometer distances to the nearest 50 meters", () => {
    expect(formatDistance(0.5)).toBe("500 m away");
  });

  it("rounds up to the nearest 50 meters when not already aligned", () => {
    // 320m rounds to 300m (320 / 50 = 6.4, rounds to 6 * 50 = 300).
    expect(formatDistance(0.32)).toBe("300 m away");
  });

  it("enforces a minimum of 50 meters for very small distances", () => {
    expect(formatDistance(0.001)).toBe("50 m away");
    expect(formatDistance(0)).toBe("50 m away");
  });

  it("formats distances of 1km or more in kilometers with one decimal", () => {
    expect(formatDistance(1)).toBe("1.0 km away");
    expect(formatDistance(2.34)).toBe("2.3 km away");
  });
});

describe("formatTurnaround", () => {
  it("treats an hour or less as ready within an hour", () => {
    expect(formatTurnaround(1)).toBe("Ready within an hour");
    expect(formatTurnaround(0.5)).toBe("Ready within an hour");
  });

  it("shows rounded hours when under 24 hours", () => {
    expect(formatTurnaround(5)).toBe("Ready in ~5 hours");
    expect(formatTurnaround(10.4)).toBe("Ready in ~10 hours");
  });

  it("says tomorrow when the rounded day count is 1", () => {
    expect(formatTurnaround(24)).toBe("Ready tomorrow");
    expect(formatTurnaround(30)).toBe("Ready tomorrow");
  });

  it("shows rounded day counts for multiple days", () => {
    expect(formatTurnaround(48)).toBe("Ready in ~2 days");
    expect(formatTurnaround(96)).toBe("Ready in ~4 days");
  });
});

describe("formatTurnaroundShort", () => {
  it("shows rounded hours for under 24 hours", () => {
    expect(formatTurnaroundShort(5)).toBe("~5h");
    expect(formatTurnaroundShort(23)).toBe("~23h");
  });

  it("shows rounded days for 24 hours or more", () => {
    expect(formatTurnaroundShort(24)).toBe("~1d");
    expect(formatTurnaroundShort(48)).toBe("~2d");
  });
});

describe("formatTimeAgo", () => {
  const now = new Date("2024-01-10T12:00:00Z");

  it("shows just now for sub-minute differences", () => {
    const iso = new Date(now.getTime() - 20 * 1000).toISOString();
    expect(formatTimeAgo(iso, now)).toBe("just now");
  });

  it("shows minutes for differences under an hour", () => {
    const iso = new Date(now.getTime() - 5 * 60 * 1000).toISOString();
    expect(formatTimeAgo(iso, now)).toBe("5m ago");
  });

  it("shows hours for differences under a day", () => {
    const iso = new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString();
    expect(formatTimeAgo(iso, now)).toBe("3h ago");
  });

  it("shows days for differences under a week", () => {
    const iso = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString();
    expect(formatTimeAgo(iso, now)).toBe("2d ago");
  });

  it("shows weeks for differences under about five weeks", () => {
    const iso = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString();
    expect(formatTimeAgo(iso, now)).toBe("2w ago");
  });

  it("shows months for differences beyond about five weeks", () => {
    const iso = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000).toISOString();
    expect(formatTimeAgo(iso, now)).toBe("2mo ago");
  });

  it("defaults to the current time when now is not provided", () => {
    const iso = new Date(Date.now() - 10 * 1000).toISOString();
    expect(formatTimeAgo(iso)).toBe("just now");
  });
});

describe("money", () => {
  it("converts dollars to whole cents", () => {
    expect(money(12)).toEqual({ amount: 1200, currency: "USD" });
  });

  it("converts fractional dollars to cents", () => {
    expect(money(12.5)).toEqual({ amount: 1250, currency: "USD" });
  });

  it("rounds fractional cents to the nearest cent", () => {
    expect(money(12.999)).toEqual({ amount: 1300, currency: "USD" });
    expect(money(0.005)).toEqual({ amount: 1, currency: "USD" });
  });

  it("handles zero", () => {
    expect(money(0)).toEqual({ amount: 0, currency: "USD" });
  });
});
