import type { Id, Material, ModelCategory, Money, PrinterType } from "./common";

export interface Dimensions {
  /** Centimeters. The UI shows these alongside a friendly size analogy. */
  x: number;
  y: number;
  z: number;
}

export interface ModelCreator {
  id: Id;
  name: string;
  /** Seed for the abstract avatar. */
  seed: string;
}

export interface ModelStats {
  likes: number;
  prints: number;
  rating: number;
  ratingCount: number;
}

// A printable thing in the catalog. Specs are stored in raw units; screens translate them
// to plain English so beginners never see jargon.
export interface Model {
  id: Id;
  title: string;
  /** One friendly line describing what it is, no jargon. */
  blurb: string;
  category: ModelCategory;
  /** Remote product photo. Null means show the illustrated thumbnail instead. */
  imageUrl: string | null;
  /** Stable seed for illustrated art and fallback. */
  seed: string;
  dimensionsCm: Dimensions;
  /** "about the size of a coffee mug" style comparison. */
  sizeAnalogy: string;
  printerTypes: PrinterType[];
  materials: Material[];
  estimatedPrice: Money;
  estimatedTimeHours: number;
  creator: ModelCreator;
  stats: ModelStats;
  customizable: boolean;
  tags: string[];
  createdAt: string;
}
