import { describe, it, expect } from "vitest";
import { money } from "../common";

describe("money", () => {
  it("converts whole dollars to cents", () => {
    expect(money(12)).toEqual({ amount: 1200, currency: "USD" });
  });

  it("converts fractional dollars to cents", () => {
    expect(money(12.5)).toEqual({ amount: 1250, currency: "USD" });
  });

  it("rounds to the nearest cent", () => {
    expect(money(12.999)).toEqual({ amount: 1300, currency: "USD" });
    expect(money(12.994)).toEqual({ amount: 1299, currency: "USD" });
  });

  it("handles zero", () => {
    expect(money(0)).toEqual({ amount: 0, currency: "USD" });
  });

  it("handles large amounts", () => {
    expect(money(9999.99)).toEqual({ amount: 999999, currency: "USD" });
  });
});
