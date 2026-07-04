import { describe, expect, it } from "vitest";
import { scalePrice, serviceFee, totalWithFee } from "../pricing";
import { money, type Money } from "@/shared/types/common";

describe("scalePrice", () => {
  it("scales up with a multiplier greater than 1", () => {
    expect(scalePrice(money(10), 1.5)).toEqual(money(15));
  });

  it("scales down with a multiplier less than 1", () => {
    expect(scalePrice(money(10), 0.5)).toEqual(money(5));
  });

  it("leaves the price unchanged with a multiplier of exactly 1", () => {
    expect(scalePrice(money(10), 1)).toEqual(money(10));
  });

  it("rounds the scaled result to the nearest whole dollar", () => {
    // 10 * 1.33 = 13.30, rounds to $13.
    expect(scalePrice(money(10), 1.33)).toEqual(money(13));
    // 10 * 1.36 = 13.60, rounds to $14.
    expect(scalePrice(money(10), 1.36)).toEqual(money(14));
  });

  it("preserves the currency of the base price", () => {
    const base: Money = { amount: 1000, currency: "USD" };
    expect(scalePrice(base, 2).currency).toBe("USD");
  });
});

describe("serviceFee", () => {
  it("charges 10% of the price", () => {
    expect(serviceFee(money(100))).toEqual(money(10));
  });

  it("rounds the fee to the nearest cent", () => {
    // amount 1005 -> fee 100.5 -> rounds to 101 cents ($1.01).
    const price: Money = { amount: 1005, currency: "USD" };
    expect(serviceFee(price)).toEqual({ amount: 101, currency: "USD" });
  });

  it("returns zero fee for zero price", () => {
    expect(serviceFee(money(0))).toEqual(money(0));
  });

  it("preserves the currency of the price", () => {
    const price: Money = { amount: 1000, currency: "USD" };
    expect(serviceFee(price).currency).toBe("USD");
  });
});

describe("totalWithFee", () => {
  it("adds the service fee on top of the price", () => {
    const price = money(100);
    const total = totalWithFee(price);
    expect(total).toEqual(money(110));
  });

  it("equals price amount plus serviceFee amount", () => {
    const price = money(37.5);
    const total = totalWithFee(price);
    expect(total.amount).toBe(price.amount + serviceFee(price).amount);
  });

  it("preserves the currency of the price", () => {
    const price: Money = { amount: 1000, currency: "USD" };
    expect(totalWithFee(price).currency).toBe("USD");
  });
});
