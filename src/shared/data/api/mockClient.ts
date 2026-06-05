/**
 * In-memory implementation of PrintsyClient. Reads from the mock datasets and simulates
 * network latency so loading and skeleton states are exercised. Mutations (requests,
 * status changes, comments) persist for the session in local copies, which is enough to
 * make the prototype feel real.
 */

import { buildTimeline } from "../../lib/orders";
import { scalePrice } from "../../lib/pricing";
import { rankOwnersForModel, type RankedOwner } from "../../lib/ranking";
import type { DiscussionComment } from "../../types/discussion";
import type { Model } from "../../types/model";
import type { Order, OrderStatus } from "../../types/order";
import { DISCUSSIONS } from "../discussions";
import { MODELS } from "../models";
import { ORDERS } from "../orders";
import { OWNERS } from "../owners";
import { REVIEWS } from "../reviews";
import { CURRENT_USER, getUser } from "../users";
import type {
  CreateRequestInput,
  GeneratedDesign,
  ListModelsParams,
  PrintsyClient,
  ProfileResult,
} from "./contracts";

// Session-local mutable copies so created requests, status changes, and comments stick
// while the app is open.
const orders: Order[] = [...ORDERS];
const discussions: DiscussionComment[] = [...DISCUSSIONS];

function delay<T>(value: T, ms = 280): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function matchesQuery(model: Model, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    model.title.toLowerCase().includes(q) ||
    model.blurb.toLowerCase().includes(q) ||
    model.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export const mockClient: PrintsyClient = {
  async listModels(params: ListModelsParams = {}) {
    let result = MODELS;
    if (params.category) result = result.filter((m) => m.category === params.category);
    if (params.query) result = result.filter((m) => matchesQuery(m, params.query!));
    return delay(result);
  },

  async getModel(id: string) {
    return delay(MODELS.find((m) => m.id === id) ?? null);
  },

  async nearbyPrinters(modelId: string): Promise<RankedOwner[]> {
    const model = MODELS.find((m) => m.id === modelId);
    if (!model) return delay([]);
    return delay(rankOwnersForModel(OWNERS, model), 400);
  },

  async listOrders() {
    // Newest first.
    return delay([...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  },

  async getOrder(id: string) {
    return delay(orders.find((o) => o.id === id) ?? null);
  },

  async createRequest(input: CreateRequestInput) {
    const model = MODELS.find((m) => m.id === input.modelId);
    const owner = OWNERS.find((o) => o.id === input.ownerId);
    if (!model || !owner) throw new Error("Unknown model or maker");

    const createdAt = new Date().toISOString();
    const order: Order = {
      id: `ord-${Date.now()}`,
      model: { id: model.id, title: model.title, seed: model.seed, imageUrl: model.imageUrl },
      maker: { id: owner.id, name: owner.name, seed: owner.seed },
      buyer: { id: CURRENT_USER.id, name: CURRENT_USER.name, seed: CURRENT_USER.seed },
      status: "requested",
      price: scalePrice(model.estimatedPrice, owner.priceMultiplier),
      createdAt,
      timeline: buildTimeline(createdAt, "requested"),
    };
    orders.unshift(order);
    return delay(order, 600);
  },

  async setOrderStatus(id: string, status: OrderStatus) {
    const order = orders.find((o) => o.id === id);
    if (!order) throw new Error("Unknown order");
    order.status = status;
    order.timeline = buildTimeline(order.createdAt, status);
    return delay(order, 500);
  },

  async listDiscussion(modelId: string) {
    return delay(
      discussions
        .filter((d) => d.modelId === modelId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    );
  },

  async addComment(modelId: string, text: string) {
    const comment: DiscussionComment = {
      id: `d-${Date.now()}`,
      modelId,
      authorName: CURRENT_USER.name,
      authorSeed: CURRENT_USER.seed,
      kind: "comment",
      text,
      likes: 0,
      createdAt: new Date().toISOString(),
      replies: [],
    };
    discussions.unshift(comment);
    return delay(comment, 300);
  },

  async getProfile(userId: string): Promise<ProfileResult | null> {
    const user = getUser(userId);
    if (!user) return delay(null);
    return delay({ user, reviews: REVIEWS.filter((r) => r.subjectId === userId) });
  },

  async generateDesign(prompt: string): Promise<GeneratedDesign> {
    // Pick a deterministic catalog item as the "generated" result and relabel it from the
    // prompt, then pause to mimic the model thinking.
    const base = MODELS[Math.abs(hashString(prompt)) % MODELS.length];
    const model: Model = {
      ...base,
      id: `gen-${Date.now()}`,
      title: toTitle(prompt),
      blurb: `A fresh take on "${prompt.trim()}", ready to tweak and print.`,
      imageUrl: null,
      seed: `gen-${prompt.trim().toLowerCase()}`,
      customizable: true,
      createdAt: new Date().toISOString(),
    };
    return delay({ model, prompt }, 2600);
  },
};

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

function toTitle(prompt: string): string {
  const words = prompt.trim().split(/\s+/).slice(0, 4);
  return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ") || "Your Design";
}
