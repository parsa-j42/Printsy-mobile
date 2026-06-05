/**
 * Order lifecycle helpers: plain-English labels, badge styling, and timeline building. The
 * escrow flow is the trust backbone of the marketplace, so the language here is reassuring
 * and never technical.
 */

import type { OrderEvent, OrderStatus } from "../types/order";

// The happy path, in order. Rejected and cancelled branch off and are handled separately.
export const HAPPY_PATH: OrderStatus[] = [
  "requested",
  "accepted",
  "in_escrow",
  "printing",
  "ready_for_handoff",
  "completed",
];

const LABELS: Record<OrderStatus, string> = {
  requested: "Request sent",
  accepted: "Accepted",
  rejected: "Not available",
  in_escrow: "Payment held safely",
  printing: "Being printed",
  ready_for_handoff: "Ready to meet up",
  completed: "All done",
  cancelled: "Cancelled",
};

const DESCRIPTIONS: Record<OrderStatus, string> = {
  requested: "Waiting for the maker to reply.",
  accepted: "The maker said yes. Time to lock it in.",
  rejected: "This maker could not take it on. Try another nearby.",
  in_escrow: "Your payment is held safely until you have your print.",
  printing: "Your maker is bringing it to life.",
  ready_for_handoff: "Arrange to meet in a public place and pick it up.",
  completed: "Picked up and paid out. Hope you love it.",
  cancelled: "This order was cancelled.",
};

// Maps a status to a Badge variant name, kept here so web and mobile style states the same.
export type StatusVariant =
  | "default"
  | "primary"
  | "accent"
  | "success"
  | "warning"
  | "destructive";

const VARIANTS: Record<OrderStatus, StatusVariant> = {
  requested: "warning",
  accepted: "success",
  rejected: "destructive",
  in_escrow: "accent",
  printing: "primary",
  ready_for_handoff: "primary",
  completed: "success",
  cancelled: "default",
};

export function statusLabel(status: OrderStatus): string {
  return LABELS[status];
}

export function statusDescription(status: OrderStatus): string {
  return DESCRIPTIONS[status];
}

export function statusVariant(status: OrderStatus): StatusVariant {
  return VARIANTS[status];
}

export function isActiveOrder(status: OrderStatus): boolean {
  return status !== "completed" && status !== "rejected" && status !== "cancelled";
}

const HOURS = 60 * 60 * 1000;

// Builds a plausible timeline for the mock data: steps up to the current status get
// timestamps spaced a few hours apart, later steps are left pending (at = null).
export function buildTimeline(createdAtIso: string, current: OrderStatus): OrderEvent[] {
  const start = new Date(createdAtIso).getTime();

  if (current === "rejected" || current === "cancelled") {
    return [
      { status: "requested", label: LABELS.requested, at: new Date(start).toISOString() },
      { status: current, label: LABELS[current], at: new Date(start + 5 * HOURS).toISOString() },
    ];
  }

  const currentIndex = HAPPY_PATH.indexOf(current);
  // Rough, increasing gaps between steps so the timeline feels real.
  const gaps = [0, 6, 7, 20, 30, 8];

  return HAPPY_PATH.map((status, index) => {
    const reached = index <= currentIndex;
    const offset = gaps.slice(0, index + 1).reduce((sum, g) => sum + g, 0);
    return {
      status,
      label: LABELS[status],
      at: reached ? new Date(start + offset * HOURS).toISOString() : null,
    };
  });
}
