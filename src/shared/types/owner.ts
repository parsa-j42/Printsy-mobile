import type { GeoPoint, Id, Material, PrinterType } from "./common";

// A nearby person who can print things. Shown in the Find-a-Printer results, ranked by a
// mix of distance, capability, and price (see lib/ranking.ts).
export interface PrinterOwner {
  id: Id;
  name: string;
  seed: string;
  /** Friendly one-liner, e.g. "Hobby maker who loves a tricky print". */
  blurb: string;
  location: GeoPoint;
  /** Precomputed distance from the current user, in km. */
  distanceKm: number;
  rating: number;
  ratingCount: number;
  turnaroundHours: number;
  /** Scales the model's base price into this maker's suggested price. */
  priceMultiplier: number;
  printerTypes: PrinterType[];
  materials: Material[];
  /** Short, plain badges like "Top rated" or "Great with gifts". */
  badges: string[];
  completedPrints: number;
  responseTimeHours: number;
  joinedYear: number;
}
