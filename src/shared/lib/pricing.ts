/**
 * Suggested pricing. In the mock, each maker has a multiplier that nudges the model's base
 * estimate up or down a little. A real backend would compute this from material, time, and
 * the maker's own rates, but the shape stays the same.
 */

import type { Money } from "../types/common";

export function scalePrice(base: Money, multiplier: number): Money {
  // Round to the nearest dollar so suggested prices read cleanly.
  const dollars = Math.round((base.amount / 100) * multiplier);
  return { amount: dollars * 100, currency: base.currency };
}

// The platform holds a small service fee in escrow. Shown on the order screen so the split
// is transparent.
export function serviceFee(price: Money): Money {
  const fee = Math.round(price.amount * 0.1);
  return { amount: fee, currency: price.currency };
}

export function totalWithFee(price: Money): Money {
  return { amount: price.amount + serviceFee(price).amount, currency: price.currency };
}
