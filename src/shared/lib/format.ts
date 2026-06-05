/**
 * Plain, friendly formatting helpers shared by both apps. These keep numbers reading like
 * a consumer app ("Ready in ~2 days") rather than an engineering tool. Pure functions.
 */

import { type Money, money } from "../types/common";

// Re-exported so existing component imports (from this module) keep working while the type
// itself lives with the rest of the domain primitives.
export { money, type Money };

// Whole-dollar amounts drop the cents for a cleaner look; partial amounts keep them.
export function formatMoney(value: Money): string {
  const dollars = value.amount / 100;
  const hasCents = value.amount % 100 !== 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: value.currency,
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(dollars);
}

export function formatDistance(km: number): string {
  if (km < 1) {
    const meters = Math.max(50, Math.round((km * 1000) / 50) * 50);
    return `${meters} m away`;
  }
  return `${km.toFixed(1)} km away`;
}

// Turns a turnaround in hours into something reassuring and rounded.
export function formatTurnaround(hours: number): string {
  if (hours <= 1) return "Ready within an hour";
  if (hours < 24) return `Ready in ~${Math.round(hours)} hours`;
  const days = Math.round(hours / 24);
  return days <= 1 ? "Ready tomorrow" : `Ready in ~${days} days`;
}

// Short version for tight spaces like cards.
export function formatTurnaroundShort(hours: number): string {
  if (hours < 24) return `~${Math.round(hours)}h`;
  return `~${Math.round(hours / 24)}d`;
}

// Compact relative time for discussion posts: "just now", "3h ago", "2d ago".
export function formatTimeAgo(iso: string, now: Date = new Date()): string {
  const diffMs = now.getTime() - new Date(iso).getTime();
  const minutes = Math.round(diffMs / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.round(days / 7);
  if (weeks < 5) return `${weeks}w ago`;
  return `${Math.round(days / 30)}mo ago`;
}
