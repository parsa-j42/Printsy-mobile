/**
 * Core shared domain primitives. These mirror what a real backend would expose, so the UI
 * can be wired against them now and swapped onto live data later without changing screens.
 */

export type Id = string;

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface Money {
  /** Minor units, e.g. cents. Avoids floating point money bugs. */
  amount: number;
  currency: "USD";
}

export function money(dollars: number): Money {
  return { amount: Math.round(dollars * 100), currency: "USD" };
}

// Printing technology, kept internal. The UI translates these to plain English (see
// lib/translate.ts) and never shows the raw codes by default.
export type PrinterType = "fdm" | "resin";

export type Material = "pla" | "petg" | "tpu" | "resin";

export type ModelCategory =
  | "toys"
  | "home"
  | "gifts"
  | "cosplay"
  | "gadgets"
  | "jewelry"
  | "games";
