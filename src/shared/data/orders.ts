import { buildTimeline } from "../lib/orders";
import { scalePrice } from "../lib/pricing";
import type { Handoff, Order, OrderStatus } from "../types/order";
import { offset } from "./geo";
import { getModel } from "./models";
import { getOwner } from "./owners";
import { CURRENT_USER } from "./users";

// A few suggested public meeting spots for handoffs. Always somewhere safe and public.
const HANDOFFS: Record<string, Handoff> = {
  library: {
    placeName: "Central Library, front steps",
    address: "801 SW 10th Ave",
    location: offset(0.4, 0.5),
    window: "Tomorrow, 5 to 6 PM",
  },
  coffee: {
    placeName: "Beanwell Coffee",
    address: "120 NW Park Ave",
    location: offset(0.8, -0.3),
    window: "Saturday, 11 AM to noon",
  },
  market: {
    placeName: "Riverside Market entrance",
    address: "25 SW Salmon St",
    location: offset(-0.6, 0.4),
    window: "Friday, 6 to 7 PM",
  },
};

// Builds a complete order from real catalog and maker data so prices and refs stay
// consistent with the rest of the mock.
function makeOrder(
  id: string,
  modelId: string,
  ownerId: string,
  status: OrderStatus,
  createdAt: string,
  handoff?: Handoff,
): Order {
  const model = getModel(modelId);
  const owner = getOwner(ownerId);
  if (!model || !owner) throw new Error(`Bad order seed: ${modelId} / ${ownerId}`);

  return {
    id,
    model: { id: model.id, title: model.title, seed: model.seed, imageUrl: model.imageUrl },
    maker: { id: owner.id, name: owner.name, seed: owner.seed },
    buyer: { id: CURRENT_USER.id, name: CURRENT_USER.name, seed: CURRENT_USER.seed },
    status,
    price: scalePrice(model.estimatedPrice, owner.priceMultiplier),
    createdAt,
    handoff,
    timeline: buildTimeline(createdAt, status),
  };
}

export const ORDERS: Order[] = [
  makeOrder("ord-1", "m-octopus", "o-maya", "completed", "2026-05-20T15:00:00.000Z", HANDOFFS.coffee),
  makeOrder("ord-2", "m-planter", "o-ren", "ready_for_handoff", "2026-06-01T09:00:00.000Z", HANDOFFS.library),
  makeOrder("ord-3", "m-dragon", "o-nova", "printing", "2026-06-02T18:00:00.000Z", HANDOFFS.market),
  makeOrder("ord-4", "m-keycap", "o-otto", "in_escrow", "2026-06-03T12:00:00.000Z", HANDOFFS.coffee),
  makeOrder("ord-5", "m-meeple", "o-isla", "requested", "2026-06-04T08:00:00.000Z"),
  makeOrder("ord-6", "m-vase", "o-bea", "rejected", "2026-05-28T08:00:00.000Z"),
];

// Default meeting spot attached to an order once a maker accepts, if none was set.
export const DEFAULT_HANDOFF: Handoff = HANDOFFS.library;

export function getOrder(id: string): Order | undefined {
  return ORDERS.find((o) => o.id === id);
}
