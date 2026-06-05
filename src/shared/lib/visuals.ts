/**
 * Deterministic, on-brand visual helpers shared by web and mobile.
 *
 * Avatars and image fallbacks are generated from a seed string (a user id, model id, etc.)
 * so the same entity always gets the same look without storing anything. Keeping the
 * selection logic here means the web SVG renderer and the react-native-svg renderer draw
 * identical art from the same seed. Pure functions only, no platform imports.
 */

// Warm-leaning gradient pairs that sit inside the Printsy palette. A couple of cooler
// accents are included for variety so a grid of thumbnails does not read as monotonous.
const GRADIENTS: readonly [string, string][] = [
  ["#FF6B5B", "#FF9E7A"],
  ["#FF8FA3", "#FFC2A0"],
  ["#F5A524", "#FFD27A"],
  ["#2DD4A7", "#86E9C9"],
  ["#FF7E5F", "#FEB47B"],
  ["#C76B4C", "#E8A06B"],
  ["#7C5CFC", "#B7A4FF"],
  ["#5BB6FF", "#9ED8FF"],
  ["#E26D9B", "#F7A8C4"],
  ["#36BFA0", "#7FE0B2"],
];

// Abstract shapes used for avatars and illustrated thumbnails. No faces, by design.
export const VISUAL_SHAPES = ["squircle", "circle", "petal", "hex"] as const;
export type VisualShape = (typeof VISUAL_SHAPES)[number];

// Small, stable string hash (djb2). Good enough to spread seeds across our buckets.
export function seedHash(seed: string): number {
  let hash = 5381;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 33) ^ seed.charCodeAt(i);
  }
  return hash >>> 0;
}

export function pickGradient(seed: string): [string, string] {
  return GRADIENTS[seedHash(seed) % GRADIENTS.length];
}

export function pickShape(seed: string): VisualShape {
  // Offset the hash so shape and gradient do not move in lockstep.
  return VISUAL_SHAPES[seedHash(`${seed}-shape`) % VISUAL_SHAPES.length];
}

// A second accent color drawn from a different bucket, for layered avatar detail.
export function pickAccent(seed: string): string {
  return GRADIENTS[seedHash(`${seed}-accent`) % GRADIENTS.length][0];
}

// Angle in degrees for the gradient, so identical color pairs still look distinct.
export function pickAngle(seed: string): number {
  return seedHash(`${seed}-angle`) % 360;
}
