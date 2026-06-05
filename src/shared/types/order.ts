import type { GeoPoint, Id, Money } from "./common";

// The order lifecycle. Money is held in escrow once a maker accepts and is released to
// them only after a successful handoff, which is what makes the marketplace feel safe.
export type OrderStatus =
  | "requested"
  | "accepted"
  | "rejected"
  | "in_escrow"
  | "printing"
  | "ready_for_handoff"
  | "completed"
  | "cancelled";

export interface OrderParty {
  id: Id;
  name: string;
  seed: string;
}

export interface OrderModelRef {
  id: Id;
  title: string;
  seed: string;
  imageUrl: string | null;
}

// Where two people agree to meet to hand off the print. Always a suggested public place.
export interface Handoff {
  placeName: string;
  address: string;
  location: GeoPoint;
  /** Friendly window, e.g. "Tomorrow, 5 to 6 PM". */
  window: string;
}

export interface OrderEvent {
  status: OrderStatus;
  /** Plain-English label shown in the timeline. */
  label: string;
  /** ISO timestamp, or null if this step has not happened yet. */
  at: string | null;
}

export interface Order {
  id: Id;
  model: OrderModelRef;
  maker: OrderParty;
  buyer: OrderParty;
  status: OrderStatus;
  price: Money;
  createdAt: string;
  /** Present once a handoff has been arranged (status accepted and beyond). */
  handoff?: Handoff;
  timeline: OrderEvent[];
}

// A request is just an order in its earliest state. Kept as a named type for the request
// flow, which creates one and then watches it move to accepted or rejected.
export type PrintRequest = Order;
