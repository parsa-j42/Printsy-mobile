import { describe, it, expect } from "vitest";
import {
  seedHash,
  pickGradient,
  pickShape,
  pickAccent,
  pickAngle,
  VISUAL_SHAPES,
} from "../visuals";

const HEX_COLOR = /^#[0-9A-Fa-f]{6}$/;

describe("seedHash", () => {
  it("returns the same hash for the same input", () => {
    expect(seedHash("printsy")).toBe(seedHash("printsy"));
    expect(seedHash("model-123")).toBe(seedHash("model-123"));
  });

  it("returns different hashes for different inputs", () => {
    expect(seedHash("printsy")).not.toBe(seedHash("printsy-2"));
    expect(seedHash("abc")).not.toBe(seedHash("abd"));
  });

  it("returns a non-negative integer", () => {
    const hash = seedHash("some seed");
    expect(Number.isInteger(hash)).toBe(true);
    expect(hash).toBeGreaterThanOrEqual(0);
  });

  it("handles the empty string without throwing", () => {
    expect(() => seedHash("")).not.toThrow();
    expect(seedHash("")).toBe(seedHash(""));
  });
});

describe("pickGradient", () => {
  it("returns a tuple of two hex color strings", () => {
    const gradient = pickGradient("user-1");
    expect(gradient).toHaveLength(2);
    expect(gradient[0]).toMatch(HEX_COLOR);
    expect(gradient[1]).toMatch(HEX_COLOR);
  });

  it("is deterministic for the same seed", () => {
    expect(pickGradient("user-1")).toEqual(pickGradient("user-1"));
  });

  it("can differ across seeds", () => {
    const seeds = ["a", "b", "c", "d", "e", "f", "g", "h"];
    const gradients = new Set(seeds.map((s) => pickGradient(s).join(",")));
    expect(gradients.size).toBeGreaterThan(1);
  });
});

describe("pickShape", () => {
  it("returns one of the valid shape names", () => {
    expect(VISUAL_SHAPES).toContain(pickShape("model-42"));
  });

  it("is deterministic for the same seed", () => {
    expect(pickShape("model-42")).toBe(pickShape("model-42"));
  });
});

describe("pickAccent", () => {
  it("returns a hex color string", () => {
    expect(pickAccent("user-1")).toMatch(HEX_COLOR);
  });

  it("is deterministic for the same seed", () => {
    expect(pickAccent("user-1")).toBe(pickAccent("user-1"));
  });
});

describe("pickAngle", () => {
  it("returns a number between 0 and 359 inclusive", () => {
    for (const seed of ["a", "b", "c", "user-99", "model-1000"]) {
      const angle = pickAngle(seed);
      expect(angle).toBeGreaterThanOrEqual(0);
      expect(angle).toBeLessThan(360);
      expect(Number.isInteger(angle)).toBe(true);
    }
  });

  it("is deterministic for the same seed", () => {
    expect(pickAngle("user-1")).toBe(pickAngle("user-1"));
  });
});

describe("hash offsets across visual pickers", () => {
  it("uses different suffixed hashes so gradient, shape, accent and angle are not locked together", () => {
    const seed = "consistency-check";
    expect(seedHash(seed)).not.toBe(seedHash(`${seed}-shape`));
    expect(seedHash(seed)).not.toBe(seedHash(`${seed}-accent`));
    expect(seedHash(seed)).not.toBe(seedHash(`${seed}-angle`));
    expect(seedHash(`${seed}-shape`)).not.toBe(seedHash(`${seed}-accent`));
  });

  it("produces distributions that are not simply the same picks reused across seeds", () => {
    const seeds = Array.from({ length: 20 }, (_, i) => `seed-${i}`);
    const shapeByGradientMatch = seeds.filter((s) => {
      const gradientIndex = seedHash(s) % 10;
      const shapeIndex = seedHash(`${s}-shape`) % VISUAL_SHAPES.length;
      // If gradient and shape picks were derived from the same hash with no offset,
      // this ratio would track gradientIndex % 4 exactly. With the offset, that
      // lockstep pattern should break for at least some seeds.
      return gradientIndex % VISUAL_SHAPES.length === shapeIndex;
    });
    // Not asserting an exact count (that depends on hash distribution), just that
    // the two pickers are independent enough to not always agree.
    expect(shapeByGradientMatch.length).toBeLessThan(seeds.length);
  });
});
