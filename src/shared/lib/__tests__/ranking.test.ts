import { describe, expect, it } from "vitest";

import { canMake, rankOwnersForModel } from "../ranking";
import type { Model } from "../../types/model";
import type { PrinterOwner } from "../../types/owner";

function makeModel(overrides: Partial<Model> = {}): Model {
  return {
    id: "model-1",
    title: "Test Model",
    blurb: "A test model.",
    category: "toys",
    imageUrl: null,
    seed: "model-seed",
    dimensionsCm: { x: 5, y: 5, z: 5 },
    sizeAnalogy: "about the size of a coffee mug",
    printerTypes: ["fdm"],
    materials: ["pla"],
    estimatedPrice: { amount: 2000, currency: "USD" },
    estimatedTimeHours: 4,
    creator: { id: "creator-1", name: "Creator", seed: "creator-seed" },
    stats: { likes: 0, prints: 0, rating: 4.5, ratingCount: 10 },
    customizable: false,
    tags: [],
    createdAt: "2026-01-01T00:00:00.000Z",
    ...overrides,
  };
}

function makeOwner(overrides: Partial<PrinterOwner> = {}): PrinterOwner {
  return {
    id: "owner-1",
    name: "Owner",
    seed: "owner-seed",
    blurb: "A maker.",
    location: { lat: 0, lng: 0 },
    distanceKm: 5,
    rating: 4,
    ratingCount: 20,
    turnaroundHours: 24,
    priceMultiplier: 1,
    printerTypes: ["fdm"],
    materials: ["pla"],
    badges: [],
    completedPrints: 10,
    responseTimeHours: 2,
    joinedYear: 2024,
    ...overrides,
  };
}

describe("canMake", () => {
  it("returns true when the owner has a matching printer type", () => {
    const owner = makeOwner({ printerTypes: ["fdm"] });
    const model = makeModel({ printerTypes: ["fdm"] });

    expect(canMake(owner, model)).toBe(true);
  });

  it("returns true when the owner has at least one of several required printer types", () => {
    const owner = makeOwner({ printerTypes: ["resin"] });
    const model = makeModel({ printerTypes: ["fdm", "resin"] });

    expect(canMake(owner, model)).toBe(true);
  });

  it("returns false when the owner has no matching printer type", () => {
    const owner = makeOwner({ printerTypes: ["resin"] });
    const model = makeModel({ printerTypes: ["fdm"] });

    expect(canMake(owner, model)).toBe(false);
  });
});

describe("rankOwnersForModel", () => {
  it("filters out owners who cannot make the model", () => {
    const model = makeModel({ printerTypes: ["fdm"] });
    const capableOwner = makeOwner({ id: "capable", printerTypes: ["fdm"] });
    const incapableOwner = makeOwner({ id: "incapable", printerTypes: ["resin"] });

    const ranked = rankOwnersForModel([capableOwner, incapableOwner], model);

    expect(ranked).toHaveLength(1);
    expect(ranked[0].owner.id).toBe("capable");
  });

  it("sorts closer, higher-rated owners ahead of farther, lower-rated ones", () => {
    const model = makeModel({ printerTypes: ["fdm"], estimatedPrice: { amount: 2000, currency: "USD" } });

    const best = makeOwner({
      id: "best",
      distanceKm: 1,
      rating: 5,
      priceMultiplier: 1,
      turnaroundHours: 12,
    });
    const middle = makeOwner({
      id: "middle",
      distanceKm: 10,
      rating: 4,
      priceMultiplier: 1.1,
      turnaroundHours: 24,
    });
    const worst = makeOwner({
      id: "worst",
      distanceKm: 40,
      rating: 2,
      priceMultiplier: 1.5,
      turnaroundHours: 72,
    });

    const ranked = rankOwnersForModel([worst, middle, best], model);

    expect(ranked.map((r) => r.owner.id)).toEqual(["best", "middle", "worst"]);
    // Scores should strictly decrease down the ranked list.
    expect(ranked[0].score).toBeGreaterThan(ranked[1].score);
    expect(ranked[1].score).toBeGreaterThan(ranked[2].score);
  });

  it("computes priceCents from the model's estimated price and the owner's multiplier", () => {
    const model = makeModel({ printerTypes: ["fdm"], estimatedPrice: { amount: 2000, currency: "USD" } });
    const owner = makeOwner({ printerTypes: ["fdm"], priceMultiplier: 1.5 });

    const ranked = rankOwnersForModel([owner], model);

    // scalePrice rounds to the nearest dollar: 2000 cents * 1.5 = 30 dollars = 3000 cents.
    expect(ranked[0].priceCents).toBe(3000);
  });

  it("returns an empty array when no owners are capable", () => {
    const model = makeModel({ printerTypes: ["fdm"] });
    const owner = makeOwner({ printerTypes: ["resin"] });

    expect(rankOwnersForModel([owner], model)).toEqual([]);
  });

  it("returns a score between 0 and 1 for every ranked owner", () => {
    const model = makeModel({ printerTypes: ["fdm"] });
    const owners = [
      makeOwner({ id: "a", distanceKm: 2, rating: 4.8, priceMultiplier: 0.9, turnaroundHours: 6 }),
      makeOwner({ id: "b", distanceKm: 15, rating: 3.2, priceMultiplier: 1.2, turnaroundHours: 48 }),
    ];

    const ranked = rankOwnersForModel(owners, model);

    for (const entry of ranked) {
      expect(entry.score).toBeGreaterThanOrEqual(0);
      expect(entry.score).toBeLessThanOrEqual(1);
    }
  });
});
