/**
 * Ranks nearby makers for a given model. The score blends proximity, capability, price,
 * and reputation. This is intentionally simple and pure so it can be unit tested and later
 * moved server-side without touching the UI.
 */

import type { Model } from "../types/model";
import type { PrinterOwner } from "../types/owner";
import { scalePrice } from "./pricing";

export interface RankedOwner {
  owner: PrinterOwner;
  /** Suggested price for this specific model, in cents. */
  priceCents: number;
  /** 0..1, higher is a better match. Useful for a subtle "best match" cue. */
  score: number;
}

// A maker can make the model if they own at least one of the required printer types.
export function canMake(owner: PrinterOwner, model: Model): boolean {
  return model.printerTypes.some((t) => owner.printerTypes.includes(t));
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function rankOwnersForModel(owners: PrinterOwner[], model: Model): RankedOwner[] {
  const capable = owners.filter((o) => canMake(o, model));

  const prices = capable.map((o) => scalePrice(model.estimatedPrice, o.priceMultiplier).amount);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const maxDistance = Math.max(...capable.map((o) => o.distanceKm), 1);

  const ranked = capable.map((owner) => {
    const priceCents = scalePrice(model.estimatedPrice, owner.priceMultiplier).amount;

    const proximity = 1 - clamp01(owner.distanceKm / maxDistance);
    const affordability = maxPrice === minPrice ? 1 : 1 - (priceCents - minPrice) / (maxPrice - minPrice);
    const reputation = clamp01(owner.rating / 5);
    const speed = clamp01(1 - owner.turnaroundHours / 96);

    // Proximity leads (people want someone close), then reputation, price, and speed.
    const score = proximity * 0.4 + reputation * 0.25 + affordability * 0.2 + speed * 0.15;

    return { owner, priceCents, score: clamp01(score) };
  });

  return ranked.sort((a, b) => b.score - a.score);
}
