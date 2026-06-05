import type { Review } from "../types/review";

// Two-sided reviews. The profile screen splits these by role into "as buyer" and
// "as maker" tabs. Subject ids match user ids in users.ts.
export const REVIEWS: Review[] = [
  // Current user (me), reviewed by makers who printed for them.
  {
    id: "r-1",
    subjectId: "me",
    role: "as_buyer",
    authorName: "Maya Chen",
    authorSeed: "maya-chen",
    rating: 5,
    text: "Super clear about what they wanted and showed up right on time. Easy print.",
    context: "Pocket Dragon",
    createdAt: "2026-04-18T10:00:00.000Z",
  },
  {
    id: "r-2",
    subjectId: "me",
    role: "as_buyer",
    authorName: "Priya Nair",
    authorSeed: "priya-nair",
    rating: 5,
    text: "Lovely to deal with, friendly chat at the handoff. Would print for again.",
    context: "Cat Ear Ring Dish",
    createdAt: "2026-03-02T10:00:00.000Z",
  },
  {
    id: "r-3",
    subjectId: "me",
    role: "as_buyer",
    authorName: "Theo Wright",
    authorSeed: "theo-wright",
    rating: 4.5,
    text: "Good communication. Picked up quickly, no fuss.",
    context: "Stompy the T-Rex",
    createdAt: "2026-01-22T10:00:00.000Z",
  },
  // Current user (me), reviewed by buyers they printed for.
  {
    id: "r-4",
    subjectId: "me",
    role: "as_maker",
    authorName: "Luna Park",
    authorSeed: "luna-park",
    rating: 5,
    text: "The name plate came out beautiful, exactly the color I asked for. Thank you!",
    context: "Custom Name Plate",
    createdAt: "2026-05-09T10:00:00.000Z",
  },
  {
    id: "r-5",
    subjectId: "me",
    role: "as_maker",
    authorName: "Kai Morgan",
    authorSeed: "kai-morgan",
    rating: 4.5,
    text: "Solid print and quick turnaround. Met at the library, very easy.",
    context: "Custom Meeples",
    createdAt: "2026-02-14T10:00:00.000Z",
  },
  // Maya as a maker, for her profile.
  {
    id: "r-6",
    subjectId: "u-maya",
    role: "as_maker",
    authorName: "Sam Park",
    authorSeed: "sam-park",
    rating: 5,
    text: "Maya nailed the tiny details on the dragon. Genuinely impressed.",
    context: "Pocket Dragon",
    createdAt: "2026-04-19T10:00:00.000Z",
  },
  {
    id: "r-7",
    subjectId: "u-maya",
    role: "as_maker",
    authorName: "Luna Park",
    authorSeed: "luna-park",
    rating: 5,
    text: "Fast, friendly, and the finish was perfect. Highly recommend.",
    context: "Controller Stand",
    createdAt: "2026-03-28T10:00:00.000Z",
  },
  {
    id: "r-8",
    subjectId: "u-maya",
    role: "as_buyer",
    authorName: "Otto Vance",
    authorSeed: "otto-vance",
    rating: 5,
    text: "Knows exactly what she needs. A pleasure every time.",
    context: "Cable Clips",
    createdAt: "2026-01-30T10:00:00.000Z",
  },
];

export function getReviewsForSubject(subjectId: string): Review[] {
  return REVIEWS.filter((r) => r.subjectId === subjectId);
}
