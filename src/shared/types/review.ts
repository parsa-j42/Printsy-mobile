import type { Id } from "./common";

// Reviews are two-sided: a person can be reviewed as a buyer and as a maker. The profile
// screen splits them into those two tabs.
export type ReviewRole = "as_buyer" | "as_maker";

export interface Review {
  id: Id;
  /** Who the review is about. */
  subjectId: Id;
  role: ReviewRole;
  authorName: string;
  authorSeed: string;
  rating: number;
  text: string;
  /** What the review was for, e.g. a model title, for a little context. */
  context?: string;
  createdAt: string;
}
