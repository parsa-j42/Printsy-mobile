import type { User } from "../types/user";
import { HOME_LOCATION } from "./geo";

// The signed-in person for the mock. Both a buyer and an occasional maker, so the profile
// can show two-sided reviews.
export const CURRENT_USER: User = {
  id: "me",
  name: "Sam Park",
  seed: "sam-park",
  blurb: "Gift-giver, occasional maker, big fan of tiny dragons.",
  location: HOME_LOCATION,
  city: "Portland",
  joinedYear: 2024,
  isMaker: true,
  stats: {
    buyerRating: 4.9,
    buyerReviewCount: 11,
    makerRating: 4.8,
    makerReviewCount: 6,
    ordersPlaced: 14,
    printsMade: 7,
  },
};

// A small cast reused as model creators, makers, and reviewers.
export const USERS: User[] = [
  CURRENT_USER,
  {
    id: "u-maya",
    name: "Maya Chen",
    seed: "maya-chen",
    blurb: "Hobby maker who loves a tricky print.",
    city: "Portland",
    joinedYear: 2021,
    isMaker: true,
    stats: { buyerRating: 4.9, buyerReviewCount: 8, makerRating: 4.9, makerReviewCount: 213, ordersPlaced: 9, printsMade: 410 },
  },
  {
    id: "u-diego",
    name: "Diego Santos",
    seed: "diego-santos",
    blurb: "Cosplay builder. The bigger the better.",
    city: "Portland",
    joinedYear: 2020,
    isMaker: true,
    stats: { buyerRating: 4.7, buyerReviewCount: 15, makerRating: 4.8, makerReviewCount: 167, ordersPlaced: 22, printsMade: 305 },
  },
  {
    id: "u-priya",
    name: "Priya Nair",
    seed: "priya-nair",
    blurb: "Designs cute desk things in her spare time.",
    city: "Portland",
    joinedYear: 2022,
    isMaker: true,
    stats: { buyerRating: 5, buyerReviewCount: 4, makerRating: 4.95, makerReviewCount: 98, ordersPlaced: 5, printsMade: 142 },
  },
  {
    id: "u-theo",
    name: "Theo Wright",
    seed: "theo-wright",
    blurb: "Dad of two, prints dinosaurs on demand.",
    city: "Portland",
    joinedYear: 2023,
    isMaker: true,
    stats: { buyerRating: 4.8, buyerReviewCount: 6, makerRating: 4.7, makerReviewCount: 54, ordersPlaced: 8, printsMade: 76 },
  },
  {
    id: "u-nova",
    name: "Nova Ellis",
    seed: "nova-ellis",
    blurb: "Jewelry maker with an eye for detail.",
    city: "Portland",
    joinedYear: 2021,
    isMaker: true,
    stats: { buyerRating: 4.9, buyerReviewCount: 9, makerRating: 4.9, makerReviewCount: 121, ordersPlaced: 11, printsMade: 188 },
  },
  {
    id: "u-kai",
    name: "Kai Morgan",
    seed: "kai-morgan",
    blurb: "Tabletop nerd. Asks for a lot of minis.",
    city: "Portland",
    joinedYear: 2023,
    isMaker: false,
    stats: { buyerRating: 4.8, buyerReviewCount: 12, makerRating: 0, makerReviewCount: 0, ordersPlaced: 19, printsMade: 0 },
  },
  {
    id: "u-luna",
    name: "Luna Park",
    seed: "luna-park",
    blurb: "Buys gifts for everyone she knows.",
    city: "Portland",
    joinedYear: 2024,
    isMaker: false,
    stats: { buyerRating: 5, buyerReviewCount: 7, makerRating: 0, makerReviewCount: 0, ordersPlaced: 13, printsMade: 0 },
  },
  {
    id: "u-ren",
    name: "Ren Tanaka",
    seed: "ren-tanaka",
    blurb: "Makes planters, breaks planters, makes more.",
    city: "Portland",
    joinedYear: 2022,
    isMaker: true,
    stats: { buyerRating: 4.7, buyerReviewCount: 5, makerRating: 4.6, makerReviewCount: 47, ordersPlaced: 6, printsMade: 69 },
  },
];

export function getUser(id: string): User | undefined {
  return USERS.find((u) => u.id === id);
}
