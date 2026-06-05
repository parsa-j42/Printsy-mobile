import type { GeoPoint, Id } from "./common";

export interface UserStats {
  /** Average rating as a buyer. */
  buyerRating: number;
  buyerReviewCount: number;
  /** Average rating as a maker (zero if they have never printed for others). */
  makerRating: number;
  makerReviewCount: number;
  ordersPlaced: number;
  printsMade: number;
}

// A person on Printsy. Everyone can buy; some also make. The profile screen shows both
// sides through the two-sided reviews.
export interface User {
  id: Id;
  name: string;
  seed: string;
  blurb: string;
  location?: GeoPoint;
  city: string;
  joinedYear: number;
  isMaker: boolean;
  stats: UserStats;
}
